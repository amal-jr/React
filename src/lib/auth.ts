import NextAuth, { NextAuthConfig } from "next-auth"

// Define configuration
const authConfig = {
    providers: [
        {
            id: "identity-server4",
            name: "IdentityServer4",
            type: "oauth", // Use "oauth" instead of "oidc" to avoid mandatory discovery
            clientId: "solve-web",
            clientSecret: "solve-web-secret",
            authorization: {
                url: "http://192.168.1.85/Account/Login",
                params: {
                    scope: "openid profile email offline_access",
                    response_type: "code",
                },
            },
            token: "http://192.168.1.85/connect/token",
            userinfo: "http://192.168.1.85/connect/userinfo",
            checks: ["pkce"], // Enable PKCE
            profile(profile) {
                return {
                    id: profile.sub,
                    name: profile.name,
                    email: profile.email,
                    image: null,
                }
            },
        },
    ],
    callbacks: {
        async jwt({ token, account }) {
            if (account) {
                token.accessToken = account.access_token
            }
            return token
        },
        async session({ session, token }) {
            // @ts-ignore
            session.accessToken = token.accessToken
            return session
        },
        async redirect({ url, baseUrl }) {
            // Always redirect to dashboard after sign in, unless a specific URL was requested
            return baseUrl + "/dashboard"
        }
    },
    pages: {
        signIn: "/api/auth/signin",
    },
    debug: true,
} satisfies NextAuthConfig

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig)
