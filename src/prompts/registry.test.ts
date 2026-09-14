import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../prompts/db'
import {
  ensureCorePackageSeeded,
  getEnabledPrompts,
  installPackage,
  listPackages,
  setPackageEnabled,
  setPackageCategories,
  CORE_PROMPTS,
} from '../prompts/registry'
import { TEST_PACKAGE, TEST_PROMPTS } from '../data/packages/testExtra'

describe('prompt package registry', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('seeds the core package on first launch', async () => {
    await ensureCorePackageSeeded()
    const pkgs = await listPackages()
    expect(pkgs).toHaveLength(1)
    expect(pkgs[0]?.id).toBe('core')
    expect(pkgs[0]?.enabled).toBe(true)
    const prompts = await getEnabledPrompts()
    expect(prompts.length).toBe(CORE_PROMPTS.length)
    expect(prompts.length).toBeGreaterThanOrEqual(150)
  })

  it('respects enable/disable and category toggles', async () => {
    await ensureCorePackageSeeded()
    await installPackage(TEST_PACKAGE, TEST_PROMPTS, { enabled: true })
    await setPackageEnabled('core', false)
    let prompts = await getEnabledPrompts()
    expect(prompts.every((p) => p.packageId === 'extra-sparks')).toBe(true)

    await setPackageCategories('extra-sparks', ['wild_cards'])
    prompts = await getEnabledPrompts()
    expect(prompts).toHaveLength(1)
    expect(prompts[0]?.category).toBe('wild_cards')
  })
})
