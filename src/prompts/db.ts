import Dexie, { type Table } from 'dexie'
import type {
  CategoryId,
  InstalledPackage,
  StoredPrompt,
} from './schema'

export interface SessionSnapshot {
  id: string
  updatedAt: number
  payload: string
}

export interface AppMeta {
  key: string
  value: string
}

export class PromptRouletteDB extends Dexie {
  packages!: Table<InstalledPackage, string>
  prompts!: Table<StoredPrompt, string>
  sessions!: Table<SessionSnapshot, string>
  meta!: Table<AppMeta, string>

  constructor() {
    super('prompt-roulette')
    this.version(1).stores({
      packages: 'id, enabled, pricingTier, installedAt',
      prompts: 'id, packageId, category, enabled, [packageId+category]',
      sessions: 'id, updatedAt',
      meta: 'key',
    })
  }
}

export const db = new PromptRouletteDB()

export async function getMeta(key: string): Promise<string | undefined> {
  const row = await db.meta.get(key)
  return row?.value
}

export async function setMeta(key: string, value: string): Promise<void> {
  await db.meta.put({ key, value })
}

export async function clearAllPromptsForPackage(packageId: string): Promise<void> {
  await db.prompts.where('packageId').equals(packageId).delete()
}

export type { CategoryId }
