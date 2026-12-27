import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { StoredImage } from "@/lib/images"
import Image from "next/image"

export default function PhotoGalery({ data }: { data: StoredImage[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>galeria produktów</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-row w-full justify-around gap-3 flex-wrap">
          {data.map(({ key, src, name }) => (
            <Image
              key={key}
              src={src}
              alt={name}
              height={800}
              width={1920}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="w-full h-auto lg:w-auto lg:h-[240px] xl:h-[300px] object-contain rounded-xl shadow-sm"
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
