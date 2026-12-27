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
  const auth = await getAuth()

  if (!auth)
    return (
      <main
        style={{ scrollbarGutter: "stable" }}
        className="h-screen w-screen flex flex-col gap-10 items-center justify-center"
      >
        <AuthButton />
      </main>
    )

  const images = await listImages()

  return (
    <AdminContextProvider
      imagesData={images.map(({ key, src }) => ({ key, src }))}
    >
      <div className="fixed bottom-0 inset-x-0 bg-white z-50 flex justify-between items-center p-4 border-t shadow-inner">
        <span>
          zalogowany jako <mark className="px-1 rounded">{auth.name}</mark>
        </span>
        <AuthButton signed className="inline-block self-end" />
      </div>

      {children}
    </AdminContextProvider>
  )
}
