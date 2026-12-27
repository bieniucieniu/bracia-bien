import { del, put } from "@vercel/blob"
import { revalidatePath } from "next/cache"
import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { getAuth } from "@/lib/auth"
import { IMAGE_TYPES, MAX_IMAGE_BYTES, MAX_IMAGE_MB } from "@/lib/imageRules"
import { IMAGES_PREFIX } from "@/lib/images"

const deleteSchema = z.array(z.string().startsWith(IMAGES_PREFIX)).min(1)

/** Uploads one image, sent as the "file" form field. */
export async function POST(req: NextRequest) {
  if (!(await getAuth())) {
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
    return NextResponse.json(
      { error: `Image is over ${MAX_IMAGE_MB} MB` },
      { status: 413 },
    )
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

/** Deletes images. The body is a JSON array of image keys. */
export async function DELETE(req: NextRequest) {
  if (!(await getAuth())) {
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
