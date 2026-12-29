#!/usr/bin/env ts-node
/**
 * macOS Cookie 写入测试脚本
 * 用于测试根据 cookie JSON 写入 macOS Chrome/TgeBrowser cookie
 *
 * 使用方法:
 * 1. 准备 cookie JSON 文件（数组格式）
 * 2. 运行: ts-node scripts/test-macos-cookie-write.ts <basePath> <cookieJsonPath>
 *
 * 示例:
 * ts-node scripts/test-macos-cookie-write.ts ~/Library/Application\ Support/TgeBrowser/browser-cache/chrome_xxx ./cookies.json
 */

import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import Database from 'better-sqlite3'

// ==================== 配置 ====================
const SALT = 'saltysalt'
const KEY_LENGTH = 16 // AES-128
const ITERATIONS = 1003

// ==================== 工具函数 ====================

/**
 * macOS 钥匙串读取 Safe Storage 密码
 * 使用 --use-mock-keychain 时的密码
 */
const getMacSafeStoragePassword = async (): Promise<string | null> => {
  try {
    return 'mock_password'
  } catch (e: unknown) {
    console.error(`读取钥匙串 Safe Storage 密码失败: ${e}`)
    return null
  }
}

/**
 * macOS: 通过钥匙串派生 master key
 */
const getMacMasterKey = async (): Promise<Buffer | null> => {
  try {
    const safePwd = await getMacSafeStoragePassword()
    if (!safePwd) {
      console.error('未能从钥匙串读取 Safe Storage 密码')
      return null
    }
    const derivedKey = crypto.pbkdf2Sync(safePwd, Buffer.from(SALT), ITERATIONS, KEY_LENGTH, 'sha1')
    return derivedKey
  } catch (error: unknown) {
    console.error(`macOS 获取主密钥失败: ${error}`)
    return null
  }
}

/**
 * AES-128-CBC（macOS）加密
 * 数据库版本 >= 24 时，需要在明文前加上 host_key 的 SHA256 哈希
 */
const aesCbcEncrypt = (
  plainText: string,
  key: Buffer,
  host_key: string | null = null
): Buffer | null => {
  try {
    const iv = Buffer.alloc(16, ' ') // 16 个空格作为 IV

    let dataToEncrypt: Buffer
    if (host_key) {
      const sha256Hash = crypto.createHash('sha256').update(host_key).digest()
      dataToEncrypt = Buffer.concat([sha256Hash, Buffer.from(plainText, 'utf-8')])
    } else {
      dataToEncrypt = Buffer.from(plainText, 'utf-8')
    }

    const cipher = crypto.createCipheriv('aes-128-cbc', key.slice(0, 16), iv)
    const encrypted = Buffer.concat([cipher.update(dataToEncrypt), cipher.final()])
    return Buffer.concat([Buffer.from('v10', 'utf-8'), encrypted])
  } catch (error: unknown) {
    console.error(`AES-CBC 加密失败: ${error}`)
    return null
  }
}

/**
 * macOS 专用：通用加密（使用 AES-128-CBC）
 */
const chromeEncryptMac = (
  plainText: string,
  key: Buffer,
  host_key: string | null = null
): Buffer | null => {
  if (plainText === undefined || plainText === null) return null
  return aesCbcEncrypt(plainText, key, host_key)
}

/**
 * 将 JS Date 转为 Chrome Webkit 时间戳
 */
const toWebkitTimestamp = (date = new Date()): number => {
  return (date.getTime() + 11644473600000) * 1000
}

/**
 * 将 Unix 时间戳转换为 Chrome Webkit 时间戳
 */
const unixToWebkitTimestamp = (unixTimestamp: number): number => {
  if (!unixTimestamp || unixTimestamp === 0) {
    return 0
  }
  return (unixTimestamp * 1000 + 11644473600000) * 1000
}

/**
 * 获取 Cookie 数据库版本
 */
const getCookieDatabaseVersion = (db: Database.Database): number => {
  try {
    const result = db.prepare('SELECT value FROM meta WHERE key = ?').get('version') as
      | { value: number }
      | undefined
    return result?.value || 0
  } catch {
    return 0
  }
}

/**
 * 插入 Cookies 到 SQLite 数据库（macOS 专用）
 */
