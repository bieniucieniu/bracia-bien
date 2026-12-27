"use client"
import Image from "next/image"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Slider from "@/components/Slider"

const shops: {
  name: string
  image: string
  href: string
  address: string
  note?: string
}[] = [
  {
    name: "Zlote Centrum",
    image: "zlote_centrum",
    href: "https://maps.app.goo.gl/tJY4N583AFMifp6d8",
    address: "Polna 14, 62-800 Kalisz,",
    note: "na przeciwko społem",
  },
  {
    name: "Pod Zegarem",
    image: "pod_zegarem",
    href: "https://maps.app.goo.gl/K3Uq9qp7jxPyci946",
    address: "Górnośląska 76A, 62-800 Kalisz,",
    note: "na parterze",
  },
  {
    name: "Mini Park",
    image: "mini_park",
    href: "https://maps.app.goo.gl/Yb8K3F7PQCyH3ivB9",
    address: "Prymasa Stefana Wyszyńskiego 42a, 62-800 Kalisz",
  },
]

function ShopCard({
  name,
  image,
  href,
  address,
  note,
}: (typeof shops)[number]) {
  return (
    <Card className="h-full overflow-hidden pt-0">
      <Image
        src={`/${image}.jpg`}
        width={900}
        height={600}
        sizes="300px"
        alt={image}
        className="pointer-events-none w-full"
      />
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>
          <a href={href} target="_blank" className="hover:underline">
            {address}
          </a>
          {note ? (
            <>
              <br />
              {note}
            </>
          ) : null}
        </CardDescription>
      </CardHeader>
    </Card>
  )
}

export default function ShopesBanner() {
  return (
    <Slider
      className="h-full"
      renderer={(i) => <ShopCard {...shops[i]} />}
      length={shops.length}
    />
  )
}
