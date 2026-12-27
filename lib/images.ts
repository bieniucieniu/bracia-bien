import { list } from "@vercel/blob"

export const IMAGES_PREFIX = "gallery/"

export type StoredImage = { key: string; src: string; name: string }

/** "gallery/<id>_my_photo.jpg" -> "my_photo" */
function toName(pathname: string) {
  return pathname
    .slice(IMAGES_PREFIX.length)
    .replace(/^[^_]*_/, "")
    .replace(/\.[^.]+$/, "")
}

/**
 * Newest first. Every call uses Vercel Blob "advanced operations", which are
 * limited on the free plan, so only call it from cached or admin-only pages.
 */
export async function listImages(): Promise<StoredImage[]> {
  const blobs = []
  let cursor: string | undefined
  do {
    const page = await list({ prefix: IMAGES_PREFIX, cursor })
    blobs.push(...page.blobs)
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor)

  return blobs
    .sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt))
    .map((e) => ({
      key: e.pathname,
      src: e.url,
      name: toName(e.pathname),
    }))
}