const insertCookiesMac = (db: Database.Database, cookies: any[], key: Buffer): void => {
  const isMacCbc = key.length === 16
  const dbVersion = getCookieDatabaseVersion(db)
  const needHostKey = dbVersion >= 24

  console.log(
    `[insertCookies] 平台=darwin, 加密方式=AES-128-CBC, 数据库版本=${dbVersion}, 需要host_key=${needHostKey}`
  )

  const tableInfo = db.prepare('PRAGMA table_info(cookies)').all() as Array<{ name: string }>
  const tableCols = new Set<string>(tableInfo.map((r) => r.name))

  console.log(`[insertCookies] 数据库表字段: ${Array.from(tableCols).join(', ')}`)

  // 动态构建列名
  const columns: string[] = []
  const pushIf = (col: string) => {
    if (tableCols.has(col)) columns.push(col)
  }

  pushIf('creation_utc')
  pushIf('host_key')
  pushIf('top_frame_site_key')
  pushIf('name')
  pushIf('value')
  pushIf('path')
  pushIf('expires_utc')
  pushIf('is_secure')
  pushIf('is_httponly')
  pushIf('last_access_utc')
  pushIf('encrypted_value')
  pushIf('samesite')
  pushIf('source_port')
  pushIf('source_scheme')
  pushIf('priority')
  pushIf('has_expires')
  pushIf('is_persistent')
  pushIf('last_update_utc')
  pushIf('is_partitioned')
  pushIf('source_type')
  pushIf('has_cross_site_ancestor')

  const placeholders = columns.map(() => '?').join(',')
  const insertStmt = db.prepare(
    `INSERT INTO cookies (${columns.join(',')}) VALUES (${placeholders})`
  )

  // 删除语句
  const hasTopFrameKey = tableCols.has('top_frame_site_key')
  const hasSourceScheme = tableCols.has('source_scheme')
  const hasSourcePort = tableCols.has('source_port')
  const hasCrossSiteAncestor = tableCols.has('has_cross_site_ancestor')

  const deleteCols = ['name', 'host_key']
  if (hasTopFrameKey) deleteCols.push('top_frame_site_key')
  deleteCols.push('path')
  if (hasSourceScheme) deleteCols.push('source_scheme')
  if (hasSourcePort) deleteCols.push('source_port')
  if (hasCrossSiteAncestor) deleteCols.push('has_cross_site_ancestor')

  const deleteSQL = `DELETE FROM cookies WHERE ${deleteCols.map((c) => `${c}=?`).join(' AND ')}`
  const deleteStmt = db.prepare(deleteSQL)

  const defaultExpiresUtc = toWebkitTimestamp(new Date('2099-01-01'))
  const seen = new Set<string>()

  const sameSiteMap: Record<string, number> = {
    no_restriction: 0,
    none: 0,
    lax: 1,
    strict: 2,
    unspecified: -1
  }

  const insertAll = db.transaction(() => {
    for (const cookie of cookies) {
      if (!cookie.name || !cookie.domain) {
        console.warn('跳过无效 cookie：缺少必填字段 (name, domain)')
        continue
      }

      if (cookie.value === undefined || cookie.value === null) {
        console.warn(`跳过无效 cookie：value 为 ${cookie.value}`)
        continue
      }

      let domain = cookie.domain
      const hostOnlyValue = cookie.hostOnly ?? cookie.host_only

      if (hostOnlyValue === false && !domain.startsWith('.')) {
        domain = '.' + domain
      }

      const topFrameSiteKey = (cookie.topFrameSiteKey ?? cookie.top_frame_site_key ?? '') as string
      const pathStr = cookie.path || '/'
      const isSecure = !!cookie.secure
      const sourceSchemeVal = cookie.sourceScheme ?? cookie.source_scheme ?? (isSecure ? 2 : 1)
      const sourcePortVal = cookie.sourcePort ?? cookie.source_port ?? (isSecure ? 443 : 80)

      const inputKey = `${domain}|${cookie.name}|${pathStr}|${topFrameSiteKey}|${sourceSchemeVal}|${sourcePortVal}`
      if (seen.has(inputKey)) continue
      seen.add(inputKey)

      const cookieValue = typeof cookie.value === 'string' ? cookie.value : String(cookie.value)
      console.log(
        `[insertCookies] 准备加密: ${cookie.name}@${domain}, 值长度=${cookieValue.length}`
      )

      const encryptedValue = chromeEncryptMac(cookieValue, key, needHostKey ? domain : null)

      if (!encryptedValue) {
        console.warn(`Cookie 加密失败: ${cookie.name}@${domain}`)
        continue
      }

      console.log(
        `[insertCookies] 加密成功: ${cookie.name}@${domain}, 加密后长度=${encryptedValue.length}`
      )

      let creationUtc = toWebkitTimestamp()
      if (cookie.creationUtc !== undefined) {
        creationUtc =
          cookie.creationUtc > 1e15 ? cookie.creationUtc : unixToWebkitTimestamp(cookie.creationUtc)
      }

      let expiresUtc = defaultExpiresUtc
      if (cookie.session === true) {
        expiresUtc = 0
      } else {
        // 优先使用 expirationDate（浏览器导出格式）
        const expireField = cookie.expirationDate ?? cookie.expires
        if (expireField !== undefined && expireField !== null && expireField !== '') {
          if (typeof expireField === 'number' && expireField > 0) {
            const convertedExpires = unixToWebkitTimestamp(expireField)
            const now = toWebkitTimestamp()
            expiresUtc = convertedExpires > now ? convertedExpires : defaultExpiresUtc
          }
        }
      }

      let lastAccessUtc = creationUtc
      if (cookie.lastAccessUtc !== undefined) {
        lastAccessUtc =
          cookie.lastAccessUtc > 1e15
            ? cookie.lastAccessUtc
            : unixToWebkitTimestamp(cookie.lastAccessUtc)
        if (lastAccessUtc < creationUtc) lastAccessUtc = creationUtc
      }

      const lastUpdateUtc = toWebkitTimestamp()
      const hasExpires = cookie.hasExpires ?? (expiresUtc > 0 ? 1 : 0)
      const isPersistent = cookie.isPersistent ?? hasExpires

      // 先删除
      const deleteParams: (string | number)[] = [cookie.name, domain]
      if (hasTopFrameKey) deleteParams.push(topFrameSiteKey)
      deleteParams.push(pathStr)
      if (hasSourceScheme) deleteParams.push(sourceSchemeVal)
      if (hasSourcePort) deleteParams.push(sourcePortVal)
      if (hasCrossSiteAncestor) deleteParams.push(topFrameSiteKey ? 0 : 1)

      try {
        const deleteResult = deleteStmt.run(...deleteParams)
        console.log(`删除 cookie: ${cookie.name}@${domain}, 删除行数=${deleteResult.changes}`)
      } catch (deleteError: unknown) {
        console.error(`删除 cookie 失败: ${cookie.name}@${domain}, 错误=${deleteError}`)
      }

      // 处理 sameSite
      let sameSiteVal = 1
      if (cookie.sameSite !== undefined) {
        if (typeof cookie.sameSite === 'string') {
          sameSiteVal = sameSiteMap[cookie.sameSite.toLowerCase()] ?? 1
        } else {
          sameSiteVal = cookie.sameSite
        }
      } else if (cookie.samesite !== undefined) {
        if (typeof cookie.samesite === 'string') {
          sameSiteVal = sameSiteMap[cookie.samesite.toLowerCase()] ?? 1
        } else {
          sameSiteVal = cookie.samesite
        }
      }

      // 构建插入值
      const values: unknown[] = []
      for (const col of columns) {
        switch (col) {
          case 'creation_utc':
            values.push(creationUtc)
            break
          case 'host_key':
            values.push(domain)
            break
          case 'top_frame_site_key':
            values.push(topFrameSiteKey)
            break
          case 'name':
            values.push(cookie.name)
            break
          case 'value':
            values.push('')
            break
          case 'path':
            values.push(pathStr)
            break
          case 'expires_utc':
            values.push(expiresUtc)
            break
          case 'is_secure':
            values.push(cookie.secure ? 1 : 0)
            break
          case 'is_httponly':
            values.push(cookie.httpOnly ? 1 : 0)
            break
          case 'last_access_utc':
            values.push(lastAccessUtc)
            break
          case 'encrypted_value':
            values.push(encryptedValue)
            break
          case 'samesite':
            values.push(sameSiteVal)
            break
          case 'source_port':
            values.push(sourcePortVal)
            break
          case 'source_scheme':
            values.push(sourceSchemeVal)
            break
          case 'priority':
            values.push(cookie.priority !== undefined ? cookie.priority : 1)
            break
          case 'has_expires':
            values.push(hasExpires)
            break
          case 'is_persistent':
            values.push(isPersistent)
            break
          case 'last_update_utc':
            values.push(lastUpdateUtc)
            break
          case 'is_partitioned':
            values.push(topFrameSiteKey ? 1 : 0)
            break
          case 'source_type':
            values.push(cookie.source_type !== undefined ? Number(cookie.source_type) : 0)
            break
          case 'has_cross_site_ancestor':
            values.push(cookie.has_cross_site_ancestor ? 1 : 0)
            break
          default:
            values.push(null)
        }
      }

      try {
        insertStmt.run(...values)
        console.log(`✅ 成功写入 cookie: ${cookie.name}@${domain}`)
      } catch (error: unknown) {
        console.error(`❌ 插入 cookie 失败 (${cookie.name}@${domain}): ${error}`)
      }
    }
  })

  insertAll()
  console.log(`\n✅ Cookie 写入完成`)
}

