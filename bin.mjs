#!/usr/bin/env node
import binpx from './index.mjs'
import { version } from './package.json'

const args = process.argv.slice(2)
const commandName = args[0]
const commandArgs = args.slice(1)

if (!commandName || commandName === '--help' || commandName === '-h') {
    console.log(`
binpx - Run locally installed npm binaries

Usage:
  binpx <command> [args...]

Examples:
  binpx eslint --fix
  binpx jest --coverage
`)
    process.exit(0)
}

if (commandName === '--version' || commandName === '-v') {
    console.log(`binpx v${version}`)
    process.exit(0)
}

try {
    const result = await binpx(commandName, commandArgs, { stdio: "inherit", raw: true })
    if (result && typeof result.on === 'function') {
        await new Promise((resolve, reject) => {
            result.on('close', (code) => {
                if (code === 0) resolve()
                else reject(new Error(`Exit code: ${code}`))
            })
            result.on('error', reject)
        })
    }
} catch (err) {
    console.error(`\n${err.message}`)
    process.exit(typeof err.code === 'number' ? err.code : 1)
}