import { del } from "@vercel/blob"
import { revalidatePath } from "next/cache"
import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { getAuth } from "@/lib/auth"
import { IMAGES_PREFIX } from "@/lib/images"

const deleteSchema = z.array(z.string().startsWith(IMAGES_PREFIX)).min(1)

/**
 * Deletes images. The body is a JSON array of image keys.
 * POST, because "next start" 13.4 answers 400 to DELETE requests with a body.
 */
export async function POST(req: NextRequest) {
  if (!(await getAuth(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const keys = deleteSchema.safeParse(await req.json().catch(() => null))
  if (!keys.success) {
    return NextResponse.json({ error: "Bad image list" }, { status: 400 })
  }

  try {
    await del(keys.data)
  } catch (error) {
    console.error("image delete failed", error)
    return NextResponse.json({ error: "Delete failed" }, { status: 500 })
  }

  revalidatePath("/gallery")
  return NextResponse.json({})
}
