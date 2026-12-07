import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import assert from "node:assert/strict";
const require = createRequire(path.join(process.cwd(), "package.json"));
const { createClient } = require("@supabase/supabase-js");
const env = {};
for (const line of fs.readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
}
assert(["localhost", "127.0.0.1"].includes(new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname));
const options = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, options),
  user = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, options);
const email = `native-otp-proof-${crypto.randomUUID()}@kemtit.test`,
  hash = crypto.randomBytes(32).toString("hex"),
  tokenHash = `\\x${hash}`;
const sql = (s) =>
  execFileSync(
    "docker",
    [
      "exec",
      "supabase_db_Kemtit.com",
      "psql",
      "-U",
      "postgres",
      "-d",
      "postgres",
      "-At",
      "-v",
      "ON_ERROR_STOP=1",
      "-c",
      s,
    ],
    { encoding: "utf8" },
  ).trim();
let id;
try {
  const begin = await admin.rpc("begin_login_challenge", {
    p_token_hash: tokenHash,
    p_email: email,
    p_purpose: "signup",
  });
  assert(!begin.error && begin.data);
  const sent = await user.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
  assert(!sent.error, "Native signup email request");
  let code;
  for (let i = 0; i < 30; i++) {
    const data = await (
      await fetch(`http://127.0.0.1:54324/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`)
    ).json();
    if (data.messages?.[0]) {
      const mail = await (
        await fetch(`http://127.0.0.1:54324/api/v1/message/${data.messages[0].ID}`)
      ).json();
      code = `${mail.Text ?? ""}\n${mail.HTML ?? ""}`.match(/\b(\d{6})\b/)?.[1];
      if (code) break;
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  assert(code, "Synthetic OTP delivered");
  const reserved = await admin.rpc("reserve_login_challenge_attempt", {
    p_token_hash: tokenHash,
    p_email: email,
    p_purpose: "signup",
  });
  assert(!reserved.error && reserved.data === 1);
  const verified = await user.auth.verifyOtp({ email, token: code, type: "email" });
  assert(!verified.error && verified.data.user && verified.data.session, "Native OTP verifies");
  id = verified.data.user.id;
  assert(/^[a-f0-9-]{36}$/.test(id));
  const claims = JSON.parse(
    Buffer.from(verified.data.session.access_token.split(".")[1], "base64url").toString(),
  );
  const hashEmpty =
    sql(`select coalesce(encrypted_password,'')='' from auth.users where id='${id}'`) === "t";
  const consume = await admin.rpc("consume_login_challenge", {
    p_token_hash: tokenHash,
    p_user_id: id,
    p_session_id: claims.session_id,
    p_purpose: "signup",
  });
  assert(!consume.error);
  assert(consume.data, "Verified signup challenge consumed");
  const password = "QA!" + crypto.randomBytes(24).toString("hex");
  const updated = await admin.auth.admin.updateUserById(id, { password });
  assert(!updated.error, "Password set after verified challenge");
  const sessionSurvived =
    sql(
      `select exists(select 1 from auth.sessions where id='${claims.session_id}' and user_id='${id}')`,
    ) === "t";
  const afterPassword = await user.auth.signInWithPassword({ email, password });
  assert(
    !afterPassword.error && afterPassword.data.user.id === id && afterPassword.data.session,
    "Fresh password session belongs to verified OTP user",
  );
  const passwordClaims = JSON.parse(
    Buffer.from(afterPassword.data.session.access_token.split(".")[1], "base64url").toString(),
  );
  assert(
    passwordClaims.role === "kemtit_pending" &&
      passwordClaims.sub === "00000000-0000-0000-0000-000000000000",
  );
  const approved = await admin.rpc("approve_login_session", {
    p_user_id: id,
    p_session_id: passwordClaims.session_id,
  });
  assert(!approved.error && approved.data, "Same OTP session approval");
  const refreshed = await user.auth.refreshSession({
    refresh_token: afterPassword.data.session.refresh_token,
  });
  assert(
    !refreshed.error && refreshed.data.session,
    "Same OTP session refreshed after password set",
  );
  const freshClaims = JSON.parse(
    Buffer.from(refreshed.data.session.access_token.split(".")[1], "base64url").toString(),
  );
  assert(
    freshClaims.role === "authenticated" &&
      freshClaims.sub === id &&
      freshClaims.session_id === passwordClaims.session_id,
  );
  const ownProfile = await user.from("user_profiles").select("id").eq("id", id).single();
  assert(!ownProfile.error && ownProfile.data.id === id, "Protected profile available");
  const passwordClient = createClient(
      env.NEXT_PUBLIC_SUPABASE_URL,
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      options,
    ),
    passwordLogin = await passwordClient.auth.signInWithPassword({ email, password });
  assert(!passwordLogin.error && passwordLogin.data.user.id === id);
  process.stdout.write(
    JSON.stringify(
      {
        nativeOtpRequested: true,
        nativeOtpVerified: true,
        pendingRole: claims.role,
        passwordHashEmpty: hashEmpty,
        signupConsumeAllowed: consume.data,
        passwordSet: true,
        otpSessionSurvivedPasswordChange: sessionSurvived,
        freshPasswordSessionApprovedAndRefreshed: true,
        ownProfileAccessible: true,
        newPasswordWorks: true,
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  sql(`delete from private.login_challenges where token_hash=decode('${hash}','hex')`);
  if (!id) {
    id = sql(`select id from auth.users where email='${email}'`);
  }
  if (id) {
    const deleted = await admin.auth.admin.deleteUser(id);
    assert(!deleted.error, "Synthetic account cleanup");
  }
}
