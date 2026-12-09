// Usage: npm run push -- https://github.com/<you>/<repo>.git
// Puts this project on a new "redesign" branch (or "main" for an empty repo). Never force-pushes.
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const url = process.argv[2]
if (!url || url.startsWith('-')) {
  console.error('Add your repository address:\n  npm run push -- https://github.com/<you>/<repo>.git')
  process.exit(1)
}

const project = resolve(fileURLToPath(import.meta.url), '../..')
const work = mkdtempSync(join(tmpdir(), 'folio-push-'))
const git = (...args) => execFileSync('git', args, { cwd: work, stdio: 'inherit' })
const read = (...args) => execFileSync('git', args, { cwd: work, encoding: 'utf8' }).trim()

try {
  git('clone', '--', url, '.')
  let empty = false
  try {
    execFileSync('git', ['rev-parse', '--verify', 'HEAD'], { cwd: work, stdio: 'ignore' })
  } catch {
    empty = true
  }

  let branch = 'main'
  if (empty) git('checkout', '-B', branch)
  else {
    branch = read('branch', '-r').includes('origin/redesign') ? `redesign-${Date.now()}` : 'redesign'
    git('checkout', '-b', branch)
    // Old source files would break the new build. Other folders (api, server ...) are left alone.
    git('rm', '-r', '-q', '--ignore-unmatch', 'src')
    rmSync(join(work, 'src'), { recursive: true, force: true })
  }

  const skip = (path) => {
    const parts = relative(project, path).split(sep)
    const name = parts.at(-1)
    return ['node_modules', 'dist', '.git', '.vercel'].includes(parts[0]) || (name.startsWith('.env') && name !== '.env.example')
  }
  cpSync(project, work, { recursive: true, filter: (from) => !skip(from) })

  git('add', '-A')
  if (!read('status', '--porcelain')) {
    console.log('\nNothing new to push.')
  } else {
    git('commit', '-m', 'Redesign portfolio maker')
    git('push', '-u', 'origin', branch)
    console.log(`\nPushed to branch "${branch}".`)
    if (!empty) console.log('Open the Vercel preview for that branch, then merge it into main on GitHub.')
  }
} catch {
  console.error('\nThe push did not finish. Read the git message above; your existing branches were not changed.')
  process.exitCode = 1
} finally {
  rmSync(work, { recursive: true, force: true })
}
