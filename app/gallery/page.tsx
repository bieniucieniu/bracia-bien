import PhotoGalery from "@/components/HomePage/PhotoGallery"
import { AnimateContentMain } from "@/components/MainLayout/Animation"
import { listImages } from "@/lib/images"

// Listing images is limited on the free Vercel Blob plan, so this page is
// cached. Uploads and deletes refresh it right away (see app/api/images).
export const revalidate = 86400

export default async function Gallery() {
  const data = await listImages()

  return (
    <AnimateContentMain>
      <div className="mt-[124px]">
        {data.length > 0 ? (
          <PhotoGalery
            data={data}
            className="h-[calc(100vh_-_32px)] w-[calc(100vw_-_32px)]"
          />
        ) : (
          <h2 className="mx-auto w-fit">brak zdjęć</h2>
        )}
      </div>
    </AnimateContentMain>
  )
}
