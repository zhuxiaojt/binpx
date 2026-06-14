let binpx = null

async function getBinpx() {
  if (!binpx) {
    const { default: module } = await import('./index.mjs')
    binpx = module
  }
  return binpx
}

module.exports = async function(commandName, argv, options = { }) {
  const fn = await getBinpx()
  return fn(commandName, argv, options)
}