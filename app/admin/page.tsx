import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Uploader from "@/components/Admin/Uploader"
import Deleter from "@/components/Admin/Deleter"
import { getAuth } from "@/lib/auth"
import { listImages } from "@/lib/images"

export default async function Admin() {
  // the layout shows the sign-in button; this keeps signed-out visitors from
  // spending Blob operations
  if (!(await getAuth())) return null
  const images = await listImages()

  return (
    <main className="px-10 pt-8 pb-24 flex flex-col justify-center items-center gap-4">
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Uploader</CardTitle>
        </CardHeader>
        <CardContent>
          <Uploader />
        </CardContent>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Deleter</CardTitle>
        </CardHeader>
        <CardContent>
          <Deleter images={images} />
        </CardContent>
      </Card>
    </main>
  )
}
