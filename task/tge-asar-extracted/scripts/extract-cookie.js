const fs = require('fs')
const content = fs.readFileSync('D:/RoxyBrowser/resources/app/dist/main.mjs', 'utf8')

const patterns = [
  'clearCookiesOnStart',
  'setCookiesViaCDP',
  'getCookiesViaCDP',
  'cookieModule',
  'writeChromeData',
  'cookieSync',
  'startCookieSync',
  'stopCookieSync',
  'runtimeCookies',
  'syncCookiesToMemory'
]

for (const p of patterns) {
  const idx = content.indexOf(p)
  if (idx >= 0) {
    const start = Math.max(0, idx - 300)
    const end = Math.min(content.length, idx + 500)
    console.log(`\n=== ${p} (at ${idx}) ===`)
    console.log(content.substring(start, end))
    console.log('---')
  } else {
    console.log(`\n=== ${p}: NOT FOUND ===`)
  }
}
