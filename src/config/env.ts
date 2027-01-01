import "dotenv/config"

const db_url = process.env.DATABASE_URL

if (!db_url) {
	throw new Error("Database connection refused .env")
}

export const env = {
	db_url,
	port: Number(process.env.PORT ?? 9000),
}
