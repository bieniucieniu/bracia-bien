import { getServerSession, type NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"

const allowed = ["bienmikolaj@gmail.com", "braciabien@gmail.com"]

const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      client: {
        token_endpoint_auth_method: "client_secret_post",
      },
    }),
  ],
}

export default authOptions

export async function getAuth() {
  const user = (await getServerSession(authOptions))?.user
  return user?.email && allowed.includes(user.email) ? user : undefined
}
