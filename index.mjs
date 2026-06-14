import fs from 'fs'
import path from 'path'
import child_process from 'child_process'
import os from 'os'

function findBinDir(cwd, commandName){
    let currentDir = cwd
    const root = path.parse(currentDir).root;
    while(currentDir !== root){
        const binPath = path.join(currentDir, 'node_modules', '.bin', commandName)
        if(fs.existsSync(binPath)){
            return binPath
        }
        currentDir = path.dirname(currentDir)
    }
    return null
}

async function spawnProcess(commandName, binPath, argv, processOptions, collectOutput = false){
    return new Promise((resolve, reject) => {
        const proc = child_process.spawn(binPath, argv, processOptions)
        
        if (collectOutput) {
            let stdout = ''
            let stderr = ''
            proc.stdout.on('data', (data) => { stdout += data.toString() })
            proc.stderr.on('data', (data) => { stderr += data.toString() })
            proc.on('close', (code) => {
                if (code === 0) {
                    resolve({ stdout, stderr, code })
                } else {
                    reject(new Error(`command ${commandName} exit with code ${code}\n${stderr}`))
                }
            })
        } else {
            proc.on('close', (code) => {
                if (code === 0) {
                    resolve({ code })
                } else {
                    reject(new Error(`command ${commandName} exit with code ${code}`))
                }
            })
        }
        
        proc.on('error', (err) => {
            reject(err)
        })
    })
}

export default async function binpx(commandName, argv, options = { }){
    const cwd = options.cwd || process.cwd();
    const allowFallback = options.allowFallback !== false
    const collectOutput = options.collectOutput !== false
    const isRawMode = options.raw || false
    const isShell = options.isShell !== false
    const commandFileName = os.platform() === 'win32' ? `${commandName}.cmd` : commandName
    const binPath = findBinDir(cwd, commandFileName)

    const processOptions = { ...options }
    delete processOptions.allowFallback
    delete processOptions.collectOutput
    delete processOptions.raw
    processOptions.cwd = cwd
    processOptions.shell = isShell

    if(!binPath){
        if(!allowFallback){
            throw new Error(`command ${commandName} not found`)
        }
        if(isRawMode){
            return child_process.spawn(commandName, argv, processOptions);
        }else{
            return spawnProcess(commandName, commandName, argv, processOptions, collectOutput)
        }
    }

    if(isRawMode){
        return child_process.spawn(binPath, argv, processOptions);
    }else{
        return spawnProcess(commandName, binPath, argv, processOptions, collectOutput)
    }
}
