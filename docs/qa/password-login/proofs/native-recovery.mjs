import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
const require = createRequire(path.join(process.cwd(), "package.json")),
  { createClient } = require("@supabase/supabase-js");
const env = {};
for (const l of fs.readFileSync(".env.local", "utf8").split("\n")) {
  const m = l.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
}
assert(["localhost", "127.0.0.1"].includes(new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname));
const opt = { auth: { persistSession: false, autoRefreshToken: false, flowType: "pkce" } },
  admin = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, opt),
  user = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, opt);
const hash = crypto.randomBytes(32).toString("hex"),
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
  const email = `recovery-mail-${crypto.randomUUID()}@kemtit.test`;
  const created = await admin.auth.admin.createUser({ email, email_confirm: true });
  assert(!created.error && created.data.user);
  id = created.data.user.id;
  const begin = await admin.rpc("begin_login_challenge", {
    p_token_hash: tokenHash,
    p_email: email,
    p_purpose: "recovery",
  });
  assert(!begin.error && begin.data);
  const sent = await user.auth.resetPasswordForEmail(email);
  assert(!sent.error);
  let mail;
  for (let i = 0; i < 30; i++) {
    const data = await (
      await fetch(`http://127.0.0.1:54324/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`)
    ).json();
    if (data.messages?.[0]) {
      mail = await (
        await fetch(`http://127.0.0.1:54324/api/v1/message/${data.messages[0].ID}`)
      ).json();
      break;
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  assert(mail);
  const text = `${mail.Text ?? ""}\n${mail.HTML ?? ""}`,
    code = text.match(/\b(\d{6})\b/)?.[1];
  assert(code, "Recovery email contains six digit OTP");
  const reserved = await admin.rpc("reserve_login_challenge_attempt", {
    p_token_hash: tokenHash,
    p_email: email,
    p_purpose: "recovery",
  });
  assert(!reserved.error && reserved.data === 1);
  const verified = await user.auth.verifyOtp({ email, token: code, type: "recovery" });
  assert(
    !verified.error && verified.data.user.id === id && verified.data.session,
    "Recovery OTP verifies old account",
  );
  const claims = JSON.parse(
    Buffer.from(verified.data.session.access_token.split(".")[1], "base64url").toString(),
  );
  const consumed = await admin.rpc("consume_login_challenge", {
    p_token_hash: tokenHash,
    p_user_id: id,
    p_session_id: claims.session_id,
    p_purpose: "recovery",
  });
  assert(!consumed.error && consumed.data);
  const password = "QA!" + crypto.randomBytes(24).toString("hex");
  const updated = await admin.auth.admin.updateUserById(id, { password });
  assert(!updated.error);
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
  assert(!approved.error && approved.data);
  const refreshed = await user.auth.refreshSession({
    refresh_token: afterPassword.data.session.refresh_token,
  });
  assert(!refreshed.error && refreshed.data.session);
  const freshClaims = JSON.parse(
    Buffer.from(refreshed.data.session.access_token.split(".")[1], "base64url").toString(),
  );
  assert(
    freshClaims.role === "authenticated" &&
      freshClaims.sub === id &&
      freshClaims.session_id === passwordClaims.session_id,
  );
  const ownProfile = await user.from("user_profiles").select("id").eq("id", id).single();
  assert(!ownProfile.error && ownProfile.data.id === id);
  const freshUser = createClient(
      env.NEXT_PUBLIC_SUPABASE_URL,
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      opt,
    ),
    login = await freshUser.auth.signInWithPassword({ email, password });
  assert(!login.error && login.data.user.id === id);
  console.log(
    JSON.stringify(
      {
        recoveryEmailDelivered: true,
        sixDigitCodeAvailable: true,
        recoveryCodeVerified: true,
        flowType: "pkce",
        oldAccountIdPreserved: true,
        passwordSet: true,
        otpSessionSurvivedPasswordChange: sessionSurvived,
        freshPasswordSessionApprovedAndRefreshed: true,
        ownProfileAccessible: true,
        newPasswordWorks: true,
      },
      null,
      2,
    ),
  );
} finally {
  sql(`delete from private.login_challenges where token_hash=decode('${hash}','hex')`);
  if (id) {
    const d = await admin.auth.admin.deleteUser(id);
    assert(!d.error);
  }
}
