import { AdminContextProvider } from "@/components/Admin/AdminContext"
import AuthButton from "@/components/Auth"
import { getAuth } from "@/lib/auth"
import { listImages } from "@/lib/images"

// always show the current images to admins
export const revalidate = 0

export const metadata = {
  title: "admin page",
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getAuth()

  if (!user)
    return (
      <main className="flex min-h-[80svh] items-center justify-center">
        <AuthButton />
      </main>
    )

  const images = await listImages()

  return (
    <AdminContextProvider
      imagesData={images.map(({ key, src }) => ({ key, src }))}
    >
      {children}
      <footer className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between border-t bg-background p-4">
        <span>
          zalogowany jako <mark className="rounded-sm px-1">{user.name}</mark>
        </span>
        <AuthButton signed />
      </footer>
    </AdminContextProvider>
  )
}
