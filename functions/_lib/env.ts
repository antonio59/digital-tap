export interface Env {
  ADMIN_PASSWORD?: string
  SESSION_SECRET?: string
  // Convex production deploy key. Admin auth for internal mutations
  // (comments:remove, tokens:issue). Never expose this to the client.
  CONVEX_DEPLOY_KEY?: string
  NEXT_PUBLIC_CONVEX_URL?: string
  RESEND_API_KEY?: string
  CONTACT_TO_EMAIL?: string
  CONTACT_FROM_EMAIL?: string
}

export interface FunctionContext {
  request: Request
  env: Env
}

export function json(data: unknown, status = 200, extraHeaders?: HeadersInit): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...extraHeaders },
  })
}
