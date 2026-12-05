import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, test } from "node:test"
import { remove, submit } from "../convex/comments"
import { eraseUser } from "../convex/lifecycle"
import { issue } from "../convex/tokens"
import { sha256Hex, createSessionToken } from "../functions/_lib/admin"
import { convexAdminMutation, convexMutation } from "../functions/_lib/convex"
import { onRequestPost as deleteComment } from "../functions/api/admin/comments"
import { onRequestPost as issueToken } from "../functions/api/voter-token"

const DEPLOY_KEY = "prod:tidy-weasel-450|deploy-key"
const CONVEX_URL = "https://tidy-weasel-450.convex.cloud"
const SESSION = "dedicated-session-secret"
const PASSWORD = "correct-horse"

type Registered = {
  isMutation?: boolean
  isInternal?: boolean
  isPublic?: boolean
  exportArgs: () => string
}

function registered(fn: object): Registered {
  return fn as Registered
}

function argNames(fn: object): string[] {
  const parsed = JSON.parse(registered(fn).exportArgs()) as { value?: Record<string, unknown> }
  return Object.keys(parsed.value ?? {})
}

type Call = { url: string; init: RequestInit }

async function withFetch<T>(response: unknown, run: (calls: Call[]) => Promise<T>): Promise<T> {
  const calls: Call[] = []
  const original = globalThis.fetch
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), init: init ?? {} })
    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  }) as typeof fetch
  try {
    return await run(calls)
  } finally {
    globalThis.fetch = original
  }
}

function parsedBody(init: RequestInit): {
  path: string
  format: string
  args: Record<string, unknown>[]
} {
  return JSON.parse(String(init.body))
}

