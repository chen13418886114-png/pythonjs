/**
 * Git 操作工具函数
 * 提供常用的 Git 命令封装
 */

const { execSync } = require('child_process')

/**
 * 获取当前分支名称
 * @returns {string} 当前分支名称
 */
function getCurrentBranch() {
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    }).trim()
  } catch (error) {
    throw new Error('无法获取当前分支名称')
  }
}

/**
 * 获取当前 commit SHA
 * @returns {string} commit SHA
 */
function getCurrentCommit() {
  try {
    return execSync('git rev-parse HEAD', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    }).trim()
  } catch (error) {
    throw new Error('无法获取当前 commit SHA')
  }
}

/**
 * 检查是否是合并操作
 * @returns {boolean} 是否是合并操作
 */
function isMergeCommit() {
  try {
    const result = execSync('git rev-parse -q --verify MERGE_HEAD', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    }).trim()
    return !!result
  } catch (error) {
    return false
  }
}

/**
 * 获取暂存区的文件列表
 * @returns {string[]} 文件路径数组
 */
function getStagedFiles() {
  try {
    const output = execSync('git diff --cached --name-only --diff-filter=ACMR', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    }).trim()
    return output ? output.split('\n') : []
  } catch (error) {
    return []
  }
}

/**
 * 获取所有 tags
 * @returns {string[]} tag 列表
 */
function getAllTags() {
  try {
    const output = execSync('git tag', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    }).trim()
    return output ? output.split('\n') : []
  } catch (error) {
    return []
  }
}

/**
 * 检查分支是否存在
 * @param {string} branchName - 分支名称
 * @returns {boolean} 分支是否存在
 */
function branchExists(branchName) {
  try {
    execSync(`git rev-parse --verify ${branchName}`, {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    })
    return true
  } catch (error) {
    return false
  }
}

module.exports = {
  getCurrentBranch,
  getCurrentCommit,
  isMergeCommit,
  getStagedFiles,
  getAllTags,
  branchExists
}
