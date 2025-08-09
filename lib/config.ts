const config = {
    env: {
        databaseUrl: process.env.Database_Url!,
        authsecret: process.env.AUTH_SECRET!,
        resendapi: process.env.RESEND_API_KEY!,
        google_client_id: process.env.GOOGLE_CLIENT_ID!,
        google_client_secret: process.env.GOOGLE_CLIENT_SECRET!,
    }
}

export default config