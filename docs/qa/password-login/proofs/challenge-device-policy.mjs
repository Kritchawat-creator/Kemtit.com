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
assert(
  ["localhost", "127.0.0.1", "[::1]"].includes(new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname),
);
const options = { auth: { persistSession: false, autoRefreshToken: false } };
const client = (key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY) =>
  createClient(env.NEXT_PUBLIC_SUPABASE_URL, key, options);
const admin = client(env.SUPABASE_SERVICE_ROLE_KEY);
const users = [],
  hashes = [],
  results = [];
const freshPassword = () => `Aa1!${crypto.randomBytes(24).toString("hex")}`;
const hash = () => {
  const h = crypto.createHash("sha256").update(crypto.randomBytes(32)).digest("hex");
  hashes.push(h);
  return h;
};
const bytea = (h) => `\\x${h}`;
const decode = (jwt) => JSON.parse(Buffer.from(jwt.split(".")[1], "base64url").toString());
const check = (name, value) => {
  assert(value, name);
  results.push({ name, passed: true });
};
const rpc = async (name, args) => {
  const r = await admin.rpc(name, args);
  assert(!r.error, `${name} returned an error`);
  return r.data;
};
const sql = (statement) =>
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
      "-v",
      "ON_ERROR_STOP=1",
      "-c",
      statement,
    ],
    { stdio: ["ignore", "pipe", "pipe"] },
  );
