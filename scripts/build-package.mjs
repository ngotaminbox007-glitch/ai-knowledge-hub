import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

// Rebuilds skill-source-package.zip for other bots.
// Copies every public approved or proposed skill that has a folder under skills/.
// Private, vault, and money rows stay in skills.json and are not given a folder here.
// Run: node scripts/build-package.mjs  (needs zip and unzip)
const zipFile = resolve('skill-source-package.zip')
const root = 'skill-source-package'
const registry = JSON.parse(readFileSync('skills.json', 'utf8'))
const packed = registry.skills.filter(
  (s) => (s.status === 'approved' || s.status === 'proposed') && s.public_page !== false && s.path?.startsWith('skills/'),
)

const work = mkdtempSync(join(tmpdir(), 'pkg-'))
execFileSync('unzip', ['-q', zipFile, '-d', work])
const pkg = join(work, root)

for (const s of packed) {
  cpSync(join('skills', s.name), join(pkg, s.name), { recursive: true })
}
cpSync('skills.json', join(pkg, 'skills.json'))
writeFileSync(
  join(pkg, 'BOTS.txt'),
  [
    'Download for other bots. Nov 30, 2026.',
    'Name one approved skill, then load that folder.',
    'No skill, no work. If none fits, name team-development and stop.',
    'Proposed folders are not approved. Do not run them until Tam says yes.',
    'This pack has no private, vault, or money skill text.',
    'Do not send, post, spend, or delete from this pack.',
    '',
  ].join('\n'),
)

const status = new Map(registry.skills.map((s) => [s.name, s.status]))
const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    return statSync(p).isDirectory() ? files(p) : [p]
  })
const rows = files(pkg)
  .filter((p) => p.endsWith('SKILL.md'))
  .map((p) => {
    const data = readFileSync(p)
    const rel = p.slice(pkg.length + 1)
    const name = rel.split('/')[0]
    const version = /^version:\s*(.+)$/m.exec(data.toString())?.[1].trim() ?? ''
    return [name, status.get(name) ?? 'package-only', version, data.length, createHash('sha256').update(data).digest('hex'), rel]
  })
  .sort((a, b) => a[0].localeCompare(b[0]))
writeFileSync(
  join(pkg, 'MANIFEST.tsv'),
  [['name', 'status', 'version', 'bytes', 'sha256', 'file'], ...rows].map((r) => r.join('\t')).join('\n') + '\n',
)

rmSync(zipFile)
execFileSync('zip', ['-q', '-X', '-r', zipFile, root], { cwd: work })
rmSync(work, { recursive: true, force: true })

const sha = createHash('sha256').update(readFileSync(zipFile)).digest('hex')
console.log(`${rows.length} skills (${packed.length} public from skills/). skill-source-package.zip sha256 ${sha}`)
