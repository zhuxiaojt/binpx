# binpx

语言: [English](https://github.com/zhuxiaojt/binpx/blob/master/README.md) | 简体中文(当前)

运行本地安装的 npm 命令 - 一个轻量级的 npx 替代品

## 特性

- **轻量级** - 不查询 registry，只查找本地，且没有多余依赖
- **多格式** - 支持 CJS、ESM 和 CLI
- **智能查找** - 在当前目录及父目录中查找命令
- **跨平台** - 支持 Windows、Linux 和 macOS
- **多种包管理器** - 支持 npm、pnpm 和 yarn 等等
- **灵活的 API** - 支持 Promise 和原始模式
- **速度快** - 比 npx 快约 8 倍

## 安装

```bash
npm install binpx
```

## 使用方法

### CLI（命令行）

```bash
# 运行本地安装的 eslint
binpx eslint --fix

# 运行本地安装的 jest
binpx jest --coverage

# 运行本地安装的 TypeScript 编译器
binpx tsc --noEmit

# 查看帮助
binpx --help
binpx -h

# 查看版本
binpx --version
binpx -v
```

### ES Module（import 方式）

```javascript
import binpx from 'binpx'

// 基础用法
await binpx('eslint', ['--fix'])

// 收集输出结果
const { stdout, stderr } = await binpx('eslint', ['--format', 'json'], {
    collectOutput: true
})
console.log(stdout)

// 实时输出（原始模式）
const proc = await binpx('npm', ['run', 'dev'], { raw: true })
proc.stdout.on('data', (data) => console.log(data.toString()))

// 禁止降级到系统命令
await binpx('custom-tool', [], { allowFallback: false })

// 自定义工作目录
await binpx('jest', ['--coverage'], { cwd: './packages/core' })
```

### CommonJS（require 方式）

```javascript
const binpx = require('binpx')

// 基础用法
await binpx('eslint', ['--fix'])

// 收集输出结果
const { stdout } = await binpx('prettier', ['--check', 'src/'], {
    collectOutput: true
})

// 实时输出
const proc = await binpx('npm', ['run', 'build'], { raw: true })
proc.stdout.on('data', (chunk) => process.stdout.write(chunk))

// 带选项运行
await binpx('jest', ['--coverage'], { 
    cwd: './src',
    allowFallback: false 
})
```

## API

### binpx(commandName, argv, options)

| 参数 | 类型 | 说明 |
|------|------|------|
| `commandName` | `string` | 命令名称（如 'eslint'、'jest'） |
| `argv` | `string[]` | 参数数组（如 `['--fix']`） |
| `options` | `object` | 配置选项 |

### 选项说明

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `cwd` | `string` | `process.cwd()` | 工作目录 |
| `allowFallback` | `boolean` | `true` | 本地未找到时是否降级到系统命令 |
| `collectOutput` | `boolean` | `true` | 是否收集输出（开启后返回 `{stdout, stderr, code}`） |
| `raw` | `boolean` | `false` | 是否直接返回 `ChildProcess` 对象（用于实时处理） |
| `isShell` | `boolean` | `true` | 是否使用 shell 执行（Windows 下使用 `false` 会导致命令失效） |
| 其它 | `any` | / | 将会透传至 `spawn` 的 `options` |

### 返回值

| 模式 | 返回类型 | 说明 |
|------|----------|------|
| 默认模式 | `Promise<{code}>` | 命令完成后 resolve |
| `collectOutput: true` | `Promise<{stdout, stderr, code}>` | 返回捕获的输出内容 |
| `raw: true` | `ChildProcess` | 直接返回 spawn 对象 |

## 工作原理

1. 从 `cwd` 开始向上查找 `node_modules/.bin/{command}`
2. 如果找到，执行本地命令
3. 如果没找到且 `allowFallback` 为 `true`，降级到系统命令
4. 否则抛出错误

## 为什么选择 binpx？

| 特性 | npx | binpx |
|------|-----|-------|
| 本地命令查找 | ✅ | ✅ |
| 父目录查找 | ✅ | ✅ |
| 查询 registry | ✅ | ❌ |
| 需要网络 | ✅ | ❌ |
| 需要安装 | ❌ | ✅ |
| 支持其它包管理器 | ❌ | ✅ |
| 启动速度 | 慢 | 快 |

**binpx 适用于：**
- CI/CD 流水线（无需网络）
- npm scripts（比 npx 更快）
- 需要确保使用本地命令的项目
- 离线环境

## 许可证

MIT