describe("privileged Convex mutations", () => {
  test("remove, issue, and eraseUser are internal and take no secret argument", () => {
    for (const fn of [remove, issue, eraseUser]) {
      const meta = registered(fn)
      assert.equal(meta.isMutation, true)
      assert.equal(meta.isInternal, true)
      assert.notEqual(meta.isPublic, true)
    }

    assert.deepEqual(argNames(remove), ["commentId"])
    assert.deepEqual(argNames(issue), ["key"])
    assert.deepEqual(argNames(eraseUser), ["userId"])

    const submitMeta = registered(submit)
    assert.equal(submitMeta.isPublic, true)
    assert.notEqual(submitMeta.isInternal, true)

    for (const file of ["convex/comments.ts", "convex/lifecycle.ts", "convex/tokens.ts"]) {
      const source = readFileSync(join(process.cwd(), file), "utf8")
      assert.equal(source.includes("adminToken"), false, file)
      assert.equal(source.includes("issuerSecret"), false, file)
      assert.equal(source.includes("ADMIN_PASSWORD"), false, file)
      assert.equal(source.includes("TOKEN_ISSUER_SECRET"), false, file)
    }
  })

  test("admin mutations send the deploy key as Convex admin auth and not as an argument", async () => {
    await withFetch({ status: "success", value: { success: true, token: "jd7" } }, async (calls) => {
      const result = await convexAdminMutation<{ success: boolean; token: string }>(
        CONVEX_URL,
        "tokens:issue",
        DEPLOY_KEY,
        { key: "tok:abc" },
      )
      assert.deepEqual(result, { success: true, token: "jd7" })
      assert.equal(calls.length, 1)
      assert.equal(calls[0].url, `${CONVEX_URL}/api/mutation`)
      const headers = new Headers(calls[0].init.headers)
      assert.equal(headers.get("Authorization"), `Convex ${DEPLOY_KEY}`)
      const body = parsedBody(calls[0].init)
      assert.equal(body.path, "tokens:issue")
      assert.equal(body.format, "convex_encoded_json")
      assert.deepEqual(body.args, [{ key: "tok:abc" }])
      assert.equal(JSON.stringify(body).includes(DEPLOY_KEY), false)
      assert.equal(JSON.stringify(body).includes("issuerSecret"), false)
    })
  })

  test("public mutations do not send admin auth", async () => {
    await withFetch({ status: "success", value: { allowed: true } }, async (calls) => {
      await convexMutation(CONVEX_URL, "rateLimit:consume", { key: "contact:abc", limit: 5, windowMs: 1000 })
      const headers = new Headers(calls[0].init.headers)
      assert.equal(headers.get("Authorization"), null)
      const body = JSON.parse(String(calls[0].init.body))
      assert.equal(body.format, "json")
      assert.equal(body.path, "rateLimit:consume")
    })
  })

  test("admin mutation helper refuses an empty deploy key without calling Convex", async () => {
    await withFetch({ status: "success", value: {} }, async (calls) => {
      await assert.rejects(
        () => convexAdminMutation(CONVEX_URL, "tokens:issue", "", { key: "tok:abc" }),
        /deploy key/,
      )
      assert.equal(calls.length, 0)
    })
  })

  test("voter-token calls tokens:issue with the hashed IP and the deploy key", async () => {
    const ip = "203.0.113.9"
    const key = `tok:${await sha256Hex(ip)}`
    await withFetch({ status: "success", value: { success: true, token: "jd7token" } }, async (calls) => {
      const response = await issueToken({
        request: new Request("https://digitaltap.example/api/voter-token", {
          method: "POST",
          headers: { "CF-Connecting-IP": ip },
        }),
        env: { NEXT_PUBLIC_CONVEX_URL: CONVEX_URL, CONVEX_DEPLOY_KEY: DEPLOY_KEY },
      })
      assert.equal(response.status, 200)
      const payload = (await response.json()) as { success: boolean; token: string }
      assert.deepEqual(payload, { success: true, token: "jd7token" })
      const body = parsedBody(calls[0].init)
      assert.equal(body.path, "tokens:issue")
      assert.deepEqual(body.args, [{ key }])
      assert.equal(JSON.stringify(body).includes(ip), false)
      assert.equal(JSON.stringify(body).includes("issuerSecret"), false)
      assert.equal(new Headers(calls[0].init.headers).get("Authorization"), `Convex ${DEPLOY_KEY}`)
    })
  })

  test("voter-token fails closed when the deploy key is missing", async () => {
    await withFetch({ status: "success", value: {} }, async (calls) => {
      const response = await issueToken({
        request: new Request("https://digitaltap.example/api/voter-token", { method: "POST" }),
        env: { NEXT_PUBLIC_CONVEX_URL: CONVEX_URL, TOKEN_ISSUER_SECRET: "old-secret" } as never,
      })
      assert.equal(response.status, 503)
      assert.equal(calls.length, 0)
    })
  })

  test("comment deletion requires a session and does not send the admin password", async () => {
    const env = {
      ADMIN_PASSWORD: PASSWORD,
      SESSION_SECRET: SESSION,
      NEXT_PUBLIC_CONVEX_URL: CONVEX_URL,
      CONVEX_DEPLOY_KEY: DEPLOY_KEY,
    }
    const token = await createSessionToken(env)

    await withFetch({ status: "success", value: { success: true } }, async (calls) => {
      const denied = await deleteComment({
        request: new Request("https://digitaltap.example/api/admin/comments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ commentId: "jd7comment" }),
        }),
        env,
      })
      assert.equal(denied.status, 401)
      assert.equal(calls.length, 0)

      const ok = await deleteComment({
        request: new Request("https://digitaltap.example/api/admin/comments", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Cookie: `admin_session=${token}`,
          },
          body: JSON.stringify({ commentId: "jd7comment" }),
        }),
        env,
      })
      assert.equal(ok.status, 200)
      const body = parsedBody(calls[0].init)
      assert.equal(body.path, "comments:remove")
      assert.equal(body.format, "convex_encoded_json")
      assert.deepEqual(body.args, [{ commentId: "jd7comment" }])
      assert.equal(JSON.stringify(body).includes(PASSWORD), false)
      assert.equal(JSON.stringify(body).includes("adminToken"), false)
      assert.equal(new Headers(calls[0].init.headers).get("Authorization"), `Convex ${DEPLOY_KEY}`)
    })
  })

  test("comment deletion fails closed without a deploy key", async () => {
    const env = {
      ADMIN_PASSWORD: PASSWORD,
      SESSION_SECRET: SESSION,
      NEXT_PUBLIC_CONVEX_URL: CONVEX_URL,
    }
    const token = await createSessionToken(env)
    await withFetch({ status: "success", value: {} }, async (calls) => {
      const response = await deleteComment({
        request: new Request("https://digitaltap.example/api/admin/comments", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Cookie: `admin_session=${token}`,
          },
          body: JSON.stringify({ commentId: "jd7comment" }),
        }),
        env,
      })
      assert.equal(response.status, 503)
      assert.equal(calls.length, 0)
    })
  })
})
