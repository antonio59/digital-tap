import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { createSessionToken, verifyAdminPassword, verifySessionToken } from "../functions/_lib/admin"
import { onRequestPost as login } from "../functions/api/admin/login"

const PASSWORD = "correct-horse"
const SESSION = "dedicated-session-secret"

describe("admin session secret", () => {
  test("createSessionToken rejects a missing SESSION_SECRET even when ADMIN_PASSWORD is set", async () => {
    await assert.rejects(
      () => createSessionToken({ ADMIN_PASSWORD: PASSWORD }),
      /SESSION_SECRET is not configured/,
    )
  })

  test("a cookie signed with SESSION_SECRET does not verify via the ADMIN_PASSWORD fallback", async () => {
    const env = { ADMIN_PASSWORD: PASSWORD, SESSION_SECRET: SESSION }
    const token = await createSessionToken(env)

    assert.equal(await verifySessionToken(env, token), true)
    assert.equal(await verifySessionToken({ ...env, SESSION_SECRET: "other-secret" }, token), false)
    // The old fallback would treat ADMIN_PASSWORD as the HMAC key.
    assert.equal(await verifySessionToken({ ADMIN_PASSWORD: SESSION }, token), false)
    assert.equal(await verifySessionToken({ ADMIN_PASSWORD: PASSWORD }, token), false)
  })

  test("password check still accepts only the configured password", async () => {
    const env = { ADMIN_PASSWORD: PASSWORD, SESSION_SECRET: SESSION }
    assert.equal(await verifyAdminPassword(env, PASSWORD), true)
    assert.equal(await verifyAdminPassword(env, "wrong"), false)
    assert.equal(await verifyAdminPassword(env, undefined), false)
  })

  test("login fails closed with 500 when SESSION_SECRET is missing and does not set a cookie", async () => {
    for (const password of [PASSWORD, "wrong", ""]) {
      const response = await login({
        request: new Request("https://digitaltap.example/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
        }),
        env: { ADMIN_PASSWORD: PASSWORD },
      })
      assert.equal(response.status, 500)
      assert.equal(response.headers.get("Set-Cookie"), null)
      const body = (await response.json()) as { error?: string }
      assert.equal(body.error, "SESSION_SECRET is not configured")
    }
  })

  test("login issues a session only when the password matches and SESSION_SECRET is set", async () => {
    const env = { ADMIN_PASSWORD: PASSWORD, SESSION_SECRET: SESSION }
    const denied = await login({
      request: new Request("https://digitaltap.example/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: "wrong" }),
      }),
      env,
    })
    assert.equal(denied.status, 401)
    assert.equal(denied.headers.get("Set-Cookie"), null)

    const ok = await login({
      request: new Request("https://digitaltap.example/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: PASSWORD }),
      }),
      env,
    })
    assert.equal(ok.status, 200)
    const cookie = ok.headers.get("Set-Cookie")
    assert.ok(cookie)
    assert.match(cookie, /^admin_session=[^;]+/)
    assert.match(cookie, /HttpOnly/)
    const token = cookie.slice("admin_session=".length, cookie.indexOf(";"))
    assert.equal(await verifySessionToken(env, token), true)
    assert.equal(await verifySessionToken({ ADMIN_PASSWORD: PASSWORD }, token), false)
  })

  test("login reports that admin is not configured when ADMIN_PASSWORD is missing", async () => {
    const response = await login({
      request: new Request("https://digitaltap.example/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: PASSWORD }),
      }),
      env: { SESSION_SECRET: SESSION },
    })
    assert.equal(response.status, 503)
  })
})
