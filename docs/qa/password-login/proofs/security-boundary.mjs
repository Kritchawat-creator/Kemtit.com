import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import crypto from "node:crypto";
import assert from "node:assert/strict";

const root = process.cwd();
const require = createRequire(path.join(root, "package.json"));
const { createClient } = require("@supabase/supabase-js");
const env = {};
for (const line of fs.readFileSync(path.join(root, ".env.local"), "utf8").split("\n")) {
  const m = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
}
const url = env.NEXT_PUBLIC_SUPABASE_URL;
assert(["localhost", "127.0.0.1", "[::1]"].includes(new URL(url).hostname), "Local-only proof");
const options = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(url, env.SUPABASE_SERVICE_ROLE_KEY, options);
const user = createClient(url, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, options);
const results = [];
const check = (name, condition) => {
  assert(condition, name);
  results.push({ name, passed: true });
};
const decode = (token) => JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
let createdId;
try {
  const email = `login-boundary-${crypto.randomUUID()}@kemtit.test`;
  const password = `Aa1!${crypto.randomBytes(24).toString("hex")}`;
  const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  assert(!created.error && created.data.user, "Synthetic user creation");
  createdId = created.data.user.id;
  const signed = await user.auth.signInWithPassword({ email, password });
  assert(
    !signed.error && signed.data.session && signed.data.user,
    "Password authentication succeeds",
  );
  const claims = decode(signed.data.session.access_token);
  check(
    "expected Auth hook version enforced",
    claims.kemtit_claim_version === 1 && claims.kemtit_session_state === "pending",
  );
  check("pending role", claims.role === "kemtit_pending");
  check(
    "pending subject cannot address real Auth user",
    claims.sub === "00000000-0000-0000-0000-000000000000",
  );
  check(
    "session is bound to real identity from successful Auth response",
    signed.data.user.id === createdId && typeof claims.session_id === "string",
  );
  check("pending Auth user lookup denied", Boolean((await user.auth.getUser()).error));
  check(
    "pending Auth password change denied",
    Boolean(
      (await user.auth.updateUser({ password: `Bb2!${crypto.randomBytes(24).toString("hex")}` }))
        .error,
    ),
  );
  check(
    "pending database read denied",
    Boolean((await user.from("user_profiles").select("id").eq("id", createdId)).error),
  );
  check(
    "pending database mutation denied",
    Boolean(
      (await user.from("user_profiles").update({ display_name: "Blocked" }).eq("id", createdId))
        .error,
    ),
  );
  check(
    "pending storage list denied",
    Boolean((await user.storage.from("photos").list(createdId)).error),
  );
  check(
    "pending caller cannot approve itself",
    Boolean(
      (
        await user.rpc("approve_login_session", {
          p_user_id: createdId,
          p_session_id: claims.session_id,
        })
      ).error,
    ),
  );
  const mismatch = await admin.rpc("approve_login_session", {
    p_user_id: crypto.randomUUID(),
    p_session_id: claims.session_id,
  });
  check("approval rejects wrong session owner", Boolean(mismatch.error) || mismatch.data === false);
  const approve = await admin.rpc("approve_login_session", {
    p_user_id: createdId,
    p_session_id: claims.session_id,
  });
  check("service approves validated session owner", !approve.error && approve.data === true);
  const refreshed = await user.auth.refreshSession();
  assert(!refreshed.error && refreshed.data.session, "Approved refresh succeeds");
  const approved = decode(refreshed.data.session.access_token);
  check(
    "approved claims restore authenticated identity",
    approved.role === "authenticated" &&
      approved.sub === createdId &&
      approved.session_id === claims.session_id,
  );
  check("approved Auth identity works", (await user.auth.getUser()).data.user?.id === createdId);
  const profile = await user.from("user_profiles").select("id").eq("id", createdId).single();
  check(
    "approved owner profile readable under existing RLS",
    !profile.error && profile.data?.id === createdId,
  );
  const others = await user.from("user_profiles").select("id").neq("id", createdId);
  check(
    "approved session cannot read other user profiles",
    !others.error && others.data.length === 0,
  );
  const wrong = createClient(url, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, options);
  check(
    "wrong password rejected",
    Boolean(
      (
        await wrong.auth.signInWithPassword({
          email,
          password: `Wrong!${crypto.randomBytes(24).toString("hex")}`,
        })
      ).error,
    ),
  );
  process.stdout.write(JSON.stringify({ passed: results.length, results }, null, 2) + "\n");
} finally {
  if (createdId) {
    const deleted = await admin.auth.admin.deleteUser(createdId);
    if (deleted.error) throw new Error("Synthetic proof account cleanup failed");
  }
}
