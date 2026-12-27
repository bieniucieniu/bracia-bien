"use client"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { StoredImage } from "@/lib/images"

export default function Deleter({ images }: { images: StoredImage[] }) {
  const router = useRouter()
  const [toDelete, setToDelete] = useState<string[]>([])
  const [message, setMessage] = useState("")
  const [pending, setPending] = useState(false)

  function toggleDelete(key: string) {
    setToDelete((keys) =>
      keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key],
    )
  }

  async function submit() {
    if (!toDelete.length) return
    setPending(true)
    setMessage("")
    const res = await fetch("/api/images", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toDelete),
    }).catch(() => null)

    if (res?.ok) {
      setMessage("data deleted")
      setToDelete([])
      router.refresh()
    } else {
      const data = await res?.json().catch(() => null)
      setMessage(`Error: ${data?.error ?? "no answer from server"}`)
    }
    setPending(false)
  }

  return (
    <div>
      {message ? <p>{message}</p> : null}
      <Button disabled={pending} onClick={submit}>
        submit
      </Button>
      <ul className="flex flex-wrap gap-1 max-w-screen-lg w-full m-1">
        {images.map(({ key, src }) => (
          <li key={key}>
            <Button
              variant={toDelete.includes(key) ? "destructive" : "default"}
              onClick={() => toggleDelete(key)}
              className="h-auto p-1"
              disabled={pending}
            >
              <Image
                src={src}
                alt={key}
                height={800}
                width={1920}
                sizes="540px"
                className="w-auto h-[240px] object-contain rounded-sm shadow-sm"
              />
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}
