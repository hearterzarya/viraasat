import { withAuth } from "next-auth/middleware"

export default withAuth({
    callbacks: {
        authorized({ req, token }) {
            // `/admin` requires admin role
            if (req.nextUrl.pathname === "/admin/login") {
                return true
            }
            if (req.nextUrl.pathname.startsWith("/admin")) {
                return token?.role === "ADMIN"
            }
            return !!token
        },
    },
})

export const config = { matcher: ["/admin/:path*"] }
