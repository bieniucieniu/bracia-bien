// One-time copy of the old photos from UploadThing to Vercel Blob.
// It never deletes anything from UploadThing and is safe to run again.
//
//   node --env-file=.env.local scripts/copy-uploadthing-to-blob.mjs
//
// Needs UPLOADTHING_SECRET and BLOB_READ_WRITE_TOKEN.
import { list, put } from "@vercel/blob"

const PREFIX = "gallery/"
const { UPLOADTHING_SECRET, BLOB_READ_WRITE_TOKEN } = process.env
if (!UPLOADTHING_SECRET || !BLOB_READ_WRITE_TOKEN) {
  console.error("Set UPLOADTHING_SECRET and BLOB_READ_WRITE_TOKEN first.")
  process.exit(1)
}

const utApi = process.env.UPLOADTHING_API_URL ?? "https://uploadthing.com"
const utFiles = process.env.UPLOADTHING_FILES_URL ?? "https://utfs.io"

async function listOld() {
  const files = []
  const limit = 500
  for (;;) {
    const res = await fetch(`${utApi}/api/listFiles`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-uploadthing-api-key": UPLOADTHING_SECRET,
        "x-uploadthing-version": "6.3.3",
        "x-uploadthing-be-adapter": "server-sdk",
      },
      body: JSON.stringify({ limit, offset: files.length }),
    })
    if (!res.ok) {
      throw new Error(`UploadThing list: ${res.status} ${await res.text()}`)
    }
    const page = (await res.json()).files
    files.push(...page)
    if (page.length < limit) return files
  }
}

async function listCopied() {
  const paths = new Set()
  let cursor
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 })
    page.blobs.forEach((b) => paths.add(b.pathname))
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor)
  return paths
}

const old = await listOld()
const copied = await listCopied()
console.log(`${old.length} files on UploadThing`)

let added = 0
let failed = 0
// The gallery shows the newest upload first, so copy in reverse, one by one,
// to keep today's order.
for (const { key, name } of old.reverse()) {
  const path = PREFIX + (key.includes("_") ? key : `${key}_${name ?? "photo"}`)
  if (copied.has(path)) continue
  try {
    const res = await fetch(`${utFiles}/f/${encodeURIComponent(key)}`)
    if (!res.ok) throw new Error(`download failed: ${res.status}`)
    await put(path, await res.blob(), {
      access: "public",
      contentType: res.headers.get("content-type") ?? undefined,
    })
    added++
    console.log(`copied ${key}`)
  } catch (e) {
    failed++
    console.error(`FAILED ${key}: ${e.message}`)
  }
}

console.log(
  `done: ${added} copied, ${old.length - added - failed} already there, ${failed} failed`,
)
if (failed) process.exit(1)
