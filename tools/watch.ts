// bun run dev: rebuild the UIs when a source changes, and copy the skins when a build writes them.
import { spawnSync } from 'node:child_process'
import { watch } from 'node:fs'
import { join } from 'node:path'
import { ROOT } from './lib/project.ts'

// Sources are tools/ and every ui/<ui>/src/; skins/ is the build's own output, so only the skin job reads it.
const JOBS: Record<string, { match: (path: string) => boolean; done: string }> = {
  build: { match: (path) => path.startsWith('tools/') || /^ui\/[^/]+\/src\//.test(path), done: 'Hermes reloads the plugins by itself in a few seconds' },
  skin: { match: (path) => /^ui\/[^/]+\/skins\/.*\.yaml$/.test(path), done: 'run hermes skin use <name> to see it in the CLI' },
}

function run(name: string): void {
  const { status, stdout, stderr } = spawnSync(process.execPath, ['run', '--silent', name], { cwd: ROOT, encoding: 'utf8' })
  const time = new Date().toLocaleTimeString()
  console.log(status === 0 ? `${time}  ${name} ok: ${JOBS[name]!.done}` : `${time}  ${name} FAILED\n${stdout}${stderr}`)
}

const timers: Record<string, ReturnType<typeof setTimeout>> = {}
for (const name of Object.keys(JOBS)) run(name)
for (const dir of ['tools', 'ui']) {
  watch(join(ROOT, dir), { recursive: true }, (_event, file) => {
    if (!file) return
    const path = `${dir}/${file}`
    for (const [name, { match }] of Object.entries(JOBS)) {
      if (!match(path)) continue
      clearTimeout(timers[name]) // one save can fire several events
      timers[name] = setTimeout(run, 150, name)
    }
  })
}
console.log('Watching tools/ and ui/*/src/. Ctrl+C to stop.')