const create = async () => {
  const email = `login-policy-${crypto.randomUUID()}@kemtit.test`,
    password = freshPassword();
  const r = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  assert(!r.error && r.data.user);
  const u = { id: r.data.user.id, email, password };
  users.push(u);
  return u;
};
const signIn = async (u) => {
  const c = client();
  const r = await c.auth.signInWithPassword({ email: u.email, password: u.password });
  assert(!r.error && r.data.session);
  return { c, claims: decode(r.data.session.access_token) };
};
try {
  const owner = await create(),
    other = await create();
  const first = await signIn(owner),
    otherSession = await signIn(other),
    device = hash();
  const approveArgs = {
    p_user_id: owner.id,
    p_session_id: first.claims.session_id,
    p_device_token_hash: bytea(device),
  };
  check(
    "verified session registers hash-only device",
    await rpc("approve_login_session", approveArgs),
  );
  const fresh = await signIn(owner);
  check(
    "fresh password grant remains pending despite existing device record",
    fresh.claims.role === "kemtit_pending",
  );
  const trusted = {
    p_user_id: owner.id,
    p_session_id: fresh.claims.session_id,
    p_device_token_hash: bytea(device),
  };
  check(
    "copied device credential cannot approve another account",
    !(await rpc("approve_trusted_device_session", {
      ...trusted,
      p_user_id: other.id,
      p_session_id: otherSession.claims.session_id,
    })),
  );
  check(
    "trusted device rejects mismatched session owner",
    !(await rpc("approve_trusted_device_session", {
      ...trusted,
      p_session_id: otherSession.claims.session_id,
    })),
  );
  check(
    "matching unexpired trusted device approves session",
    await rpc("approve_trusted_device_session", trusted),
  );
  const refreshed = await fresh.c.auth.refreshSession();
  check(
    "trusted approval refresh restores real subject",
    !refreshed.error && decode(refreshed.data.session.access_token).sub === owner.id,
  );
  sql(
    `UPDATE private.trusted_login_devices SET expires_at=clock_timestamp()-interval '1 second' WHERE token_hash=decode('${device}','hex')`,
  );
  const next = await signIn(owner),
    nextTrusted = { ...trusted, p_session_id: next.claims.session_id };
  check("expired device rejected", !(await rpc("approve_trusted_device_session", nextTrusted)));
  sql(
    `UPDATE private.trusted_login_devices SET expires_at=clock_timestamp()+interval '1 day',revoked_at=clock_timestamp() WHERE token_hash=decode('${device}','hex')`,
  );
  check("revoked device rejected", !(await rpc("approve_trusted_device_session", nextTrusted)));
  sql(
    `UPDATE private.trusted_login_devices SET revoked_at=NULL WHERE token_hash=decode('${device}','hex')`,
  );
  owner.password = freshPassword();
  check(
    "synthetic password update succeeds",
    !(await admin.auth.admin.updateUserById(owner.id, { password: owner.password })).error,
  );
  const afterPassword = await signIn(owner);
  check(
    "password change invalidates old trusted device",
    !(await rpc("approve_trusted_device_session", {
      ...trusted,
      p_session_id: afterPassword.claims.session_id,
    })),
  );

  const challenge = hash();
  const begin = {
    p_token_hash: bytea(challenge),
    p_email: owner.email,
    p_purpose: "login",
    p_user_id: owner.id,
    p_preauth_session_id: afterPassword.claims.session_id,
  };
  check(
    "challenge rejects email and owner mismatch",
    !(await rpc("begin_login_challenge", { ...begin, p_email: other.email })),
  );
  check(
    "challenge rejects null purpose",
    !(await rpc("begin_login_challenge", { ...begin, p_purpose: null })),
  );
  check("valid password session can begin challenge", await rpc("begin_login_challenge", begin));
  check(
    "attempt reservation rejects tampered email",
    (await rpc("reserve_login_challenge_attempt", {
      p_token_hash: bytea(challenge),
      p_email: other.email,
      p_purpose: "login",
    })) === 0,
  );
  check(
    "attempt reservation rejects tampered purpose",
    (await rpc("reserve_login_challenge_attempt", {
      p_token_hash: bytea(challenge),
      p_email: owner.email,
      p_purpose: "recovery",
    })) === 0,
  );
  check(
    "new challenge cannot bypass server email cooldown",
    !(await rpc("begin_login_challenge", { ...begin, p_token_hash: bytea(hash()) })),
  );
  const reservations = await Promise.all(
    Array.from({ length: 8 }, () =>
      rpc("reserve_login_challenge_attempt", {
        p_token_hash: bytea(challenge),
        p_email: owner.email,
        p_purpose: "login",
      }),
    ),
  );
  check(
    "concurrent attempts capped atomically at five",
    JSON.stringify(reservations.sort((a, b) => a - b)) === "[0,0,0,1,2,3,4,5]",
  );
  const consume = {
    p_token_hash: bytea(challenge),
    p_user_id: owner.id,
    p_session_id: afterPassword.claims.session_id,
    p_purpose: "login",
  };
  sql(
    `UPDATE private.login_challenges SET expires_at=clock_timestamp()-interval '1 second' WHERE token_hash=decode('${challenge}','hex')`,
  );
  check("expired challenge cannot be consumed", !(await rpc("consume_login_challenge", consume)));
  check(
    "expired challenge cannot resend",
    !(await rpc("reserve_login_challenge_resend", {
      p_token_hash: bytea(challenge),
      p_email: owner.email,
      p_purpose: "login",
    })),
  );

  const valid = hash(),
    validArgs = { ...begin, p_token_hash: bytea(valid) };
  check("new challenge replaces expired challenge", await rpc("begin_login_challenge", validArgs));
  check(
    "first reserved attempt is one",
    (await rpc("reserve_login_challenge_attempt", {
      p_token_hash: bytea(valid),
      p_email: owner.email,
      p_purpose: "login",
    })) === 1,
  );
  check(
    "immediate resend rejected",
    !(await rpc("reserve_login_challenge_resend", {
      p_token_hash: bytea(valid),
      p_email: owner.email,
      p_purpose: "login",
    })),
  );
  sql(
    `UPDATE private.login_challenges SET last_sent_at=clock_timestamp()-interval '61 seconds' WHERE token_hash=decode('${valid}','hex')`,
  );
  check(
    "resend reservation rejects tampered email",
    !(await rpc("reserve_login_challenge_resend", {
      p_token_hash: bytea(valid),
      p_email: other.email,
      p_purpose: "login",
    })),
  );
  check(
    "resend reservation rejects tampered purpose",
    !(await rpc("reserve_login_challenge_resend", {
      p_token_hash: bytea(valid),
      p_email: owner.email,
      p_purpose: "recovery",
    })),
  );
  check(
    "resend after server cooldown accepted",
    await rpc("reserve_login_challenge_resend", {
      p_token_hash: bytea(valid),
      p_email: owner.email,
      p_purpose: "login",
    }),
  );
  check(
    "second immediate resend rejected",
    !(await rpc("reserve_login_challenge_resend", {
      p_token_hash: bytea(valid),
      p_email: owner.email,
      p_purpose: "login",
    })),
  );
  const validConsume = { ...consume, p_token_hash: bytea(valid) };
  check(
    "challenge cannot be reused for recovery purpose",
    !(await rpc("consume_login_challenge", { ...validConsume, p_purpose: "recovery" })),
  );
  check(
    "cross-user challenge rejected",
    !(await rpc("consume_login_challenge", {
      ...validConsume,
      p_user_id: other.id,
      p_session_id: otherSession.claims.session_id,
    })),
  );
  check(
    "cross-user session rejected",
    !(await rpc("consume_login_challenge", {
      ...validConsume,
      p_session_id: otherSession.claims.session_id,
    })),
  );
  const consumed = await Promise.all([
    rpc("consume_login_challenge", validConsume),
    rpc("consume_login_challenge", validConsume),
  ]);
  check("concurrent consume succeeds exactly once", consumed.filter(Boolean).length === 1);
  check(
    "consumed challenge cannot be replayed",
    !(await rpc("consume_login_challenge", validConsume)),
  );
  check(
    "consumed challenge cannot reserve attempt",
    (await rpc("reserve_login_challenge_attempt", {
      p_token_hash: bytea(valid),
      p_email: owner.email,
      p_purpose: "login",
    })) === 0,
  );
  check(
    "consumed challenge cannot resend",
    !(await rpc("reserve_login_challenge_resend", {
      p_token_hash: bytea(valid),
      p_email: owner.email,
      p_purpose: "login",
    })),
  );

  const recovery = hash();
  check(
    "recovery challenge supports existing email without exposing identity",
    await rpc("begin_login_challenge", {
      p_token_hash: bytea(recovery),
      p_email: owner.email,
      p_purpose: "recovery",
    }),
  );
  await rpc("reserve_login_challenge_attempt", {
    p_token_hash: bytea(recovery),
    p_email: owner.email,
    p_purpose: "recovery",
  });
  const recoveryConsume = {
    p_token_hash: bytea(recovery),
    p_user_id: other.id,
    p_session_id: otherSession.claims.session_id,
    p_purpose: "recovery",
  };
  check(
    "recovery without initial user id still rejects another email owner",
    !(await rpc("consume_login_challenge", recoveryConsume)),
  );
  check(
    "recovery consumes only correct email and session owner",
    await rpc("consume_login_challenge", {
      ...recoveryConsume,
      p_user_id: owner.id,
      p_session_id: afterPassword.claims.session_id,
    }),
  );
  const existingSignup = hash();
  await rpc("begin_login_challenge", {
    p_token_hash: bytea(existingSignup),
    p_email: owner.email,
    p_purpose: "signup",
  });
  await rpc("reserve_login_challenge_attempt", {
    p_token_hash: bytea(existingSignup),
    p_email: owner.email,
    p_purpose: "signup",
  });
  check(
    "signup cannot overwrite an existing password",
    !(await rpc("consume_login_challenge", {
      p_token_hash: bytea(existingSignup),
      p_user_id: owner.id,
      p_session_id: afterPassword.claims.session_id,
      p_purpose: "signup",
    })),
  );
  process.stdout.write(JSON.stringify({ passed: results.length, results }, null, 2) + "\n");
} finally {
  if (hashes.length)
    sql(
      `DELETE FROM private.login_challenges WHERE token_hash IN (${hashes.map((h) => `decode('${h}','hex')`).join(",")})`,
    );
  for (const u of users.reverse()) {
    const r = await admin.auth.admin.deleteUser(u.id);
    assert(!r.error, "Synthetic account cleanup");
  }
}
