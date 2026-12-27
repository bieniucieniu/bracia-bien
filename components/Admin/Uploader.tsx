"use client"

import { useRouter } from "next/navigation"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  MAX_IMAGE_COUNT,
  MAX_IMAGE_MB,
} from "@/lib/imageRules"

const PARALLEL_UPLOADS = 4

async function uploadImage(file: File) {
  if (file.size > MAX_IMAGE_BYTES)
    throw new Error(`Image is over ${MAX_IMAGE_MB} MB`)
  const body = new FormData()
  body.append("file", file)
  const res = await fetch("/api/images", { method: "POST", body })
  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new Error(data?.error ?? `Server error ${res.status}`)
  }
}

export default function Uploader() {
  const router = useRouter()
  const input = useRef<HTMLInputElement>(null)
  const [progress, setProgress] = useState<string>("")

  async function submit(files: File[]) {
    if (!files.length) return
    if (files.length > MAX_IMAGE_COUNT) {
      alert(`ERROR! Max ${MAX_IMAGE_COUNT} images at once`)
      return
    }

    const queue = [...files]
    const errors: string[] = []
    let done = 0
    setProgress(`0 / ${files.length}`)

    async function worker() {
      for (let file = queue.shift(); file; file = queue.shift()) {
        try {
          await uploadImage(file)
        } catch (e) {
          errors.push(`${file.name}: ${e instanceof Error ? e.message : e}`)
        }
        done++
        setProgress(`${done} / ${files.length}`)
      }
    }
    await Promise.all(Array.from({ length: PARALLEL_UPLOADS }, worker))

    setProgress("")
    if (errors.length) alert(`ERROR!\n${errors.join("\n")}`)
    if (errors.length < files.length) router.refresh()
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <input
        ref={input}
        type="file"
        multiple
        accept={IMAGE_TYPES.join(",")}
        className="hidden"
        aria-label="images to upload"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? [])
          e.target.value = ""
          submit(files)
        }}
      />
      <Button disabled={!!progress} onClick={() => input.current?.click()}>
        {progress ? `uploading ${progress}` : "choose images"}
      </Button>
      <p className="text-sm text-muted-foreground">
        max {MAX_IMAGE_MB} MB each, up to {MAX_IMAGE_COUNT} at once
      </p>
    </div>
  )
}
