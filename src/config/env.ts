import 'dotenv/config'

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required env var: ${name}`)
  }
  return value
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3000),
  db: {
    host: requireEnv('DB_HOST'),
    port: Number(process.env.DB_PORT) || 5432,
    name: requireEnv('DB_NAME'),
    password: requireEnv('DB_PASSWORD'),
    username: requireEnv('DB_USERNAME'),
  }
}
