#!/usr/bin/env node
/**
 * Sync design tokens to Figma via the Variables REST API.
 *
 * Usage:
 *   FIGMA_ACCESS_TOKEN=xxx FIGMA_FILE_KEY=yyy node scripts/sync-figma-variables.mjs
 *
 * This reads tokens/figma-variables.json and pushes variable
 * collections + modes to the specified Figma file.
 */

import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN
const FILE_KEY = process.env.FIGMA_FILE_KEY

if (!FIGMA_TOKEN || !FILE_KEY) {
  console.error('Missing FIGMA_ACCESS_TOKEN or FIGMA_FILE_KEY env variables.')
  console.error('Usage: FIGMA_ACCESS_TOKEN=xxx FIGMA_FILE_KEY=yyy node scripts/sync-figma-variables.mjs')
  process.exit(1)
}

const variables = JSON.parse(
  readFileSync(resolve(root, 'tokens/figma-variables.json'), 'utf-8')
)

function hexToFigmaColor(hex) {
  const h = hex.replace('#', '')
  return {
    r: parseInt(h.substring(0, 2), 16) / 255,
    g: parseInt(h.substring(2, 4), 16) / 255,
    b: parseInt(h.substring(4, 6), 16) / 255,
    a: 1,
  }
}

async function syncToFigma() {
  console.log(`Syncing ${variables.collections.length} collections to Figma file ${FILE_KEY}...`)

  // Step 1: Get existing variables
  const existingRes = await fetch(
    `https://api.figma.com/v1/files/${FILE_KEY}/variables/local`,
    { headers: { 'X-Figma-Token': FIGMA_TOKEN } }
  )

  if (!existingRes.ok) {
    console.error(`Failed to fetch existing variables: ${existingRes.status}`)
    process.exit(1)
  }

  const existing = await existingRes.json()
  console.log(`Found ${Object.keys(existing.meta?.variables || {}).length} existing variables`)

  // Step 2: Build POST payload
  const payload = {
    variableCollections: [],
    variableModes: [],
    variables: [],
    variableModeValues: [],
  }

  for (const collection of variables.collections) {
    const collectionId = `collection_${collection.name.toLowerCase().replace(/\s/g, '_')}`

    payload.variableCollections.push({
      action: 'CREATE',
      id: collectionId,
      name: collection.name,
    })

    for (const mode of collection.modes) {
      const modeId = `mode_${collectionId}_${mode.toLowerCase()}`
      payload.variableModes.push({
        action: 'CREATE',
        id: modeId,
        name: mode,
        variableCollectionId: collectionId,
      })
    }

    for (const variable of collection.variables) {
      const varId = `var_${variable.name.replace(/\//g, '_')}`

      payload.variables.push({
        action: 'CREATE',
        id: varId,
        name: variable.name,
        variableCollectionId: collectionId,
        resolvedType: variable.type,
      })

      for (const [modeName, value] of Object.entries(variable.values)) {
        const modeId = `mode_${collectionId}_${modeName.toLowerCase()}`
        let figmaValue = value

        if (variable.type === 'COLOR' && typeof value === 'string' && value.startsWith('#')) {
          figmaValue = hexToFigmaColor(value)
        }

        payload.variableModeValues.push({
          variableId: varId,
          modeId: modeId,
          value: figmaValue,
        })
      }
    }
  }

  // Step 3: POST to Figma
  const res = await fetch(
    `https://api.figma.com/v1/files/${FILE_KEY}/variables`,
    {
      method: 'POST',
      headers: {
        'X-Figma-Token': FIGMA_TOKEN,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    }
  )

  if (!res.ok) {
    const err = await res.text()
    console.error(`Figma API error (${res.status}): ${err}`)
    process.exit(1)
  }

  const result = await res.json()
  console.log('Sync complete!')
  console.log(`  Collections: ${payload.variableCollections.length}`)
  console.log(`  Variables: ${payload.variables.length}`)
  console.log(`  Mode values: ${payload.variableModeValues.length}`)
}

syncToFigma().catch(err => {
  console.error('Sync failed:', err)
  process.exit(1)
})
