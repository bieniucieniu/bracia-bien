import Link from "next/link"
import Image from "next/image"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons"
import { ModeToggle } from "@/components/ui/theme-mode-toggle"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const pages = [
  { title: "o nas", href: "/#about" },
  { title: "informacje", href: "/info" },
  { title: "galeria produktów", href: "/gallery" },
]

const socials = [
  {
    title: "Instagram",
    href: "https://www.instagram.com/braciabien/",
    Icon: InstagramIcon,
  },
  {
    title: "Facebook",
    href: "https://www.facebook.com/BraciaBien/",
    Icon: FacebookIcon,
  },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 min-h-(--nav-height) flex flex-wrap-reverse bg-background p-1 drop-shadow-xs md:grid md:grid-cols-3">
      <NavigationMenu viewport={false} className="m-auto p-1 md:col-start-2">
        <NavigationMenuList className="flex-wrap sm:flex-nowrap">
          {pages.map(({ title, href }) => (
            <NavigationMenuItem key={href}>
              <NavigationMenuLink
                asChild
                className="h-9 w-max justify-center rounded-md px-2 text-base min-[380px]:px-3 sm:px-4 font-medium"
              >
                <Link href={href}>{title}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <div className="flex w-full items-center justify-between md:mr-4 md:w-auto md:justify-end">
        <Link href="/" className="md:hidden">
          <Image
            src="/logo.png"
            priority
            className="h-8 w-auto opacity-60 transition-opacity select-none hover:opacity-100"
            alt="logo"
            width={638}
            height={189}
          />
        </Link>
        <div className="flex items-center gap-x-1.5">
          {socials.map(({ title, href, Icon }) => (
            <Button key={href} variant="outline" size="icon" asChild>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={title}
              >
                <Icon className="size-[25px] opacity-50 transition-opacity hover:opacity-80" />
              </a>
            </Button>
          ))}
          <Separator orientation="vertical" className="h-8!" />
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
