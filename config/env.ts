import fs from 'fs'
import path from 'path'

type EnvMap = { [k: string]: string }

function parseEnv(content: string): EnvMap {
  const out: EnvMap = {}
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const idx = trimmed.indexOf('=')
    if (idx === -1) continue
    const key = trimmed.slice(0, idx).trim()
    let val = trimmed.slice(idx + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    out[key] = val
  }
  return out
}

function loadEnvFile(envName?: string): EnvMap {
  const name = envName || (process.env.NODE_ENV as string) || (process.env.ENV as string) || 'qa'
  const filePath = path.resolve(__dirname, `${name}.env`)
  if (!fs.existsSync(filePath)) return {}
  const content = fs.readFileSync(filePath, { encoding: 'utf8' })
  return parseEnv(content)
}

const fileEnv = loadEnvFile()
const ENV: EnvMap = { ...(process.env as any), ...fileEnv }

export default ENV

export function get(key: string, fallback?: string) {
  return ENV[key] ?? fallback
}
