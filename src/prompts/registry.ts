import type { CategoryId, InstalledPackage, PromptDefinition, PromptPackageManifest, StoredPrompt } from './schema'
import { ALL_CATEGORIES } from './schema'
import { db, clearAllPromptsForPackage, getMeta, setMeta } from './db'
import { CORE_PACKAGE, CORE_PROMPTS } from '../data/packages/core/prompts'

const SEEDED_KEY = 'coreSeeded'

export async function ensureCorePackageSeeded(): Promise<void> {
  const seeded = await getMeta(SEEDED_KEY)
  const existing = await db.packages.get(CORE_PACKAGE.id)
  if (seeded === CORE_PACKAGE.version && existing) {
    return
  }
  await installPackage(CORE_PACKAGE, CORE_PROMPTS, { enabled: true })
  await setMeta(SEEDED_KEY, CORE_PACKAGE.version)
}

export async function installPackage(
  manifest: PromptPackageManifest,
  prompts: PromptDefinition[],
  options: { enabled?: boolean } = {},
): Promise<InstalledPackage> {
  const enabled = options.enabled ?? manifest.pricingTier === 'free'
  const record: InstalledPackage = {
    ...manifest,
    promptCount: prompts.length,
    enabled,
    installedAt: Date.now(),
    enabledCategories: [...manifest.categories],
  }

  await db.transaction('rw', db.packages, db.prompts, async () => {
    await clearAllPromptsForPackage(manifest.id)
    await db.packages.put(record)
    const stored: StoredPrompt[] = prompts.map((p) => ({
      ...p,
      packageId: manifest.id,
      enabled: true,
    }))
    await db.prompts.bulkPut(stored)
  })

  return record
}

export async function listPackages(): Promise<InstalledPackage[]> {
  return db.packages.orderBy('installedAt').toArray()
}

export async function setPackageEnabled(packageId: string, enabled: boolean): Promise<void> {
  await db.packages.update(packageId, { enabled })
}

export async function setPackageCategories(
  packageId: string,
  enabledCategories: CategoryId[],
): Promise<void> {
  const unique = Array.from(new Set(enabledCategories))
  await db.packages.update(packageId, { enabledCategories: unique })
}

export async function getEnabledPrompts(filters?: {
  categories?: CategoryId[]
}): Promise<StoredPrompt[]> {
  const packages = await db.packages.filter((p) => p.enabled).toArray()
  if (packages.length === 0) return []

  const enabledPkgIds = new Set(packages.map((p) => p.id))
  const categoryAllow = new Map<string, Set<CategoryId>>()
  for (const pkg of packages) {
    categoryAllow.set(pkg.id, new Set(pkg.enabledCategories))
  }

  let prompts = await db.prompts.filter((p) => p.enabled && enabledPkgIds.has(p.packageId)).toArray()

  prompts = prompts.filter((p) => {
    const allowed = categoryAllow.get(p.packageId)
    return allowed?.has(p.category) ?? false
  })

  if (filters?.categories?.length) {
    const set = new Set(filters.categories)
    prompts = prompts.filter((p) => set.has(p.category))
  }

  return prompts
}

export async function getPackagePromptCounts(packageId: string): Promise<Record<CategoryId, number>> {
  const prompts = await db.prompts.where('packageId').equals(packageId).toArray()
  const counts = Object.fromEntries(ALL_CATEGORIES.map((c) => [c, 0])) as Record<CategoryId, number>
  for (const p of prompts) {
    counts[p.category] += 1
  }
  return counts
}

export { CORE_PACKAGE, CORE_PROMPTS }
