/**
 * 日志输出工具
 * 提供统一的日志格式和颜色输出
 */

const fs = require('fs')
const path = require('path')

// ANSI 颜色代码
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  gray: '\x1b[90m'
}

/**
 * 输出错误信息
 * @param {string} message - 错误信息
 */
function error(message) {
  console.error(`${colors.red}❌ ${message}${colors.reset}`)
}

/**
 * 输出警告信息
 * @param {string} message - 警告信息
 */
function warning(message) {
  console.warn(`${colors.yellow}⚠️  ${message}${colors.reset}`)
}

/**
 * 输出成功信息
 * @param {string} message - 成功信息
 */
function success(message) {
  console.log(`${colors.green}✅ ${message}${colors.reset}`)
}

/**
 * 输出信息
 * @param {string} message - 信息内容
 */
function info(message) {
  console.log(`${colors.blue}ℹ️  ${message}${colors.reset}`)
}

/**
 * 输出提示信息
 * @param {string} message - 提示信息
 */
function tip(message) {
  console.log(`${colors.cyan}💡 提示: ${message}${colors.reset}`)
}

/**
 * 输出分隔线
 */
function separator() {
  console.log(`${colors.gray}${'─'.repeat(60)}${colors.reset}`)
}

/**
 * 输出标题
 * @param {string} title - 标题内容
 */
function title(title) {
  console.log(`\n${colors.magenta}${title}${colors.reset}\n`)
}

/**
 * 写入日志文件
 * @param {string} hookName - Hook 名称
 * @param {Object} data - 日志数据
 */
function writeLog(hookName, data) {
  try {
    const logDir = path.join(process.cwd(), '.git', 'hooks-log')
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true })
    }

    const logFile = path.join(logDir, `${hookName}.log`)
    const logEntry = {
      timestamp: new Date().toISOString(),
      hook: hookName,
      ...data
    }

    fs.appendFileSync(logFile, JSON.stringify(logEntry) + '\n')
  } catch (err) {
    // 静默失败，不影响主流程
  }
}

module.exports = {
  error,
  warning,
  success,
  info,
  tip,
  separator,
  title,
  writeLog
}
