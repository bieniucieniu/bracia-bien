import { put } from "@vercel/blob"
import { revalidatePath } from "next/cache"
import { NextResponse, type NextRequest } from "next/server"
import { getAuth } from "@/lib/auth"
import { IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/lib/imageRules"
import { IMAGES_PREFIX } from "@/lib/images"

/** Uploads one image, sent as the "file" form field. */
export async function POST(req: NextRequest) {
  if (!(await getAuth(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const file = (await req.formData().catch(() => null))?.get("file")
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "No file" }, { status: 400 })
  }
  if (!IMAGE_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Not an image" }, { status: 415 })
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json({ error: "Image is over 1 MB" }, { status: 413 })
  }

  const name = file.name.replace(/[/\\?#%]/g, "-")
  try {
    await put(`${IMAGES_PREFIX}${crypto.randomUUID()}_${name}`, file, {
      access: "public",
      contentType: file.type,
    })
  } catch (error) {
    console.error("image upload failed", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }

  revalidatePath("/gallery")
  return NextResponse.json({})
}
