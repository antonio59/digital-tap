interface ConvexQueryResponse<T> {
  status: string
  value?: T
  errorMessage?: string
}

export interface ConvexComment {
  id: string
  name: string
  comment: string
  created_at: string
}

export async function convexQuery<T>(
  convexUrl: string,
  path: string,
  args: Record<string, unknown> = {},
): Promise<T> {
  const response = await fetch(`${convexUrl}/api/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path, args, format: "json" }),
  })

  if (!response.ok) {
    throw new Error(`Convex query ${path} failed: ${response.status}`)
  }

  const body = (await response.json()) as ConvexQueryResponse<T>
  if (body.status !== "success") {
    throw new Error(`Convex query ${path} failed: ${body.errorMessage ?? body.status}`)
  }
  return body.value as T
}

export async function convexMutation<T>(
  convexUrl: string,
  path: string,
  args: Record<string, unknown> = {},
): Promise<T> {
  const response = await fetch(`${convexUrl}/api/mutation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path, args, format: "json" }),
  })

  if (!response.ok) {
    throw new Error(`Convex mutation ${path} failed: ${response.status}`)
  }

  const body = (await response.json()) as ConvexQueryResponse<T>
  if (body.status !== "success") {
    throw new Error(`Convex mutation ${path} failed: ${body.errorMessage ?? body.status}`)
  }
  return body.value as T
}

// Calls an internalMutation. Same request ConvexHttpClient.setAdminAuth sends:
// `Authorization: Convex <deploy key>` plus convex-encoded JSON arguments.
// Plain JSON values encode as themselves, which is all these callers pass.
// The deploy key stays in the header and is never a function argument.
export async function convexAdminMutation<T>(
  convexUrl: string,
  path: string,
  adminKey: string,
  args: Record<string, string | number | boolean | null> = {},
): Promise<T> {
  if (!adminKey) {
    throw new Error(`Convex admin mutation ${path} requires a deploy key`)
  }

  const response = await fetch(`${convexUrl}/api/mutation`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Convex ${adminKey}`,
    },
    body: JSON.stringify({
      path,
      format: "convex_encoded_json",
      args: [args],
    }),
  })

  if (!response.ok) {
    throw new Error(`Convex admin mutation ${path} failed: ${response.status}`)
  }

  const body = (await response.json()) as ConvexQueryResponse<T>
  if (body.status !== "success") {
    throw new Error(`Convex admin mutation ${path} failed: ${body.errorMessage ?? body.status}`)
  }
  return body.value as T
}
