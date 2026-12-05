import { json, type FunctionContext } from "../../_lib/env"
import { getCookie, verifySessionToken } from "../../_lib/admin"
import { convexAdminMutation } from "../../_lib/convex"

// Admin moderation endpoint: deletes a comment row and its attached storage
// blob via the internal comments:remove mutation. Requires a valid
// admin_session cookie. The Convex deploy key is attached server-side.
export async function onRequestPost({ request, env }: FunctionContext): Promise<Response> {
  if (!(await verifySessionToken(env, getCookie(request, "admin_session")))) {
    return json({ error: "Unauthorised" }, 401)
  }

  const convexUrl = env.NEXT_PUBLIC_CONVEX_URL
  const adminKey = env.CONVEX_DEPLOY_KEY
  if (!convexUrl || !adminKey) {
    return json({ error: "Moderation is not configured" }, 503)
  }

  let commentId = ""
  try {
    const body = (await request.json()) as { commentId?: string }
    commentId = body.commentId ?? ""
  } catch {
    return json({ error: "Invalid request" }, 400)
  }

  if (!commentId) {
    return json({ error: "Missing commentId" }, 400)
  }

  try {
    const result = await convexAdminMutation<{ success: boolean; error?: string }>(
      convexUrl,
      "comments:remove",
      adminKey,
      { commentId },
    )
    if (!result.success) {
      return json({ error: result.error ?? "Failed to delete comment" }, 400)
    }
    return json({ success: true })
  } catch (error) {
    console.error("Comment deletion failed:", error)
    return json({ error: "Failed to delete comment" }, 502)
  }
}