// ==================== 主函数 ====================

async function main() {
  const args = process.argv.slice(2)

  if (args.length < 2) {
    console.error(
      '使用方法: ts-node scripts/test-macos-cookie-write.ts <basePath> <cookieJsonPath>'
    )
    console.error(
      '示例: ts-node scripts/test-macos-cookie-write.ts ~/Library/Application\\ Support/TgeBrowser/browser-cache/chrome_xxx ./cookies.json'
    )
    process.exit(1)
  }

  const basePath = args[0]
  const cookieJsonPath = args[1]

  console.log(`\n========== macOS Cookie 写入测试 ==========`)
  console.log(`基础路径: ${basePath}`)
  console.log(`Cookie JSON: ${cookieJsonPath}`)
  console.log(`==========================================\n`)

  // 检查路径是否存在
  if (!fs.existsSync(basePath)) {
    console.error(`❌ 基础路径不存在: ${basePath}`)
    process.exit(1)
  }

  if (!fs.existsSync(cookieJsonPath)) {
    console.error(`❌ Cookie JSON 文件不存在: ${cookieJsonPath}`)
    process.exit(1)
  }

  // 读取 cookie JSON
  let cookies: any[]
  try {
    const cookieContent = fs.readFileSync(cookieJsonPath, 'utf-8')
    cookies = JSON.parse(cookieContent)
    console.log(`✅ 成功读取 ${cookies.length} 个 cookies\n`)
  } catch (error) {
    console.error(`❌ 读取或解析 Cookie JSON 失败: ${error}`)
    process.exit(1)
  }

  // 获取主密钥
  console.log(`正在获取 macOS 主密钥...`)
  const masterKey = await getMacMasterKey()
  if (!masterKey) {
    console.error(`❌ 无法获取主密钥`)
    process.exit(1)
  }
  console.log(`✅ 主密钥获取成功，长度: ${masterKey.length} 字节\n`)

  // 确定 Cookie 数据库路径
  const defaultProfileDir = path.join(basePath, 'Default')
  let cookiePath = path.join(defaultProfileDir, 'Cookies')

  if (!fs.existsSync(cookiePath)) {
    const altPath = path.join(defaultProfileDir, 'Network', 'Cookies')
    if (fs.existsSync(altPath)) {
      cookiePath = altPath
    }
  }

  if (!fs.existsSync(cookiePath)) {
    console.error(`❌ Cookie 数据库不存在: ${cookiePath}`)
    process.exit(1)
  }

  console.log(`Cookie 数据库路径: ${cookiePath}\n`)

  // 打开数据库
  let db: Database.Database
  try {
    db = new Database(cookiePath)
    console.log(`✅ 成功打开 Cookie 数据库\n`)
  } catch (error) {
    console.error(`❌ 打开数据库失败: ${error}`)
    process.exit(1)
  }

  // 写入 cookies
  try {
    insertCookiesMac(db, cookies, masterKey)
  } catch (error) {
    console.error(`❌ 写入 cookies 失败: ${error}`)
    db.close()
    process.exit(1)
  } finally {
    db.close()
    console.log(`\n✅ 数据库已关闭`)
  }

  console.log(`\n========== 测试完成 ==========\n`)
}

// 运行主函数
main().catch((error) => {
  console.error(`❌ 脚本执行失败: ${error}`)
  process.exit(1)
})
