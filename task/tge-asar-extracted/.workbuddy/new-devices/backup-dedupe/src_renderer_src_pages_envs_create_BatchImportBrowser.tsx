import { useCallback, useEffect, useMemo, useState, useRef } from 'react'

import {
  Button,
  Col,
  Collapse,
  Form,
  Input,
  Modal,
  Radio,
  Row,
  Segmented,
  Select,
  Switch,
  Upload,
  UploadProps
} from 'antd'
import { saveAs } from 'file-saver'
import * as XLSX from 'xlsx'

import TextArea from 'antd/es/input/TextArea'

import {
  ProForm,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
  ProFormTextArea
} from '@ant-design/pro-components'

import { languages, timezones, type MobileDevice } from '../constants'
import {
  ANDROID_VERSION_OPTIONS,
  IOS_VERSION_OPTIONS,
  getDefaultPlatformVersion,
  resolvePlatformVersionFromLabel
} from '../versionOptions'
import { cipherTls, deviceAndroid_iOS_v2 } from '../constants-heavy'
import { BATCH_IMPORT_STYLES } from '../styles'
import { FormData, GroupItem, ImportDataRow, SubmitData } from '../types'
import {
  getCreateDeviceByOS,
  generateRandomDeviceNameForOS,
  generateRandomUserAgent,
  generateRandomMacAddress,
  getGPUInfo,
  getRandomMobileDeviceForOS,
  getRandomResolutionForOS,
  getResolutionOptionsForOS,
  randomFonts,
  getCpuOptionsForOS,
  getRamOptionsForOS,
  getReasonableHardwareProfile,
  parseMobileUA,
  findMobileDeviceByUAModel
} from '../utils'
import { renderBrowserLabel, renderOSOption } from './components'
import styles from './index.module.css'
import useWindowSize from '@renderer/hooks/useWindowSize'
import { useInitialState } from '@renderer/stores/initialState'
import { trimProxyParts } from '@renderer/utils/proxyAddress'
import { usePlanAccess } from '@renderer/components/Context/PlanAccessContext'
import { useDailyLimitPrompt } from '@renderer/components/UpgradePrompt'
import { exportEnvsTemplates, createEnvs, cancelEnvBatch } from '@renderer/service/envs'
import { createGroup, getGroupsData } from '@renderer/service/groups'
import { recordEnvironmentCreate } from '@renderer/service/team/api'
import { uploadEnvCountForPrivateDeployment } from '@renderer/utils/envCount'
import { getCoreVersions } from '@renderer/service/api'
import InboxIcon from '@renderer/assets/icon/Inbox.svg'
import ExcelIcon from '@renderer/assets/icon/Excel.svg'
import DownloadActiveIcon from '@renderer/assets/icon/Download-Active.svg'
import RefreshIcon from '@renderer/assets/icon/Refresh.svg'
import BitBrowserIcon from '@renderer/assets/icon/bitbrowser.ico'
import AdsPowerIcon from '@renderer/assets/icon/adspowser.svg'
import { CreateEnvsDto } from '@renderer/service/types/api.types'
import useSimpleMessage from '@renderer/hooks/useSimpleMessage'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getGlobalSettings } from '@renderer/service/setting'
import { handlePasteCookie } from '@renderer/utils/cookieParser'
import { isPrivateDeployment } from '@renderer/utils/deploymentConfig'
const { Dragger } = Upload
interface BatchImportBrowserProps {
  onFormDataChange?: (data: FormData) => void
}
interface CoreVersion {
  id: number
  label: string
  name: string
  value: string
  description?: string
  recommended: boolean
  sha512: string
  file_size: string
  created_at: string
}

// 从 UA 字符串解析出操作系统、系统版本（平台版本 label，如 10 / 17 / 9）与内核（Chrome 主版本）
interface UAParseResult {
  os: string
  osVersion: string
  kernel: number | null
}

// 提取 UA 中的内核主版本，兼容 Chrome / iOS 上的 CriOS / Edge / Firefox
function extractChromeMajor(ua: string): number | null {
  const patterns = [/CriOS\/(\d+)/i, /Chrome\/(\d+)/i, /Edg\/(\d+)/i, /Firefox\/(\d+)/i]
  for (const p of patterns) {
    const m = ua.match(p)
    if (m) return parseInt(m[1], 10)
  }
  return null
}

// 根据 UA 规则推断操作系统与系统版本
function parseUA(ua: string): UAParseResult {
  const result: UAParseResult = { os: '', osVersion: '', kernel: null }
  if (!ua) return result

  // 操作系统
  if (/iPhone|iPod/i.test(ua) || /iPad/i.test(ua)) {
    result.os = 'iOS'
  } else if (/Android/i.test(ua)) {
    result.os = 'Android'
  } else if (/Windows NT/i.test(ua)) {
    result.os = 'Windows'
  } else if (/Mac OS X|Macintosh/i.test(ua)) {
    result.os = 'macOS'
  } else if (/Linux/i.test(ua)) {
    result.os = 'Linux'
  }

  // 系统版本（平台版本 label）
  if (result.os === 'Windows') {
    // Windows 11 的 UA 文本仍是 "Windows NT 10.0; Win64; x64"，与 Windows 10 在字符串层面完全一致，
    // 无法仅凭 UA 区分。2026 年主流环境为 Windows 11，且表单 Windows 版本枚举首选 11，
    // 因此把 NT 10.0 默认按 Windows 11 处理；其余 NT 主版本（如 6.x 对应 Win7/8）保留原值兜底。
    const m = ua.match(/Windows NT (\d+(?:\.\d+)?)/i)
    if (m) {
      const major = parseInt(m[1].split('.')[0], 10)
      result.osVersion = major >= 10 ? '11' : String(major)
    }
  } else if (result.os === 'macOS') {
    const m = ua.match(/Mac OS X (\d+)/i)
    if (m) result.osVersion = String(parseInt(m[1], 10))
  } else if (result.os === 'iOS') {
    const m =
      ua.match(/iPhone OS (\d+)/i) ||
      ua.match(/CPU iPhone OS (\d+)/i) ||
      ua.match(/iPad[; ].*?OS (\d+)/i)
    if (m) result.osVersion = String(parseInt(m[1], 10))
  } else if (result.os === 'Android') {
    const m = ua.match(/Android (\d+)/i)
    if (m) result.osVersion = String(parseInt(m[1], 10))
  } else if (result.os === 'Linux') {
    result.osVersion = '6.2.0'
  }

  result.kernel = extractChromeMajor(ua)
  return result
}

// 取可用内核列表中的“最新”版本：优先 recommended，否则按 label 数值取最大
function getLatestKernelValue(
  versions: { label?: string; value?: string; recommended?: boolean }[]
): string {
  if (!versions || versions.length === 0) return '135'
  const recommended = versions.find((v) => v.recommended)
  if (recommended) return String(recommended.label ?? recommended.value ?? '135')
  const sorted = [...versions].sort((a, b) => {
    const na = parseInt(String(a.label ?? a.value ?? '0'), 10)
    const nb = parseInt(String(b.label ?? b.value ?? '0'), 10)
    return nb - na
  })
  return String(sorted[0].label ?? sorted[0].value ?? '135')
}

// 根据 UA 解析内核版本；若 UA 无内核或内核不在可用列表中，则回退到最新内核版本
function resolveKernelFromUA(
  ua: string,
  versions: { label?: string; value?: string; recommended?: boolean }[]
): string {
  const major = extractChromeMajor(ua)
  if (major == null) return getLatestKernelValue(versions)
  const majorStr = String(major)
  const matched = versions.find((v) => String(v.label) === majorStr || String(v.value) === majorStr)
  return matched ? majorStr : getLatestKernelValue(versions)
}

// 将 2FA 密钥规范化为目标格式：base32（大写 A-Z、2-7），去掉空格/连字符；
// 兼容 otpauth:// 链接，提取其中的 secret 参数
function normalizeTwofa(raw: string): string {
  if (!raw) return ''
  let s = raw.trim()
  const otp = s.match(/[?&]secret=([^&\s]+)/i)
  if (/^otpauth:\/\//i.test(s) && otp) s = otp[1]
  s = s.replace(/[\s-]/g, '').toUpperCase()
  // base32 容错：合法字符集为 A-Z、2-7，不含 0/1；把易混淆的 0→O、1→L 归一，避免下游 twoFAFormatError
  s = s.replace(/0/g, 'O').replace(/1/g, 'L')
  return s
}

// 去掉 AdsPower 导出的字段外层多余双引号（如 "cad2022@" → cad2022@）
function stripWrappingQuotes(raw: string): string {
  if (!raw) return raw
  let s = raw
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) {
    s = s.slice(1, -1)
  }
  return s
}

const BatchImportBrowser: React.FC<BatchImportBrowserProps> = ({ onFormDataChange }) => {
  const { t, i18n } = useTranslation('envs')
  const navigate = useNavigate()
  const planAccess = usePlanAccess()
  const { showDailyLimitPrompt, showEnvLimitPrompt, showEnvLimitExceedPrompt } =
    useDailyLimitPrompt()
  const { showSuccess, showError, showWarning } = useSimpleMessage()
  const { height: windowHeight, width: windowWidth } = useWindowSize()

  // Calculate label width based on language (English and Russian need more space)
  const isEn = i18n?.language?.toLowerCase().startsWith('en') === true
  const isRu = i18n?.language?.toLowerCase().startsWith('ru') === true
  const labelBaseWidth = isRu ? 240 : isEn ? 200 : 150
  const labelWidth = (labelBaseWidth / 1920) * windowWidth
  const commonLabelCol = { style: { width: 260, whiteSpace: 'normal', wordBreak: 'break-word' } }
  const [loading, setLoading] = useState(false)
  const createSubmitRequestedRef = useRef(false)
  const createSubmitInFlightRef = useRef(false)
  const [uploadProgress, setUploadProgress] = useState(0) // 上传进度百分比
  const navigationBlockedRef = useRef(false)
  const currentBatchIdRef = useRef<string | null>(null)
  const cancelRequestedRef = useRef(false)
  const currentRequestIdRef = useRef<string | null>(null)

  const resetCreateSubmitState = useCallback(() => {
    createSubmitRequestedRef.current = false
    createSubmitInFlightRef.current = false
    setLoading(false)
  }, [])

  const handleImportCreateFailed = useCallback(() => {
    if (!createSubmitInFlightRef.current) {
      createSubmitRequestedRef.current = false
      setLoading(false)
    }
  }, [])

  // 阻止页面关闭/刷新（当正在上传时）
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (loading) {
        e.preventDefault()
        e.returnValue = ''
        return ''
      }
      return undefined
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [loading])

  useEffect(() => {
    return () => {
      if (loading && currentBatchIdRef.current) {
        cancelRequestedRef.current = true
        void cancelEnvBatch(currentBatchIdRef.current)
        if (currentRequestIdRef.current && window.api?.cancelRequest) {
          void window.api.cancelRequest(currentRequestIdRef.current)
        }
      }
    }
  }, [loading])

  // 拦截浏览器前进/后退按钮
  useEffect(() => {
    if (!loading) return

    const handlePopState = (e: PopStateEvent) => {
      if (loading && !navigationBlockedRef.current) {
        // 阻止导航，保持在当前页面
        e.preventDefault()
        window.history.pushState(null, '', window.location.href)

        Modal.confirm({
          title: t('create.batch.confirmLeaveTitle', { defaultValue: '确认离开' }),
          content: t('create.batch.confirmLeaveContent', {
            defaultValue: '正在批量导入环境，离开此页面将中断操作。确定要离开吗？'
          }),
          okText: t('create.batch.confirmLeave', { defaultValue: '确定离开' }),
          cancelText: t('create.batch.continueUpload', { defaultValue: '继续导入' }),
          okButtonProps: { danger: true },
          onOk: () => {
            navigationBlockedRef.current = true
            cancelRequestedRef.current = true
            if (currentBatchIdRef.current) {
              void cancelEnvBatch(currentBatchIdRef.current)
            }
            if (currentRequestIdRef.current && window.api?.cancelRequest) {
              void window.api.cancelRequest(currentRequestIdRef.current)
            }
            resetCreateSubmitState()
            window.history.back()
          }
        })
      }
    }

    // 在当前历史记录中添加一个状态，用于拦截后退
    window.history.pushState(null, '', window.location.href)

    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [loading, resetCreateSubmitState, t])

  // 拦截所有导航操作
  useEffect(() => {
    if (!loading) {
      navigationBlockedRef.current = false
      return
    }

    const handleClick = (e: MouseEvent) => {
      if (!loading || navigationBlockedRef.current) return

      const target = e.target as HTMLElement
      const link = target.closest('a[href]')
      const menuItem = target.closest('[role="menuitem"]') || target.closest('.ant-menu-item')
      const button = target.closest('button')

      // 检查是否是导航相关的点击
      if (link || menuItem || (button && !button.closest('form'))) {
        const isFormButton = button?.type === 'submit' || button?.closest('form')
        const isModalButton = button?.closest('.ant-modal')

        // 排除表单提交按钮和模态框内的按钮
        if (isFormButton || isModalButton) return

        e.preventDefault()
        e.stopPropagation()
        e.stopImmediatePropagation()

        Modal.confirm({
          title: t('create.batch.confirmLeaveTitle', { defaultValue: '确认离开' }),
          content: t('create.batch.confirmLeaveContent', {
            defaultValue: '正在批量导入环境，离开此页面将中断操作。确定要离开吗？'
          }),
          okText: t('create.batch.confirmLeave', { defaultValue: '确定离开' }),
          cancelText: t('create.batch.continueUpload', { defaultValue: '继续导入' }),
          okButtonProps: { danger: true },
          onOk: () => {
            navigationBlockedRef.current = true
            cancelRequestedRef.current = true
            if (currentBatchIdRef.current) {
              void cancelEnvBatch(currentBatchIdRef.current)
            }
            if (currentRequestIdRef.current && window.api?.cancelRequest) {
              void window.api.cancelRequest(currentRequestIdRef.current)
            }
            resetCreateSubmitState()

            setTimeout(() => {
              if (link) {
                const href = link.getAttribute('href')
                if (href?.startsWith('#')) {
                  navigate(href.substring(1))
                } else if (href) {
                  try {
                    const url = new URL(href, window.location.href)
                    if (url.origin === window.location.origin) {
                      window.location.href = url.href
                      return
                    }
                    if (
                      url.protocol === 'http:' ||
                      url.protocol === 'https:' ||
                      url.protocol === 'mailto:'
                    ) {
                      if (window.api?.openExternal) {
                        window.api.openExternal(url.toString())
                      } else {
                        window.open(url.toString(), '_blank', 'noopener,noreferrer')
                      }
                    }
                  } catch {
                    return
                  }
                }
              } else {
                target.click()
              }
            }, 100)
          }
        })
      }
    }

    document.addEventListener('click', handleClick, { capture: true })
    return () => document.removeEventListener('click', handleClick, { capture: true })
  }, [loading, navigate, resetCreateSubmitState, t])

  const [form] = Form.useForm()
  const currentUser = useInitialState((state) => state.currentUser)
  const setInitialState = useInitialState((state) => state.setInitialState)
  const refresh = useInitialState((state) => state.refresh)
  const syncEnvCountIfNeeded = useCallback(async () => {
    const teamId = currentUser?.currentTeamId
    if (!teamId) return
    await uploadEnvCountForPrivateDeployment(String(teamId))
  }, [currentUser?.currentTeamId])

  const [groups, setGroups] = useState<GroupItem[]>([])
  const [ipCheckerDefault, setIpCheckerDefault] = useState<string>('https://iprust.io/ip.json')

  const [importData, setImportData] = useState<ImportDataRow[]>([])
  const [uploadFileName, setUploadFileName] = useState('')
  const [platformModalVisible, setPlatformModalVisible] = useState(false)
  const [platformImportError, setPlatformImportError] = useState<string>('')
  const [ownPlatformImportError, setOwnPlatformImportError] = useState<string>('')

  const allowedVersionsMap = {
    Windows: ['11', '10'],
    macOS: ['26', '15', '14', '13', '12', '11', '10'],
    Android: ['15', '14', '13', '12', '11', '10', '9'],
    iOS: ['26', '18', '17', '16', '15'],
    Linux: ['ALL']
  }

  const allowedProxyTypes = ['SOCKS5', 'HTTP']

  const proxyInfoRegex =
    /^([^:[\]]+):(\d+)(?::([^:[\]]+):([^:[\]]+))?(?:\[(https?:\/\/[^[\]]+)\])?$/

  const platformUrlMap: Record<string, string> = {
    'x.com': 'x',
    'twitter.com': 'x',
    'login.live.com': 'login.live',
    'discord.com': 'discord',
    'tiktok.com': 'tiktok',
    'youtube.com': 'youtube',
    'linkedin.com': 'linkedin',
    'facebook.com': 'facebook',
    'stripe.com': 'stripe',
    'instagram.com': 'instagram',
    'reddit.com': 'reddit',
    'quora.com': 'quora',
    'tumblr.com': 'tumblr',
    'web.whatsapp.com': 'whatsapp',
    'whatsapp.com': 'whatsapp',
    'line.me': 'line',
    'zalo.me': 'zalo',
    'telegram.org': 'telegram',
    'netflix.com': 'netflix',
    'steampowered.com': 'steam',
    'shopify.com': 'shopify',
    'amazon.com': 'amazon',
    'alibaba.com': 'alibaba',
    'shopee.com': 'shopee',
    'accounts.google.com': 'google',
    'google.com': 'google',
    'hotmail.com': 'hotmail',
    'mail.yahoo.com': 'yahoo',
    'mail.rambler.ru': 'rambler',
    'paypal.com': 'paypal',
    'alipay.com': 'alipay',
    'temu.com': 'temu',
    'chatgpt.com': 'chatgpt',
    'midjourney.com': 'midjourney',
    'pinduoduo.com': 'pinduoduo',
    'taobao.com': 'taobao',
    'jinritemai.com': 'douyin-shop',
    'jd.com': 'jd',
    'csdn.net': 'csdn',
    'toutiao.com': 'toutiao',
    'weibo.com': 'weibo',
    'github.com': 'github'
  }

  const platformKeywordMap: Record<string, string> = {
    google: 'google',
    x: 'x',
    twitter: 'x',
    facebook: 'facebook',
    instagram: 'instagram',
    insta: 'instagram',
    tiktok: 'tiktok',
    youtube: 'youtube',
    linkedin: 'linkedin',
    discord: 'discord',
    whatsapp: 'whatsapp',
    line: 'line',
    zalo: 'zalo',
    telegram: 'telegram',
    netflix: 'netflix',
    steam: 'steam',
    shopify: 'shopify',
    amazon: 'amazon',
    alibaba: 'alibaba',
    shopee: 'shopee',
    hotmail: 'hotmail',
    yahoo: 'yahoo',
    rambler: 'rambler',
    paypal: 'paypal',
    alipay: 'alipay',
    temu: 'temu',
    chatgpt: 'chatgpt',
    midjourney: 'midjourney',
    pinduoduo: 'pinduoduo',
    taobao: 'taobao',
    'douyin-shop': 'douyin-shop',
    jd: 'jd',
    csdn: 'csdn',
    toutiao: 'toutiao',
    weibo: 'weibo',
    github: 'github'
  }

  const platformCanonicalUrlMap: Record<string, string> = {
    x: 'https://x.com',
    discord: 'https://discord.com',
    tiktok: 'https://www.tiktok.com',
    youtube: 'https://www.youtube.com',
    linkedin: 'https://www.linkedin.com',
    facebook: 'https://www.facebook.com',
    stripe: 'https://stripe.com',
    instagram: 'https://www.instagram.com',
    reddit: 'https://www.reddit.com',
    quora: 'https://www.quora.com',
    tumblr: 'https://www.tumblr.com',
    whatsapp: 'https://web.whatsapp.com',
    line: 'https://line.me',
    zalo: 'https://zalo.me',
    telegram: 'https://telegram.org',
    netflix: 'https://www.netflix.com',
    steam: 'https://store.steampowered.com',
    shopify: 'https://www.shopify.com',
    amazon: 'https://www.amazon.com',
    alibaba: 'https://www.alibaba.com',
    shopee: 'https://shopee.com',
    google: 'https://accounts.google.com',
    hotmail: 'https://www.hotmail.com',
    yahoo: 'https://mail.yahoo.com',
    rambler: 'https://mail.rambler.ru',
    paypal: 'https://www.paypal.com',
    alipay: 'https://www.alipay.com',
    temu: 'https://www.temu.com',
    chatgpt: 'https://chatgpt.com',
    midjourney: 'https://www.midjourney.com',
    pinduoduo: 'https://mms.pinduoduo.com',
    taobao: 'https://login.taobao.com',
    'douyin-shop': 'https://fxg.jinritemai.com',
    jd: 'https://passport.jd.com',
    csdn: 'https://passport.csdn.net',
    toutiao: 'https://mp.toutiao.com',
    weibo: 'https://passport.weibo.com',
    github: 'https://github.com',
    'login.live': 'https://login.live.com'
  }

  const resolveNormalizedUrlForAccountInfo = (raw: string, platform: string): string => {
    const trimmed = raw.trim()
    if (!trimmed) return ''

    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed
    }

    if (/^[^\s/]+\.[^\s/]+/.test(trimmed)) {
      return `https://${trimmed}`
    }

    return platformCanonicalUrlMap[platform] || trimmed
  }

  const resolvePlatformFromUrlOrKeyword = (raw: string): string => {
    const trimmed = raw.trim()
    if (!trimmed) return ''
    try {
      const url = new URL(trimmed)
      const hostname = url.hostname.replace('www.', '')
      const fromUrl = platformUrlMap[hostname]
      if (fromUrl) return fromUrl as string
    } catch {}
    if (/^[^\s/]+\.[^\s/]+/.test(trimmed)) {
      try {
        const url = new URL(`https://${trimmed}`)
        const hostname = url.hostname.replace('www.', '')
        const fromUrl = platformUrlMap[hostname]
        if (fromUrl) return fromUrl as string
      } catch {}
    }
    const lower = trimmed.toLowerCase()
    return platformKeywordMap[lower] || ''
  }

  function validatePlatformAccounts(str: string): string | null {
    if (!str.trim()) {
      return null
    } // 可按需调整是否必填

    try {
      const parsed = JSON.parse(str)
      if (!Array.isArray(parsed)) {
        return t('create.import.platformAccountsMustBeArray')
      }

      for (let i = 0; i < parsed.length; i++) {
        const item = parsed[i]
        if (
          typeof item !== 'object' ||
          item === null ||
          !('platformUrl' in item) ||
          !('platformUserName' in item) ||
          !('platformPassword' in item) ||
          !('platformEfa' in item)
        ) {
          return t('create.import.accountMissingFields', { index: i + 1 })
        }
        for (const key of ['platformUrl', 'platformUserName', 'platformPassword', 'platformEfa']) {
          if (typeof item[key] !== 'string') {
            return t('create.import.accountFieldMustBeString', { index: i + 1, field: key })
          }
        }
        const platform = resolvePlatformFromUrlOrKeyword(item.platformUrl as string)
        if (!platform) {
          return t('create.import.platformAccountUnknownPlatform', {
            index: i + 1,
            defaultValue:
              '第 {{index}} 条平台账号的 platformUrl 无法识别，请填写完整登录地址或常见平台名称（如 https://accounts.google.com 或 Google）'
          })
        }
      }
      return null
    } catch {
      return t('create.import.platformAccountsMustBeValidJSON')
    }
  }
  function validateStartupPages(str: string): string | null {
    if (!str.trim()) {
      return null
    } // 可调整是否必填

    let urls: string[] = []

    // 尝试 JSON 数组格式，例如：["https://x.com","https://www.baidu.com"]
    if (str.trim().startsWith('[')) {
      try {
        const parsed = JSON.parse(str)
        if (!Array.isArray(parsed)) {
          return t('create.import.startupPagesMustBeArray')
        }
        urls = parsed
      } catch {
        return t('create.import.startupPagesMustBeValidJSON')
      }
    } else {
      // 逗号分隔的字符串格式，例如："https://x.com,https://www.baidu.com"
      urls = str
        .split(',')
        .map((u) => u.trim())
        .filter((u) => u)
    }

    // 验证每个 URL
    for (let i = 0; i < urls.length; i++) {
      const url = urls[i]
      if (typeof url !== 'string') {
        return t('create.import.startupPageElementMustBeString', { index: i + 1 })
      }
      if (!/^https?:\/\//.test(url)) {
        return t('create.import.startupPageMustStartWithHttp', { index: i + 1 })
      }
    }
    return null
  }

  function validateCookies(str: string): string | null {
    if (!str.trim()) {
      return null
    } // 根据需求调整是否必填

    try {
      const parsed = JSON.parse(str)
      if (!Array.isArray(parsed)) {
        return t('create.import.cookieMustBeArray')
      }

      for (let i = 0; i < parsed.length; i++) {
        const item = parsed[i]
        if (typeof item !== 'object' || item === null) {
          return t('create.import.cookieElementMustBeObject', { index: i + 1 })
        }

        for (const key of ['name', 'value', 'domain']) {
          if (!(key in item)) {
            return t('create.import.cookieMissingField', { index: i + 1, field: key })
          }
          if (typeof item[key] !== 'string') {
            return t('create.import.cookieFieldMustBeString', { index: i + 1, field: key })
          }
        }
      }

      return null
    } catch {
      return t('create.import.cookieMustBeValidJSON')
    }
  }

  function validateRemark(str: string): string | null {
    if (!str) {
      return null
    } // 允许空备注
    if (str.length > 200) {
      return t('create.batch.remarkMaxLength', { max: 200 })
    }
    // 可以根据需要加更多规则，比如不能包含特殊字符等
    return null
  }

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: false,
    showUploadList: false,
    customRequest: async ({ file, onSuccess, onError }) => {
      try {
        const fileName = (file as File).name
        setUploadFileName(fileName)

        const reader = new FileReader()

        reader.onload = (e) => {
          try {
            const data = new Uint8Array(e.target?.result as ArrayBuffer)
            const workbook = XLSX.read(data, { type: 'array' })
            const sheetName = workbook.SheetNames[0]
            const worksheet = workbook.Sheets[sheetName]
            const json = XLSX.utils.sheet_to_json<ImportDataRow>(worksheet, { defval: '' })

            const validRows = json
              .slice(3)
              .filter((row): row is ImportDataRow => Boolean(row['环境名称']))

            // 检查是否为空
            if (validRows.length === 0) {
              if (json.length > 3) {
                // 有数据行但没有有效的"环境名称"，可能是其他平台的数据格式
                const firstRowKeys = Object.keys(json[3] || json[0])
                throw new Error(
                  `未找到有效数据！请确认是否使用了正确的模板格式。\n检测到的列名：${firstRowKeys.slice(0, 5).join(', ')}${firstRowKeys.length > 5 ? '...' : ''}\n需要的列名：环境名称、操作系统、系统版本等`
                )
              } else {
                // Excel 文件中没有足够的数据行
                throw new Error(
                  '未找到有效数据！请确认 Excel 文件是否包含数据（数据应从第4行开始）。'
                )
              }
            }
            // 校验字段是否存在、格式是否正确
            for (let i = 0; i < validRows.length; i++) {
              const row = validRows[i]
              const env = row['环境名称']?.toString().trim()
              const osStr = row['操作系统']?.toString().trim()
              const osVersionStr = row['系统版本']?.toString().trim()
              const proxyType = row['代理类型']?.toString().trim()
              const proxyStr = row['代理信息']?.toString().trim()
              const fetchStrategy = row['提取方式']?.toString().trim()
              const fetchUrl = row['api链接']?.toString().trim()
              const avoidUsedIpRaw = row['校验重复']?.toString().trim()
              const platformAccounts = row['平台账号']?.toString().trim() ?? ''
              const startupPages = row['启动页']?.toString().trim() ?? ''
              const cookieStr = row['Cookie']?.toString().trim() ?? ''
              const remark = row['备注']?.toString().trim() ?? ''

              // const userAgentStr = row['User-Agent']?.toString().trim() ?? ''

              if (!env) {
                throw new Error(`第 ${i + 5} 行：缺少"环境名称"`)
              }

              type OSKey = keyof typeof allowedVersionsMap

              if (osStr) {
                if (
                  (['Windows', 'macOS', 'Android', 'iOS', 'Linux'] as OSKey[]).includes(
                    osStr as OSKey
                  )
                ) {
                  const allowedVersions = allowedVersionsMap[osStr as OSKey]
                  if (osVersionStr && !allowedVersions.includes(osVersionStr)) {
                    throw new Error(
                      `第 ${i + 5} 行："系统版本"不支持（当前值为：${osVersionStr}）。支持的版本：${allowedVersions.join(', ')}`
                    )
                  }
                } else {
                  throw new Error(
                    `第 ${i + 5} 行："操作系统"字段不合法（当前值为：${osStr}）。支持的操作系统：Windows, macOS, Android, iOS, Linux`
                  )
                }
              }

              // 校验代理类型（如果字段存在）
              if (proxyType && !allowedProxyTypes.includes(proxyType.toUpperCase())) {
                throw new Error(
                  `第 ${i + 5} 行：“代理类型”只能为 SOCKS5 或 HTTP（当前值为：${proxyType}）`
                )
              }

              const hasProxyInfo = !!proxyStr

              // 校验代理信息格式
              if (proxyStr && !proxyInfoRegex.test(proxyStr)) {
                throw new Error(
                  `第 ${i + 5} 行：“代理信息”格式错误，应为 主机:端口:用户名:密码[刷新URL]（用户名/密码/刷新URL 可省略）`
                )
              }

              if (!hasProxyInfo && fetchStrategy) {
                if (!['on_env_open', 'on_ip_invalid'].includes(fetchStrategy)) {
                  throw new Error(
                    `第 ${i + 5} 行：“提取方式”只能为 on_env_open 或 on_ip_invalid（当前值为：${fetchStrategy}）`
                  )
                }
              }

              if (!hasProxyInfo && fetchUrl) {
                if (!/^https?:\/\//i.test(fetchUrl)) {
                  throw new Error(
                    `第 ${i + 5} 行：“api链接”格式错误，必须以 http:// 或 https:// 开头（当前值为：${fetchUrl}）`
                  )
                }
              }

              if (!hasProxyInfo && avoidUsedIpRaw) {
                const lower = avoidUsedIpRaw.toLowerCase()
                if (!['true', 'false', '1', '0', '是', '否', 'yes', 'no'].includes(lower)) {
                  throw new Error(
                    `第 ${i + 5} 行：“校验重复”只能为 true/false、1/0、是/否、yes/no（当前值为：${avoidUsedIpRaw}）`
                  )
                }
              }

              // 平台账号 JSON 格式校验
              const platformErr = validatePlatformAccounts(platformAccounts)
              if (platformErr) {
                throw new Error(`第 ${i + 5} 行：“平台账号”字段错误，${platformErr}`)
              }

              const startupPagesErr = validateStartupPages(startupPages)
              if (startupPagesErr) {
                throw new Error(`第 ${i + 5} 行：“启动页”字段错误，${startupPagesErr}`)
              }

              const cookieErr = validateCookies(cookieStr)
              if (cookieErr) {
                throw new Error(`第 ${i + 5} 行：“Cookie”字段错误，${cookieErr}`)
              }

              const remarkErr = validateRemark(remark)
              if (remarkErr) {
                throw new Error(`第 ${i + 5} 行：“备注”字段错误，${remarkErr}`)
              }
            }

            // 最终检查：确保至少有1条数据
            if (validRows.length === 0) {
              throw new Error('导入失败：没有找到有效的数据行！')
            }
            setImportData(validRows as ImportDataRow[])
            setOwnPlatformImportError('')
            onSuccess?.('ok')
            showSuccess(t('create.import.importSuccess') + ` ${validRows.length}`)
          } catch (err: any) {
            onError?.(err as any)
            const errorMessage = err instanceof Error ? err.message : t('create.unknown')
            setOwnPlatformImportError(errorMessage)
            setImportData([])
            showError(t('create.import.importFailed') + `，${errorMessage}`)
          }
        }

        reader.onerror = function (this: FileReader, ev: ProgressEvent<FileReader>) {
          onError?.(ev as any)
        }
        reader.readAsArrayBuffer(file as File)
      } catch (err) {
        onError?.(err as any)
        setOwnPlatformImportError(t('create.import.fileRequired'))
        setImportData([])
        showError(t('create.import.fileRequired'))
      }
    }
  }

  const cancelUpload = () => {
    setUploadFileName('')
    setImportData([])
    setPlatformImportError('')
    setOwnPlatformImportError('')
  }

  // 处理 AdsPower 平台数据
  const processAdsPowerData = (workbook: XLSX.WorkBook): ImportDataRow[] => {
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const json = XLSX.utils.sheet_to_json<any>(worksheet, { defval: '' })

    if (json.length === 0) {
      return []
    }

    // 打印第一行数据的所有字段名
    // console.log('AdsPower 第一行的字段名:', Object.keys(json[0]))

    const validRows: ImportDataRow[] = []

    for (let i = 0; i < json.length; i++) {
      const row = json[i]
      // console.log(`AdsPower 第 ${i + 1} 行数据:`, row)

      // 根据 UA 规则推断操作系统与系统版本（Windows / macOS / Android / iOS / Linux）
      const adspUa = (row['ua'] || '').toString().trim()
      const parsedUA = parseUA(adspUa)

      // 处理代理信息
      let proxyType = ''
      let proxyInfo = ''

      if (row['proxytype'] && row['proxytype'] !== 'noproxy') {
        proxyType = row['proxytype'].toUpperCase()
        proxyInfo = row['proxy'] || ''
      }

      // 处理平台账号 - 转换为 JSON 数组格式
      let platformAccounts = ''
      if (row['platform'] && row['username']) {
        const accountObj = {
          platformUrl: row['platform'].startsWith('http')
            ? row['platform']
            : `https://${row['platform']}`,
          platformUserName: row['username'] || '',
          platformPassword: row['password'] || '',
          platformEfa: row['fakey'] || ''
        }
        platformAccounts = JSON.stringify([accountObj])
      }

      // 处理启动页 - 转换为 JSON 数组格式
      let startupPages = ''
      if (row['tab']) {
        const tabs = row['tab']
          .split(',')
          .map((t: string) => t.trim())
          .filter((t: string) => t)
        startupPages = JSON.stringify(tabs)
      }

      const mappedRow: ImportDataRow = {
        环境名称: row['name'] || row['名称'] || row['id'] || row['acc_id'] || row['环境名称'] || '',
        操作系统: parsedUA.os,
        系统版本: parsedUA.osVersion,
        代理类型: proxyType,
        代理信息: proxyInfo,
        平台账号: platformAccounts,
        启动页: startupPages,
        Cookie: row['cookie'] || '',
        备注: row['remark'] || row['备注'] || '',
        'User-Agent': row['ua'] || ''
      }

      // console.log(`AdsPower 第 ${i + 1} 行映射结果:`, mappedRow)

      if (mappedRow.环境名称) {
        validRows.push(mappedRow)
        // console.log(`AdsPower 第 ${i + 1} 行已添加到 validRows`)
      } else {
        // console.warn(`AdsPower 第 ${i + 1} 行环境名称为空，跳过`)
      }
    }

    // console.log('AdsPower 转换后数据:', validRows)
    return validRows
  }

  // 处理 BitBrowser 平台数据
  const processBitBrowserData = (workbook: XLSX.WorkBook): ImportDataRow[] => {
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const json = XLSX.utils.sheet_to_json<any>(worksheet, { defval: '' })
    // console.log('BitBrowser 导入数据:', json)
    // console.log('BitBrowser 数据条数:', json.length)

    if (json.length === 0) {
      // console.warn('BitBrowser Excel 为空')
      return []
    }

    // 打印第一行数据的所有字段名
    // if (json.length > 0) {
    //   console.log('BitBrowser 第一行的字段名:', Object.keys(json[0]))
    // }

    const validRows: ImportDataRow[] = []

    // BitBrowser 前两行是说明，从第3行（索引2）开始处理
    for (let i = 1; i < json.length; i++) {
      const row = json[i]
      // console.log(`BitBrowser 第 ${i + 1} 行数据:`, row)

      // 根据 UA 规则推断操作系统与系统版本（与 AdsPower 导入保持一致）
      const bitUa = (row['User Agent'] || '').toString().trim()
      const parsedUA = parseUA(bitUa)

      // 处理代理信息
      let proxyType = ''
      let proxyInfo = ''

      if (row['代理类型']) {
        const proxyTypeStr = row['代理类型'].toString().trim()
        if (proxyTypeStr && proxyTypeStr !== '直连模式') {
          proxyType = proxyTypeStr.toUpperCase()
          proxyInfo = row['代理信息'] || ''
        }
      }

      // 处理平台账号 - 转换为 JSON 数组格式
      let platformAccounts = ''
      if (row['账号平台'] && row['用户名']) {
        const accountObj = {
          platformUrl: row['账号平台'] || '',
          platformUserName: row['用户名'] || '',
          platformPassword: row['密码'] || '',
          platformEfa: row['2FA秘钥'] || ''
        }
        platformAccounts = JSON.stringify([accountObj])
      }

      // 处理启动页 - 转换为 JSON 数组格式
      let startupPages = ''
      if (row['打开指定网址']) {
        const tabs = row['打开指定网址']
          .split(',')
          .map((t: string) => t.trim())
          .filter((t: string) => t)
        startupPages = JSON.stringify(tabs)
      }

      const mappedRow: ImportDataRow = {
        环境名称: row['窗口名称'] || '',
        操作系统: parsedUA.os,
        系统版本: parsedUA.osVersion,
        代理类型: proxyType,
        代理信息: proxyInfo,
        平台账号: platformAccounts,
        启动页: startupPages,
        Cookie: row['Cookie'] || '',
        备注: row['窗口备注'] || '',
        'User-Agent': row['User Agent'] || ''
      }

      // console.log(`BitBrowser 第 ${i + 1} 行映射结果:`, mappedRow)

      if (mappedRow.环境名称) {
        validRows.push(mappedRow)
        // console.log(`BitBrowser 第 ${i + 1} 行已添加到 validRows`)
      } else {
        // console.warn(`BitBrowser 第 ${i + 1} 行环境名称为空，跳过`)
      }
    }

    // console.log('BitBrowser 转换后数据:', validRows)
    return validRows
  }

  // 处理平台文件选择
  const handlePlatformFileSelect = (platform: string): void => {
    setPlatformModalVisible(false)

    // 创建隐藏的文件输入元素
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.xlsx,.xls'

    input.onchange = async (e): Promise<void> => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      try {
        const fileName = file.name
        setUploadFileName(`${platform} - ${fileName}`)

        const reader = new FileReader()

        reader.onload = (e): void => {
          try {
            const data = new Uint8Array(e.target?.result as ArrayBuffer)
            const workbook = XLSX.read(data, { type: 'array' })

            let validRows: ImportDataRow[] = []

            // 根据平台选择不同的处理逻辑
            if (platform === 'AdsPower') {
              validRows = processAdsPowerData(workbook)
            } else if (platform === 'BitBrowser') {
              validRows = processBitBrowserData(workbook)
            } else {
              throw new Error('未知的平台类型')
            }

            // 注意：从其他平台导入时，只做基本验证，不进行严格的格式校验
            // 因为其他平台的数据格式可能与本平台不完全一致
            if (validRows.length === 0) {
              throw new Error('未找到有效的环境数据')
            }

            // console.log('准备设置 importData，validRows 长度:', validRows.length)
            // console.log('准备设置 importData，validRows 内容:', validRows)
            setImportData(validRows)
            setPlatformImportError('')
            // console.log('已设置 importData')
            showSuccess(`从 ${platform} 导入成功，共 ${validRows.length} 条数据`)
          } catch (err: any) {
            const errorMessage = err instanceof Error ? err.message : t('create.unknown')
            setPlatformImportError(errorMessage)
            setImportData([])
            showError(t('create.import.importFailed') + `，${errorMessage}`)
          }
        }

        reader.onerror = function (): void {
          setPlatformImportError('读取 Excel 文件失败')
          setImportData([])
          showError('读取 Excel 文件失败')
        }
        reader.readAsArrayBuffer(file)
      } catch {
        setPlatformImportError('读取 Excel 文件失败，请检查文件格式')
        setImportData([])
        showError('读取 Excel 文件失败，请检查文件格式')
      }
    }

    // 触发文件选择
    input.click()
  }

  const toExportEnvsTemplates = async () => {
    try {
      const res = await exportEnvsTemplates() // 返回 BaseResponse<any>

      if (!res.data) {
        throw new Error('没有数据可导出')
      }

      // 假设服务端返回的是 ArrayBuffer 或 Uint8Array
      const blob = new Blob([res.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      saveAs(blob, 'envs_template.xlsx')
    } catch (err) {
      console.error('导出失败', err)
    }
  }

  useEffect(() => {
    const fetchGroups = async () => {
      const res = await getGroupsData() // 可分页处理
      if (res && res.data) {
        const transformedGroups = res.data.map((group: GroupItem) => ({
          ...group,
          value: group.id,
          label: group.name
        }))
        const groupsWithDefault = [
          { value: 0, label: t('create.batch.defaultGroup') }, // 新增的默认选项
          ...transformedGroups // 原始数据
        ]
        setGroups(groupsWithDefault)
      }
    }
    fetchGroups()
  }, [t])

  const [versions, setVersions] = useState<CoreVersion[]>([])

  // ✅ 优化：只在组件挂载时获取版本列表，移除 t 依赖避免重复请求
  useEffect(() => {
    getCoreVersions().then((res) => {
      if (res.success) {
        setVersions(res.data)

        if (res.data.length > 0) {
          const defaultKernel = res.data[0]
          const kernelValue = defaultKernel.label
          const currentValues = form.getFieldsValue()
          const newUA = generateRandomUserAgent(kernelValue, currentValues.os)
          const newData = {
            ...currentValues,
            kernel: kernelValue,
            userAgent: newUA
          }
          setFormData(newData)
          form.setFieldsValue(newData)
        }
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const randomDevice = getCreateDeviceByOS('Windows') // 默认使用Windows

  useEffect(() => {
    const initIPChecker = async (): Promise<void> => {
      const fallback = 'https://iprust.io/ip.json'
      let next = fallback

      if (window.api && typeof window.api.get === 'function') {
        try {
          const cacheKey = `globalSettings_${currentUser?.currentTeamId}`
          const res = await window.api.get(cacheKey)
          const data = (res as { data?: { ipCheckList?: any } | null }).data
          const list =
            data && Array.isArray((data as { ipCheckList?: any }).ipCheckList)
              ? (data as { ipCheckList?: any }).ipCheckList
              : undefined
          if (Array.isArray(list) && typeof list[0] === 'string' && list[0]) {
            next = list[0]
          }
        } catch {}
      }

      setIpCheckerDefault(next)

      const current = form.getFieldValue('IPChecker') as string | undefined
      if (!current) {
        form.setFieldsValue({ IPChecker: next })
        setFormData((prev) => ({ ...prev, IPChecker: next }))
      }
    }

    void initIPChecker()
  }, [currentUser?.currentTeamId, form])

  // 初始表单数据
  // 默认 cpu/ram 取**同一台**真实设备的配对配置（此前两者各自从选项池独立随机）
  const defaultHardwareProfile = getReasonableHardwareProfile('Windows')

  const initialFormData: FormData = {
    browserName: '',
    os: 'Windows',
    browser: 'chrome',
    platformVersion: '15.0.0',
    kernel: '135',
    userAgent: generateRandomUserAgent('135', 'Windows'),
    isEncrypt: false,
    proxyType: 'direct',
    rawProxyInput: '', // 新增字段
    webrtc: 'disable',
    timezone: { mode: 'ip', value: '' },
    timezoneBaseIp: true,
    geolocation: { mode: 'ip', value: { lat: '', lng: '' } },
    geolocationBaseIp: true,
    language: { mode: 'ip', value: '' },
    languageBaseIp: true,
    uiLanguage: { mode: 'ip', value: '' },
    uiLanguageBaseIp: true,
    resolution: {
      mode: 'custom',
      value: getRandomResolutionForOS('Windows')
    },
    windowSize: { mode: 'default', value: { width: 1000, height: 1000 } },
    fonts: { mode: 'custom', value: randomFonts(undefined, 'Windows') },
    webgl: {
      mode: 'custom',
      value: {
        glVendor: randomDevice.glVendor,
        glRender: randomDevice.glRender
      }
    },
    webgpu: {
      mode: 'webgl',
      value: {
        gpuVendor: randomDevice.gpuVendor,
        gpuArch: randomDevice.gpuArch
      }
    },
    canvas: { mode: 'random', value: true },
    audioContext: { mode: 'random', value: true },
    speechVoices: { mode: 'random', value: true },
    clientRects: { mode: 'random', value: true },
    doNotTrack: { mode: 'enable', value: true },
    cpu: { mode: 'custom', value: defaultHardwareProfile.cpu },
    ram: { mode: 'custom', value: defaultHardwareProfile.ram },
    deviceMedia: { mode: 'random', value: true },
    deviceName: { mode: 'custom', value: generateRandomDeviceNameForOS('Windows') },
    macAddress: { mode: 'custom', value: generateRandomMacAddress() },
    portScanProtection: { mode: 'disable', value: '' },
    hardwareAcceleration: {
      mode: 'enable',
      value: true
    },
    battery: { mode: 'privacy', value: true },
    bluetooth: { mode: 'privacy', value: true },
    disableTLS: { mode: 'disable', value: [] },
    disableSandbox: {
      mode: 'disable',
      value: false
    },
    startupParams: '',
    proxyHost: '',
    proxyUsername: '',
    proxyPassword: '',
    proxyPort: 0,
    groupId: '',
    startPage: {
      mode: 'none',
      value: []
    },
    otherConfig: {
      openConfigPage: true,
      checkPage: true,
      extensionTab: false
    },
    accountInfo: [
      {
        url: '',
        platform: '',
        account: '',
        password: '',
        twofa: '',
        security: true
      }
    ],
    seed: Math.floor(Math.random() * 10000),
    proxy: '',
    proxyId: undefined,
    proxyTimezone: '',
    IPChecker: ipCheckerDefault,
    remark: '',
    tags: [],
    cookie: '',
    disableImages: false,
    randomFingerprint: false,
    syncCookies: true,
    syncTabs: false,
    syncIndexedDb: false,
    syncLocalStorage: false,
    syncBookmark: false,
    syncPasswords: false,
    syncHistory: false,
    syncExtensions: false,
    syncSessionStorage: false,
    clearCacheOnStart: false,
    clearCachePreserveExtensionsOnStart: false,
    clearCookiesOnStart: false,
    clearHistoryOnStart: false,
    blockLargeImages: false,
    maxImageKB: 300,
    disableMediaAutoplay: false,
    muteAllMedia: false,
    disableGoogleTranslate: false,
    disableSavePasswordPrompt: false,
    disableNotifications: false,
    blockClipboardRead: false,
    stopOnNetworkIssue: false,
    stopOnIPChange: false,
    stopOnCountryChange: false
  }
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const hasAppliedEnvTemplateRef = useRef(false)

  const cpuSelectOptions = useMemo(
    () =>
      getCpuOptionsForOS(formData.os).map((value) => ({
        label: `${value}${t('create.batch.cores')}`,
        value
      })),
    [formData.os, t]
  )

  const ramSelectOptions = useMemo(
    () =>
      getRamOptionsForOS(formData.os).map((value) => ({
        label: `${value}GB`,
        value
      })),
    [formData.os]
  )
  const resolutionOptions = useMemo(
    () => getResolutionOptionsForOS(formData.os).map((res) => ({ label: res, value: res })),
    [formData.os]
  )

  useEffect(() => {
    // console.log('Form data changed, calling callback with:', formData);
    onFormDataChange?.(formData)
  }, [formData, onFormDataChange])

  useEffect(() => {
    const loadEnvTemplate = async (): Promise<void> => {
      const cacheKey = `globalSettings_${currentUser?.currentTeamId}`
      let envTemplate: any

      try {
        const cached = await window.api.get(cacheKey)
        envTemplate = (cached as any)?.data?.envTemplate
      } catch (error) {
        console.error('Failed to read global settings cache for env template', error)
      }

      if (!envTemplate) {
        try {
          const res = await getGlobalSettings()
          if (res.success) {
            envTemplate = (res.data as any)?.envTemplate
            await window.api.save(cacheKey, res.data)
          }
        } catch (error) {
          console.error('Failed to fetch global settings for env template', error)
        }
      }

      // 即使 envTemplate 为空，也要应用默认值
      const tmpl = envTemplate || {}

      const normalized: Partial<FormData> = {
        disableImages: !!tmpl.disableImages,
        randomFingerprint: !!tmpl.randomFingerprint,
        syncCookies:
          tmpl.syncCookies !== undefined ? !!tmpl.syncCookies : initialFormData.syncCookies,
        syncTabs: !!tmpl.syncTabs,
        syncIndexedDb: !!tmpl.syncIndexedDb,
        syncLocalStorage: !!tmpl.syncLocalStorage,
        syncBookmark: !!tmpl.syncBookmark,
        syncPasswords: !!tmpl.syncPasswords,
        syncHistory: !!tmpl.syncHistory,
        syncExtensions: !!tmpl.syncExtensions,
        syncSessionStorage: !!tmpl.syncSessionStorage,
        clearCacheOnStart: !!tmpl.clearCacheOnStart,
        clearCachePreserveExtensionsOnStart: !!tmpl.clearCachePreserveExtensionsOnStart,
        clearCookiesOnStart: !!tmpl.clearCookiesOnStart,
        clearHistoryOnStart: !!tmpl.clearHistoryOnStart,
        blockLargeImages: !!tmpl.blockLargeImages,
        maxImageKB:
          typeof tmpl.maxImageKB === 'number' && tmpl.maxImageKB >= 0
            ? tmpl.maxImageKB
            : initialFormData.maxImageKB,
        disableMediaAutoplay: !!tmpl.disableMediaAutoplay,
        muteAllMedia: !!tmpl.muteAllMedia,
        disableGoogleTranslate: !!tmpl.disableGoogleTranslate,
        disableSavePasswordPrompt: !!tmpl.disableSavePasswordPrompt,
        disableNotifications: !!tmpl.disableNotifications,
        blockClipboardRead: !!tmpl.blockClipboardRead,
        stopOnNetworkIssue: !!tmpl.stopOnNetworkIssue,
        stopOnIPChange: !!tmpl.stopOnIPChange,
        stopOnCountryChange: !!tmpl.stopOnCountryChange,
        // 指纹相关字段 - 默认值为 true（启用随机噪声）
        canvas: {
          mode: (tmpl.canvas ?? true) ? 'random' : 'real',
          value: !!(tmpl.canvas ?? true)
        },
        audioContext: {
          mode: (tmpl.audioContext ?? true) ? 'random' : 'real',
          value: !!(tmpl.audioContext ?? true)
        },
        speechVoices: {
          mode: (tmpl.speechVoices ?? true) ? 'random' : 'real',
          value: !!(tmpl.speechVoices ?? true)
        },
        clientRects: {
          mode: (tmpl.clientRects ?? true) ? 'random' : 'real',
          value: !!(tmpl.clientRects ?? true)
        },
        ...(tmpl.webrtc ? { webrtc: tmpl.webrtc } : {}),
        ...(tmpl.timezone ? { timezone: { mode: tmpl.timezone, value: '' } } : {}),
        ...(tmpl.geolocation
          ? { geolocation: { mode: tmpl.geolocation, value: { lat: '', lng: '' } } }
          : {}),
        ...(tmpl.language ? { language: { mode: tmpl.language, value: '' } } : {}),
        ...(tmpl.uiLanguage ? { uiLanguage: { mode: tmpl.uiLanguage, value: '' } } : {}),
        ...(tmpl.doNotTrack !== undefined
          ? {
              doNotTrack: {
                mode: tmpl.doNotTrack ? 'enable' : 'disable',
                value: !!tmpl.doNotTrack
              }
            }
          : {}),
        ...(tmpl.portScanProtection !== undefined
          ? {
              portScanProtection: {
                mode: tmpl.portScanProtection ? 'enable' : 'disable',
                value: ''
              }
            }
          : {}),
        ...(tmpl.bluetooth !== undefined
          ? {
              bluetooth: {
                mode: tmpl.bluetooth ? 'privacy' : 'real',
                value: !!tmpl.bluetooth
              }
            }
          : {}),
        ...(tmpl.battery !== undefined
          ? {
              battery: {
                mode: tmpl.battery ? 'privacy' : 'real',
                value: !!tmpl.battery
              }
            }
          : {}),
        ...(tmpl.hardwareAcceleration !== undefined
          ? {
              hardwareAcceleration: {
                mode: tmpl.hardwareAcceleration ? 'enable' : 'disable',
                value: !!tmpl.hardwareAcceleration
              }
            }
          : {}),
        ...(tmpl.disableSandbox !== undefined
          ? {
              disableSandbox: {
                mode: tmpl.disableSandbox ? 'enable' : 'disable',
                value: !!tmpl.disableSandbox
              }
            }
          : {}),
        ...(tmpl.disableTLS !== undefined
          ? { disableTLS: { mode: tmpl.disableTLS ? 'enable' : 'disable', value: [] } }
          : {}),
        ...(tmpl.cpu?.mode ? { cpu: { mode: tmpl.cpu.mode, value: tmpl.cpu.value ?? 4 } } : {}),
        ...(tmpl.ram?.mode ? { ram: { mode: tmpl.ram.mode, value: tmpl.ram.value ?? 8 } } : {}),
        ...(tmpl.startupParams !== undefined ? { startupParams: tmpl.startupParams } : {})
      }

      const mergedForForm = {
        ...form.getFieldsValue(),
        ...normalized
      }

      hasAppliedEnvTemplateRef.current = true
      setFormData((prev) => ({ ...prev, ...normalized }))
      form.setFieldsValue(mergedForForm)
    }

    loadEnvTemplate()
  }, [currentUser?.currentTeamId, form])

  const handleRandomize = (field: keyof FormData): void => {
    // 使用表单当前值而不是 state，避免覆盖用户未保存的修改
    const currentValues = form.getFieldsValue(true) as FormData
    const newData = { ...currentValues }
    switch (field) {
      case 'userAgent': {
        const version = newData.kernel
        const os_fp = currentValues.os
        // 刷新 UA 时保留当前设备，不随机选择新设备
        const newUA = generateRandomUserAgent(
          version,
          os_fp,
          newData.platformVersion,
          newData.mobileDevice
        )
        newData.userAgent = newUA
        break
      }
      case 'timezone':
        newData.timezone = {
          mode: 'custom',
          value: timezones[Math.floor(Math.random() * timezones.length)]
        }
        break
      case 'language':
        newData.language = {
          mode: 'ip',
          value: ''
        }
        newData.languageBaseIp = true
        break
      case 'uiLanguage':
        newData.uiLanguage = {
          mode: 'ip',
          value: ''
        }
        newData.uiLanguageBaseIp = true
        break
      case 'resolution':
        newData.resolution = {
          mode: 'custom',
          value: getRandomResolutionForOS(newData.os, newData.mobileDevice)
        }
        break
      case 'fonts': {
        newData.fonts = {
          mode: 'custom',
          value: randomFonts(undefined, newData.os)
        }
        break
      }
      case 'webgl': {
        const currentOS = newData.os || 'Windows'
        const randomDevice = getCreateDeviceByOS(currentOS)
        newData.webgl = {
          mode: 'custom',
          value: {
            glVendor: randomDevice.glVendor,
            glRender: randomDevice.glRender
          }
        }
        if (newData.webgpu?.mode === 'webgl') {
          newData.webgpu = {
            mode: 'webgl',
            value: {
              gpuArch: randomDevice.gpuArch,
              gpuVendor: randomDevice.gpuVendor
            }
          }
        }
        break
      }

      case 'deviceName': {
        const os_fp = newData.os
        if (os_fp === 'Android' || os_fp === 'iOS') {
          const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)
          if (randomDevice) {
            newData.mobileDevice = randomDevice
            newData.deviceName = {
              mode: 'custom',
              value: randomDevice.name
            }
            newData.resolution = {
              mode: 'custom',
              value: randomDevice.resolution
            }
            newData.userAgent = generateRandomUserAgent(
              newData.kernel,
              os_fp,
              newData.platformVersion,
              randomDevice
            )
            break
          }
        }

        newData.deviceName = {
          mode: 'custom',
          value: generateRandomDeviceNameForOS(newData.os, newData.mobileDevice)
        }
        break
      }

      case 'macAddress': {
        newData.macAddress = {
          mode: 'custom',
          value: generateRandomMacAddress()
        }
        break
      }

      case 'geolocation':
        newData.geolocation = {
          mode: 'custom',
          value: {
            lat: (Math.random() * 180 - 90).toFixed(4),
            lng: (Math.random() * 360 - 180).toFixed(4)
          }
        }
        break
      case 'mobileDevice': {
        const os_fp = newData.os
        if (os_fp === 'Android' || os_fp === 'iOS') {
          const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)
          if (randomDevice) {
            newData.mobileDevice = randomDevice
            newData.resolution = {
              mode: 'custom',
              value: randomDevice.resolution
            }
            newData.userAgent = generateRandomUserAgent(
              newData.kernel,
              os_fp,
              newData.platformVersion,
              randomDevice
            )
            if (newData.deviceName?.mode === 'custom') {
              newData.deviceName = {
                ...newData.deviceName,
                value: generateRandomDeviceNameForOS(os_fp, randomDevice)
              }
            }
          }
        }
        break
      }
    }

    setFormData(newData)
    form.setFieldsValue(newData)
  }

  // 处理 OS 版本切换（用于 renderOSOption 的回调，避免闭包问题）
  const handleVersionChange = useCallback(
    (osName: string, version: string) => {
      // 使用表单当前值而不是 state，避免覆盖用户未保存的修改
      const currentValues = form.getFieldsValue(true) as FormData
      const isMobile = osName === 'Android' || osName === 'iOS'

      // 处理移动设备选择
      let mobileDevice: MobileDevice | undefined = currentValues.mobileDevice
      if (isMobile) {
        // 如果是同一系统下切换版本，保留当前设备
        if (currentValues.os === osName && currentValues.mobileDevice) {
          mobileDevice = currentValues.mobileDevice
        } else {
          // 切换到新系统，随机选择设备
          mobileDevice = getRandomMobileDeviceForOS(osName, version)
        }
      } else {
        mobileDevice = undefined
      }

      // 生成新的 UA
      const newUA = generateRandomUserAgent(currentValues.kernel, osName, version, mobileDevice)

      // 如果WebGL模式是自定义，根据新的操作系统更新显卡设置
      let updatedWebGL = currentValues.webgl
      let updatedWebGPU = currentValues.webgpu

      if (currentValues.webgl?.mode === 'custom') {
        // 传机型，让 GPU 收窄到该机型真实 SoC 阵营
        const randomDevice = getCreateDeviceByOS(osName, mobileDevice?.name)
        updatedWebGL = {
          mode: 'custom',
          value: {
            glVendor: randomDevice.glVendor,
            glRender: randomDevice.glRender
          }
        }

        // 如果WebGPU模式是"基于WebGL"，同时更新WebGPU设置
        if (currentValues.webgpu?.mode === 'webgl') {
          const gpuInfo = getGPUInfo(randomDevice.glRender, randomDevice.glVendor)
          if (gpuInfo) {
            updatedWebGPU = {
              mode: 'webgl',
              value: {
                gpuVendor: gpuInfo.gpuVendor,
                gpuArch: gpuInfo.gpuArch
              }
            }
          }
        }
      }

      const newData = {
        ...currentValues,
        os: osName,
        platformVersion: version,
        mobileDevice: mobileDevice,
        ...(currentValues.deviceName?.mode === 'custom'
          ? {
              deviceName: {
                ...currentValues.deviceName,
                value: generateRandomDeviceNameForOS(osName, mobileDevice)
              }
            }
          : {}),
        resolution:
          isMobile || currentValues.os !== osName
            ? {
                mode: 'custom' as const,
                value: getRandomResolutionForOS(osName, mobileDevice)
              }
            : currentValues.resolution,
        // 切换系统时按新 OS 重算字体，避免残留上一个平台的专有字体
        fonts:
          currentValues.os !== osName
            ? { mode: 'custom' as const, value: randomFonts(undefined, osName) }
            : currentValues.fonts,
        userAgent: newUA,
        webgl: updatedWebGL,
        webgpu: updatedWebGPU
      }

      setFormData(newData)
      form.setFieldsValue(newData)
    },
    [form]
  )

  const processFormData = (data: FormData): SubmitData => {
    const result: Partial<SubmitData> = {
      browserName: data.browserName,
      os: data.os,
      platformVersion: data.platformVersion,
      kernel: data.kernel,
      browser: data.browser,
      userAgent: data.userAgent,
      proxyType: data.proxyType,
      proxyHost: data.proxyHost,
      proxyUsername: data.proxyUsername,
      proxyPassword: data.proxyPassword,
      proxyPort: data.proxyPort,
      webrtc: data.webrtc,
      startupParams: data.startupParams,
      otherConfig: data.otherConfig,
      accountInfo: data.accountInfo || [],
      seed: data.seed
    }

    // 移动设备名称（仅移动端系统时传递，用于回显）
    if (data.mobileDevice?.name) {
      result.mobileDeviceName = data.mobileDevice.name
    }

    if (data.startPage?.mode === 'custom') {
      result.startPage = {
        mode: 'custom',
        value: data.startPage.value
      }
    } else if (data.startPage?.mode === 'none') {
      result.startPage = {
        mode: 'none',
        value: []
      }
    } else {
      result.startPage = {
        mode: 'last',
        value: []
      }
    }

    if (data.isEncrypt) {
      result.isEncrypt = data.isEncrypt
    } else {
      result.isEncrypt = false
    }

    // 处理时区
    if (data.timezone?.mode === 'custom') {
      result.timezone = data.timezone.value
      result.timezoneBaseIp = false
    } else if (data.timezone?.mode === 'ip') {
      result.timezone = ''
      result.timezoneBaseIp = true
    } else {
      result.timezone = ''
      result.timezoneBaseIp = true
    }

    // 处理地理位置
    if (data.geolocation?.mode === 'custom') {
      result.lat = data.geolocation.value.lat
      result.lng = data.geolocation.value.lng
      result.geolocationBaseIp = false
    } else if (data.geolocation?.mode === 'ip') {
      result.lat = ''
      result.lng = ''
      result.geolocationBaseIp = true
    } else if (data.geolocation?.mode === 'disable') {
      result.lat = 'disable'
      result.lng = 'disable'
      result.geolocationBaseIp = false
    } else {
      result.lat = ''
      result.lng = ''
      result.geolocationBaseIp = true
    }

    // 处理语言
    if (data.language?.mode === 'custom') {
      result.language = data.language.value
      result.languageBaseIp = false
    } else {
      result.language = 'en-US'
      result.languageBaseIp = true
    }

    // 处理界面语言
    if (data.uiLanguage?.mode === 'custom') {
      result.uiLanguage = data.uiLanguage.value
      result.uiLanguageBaseIp = false
    } else {
      result.uiLanguage = 'en-US'
      result.uiLanguageBaseIp = true
    }

    // 处理分辨率
    if (data.resolution?.mode === 'custom') {
      if (data.resolution.value === '__custom__') {
        const w = data.resolution.customWidth
        const h = data.resolution.customHeight
        if (w && h) result.resolution = `${w}x${h}`
      } else {
        result.resolution = data.resolution.value
      }
    } else if (data.resolution?.mode === 'random') {
      result.resolution = getRandomResolutionForOS(data.os, data.mobileDevice)
    } else {
      result.resolution = getRandomResolutionForOS(data.os, data.mobileDevice)
    }

    // 处理窗口尺寸
    if (data.windowSize?.mode === 'custom') {
      result.windowWidth = data.windowSize.value.width
      result.windowHeight = data.windowSize.value.height
    }

    // 处理字体
    if (data.fonts?.mode === 'custom') {
      result.fonts = data.fonts.value
    } else {
      result.fonts = randomFonts(data.seed, data.os)
    }

    // 处理WebGL
    if (data.webgl?.mode === 'custom' && data.webgl.value) {
      result.glVendor = data.webgl.value.glVendor
      result.glRender = data.webgl.value.glRender
    } else if (data.webgl?.mode === 'real') {
      result.glVendor = 'real'
      result.glRender = 'real'
    } else {
      result.glVendor = ''
      result.glRender = ''
    }

    // 处理webgpu
    if (data.webgpu?.mode === 'real') {
      result.gpuArch = 'real'
      result.gpuVendor = 'real'
    } else if (data.webgpu?.mode === 'webgl') {
      const gpuInfo = getGPUInfo(result.glRender, result.glVendor) || {
        gpuArch: '',
        gpuVendor: ''
      }
      result.gpuArch = gpuInfo.gpuArch
      result.gpuVendor = gpuInfo.gpuVendor
    } else {
      result.gpuArch = 'disable'
      result.gpuVendor = 'disable'
    }

    // 处理Canvas
    if (data.canvas && data.canvas.mode) {
      result.canvas = data.canvas.mode === 'random'
    } else {
      result.canvas = true // 默认随机模式
    }

    // 处理AudioContext
    if (data.audioContext && data.audioContext.mode) {
      result.audioContext = data.audioContext.mode === 'random'
    } else {
      result.audioContext = true // 默认随机模式
    }

    // 处理语音
    if (data.speechVoices && data.speechVoices.mode) {
      result.speechVoices = data.speechVoices.mode === 'random'
    } else {
      result.speechVoices = true // 默认随机模式
    }

    // 处理Client Rects
    if (data.clientRects && data.clientRects.mode) {
      result.clientRects = data.clientRects.mode === 'random'
    } else {
      result.clientRects = true // 默认随机模式
    }

    if (data.doNotTrack?.mode === 'enable') {
      result.doNotTrack = true
    } else {
      result.doNotTrack = false
    }

    // 处理CPU
    if (data.cpu?.mode === 'custom') {
      result.cpu = data.cpu.value
    } else {
      result.cpu = 8
    }

    // 处理内存
    if (data.ram?.mode === 'custom') {
      result.ram = data.ram.value
    } else {
      result.ram = 4
    }

    // 处理设备媒体
    if (data.deviceMedia?.mode === 'random') {
      result.deviceMedia = true
    } else {
      result.deviceMedia = false
    }

    // 处理设备名称
    if (data.deviceName?.mode === 'custom') {
      result.deviceName = data.deviceName.value
    } else {
      result.deviceName = generateRandomDeviceNameForOS(data.os, data.mobileDevice)
    }

    // 处理MAC地址
    if (data.macAddress?.mode === 'custom') {
      result.macAddress = data.macAddress.value
    } else {
      result.macAddress = ''
    }

    if (data.hardwareAcceleration?.mode === 'enable') {
      result.hardwareAcceleration = true
    } else {
      result.hardwareAcceleration = false
    }

    if (data.battery?.mode === 'privacy') {
      result.battery = true
    } else {
      result.battery = false
    }

    if (data.bluetooth?.mode === 'privacy') {
      result.bluetooth = true
    } else {
      result.bluetooth = false
    }

    if (data.disableSandbox?.mode === 'enable') {
      result.disableSandbox = true
    } else {
      result.disableSandbox = false
    }

    // 处理TLS设置
    if (data.disableTLS?.mode === 'enable' && data.disableTLS.value) {
      result.disableTLS = data.disableTLS.value
    } else {
      result.disableTLS = []
    }
    // 端口扫描
    if (data.portScanProtection?.mode === 'enable') {
      result.portScanProtection = data.portScanProtection.value
    } else {
      result.portScanProtection = ''
    }

    if (data.groupId !== '') {
      result.groupId = data.groupId
    }

    // 偏好设置字段映射
    result.disableImages = data.disableImages ?? false
    result.randomFingerprint = data.randomFingerprint ?? false
    result.syncCookies = data.syncCookies ?? true
    result.syncTabs = data.syncTabs ?? false
    result.syncIndexedDb = data.syncIndexedDb ?? false
    result.syncLocalStorage = data.syncLocalStorage ?? false
    result.syncBookmark = data.syncBookmark ?? false
    result.syncPasswords = data.syncPasswords ?? false
    result.syncHistory = data.syncHistory ?? false
    result.syncExtensions = data.syncExtensions ?? false
    result.syncSessionStorage = data.syncSessionStorage ?? false
    result.clearCacheOnStart = data.clearCacheOnStart
    result.clearCachePreserveExtensionsOnStart = data.clearCachePreserveExtensionsOnStart
    result.clearCookiesOnStart = data.clearCookiesOnStart
    result.clearHistoryOnStart = data.clearHistoryOnStart
    result.blockLargeImages = data.blockLargeImages
    result.maxImageKB = data.maxImageKB
    result.disableMediaAutoplay = data.disableMediaAutoplay
    result.muteAllMedia = data.muteAllMedia
    result.disableGoogleTranslate = data.disableGoogleTranslate
    result.disableSavePasswordPrompt = data.disableSavePasswordPrompt
    result.disableNotifications = data.disableNotifications
    result.blockClipboardRead = data.blockClipboardRead
    result.stopOnNetworkIssue = data.stopOnNetworkIssue
    result.stopOnIPChange = data.stopOnIPChange
    result.stopOnCountryChange = data.stopOnCountryChange

    return result as SubmitData
  }

  const updateEnvsUsed = (count = 1): void => {
    setInitialState((prevState: any) => {
      const prevUsed = prevState?.currentUser?.subscriptionInfo?.env?.used ?? 0
      const prevDailyCreateUsed = prevState?.currentUser?.subscriptionInfo?.dailyCreate?.used ?? 0
      return {
        ...prevState,
        currentUser: {
          ...prevState.currentUser,
          subscriptionInfo: {
            ...prevState.currentUser.subscriptionInfo,
            env: {
              ...prevState.currentUser.subscriptionInfo.env,
              used: prevUsed + count
            },
            dailyCreate: {
              ...prevState.currentUser.subscriptionInfo.dailyCreate,
              used: prevDailyCreateUsed + count
            }
          }
        }
      }
    })
  }

  const handleImportCreateSubmit = useCallback(() => {
    if (createSubmitRequestedRef.current || createSubmitInFlightRef.current) {
      return
    }

    createSubmitRequestedRef.current = true
    setLoading(true)
    form.submit()
  }, [form])

  // 修改handleCreate函数
  const handleCreate = async (_values: FormData) => {
    if (createSubmitInFlightRef.current) {
      return
    }

    createSubmitRequestedRef.current = false
    createSubmitInFlightRef.current = true

    const mergedData = { ...formData, ..._values }

    try {
      if (!planAccess.canCreateEnvToday) {
        const used = planAccess.dailyCreateLimit - planAccess.dailyCreateRemaining
        showDailyLimitPrompt('create', used, planAccess.dailyCreateLimit)
        return
      }

      const limit = currentUser?.subscriptionInfo?.env?.limit ?? 0
      const used = currentUser?.subscriptionInfo?.env?.used ?? 0
      const remaining = limit - used
      const requested = importData.length
      if (used >= limit) {
        showEnvLimitPrompt(used, limit)
        return
      }
      if (requested > remaining) {
        showEnvLimitExceedPrompt(remaining, requested)
        return
      }
      if (importData.length === 0) {
        showWarning(`请先导入环境数据`)
        return
      }

      setLoading(true)

      const processedData = processFormData(mergedData)

      const {
        timezone,
        browserName,
        proxyHost,
        proxyPassword,
        proxyPort,
        proxyType,
        proxyUsername,
        groupId,
        startPage,
        otherConfig,
        accountInfo,
        ...fingerprintData
      } = processedData

      const data: CreateEnvsDto[] = importData.map((item) => {
        const fetchStrategyFromExcel = item['提取方式']?.toString().trim()
        const fetchUrlFromExcel = item['api链接']?.toString().trim()
        const avoidUsedIpFromExcel = item['校验重复']?.toString().trim()

        let protocol = (item['代理类型'] || 'direct').toLowerCase()

        let host = ''
        let port = 0
        let username = ''
        let password = ''

        const proxyTypes = ['socks5', 'http', 'https']
        const proxyInfo = item['代理信息'] || ''
        const hasProxyInfo = proxyTypes.includes(protocol) && !!proxyInfo

        if (hasProxyInfo) {
          const parts = trimProxyParts(proxyInfo)

          if (parts.length >= 2) {
            host = parts[0]
            port = Number(parts[1]) || 0
            username = parts[2] || ''
            password = parts[3] || ''
          }
        } else if (!fetchUrlFromExcel) {
          protocol = 'direct'
        }
        const excelOs = (item['操作系统'] as string)?.toString().trim() || ''
        const os_fp = excelOs || fingerprintData.os || 'Windows'
        const excelOsVersion = item['系统版本']?.toString().trim() || ''
        let ua = ''
        const userAgentStr = item['User-Agent']?.toString().trim() ?? ''

        // 解析本行的 platformVersion（映射统一在 versionOptions.ts）：
        //   - 该行填了「系统版本」→ 解析（识别 '11' / 'Windows 11' / '15.0.0' 三种写法）
        //   - 该行未填「操作系统」→ 沿用表单当前值
        //   - 其余 → 该 OS 的默认版本
        // 原实现在这里内联了一份 versionMaps：没有 Linux 键（Linux 行拿不到版本），
        // 且 macOS 用 26.0.0/15.0.0/14.1.1，与详情页下拉的 26.1/15.7.6/14.7.2 对不上。
        let platformVersion: string | undefined

        if (excelOsVersion) {
          platformVersion = resolvePlatformVersionFromLabel(os_fp, excelOsVersion)
        } else if (!excelOs && fingerprintData.platformVersion) {
          platformVersion = fingerprintData.platformVersion
        }
        if (!platformVersion) {
          platformVersion = getDefaultPlatformVersion(os_fp)
        }

        // 判断是否为移动端系统
        const isMobile = os_fp === 'Android' || os_fp === 'iOS'

        // 该行自带 UA 时，系统版本与机型都必须跟随 UA —— 站点看到的是 UA，
        // 若机型另随机一台，UA 就会和 mobileDeviceName / GPU / CPU / RAM / resolution 各说各话。
        const uaMobileInfo = isMobile && userAgentStr ? parseMobileUA(userAgentStr) : null
        if (uaMobileInfo?.majorVersion) {
          platformVersion =
            resolvePlatformVersionFromLabel(os_fp, uaMobileInfo.majorVersion) ?? platformVersion
        }

        let selectedMobileDevice: MobileDevice | undefined = undefined

        // 如果是移动端，随机选择一个设备（UA 能反推出机型时以 UA 为准）
        if (isMobile) {
          selectedMobileDevice =
            (uaMobileInfo?.model
              ? findMobileDeviceByUAModel(os_fp, uaMobileInfo.model)
              : undefined) ?? getRandomMobileDeviceForOS(os_fp, platformVersion)
        }

        if (userAgentStr === '') {
          // 无 UA：使用最新内核版本生成
          const resolvedKernel = resolveKernelFromUA('', versions)
          ua = generateRandomUserAgent(resolvedKernel, os_fp, platformVersion, selectedMobileDevice)
          fingerprintData.kernel = resolvedKernel
        } else {
          ua = userAgentStr
          // 根据 UA 规则处理内核版本（兼容 Chrome / CriOS / Edg / Firefox），
          // 若 UA 无内核或内核不在可用列表中，则回退到最新内核版本
          fingerprintData.kernel = resolveKernelFromUA(ua, versions)
        }

        // 根据是否为移动端设置设备名称
        if (isMobile && selectedMobileDevice) {
          fingerprintData.deviceName = selectedMobileDevice.name
          fingerprintData.mobileDeviceName = selectedMobileDevice.name
        } else {
          fingerprintData.deviceName = generateRandomDeviceNameForOS(os_fp)
        }

        // 为每个环境重新随机化MAC地址，避免所有环境使用相同MAC
        if (fingerprintData.macAddress !== '') {
          fingerprintData.macAddress = generateRandomMacAddress()
        }

        fingerprintData.resolution = getRandomResolutionForOS(os_fp, selectedMobileDevice)
        fingerprintData.fonts = randomFonts(undefined, os_fp)
        fingerprintData.seed = Math.floor(Math.random() * 10000)
        // cpu/ram 取同一台真实设备的配对配置（与上面确定的机型 / OS 对应）
        const importHardwareProfile = getReasonableHardwareProfile(
          os_fp,
          undefined,
          fingerprintData.deviceName
        )
        fingerprintData.cpu = importHardwareProfile.cpu
        fingerprintData.ram = importHardwareProfile.ram

        // 为每个环境重新随机化 WebGL 和 WebGPU
        const envRandomDevice = getCreateDeviceByOS(os_fp, selectedMobileDevice?.name)
        fingerprintData.glVendor = envRandomDevice.glVendor
        fingerprintData.glRender = envRandomDevice.glRender
        fingerprintData.gpuVendor = envRandomDevice.gpuVendor
        fingerprintData.gpuArch = envRandomDevice.gpuArch

        const ckStr = handlePasteCookie(item['Cookie'] || '')

        const finalApiProxyProtocol = ['http', 'socks5'].includes(protocol) ? protocol : undefined
        const finalFetchStrategy = fetchStrategyFromExcel || undefined
        const finalFetchUrl = hasProxyInfo ? undefined : fetchUrlFromExcel || undefined
        const finalAvoidUsedIp =
          avoidUsedIpFromExcel && avoidUsedIpFromExcel.trim()
            ? ['true', '1', '是', 'yes'].includes(avoidUsedIpFromExcel.toLowerCase())
            : undefined

        const parsePlatformAccountsToAccountInfo = (
          platformAccountsStr: string
        ): Array<{
          url: string
          platform: string
          account: string
          password: string
          twofa: string
          security: boolean
        }> => {
          if (!platformAccountsStr || !platformAccountsStr.trim()) {
            return []
          }
          try {
            const parsed = JSON.parse(platformAccountsStr)
            if (!Array.isArray(parsed)) {
              return []
            }

            return parsed
              .map((acc: Record<string, string>) => {
                const rawPlatformUrl = (acc.platformUrl || '').trim()
                const platform = resolvePlatformFromUrlOrKeyword(rawPlatformUrl)

                if (!platform) {
                  return null
                }

                return {
                  url: resolveNormalizedUrlForAccountInfo(rawPlatformUrl, platform),
                  platform,
                  account: acc.platformUserName || '',
                  password: stripWrappingQuotes(acc.platformPassword || ''),
                  twofa: normalizeTwofa(acc.platformEfa || ''),
                  security: true
                }
              })
              .filter((item): item is NonNullable<typeof item> => item !== null)
          } catch {
            return []
          }
        }

        const parsedAccountInfo = parsePlatformAccountsToAccountInfo(item['平台账号'] || '')

        return {
          browserName: item['环境名称'] || '',

          proxy: finalFetchUrl
            ? {
                protocol,
                host: '',
                port: 0,
                username: '',
                password: '',
                timezone: timezone || '',
                fetchUrl: finalFetchUrl,
                fetchStrategy: finalFetchStrategy,
                avoidUsedIp: finalAvoidUsedIp,
                apiProxyProtocol: finalApiProxyProtocol
              }
            : {
                protocol,
                host,
                port,
                username,
                password,
                timezone: timezone || ''
              },

          startInfo: {
            startPage: item['启动页']
              ? {
                  mode: 'custom',
                  value: (() => {
                    const startPageValue = item['启动页']
                    // 尝试解析 JSON 数组格式，例如：["https://x.com","https://www.baidu.com"]
                    if (
                      typeof startPageValue === 'string' &&
                      startPageValue.trim().startsWith('[')
                    ) {
                      try {
                        const parsed = JSON.parse(startPageValue)
                        return Array.isArray(parsed)
                          ? parsed.filter((v: string) => v && v.trim())
                          : startPageValue
                              .split(',')
                              .map((v: string) => v.trim())
                              .filter(Boolean)
                      } catch {
                        // 如果 JSON 解析失败，按逗号分隔处理
                        return startPageValue
                          .split(',')
                          .map((v: string) => v.trim())
                          .filter(Boolean)
                      }
                    }
                    // 如果已经是数组，直接返回（过滤空值）
                    if (Array.isArray(startPageValue)) {
                      return startPageValue.filter((v: string) => v && v.trim())
                    }
                    // 默认按逗号分隔处理，例如："https://x.com,https://www.baidu.com"
                    return startPageValue
                      .split(',')
                      .map((v: string) => v.trim())
                      .filter(Boolean)
                  })()
                } // 支持 JSON 数组或逗号分隔的字符串
              : startPage?.mode // 如果表单里有值，直接用表单里的 startPage 对象
                ? startPage
                : { mode: 'last', value: [] }, // 默认继续上次浏览
            otherConfig: otherConfig || {}
          },
          fingerprint: {
            ...fingerprintData, // 公共指纹信息
            // os 必须与按 os_fp 生成的整套指纹一致：
            // 「操作系统」列留空时 os_fp 取的是表单当前 os，这里再兜 'Windows' 会让
            // 指纹是 macOS/Android 而 os 写 Windows。
            os: os_fp,
            platformVersion: platformVersion || getDefaultPlatformVersion(os_fp) || '15.0.0',
            userAgent:
              ua ||
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36'
          },

          groupId: groupId ? String(groupId) : null,
          accountInfo: parsedAccountInfo.length > 0 ? parsedAccountInfo : accountInfo || [],
          remark: item['备注'],
          cookie: ckStr
        }
      })

      const dataStr = JSON.stringify(data)
      const dataSizeBytes = new Blob([dataStr]).size
      const dataSizeKB = (dataSizeBytes / 1024).toFixed(2)
      const dataSizeMB = (dataSizeBytes / 1024 / 1024).toFixed(2)

      console.log('📦 批量导入数据包分析:')
      console.log(`  - 环境数量: ${data.length}`)
      console.log(`  - 数据包大小: ${dataSizeBytes} bytes (${dataSizeKB} KB / ${dataSizeMB} MB)`)
      console.log(`  - 平均每个环境: ${(dataSizeBytes / data.length).toFixed(2)} bytes`)

      const BATCH_SIZE = 100
      const MAX_BATCH_SIZE_MB = 5

      if (data.length > BATCH_SIZE || dataSizeBytes > MAX_BATCH_SIZE_MB * 1024 * 1024) {
        console.log('🔄 数据量较大，启用分批导入')

        let successCount = 0
        const totalBatches = Math.ceil(data.length / BATCH_SIZE)
        const batchId = `env_batch_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
        currentBatchIdRef.current = batchId
        const batchTotal = data.length

        for (let i = 0; i < data.length; i += BATCH_SIZE) {
          if (cancelRequestedRef.current) {
            throw new Error('Batch import cancelled')
          }
          const batch = data.slice(i, i + BATCH_SIZE).map((item) => ({
            ...item,
            batchId,
            batchTotal
          }))
          const currentBatch = Math.floor(i / BATCH_SIZE) + 1

          const progress = Math.round((currentBatch / totalBatches) * 100)
          setUploadProgress(progress)

          console.log(`📤 正在导入第 ${currentBatch}/${totalBatches} 批 (${batch.length} 个环境)`)

          try {
            const requestId = `envs_batch_http_${batchId}_${currentBatch}`
            currentRequestIdRef.current = requestId
            await createEnvs(batch, requestId)
            successCount += batch.length
            console.log(`✅ 第 ${currentBatch} 批导入成功`)
          } catch (error) {
            console.error(`❌ 第 ${currentBatch} 批导入失败:`, error)
            setUploadProgress(0)
            throw new Error(`第 ${currentBatch} 批导入失败，已成功导入 ${successCount} 个环境`)
          }
        }

        console.log(`✅ 分批导入完成，共导入 ${successCount} 个环境`)
        setUploadProgress(0)
        showSuccess(`批量导入 ${successCount} 环境成功`)
      } else {
        setUploadProgress(100)
        const singleBatchId = `env_batch_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
        currentBatchIdRef.current = singleBatchId
        const singleBatch = data.map((item) => ({
          ...item,
          batchId: singleBatchId,
          batchTotal: data.length
        }))
        if (cancelRequestedRef.current) {
          throw new Error('Batch import cancelled')
        }
        const requestId = `envs_batch_http_${singleBatchId}_single`
        currentRequestIdRef.current = requestId
        await createEnvs(singleBatch, requestId)
        setUploadProgress(0)
        showSuccess(`批量导入 ${data.length} 环境成功`)
      }

      updateEnvsUsed(data.length)
      await refresh()
      await syncEnvCountIfNeeded()

      try {
        const isPrivateDeploy = await isPrivateDeployment()

        if (isPrivateDeploy && currentUser?.teamInfo?.teamId) {
          await recordEnvironmentCreate(String(currentUser.teamInfo.teamId), data.length)
        }
      } catch (error) {
        console.error('记录私有化创建环境失败:', error)
      }

      navigate('/')
    } catch (error) {
      console.error('Error:', error)

      if (currentBatchIdRef.current) {
        try {
          await cancelEnvBatch(currentBatchIdRef.current)
        } catch (cancelError) {
          console.error('取消批次失败:', cancelError)
        }
      }

      showError(t('create.batch.createEnvFailed'))
    } finally {
      currentBatchIdRef.current = null
      resetCreateSubmitState()
    }
  }

  const handleFormChange = (changedValues: Partial<FormData>) => {
    setFormData((prevData) => {
      const newData = {
        ...prevData,
        ...changedValues
      }
      return newData
    })
  }

  const genExtra = () => {
    // console.log(text)
    return (
      <div
        onClick={() => {
          // event.stopPropagation(); // 阻止冒泡
        }}
        style={{
          cursor: 'pointer',
          color: '#1677ff'
        }}
      >
        {t('create.batch.expand')}
      </div>
    )
  }

  const [value, setValue] = useState<string | undefined>(undefined) // ✅ 默认就是”默认分组”
  const [searchText, setSearchText] = useState('')

  // 创建分组逻辑
  const handleAddGroup = async () => {
    const name = searchText.trim()
    if (!name) {
      return
    }

    const existed = groups.find((g) => g.label === name)
    if (existed) {
      showWarning(t('create.batch.groupExists'))
      setValue(existed.value)
      return
    }
    try {
      const res = await createGroup({ name })
      const newGroup = { label: name, value: res.data.id, id: res.data.id, name: name }
      // ✅ 立即插入到末尾（或你想要的位置）
      setGroups((prev) => [...prev, newGroup])
      form.setFieldsValue({ groupId: res.data.id })
      // ✅ 立即选中该项
      setValue(newGroup.value)
      showSuccess(t('create.batch.addGroup', { name }))
      setSearchText('')
    } catch (error) {
      showError(t('create.batch.addGroupFailed'))
    }
  }

  // 构造下拉选项
  const getOptions = () => {
    const filtered = groups.filter((g) => g.label.toLowerCase().includes(searchText.toLowerCase()))
    // 如果输入的文本不在已有分组中，追加“添加”按钮
    const exist = groups.some((g) => g.label.toLowerCase() === searchText.toLowerCase())
    if (searchText && !exist) {
      return [
        ...filtered,
        {
          label: `➕ 添加分组 "${searchText}"`,
          value: '__create__'
        }
      ]
    }
    return filtered
  }

  return (
    <div style={{ height: windowHeight - 298, display: 'flex', flexDirection: 'column' }}>
      {/* 内容区域：表单 + 可滚动 */}
      <div style={{ flex: 1, overflow: 'auto', paddingRight: 4 }} className="custom-scrollbar">
        <ProForm<FormData>
          form={form}
          onFinish={handleCreate}
          onFinishFailed={handleImportCreateFailed}
          layout="horizontal"
          labelCol={{ flex: `${labelWidth}px` }}
          wrapperCol={{ flex: 'auto' }}
          onValuesChange={handleFormChange}
          initialValues={initialFormData}
          submitter={false}
          colon={false}
          style={{
            // height: windowHeight - 280,
            overflow: 'auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between' // 让表单内容和底部按钮分开
          }}
        >
          <Collapse
            // variant="borderless"
            ghost
            defaultActiveKey={['1', '2']}
            items={[
              {
                key: '1',
                label: t('create.import.basicInfo'),
                children: (
                  <div
                    style={{
                      paddingLeft: (20 / 1920) * windowWidth
                    }}
                  >
                    <ProForm.Item
                      label={t('create.batch.browser')}
                      labelAlign="left"
                      name="browser"
                    >
                      <Segmented
                        value={formData.browser}
                        onChange={(val) => {
                          setFormData((prev) => ({
                            ...prev,
                            browser: val
                          }))
                        }}
                        options={[
                          {
                            value: 'chrome',
                            label: renderBrowserLabel(
                              'chrome',
                              formData,
                              setFormData,
                              form,
                              versions
                            )
                          }
                          // {
                          //   value: 'firefox',
                          //   label: (
                          //     <Tooltip title="暂未上线" placement="right">
                          //       <span>
                          //         {renderBrowserLabel('firefox', formData, setFormData, form)}
                          //       </span>
                          //     </Tooltip>
                          //   ),
                          //   disabled: true,
                          // },
                        ]}
                        className={styles.segmentedContainer}
                      />
                    </ProForm.Item>

                    <ProFormText name="kernel" hidden={true} />

                    <ProForm.Item label={t('create.batch.os')} labelAlign="left" name="os">
                      <Segmented
                        value={formData.os}
                        onChange={(osName) => {
                          const versionMap: Record<
                            string,
                            { key: string; label: string; version: string }[]
                          > = {
                            Windows: [
                              { key: '10.0.0', label: 'Windows 10', version: '10.0.0' },
                              { key: '15.0.0', label: 'Windows 11', version: '15.0.0' }
                            ],
                            macOS: [
                              { key: '10.15.7', label: 'macOS 10', version: '10.15.7' },
                              { key: '11.7.10', label: 'macOS 11', version: '11.7.10' },
                              { key: '12.6.3', label: 'macOS 12', version: '12.6.3' },
                              { key: '13.3.0', label: 'macOS 13', version: '13.3.0' },
                              { key: '14.7.2', label: 'macOS 14', version: '14.7.2' },
                              { key: '15.7.6', label: 'macOS 15', version: '15.7.6' },
                              { key: '26.1', label: 'macOS 26', version: '26.1' }
                            ],
                            Android: ANDROID_VERSION_OPTIONS,
                            iOS: IOS_VERSION_OPTIONS
                          }

                          const defaultVersion = versionMap[osName]?.[0]?.version
                          const isMobile = osName === 'Android' || osName === 'iOS'

                          // 如果是移动平台，自动选择一个随机设备
                          let selectedMobileDevice: MobileDevice | undefined = undefined
                          if (isMobile) {
                            selectedMobileDevice = getRandomMobileDeviceForOS(
                              osName,
                              defaultVersion
                            )
                          }

                          const newUA = generateRandomUserAgent(
                            formData.kernel,
                            osName,
                            defaultVersion,
                            selectedMobileDevice
                          )

                          // 切换系统时按新 OS 重算显卡/字体，避免残留上一个平台的值
                          const osDevice = getCreateDeviceByOS(osName, selectedMobileDevice?.name)
                          const osGpuInfo = getGPUInfo(osDevice.glRender, osDevice.glVendor)

                          const newData = {
                            ...formData,
                            os: osName,
                            platformVersion: defaultVersion,
                            userAgent: newUA,
                            mobileDevice: selectedMobileDevice,
                            ...(formData.deviceName?.mode === 'custom'
                              ? {
                                  deviceName: {
                                    ...formData.deviceName,
                                    value: generateRandomDeviceNameForOS(
                                      osName,
                                      selectedMobileDevice
                                    )
                                  }
                                }
                              : {}),
                            resolution: {
                              mode: 'custom' as const,
                              value: getRandomResolutionForOS(osName, selectedMobileDevice)
                            },
                            fonts: {
                              mode: 'custom' as const,
                              value: randomFonts(undefined, osName)
                            },
                            webgl: {
                              mode: 'custom' as const,
                              value: {
                                glVendor: osDevice.glVendor,
                                glRender: osDevice.glRender
                              }
                            },
                            webgpu:
                              formData.webgpu?.mode === 'webgl'
                                ? {
                                    mode: 'webgl' as const,
                                    value: {
                                      gpuVendor: osGpuInfo?.gpuVendor ?? '',
                                      gpuArch: osGpuInfo?.gpuArch ?? ''
                                    }
                                  }
                                : formData.webgpu
                          }

                          setFormData(newData)
                          form.setFieldsValue(newData)
                        }}
                        options={[
                          renderOSOption(
                            'Windows',
                            'Windows',
                            [
                              { key: '10.0.0', label: 'Windows 10', version: '10.0.0' },
                              { key: '15.0.0', label: 'Windows 11', version: '15.0.0' }
                            ],
                            formData,
                            setFormData,
                            form,
                            handleVersionChange
                          ),
                          renderOSOption(
                            'macOS',
                            'macOS',
                            [
                              { key: '10.15.7', label: 'macOS 10', version: '10.15.7' },
                              { key: '11.7.10', label: 'macOS 11', version: '11.7.10' },
                              { key: '12.6.3', label: 'macOS 12', version: '12.6.3' },
                              { key: '13.3.0', label: 'macOS 13', version: '13.3.0' },
                              { key: '14.7.2', label: 'macOS 14', version: '14.7.2' },
                              { key: '15.7.6', label: 'macOS 15', version: '15.7.6' },
                              { key: '26.1', label: 'macOS 26', version: '26.1' }
                            ],
                            formData,
                            setFormData,
                            form,
                            handleVersionChange
                          ),
                          renderOSOption(
                            'Android',
                            'Android',
                            ANDROID_VERSION_OPTIONS,
                            formData,
                            setFormData,
                            form,
                            handleVersionChange
                          ),
                          renderOSOption(
                            'iOS',
                            'iOS',
                            IOS_VERSION_OPTIONS,
                            formData,
                            setFormData,
                            form,
                            handleVersionChange
                          ),
                          renderOSOption(
                            'Linux',
                            'Linux',
                            [{ key: '6.2.0', label: 'ALL', version: '6.2.0' }],
                            formData,
                            setFormData,
                            form,
                            handleVersionChange
                          )
                        ]}
                        className={styles.segmentedContainer}
                      />
                    </ProForm.Item>

                    <ProFormText name="platformVersion" hidden={true} />

                    {/* 移动设备选择 - 仅在 Android 或 iOS 时显示 */}
                    {(formData.os === 'Android' || formData.os === 'iOS') && (
                      <Form.Item
                        label={t('create.batch.mobileDevice')}
                        labelAlign="left"
                        tooltip={t('create.batch.mobileDeviceTooltip')}
                        style={{ marginBottom: 16 }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Select
                            showSearch
                            placeholder={t('create.batch.selectMobileDevice')}
                            style={{ width: '25rem', height: 40 }}
                            value={formData.mobileDevice?.name}
                            onChange={(value) => {
                              const selectedDevice = deviceAndroid_iOS_v2.find(
                                (d) => d.name === value
                              )
                              if (selectedDevice) {
                                const newUA = generateRandomUserAgent(
                                  formData.kernel,
                                  formData.os,
                                  formData.platformVersion,
                                  selectedDevice
                                )
                                const newData = {
                                  ...formData,
                                  mobileDevice: selectedDevice,
                                  ...(formData.deviceName?.mode === 'custom'
                                    ? {
                                        deviceName: {
                                          ...formData.deviceName,
                                          value: generateRandomDeviceNameForOS(
                                            formData.os,
                                            selectedDevice
                                          )
                                        }
                                      }
                                    : {}),
                                  resolution: {
                                    mode: 'custom' as const,
                                    value: selectedDevice.resolution
                                  },
                                  userAgent: newUA
                                }
                                setFormData(newData)
                                form.setFieldsValue(newData)
                              }
                            }}
                            filterOption={(input, option) =>
                              (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={deviceAndroid_iOS_v2
                              .filter((d) => d.os === (formData.os === 'iOS' ? 4 : 3))
                              .map((d) => ({
                                value: d.name,
                                label: `${d.name} (${d.resolution})`
                              }))}
                          />
                          <img
                            src={RefreshIcon}
                            onClick={() => handleRandomize('mobileDevice')}
                            alt={t('create.batch.refresh')}
                            style={{
                              cursor: 'pointer',
                              width: 20,
                              height: 20
                            }}
                          />
                        </div>
                      </Form.Item>
                    )}

                    <Form.Item
                      label="UA"
                      labelAlign="left"
                      tooltip={t('create.uaTooltip')}
                      style={{ marginBottom: 45 }}
                    >
                      <div
                        style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '25rem' }}
                      >
                        <div style={{ position: 'relative', width: '100%' }}>
                          <Form.Item name="userAgent" noStyle>
                            <TextArea
                              placeholder={t('create.batch.defaultOrCustom')}
                              spellCheck={false}
                              style={BATCH_IMPORT_STYLES.textareaStyle}
                            />
                          </Form.Item>
                          <span
                            onClick={() => handleRandomize('userAgent')}
                            style={BATCH_IMPORT_STYLES.refreshLink}
                          >
                            {t('create.batch.refresh')}
                          </span>
                        </div>
                      </div>
                    </Form.Item>

                    {/* <ProForm.Item
                      labelAlign='left'
                      label={t('create.options.endToEndEncryption')}
                      name='isEncrypt'
                      extra={
                        <span
                          style={{
                            color: 'var(--Basic_light-5, #8F9BB3)',
                            fontFamily: 'PingFang SC',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            lineHeight: '1.375rem',
                          }}
                        >
                          开启后，只有通过密钥授信的账号和设备可以解密和访问此环境
                        </span>
                      }
                    >
                      <Segmented
                        options={[
                          { label: t('create.options.enable'), value: true },
                          { label: t('create.options.disable'), value: false },
                        ]}
                        className={styles.segmentedContainer}
                      />
                    </ProForm.Item> */}

                    <ProForm.Item label={t('create.batch.group')} name="groupId" labelAlign="left">
                      <Select
                        showSearch
                        placeholder={t('create.batch.groupPlaceholder')}
                        style={{ width: 400, height: 40 }}
                        options={getOptions()}
                        value={value}
                        onSearch={(text) => setSearchText(text)}
                        onChange={(val) => {
                          if (val === '__create__') {
                            handleAddGroup()
                          } else {
                            setValue(val)
                          }
                        }}
                        filterOption={false} // 禁用默认过滤，使用我们自定义的 getOptions
                      />
                    </ProForm.Item>

                    <ProForm.Item label={t('create.import.importData')} labelAlign="left">
                      <div style={BATCH_IMPORT_STYLES.importDataContainer}>
                        <Dragger {...uploadProps} style={BATCH_IMPORT_STYLES.draggerStyle}>
                          {uploadFileName === '' ? (
                            <>
                              <img
                                src={InboxIcon}
                                alt=""
                                style={{ display: 'block', margin: '0 auto' }}
                              />
                              <div style={BATCH_IMPORT_STYLES.uploadHintContainer}>
                                <div style={BATCH_IMPORT_STYLES.uploadMainText}>
                                  {t('create.import.uploadFile')}
                                </div>
                                <div style={BATCH_IMPORT_STYLES.uploadSubText}>
                                  {t('create.import.dragFile')}
                                </div>
                              </div>
                            </>
                          ) : (
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                cursor: 'pointer'
                              }}
                              onClick={(e) => {
                                e.stopPropagation()
                                cancelUpload()
                              }}
                            >
                              {/* Excel图标及其右上角的X按钮 */}
                              <div style={{ position: 'relative', display: 'inline-block' }}>
                                <img
                                  src={ExcelIcon}
                                  alt=""
                                  style={{ display: 'block', margin: '0 auto' }}
                                />
                                {/* 右上角的X按钮 */}
                                <div
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    cancelUpload()
                                  }}
                                  style={BATCH_IMPORT_STYLES.closeButtonContainer}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 1)'
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor =
                                      'rgba(255, 255, 255, 0.9)'
                                  }}
                                >
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M4 4L12 12M4 12L12 4"
                                      stroke="#8F9BB3"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                    />
                                  </svg>
                                </div>
                              </div>

                              {/* 文件名 */}
                              <div style={BATCH_IMPORT_STYLES.uploadHintContainer}>
                                <div style={BATCH_IMPORT_STYLES.uploadMainText}>
                                  {uploadFileName}
                                </div>
                                {/* 错误提示 */}
                                {(ownPlatformImportError || platformImportError) && (
                                  <div style={BATCH_IMPORT_STYLES.errorText}>
                                    {t('create.import.formatError')}：
                                    {ownPlatformImportError || platformImportError}
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </Dragger>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            alignSelf: 'stretch'
                          }}
                        >
                          <Button
                            type="text"
                            style={BATCH_IMPORT_STYLES.exportTemplateButton}
                            onClick={toExportEnvsTemplates}
                          >
                            <img src={DownloadActiveIcon} alt="" />
                            {t('create.import.exportTemplate')}
                          </Button>
                          <div
                            style={BATCH_IMPORT_STYLES.importOtherBrowserLink}
                            onClick={() => setPlatformModalVisible(true)}
                          >
                            {t('create.import.importFromOtherBrowser')}
                          </div>
                        </div>
                      </div>
                    </ProForm.Item>

                    <ProForm.Item
                      labelAlign="left"
                      label={t('create.options.protection')}
                      name="passwordSecurity"
                    >
                      <Segmented
                        options={[
                          {
                            label: t('create.options.enable'),
                            value: 'enable'
                          },
                          {
                            label: t('create.options.disable'),
                            value: 'disable'
                          }
                        ]}
                        className={styles.segmentedContainer}
                      />
                      <div>
                        <span style={BATCH_IMPORT_STYLES.passwordProtectionDesc}>
                          {t('create.batch.passwordProtectionDescription')}
                        </span>
                      </div>
                    </ProForm.Item>

                    <ProForm.Item
                      label={t('create.batch.afterStart')}
                      labelAlign="left"
                      name={['startPage', 'mode']}
                    >
                      <Radio.Group
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8
                        }}
                        options={[
                          { value: 'last', label: t('create.batch.continueLastPage') },
                          { value: 'custom', label: t('create.batch.openSpecificPage') },
                          { value: 'none', label: t('create.batch.openNoPage') } // 新增选项
                        ]}
                        onChange={(e) => {
                          if (e.target.value === 'custom') {
                            form.setFieldsValue({ startPage: { mode: 'custom', value: [''] } })
                          } else if (e.target.value === 'last') {
                            form.setFieldsValue({ startPage: { mode: 'last', value: [] } })
                          } else if (e.target.value === 'none') {
                            form.setFieldsValue({ startPage: { mode: 'none', value: [] } })
                          }
                        }}
                      />
                    </ProForm.Item>
                    <Form.Item noStyle shouldUpdate>
                      {({ getFieldValue }) =>
                        getFieldValue(['startPage', 'mode']) === 'custom' && (
                          <Form.List name={['startPage', 'value']}>
                            {(fields, { add, remove }) => (
                              <div style={{ marginLeft: labelWidth, marginTop: 10 }}>
                                {fields.map((field) => (
                                  <div
                                    key={field.key}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      marginBottom: 8,
                                      gap: 8 // 按钮和输入框间距
                                    }}
                                  >
                                    <ProFormText
                                      {...field}
                                      name={[field.name]}
                                      fieldKey={[field.key]}
                                      placeholder={t('create.batch.urlPlaceholder')}
                                      fieldProps={{
                                        style: { width: 400, height: 40 }
                                      }}
                                    />
                                    <button
                                      type="button"
                                      onClick={() => add()}
                                      style={BATCH_IMPORT_STYLES.addRemoveButton}
                                    >
                                      +
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => remove(field.name)}
                                      disabled={fields.length === 1} // 只有一个时禁用按钮
                                      style={{
                                        ...BATCH_IMPORT_STYLES.addRemoveButton,
                                        cursor: fields.length === 1 ? 'not-allowed' : 'pointer',
                                        opacity: fields.length === 1 ? 0.5 : 1 // 禁用时半透明
                                      }}
                                    >
                                      -
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </Form.List>
                        )
                      }
                    </Form.Item>

                    <Form.Item
                      label={t('create.batch.otherSettings')}
                      labelAlign="left"
                      colon={false}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                          flex: '1 0 0',
                          alignItems: 'flex-start'
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            alignSelf: 'stretch'
                          }}
                        >
                          <Form.Item
                            name={['otherConfig', 'openConfigPage']}
                            valuePropName="checked"
                            noStyle
                          >
                            <Switch />
                          </Form.Item>
                          <div>{t('create.batch.openConfigPage')}</div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            alignSelf: 'stretch'
                          }}
                        >
                          <Form.Item
                            name={['otherConfig', 'checkPage']}
                            valuePropName="checked"
                            noStyle
                          >
                            <Switch />
                          </Form.Item>
                          <div>{t('create.batch.checkPage')}</div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            alignSelf: 'stretch'
                          }}
                        >
                          <Form.Item
                            name={['otherConfig', 'extensionTab']}
                            valuePropName="checked"
                            noStyle
                          >
                            <Switch />
                          </Form.Item>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            {t('create.batch.extensionTabMode')}
                            <span style={BATCH_IMPORT_STYLES.betaTag}>Beta</span>
                          </div>
                        </div>
                      </div>
                    </Form.Item>
                  </div>
                ),
                extra: genExtra(),
                styles: {
                  header: {
                    borderRadius: 10,
                    background: 'var(--Basic_light-2, #EDF1F7)',
                    marginBottom: 16
                  }
                }
              },
              {
                key: '2',
                label: t('create.batch.advancedConfig'),
                children: (
                  <div
                    style={{
                      paddingLeft: (20 / 1920) * windowWidth
                    }}
                  >
                    <Row gutter={[0, 24]}>
                      {/* WebRTC */}
                      <Col span={24}>
                        <ProForm.Item
                          label="WebRTC"
                          labelAlign="left"
                          name="webrtc"
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.fingerprint.realIP'), value: 'real' },
                              { label: t('create.fingerprint.replaceIP'), value: 'replace' },
                              { label: t('create.fingerprint.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* 时区 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.fingerprint.timezone')}
                          labelAlign="left"
                          name={['timezone', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.fingerprint.basedOnIP'), value: 'ip' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['timezone', 'value'])
                                if (!currentValue && timezones.length > 0) {
                                  form.setFieldsValue({
                                    timezone: { mode: 'custom', value: timezones[0] }
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item
                          noStyle
                          shouldUpdate={(prev, curr) =>
                            prev?.timezone?.mode !== curr?.timezone?.mode
                          }
                        >
                          {({ getFieldValue }) => {
                            const mode = getFieldValue(['timezone', 'mode'])
                            return mode === 'custom' ? (
                              <div
                                style={{
                                  marginLeft: labelWidth,
                                  height: 45,
                                  marginTop: 15,
                                  marginBottom: -10
                                }}
                              >
                                <ProFormSelect
                                  name={['timezone', 'value']}
                                  options={timezones.map((tz) => ({ label: tz, value: tz }))}
                                  placeholder={t('create.fingerprint.selectTimezone')}
                                  showSearch
                                  allowClear
                                  style={{ width: '25rem', height: 40 }}
                                />
                              </div>
                            ) : null
                          }}
                        </Form.Item>
                      </Col>

                      {/* 地理位置 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.fingerprint.geolocation')}
                          labelAlign="left"
                          name={['geolocation', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.fingerprint.basedOnIP'), value: 'ip' },
                              { label: t('create.fingerprint.custom'), value: 'custom' },
                              { label: t('create.fingerprint.prohibit'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentLat = form.getFieldValue([
                                  'geolocation',
                                  'value',
                                  'lat'
                                ])
                                const currentLng = form.getFieldValue([
                                  'geolocation',
                                  'value',
                                  'lng'
                                ])
                                if (!currentLat && !currentLng) {
                                  form.setFieldsValue({
                                    geolocation: {
                                      mode: 'custom',
                                      value: {
                                        lat: (Math.random() * 180 - 90).toFixed(4),
                                        lng: (Math.random() * 360 - 180).toFixed(4)
                                      }
                                    }
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>

                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['geolocation', 'mode']) === 'custom' && (
                              <div style={BATCH_IMPORT_STYLES.fingerprintRow}>
                                <div style={BATCH_IMPORT_STYLES.fingerprintInnerRow}>
                                  <div style={BATCH_IMPORT_STYLES.fingerprintLabel}>
                                    {t('create.fingerprint.latitude')}
                                  </div>

                                  <ProFormText
                                    name={['geolocation', 'value', 'lat']}
                                    placeholder={t('create.fingerprint.latPlaceholder')}
                                    fieldProps={{
                                      style: { width: '25rem', height: 40, marginTop: 30 }
                                    }}
                                  />
                                </div>
                                <div style={BATCH_IMPORT_STYLES.fingerprintInnerRow}>
                                  <div style={BATCH_IMPORT_STYLES.fingerprintLabel}>lng</div>
                                  <ProFormText
                                    name={['geolocation', 'value', 'lng']}
                                    placeholder={t('create.fingerprint.lngPlaceholder')}
                                    fieldProps={{
                                      style: { width: '25rem', height: 40, marginTop: 30 }
                                    }}
                                  />
                                  <img
                                    src={RefreshIcon}
                                    onClick={() => handleRandomize('geolocation')}
                                    alt={t('create.batch.refresh')}
                                    style={{
                                      cursor: 'pointer',
                                      width: 24,
                                      height: 24,
                                      marginTop: 10
                                    }}
                                  />
                                </div>
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* 语言 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.fingerprint.language')}
                          labelAlign="left"
                          name={['language', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.fingerprint.basedOnIP'), value: 'ip' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'ip') {
                                form.setFieldsValue({
                                  language: { mode: 'ip', value: '' }
                                })
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['language', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  marginLeft: labelWidth,
                                  height: 45,
                                  marginTop: 15,
                                  marginBottom: -10
                                }}
                              >
                                <ProFormSelect
                                  name={['language', 'value']}
                                  options={languages}
                                  placeholder={t('create.fingerprint.selectLanguage')}
                                  fieldProps={{
                                    style: { width: '25rem', height: 40 }
                                  }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* 界面语言 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.uiLanguageLabel')}
                          labelAlign="left"
                          name={['uiLanguage', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.fingerprint.basedOnIP'), value: 'ip' },
                              { label: t('create.options.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'ip') {
                                form.setFieldsValue({
                                  uiLanguage: { mode: 'ip', value: '' }
                                })
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['uiLanguage', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  marginLeft: labelWidth,
                                  height: 45,
                                  marginTop: 15,
                                  marginBottom: -10
                                }}
                              >
                                <ProFormSelect
                                  name={['uiLanguage', 'value']}
                                  options={languages}
                                  placeholder={t('create.batch.selectUILanguage')}
                                  fieldProps={{
                                    style: { width: '25rem', height: 40 }
                                  }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* 分辨率 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.resolutionLabel')}
                          labelAlign="left"
                          name={['resolution', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.random'), value: 'random' },
                              { label: t('create.options.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['resolution', 'value'])
                                if (!currentValue && resolutionOptions.length > 0) {
                                  form.setFieldsValue({
                                    resolution: {
                                      mode: 'custom',
                                      value: resolutionOptions[0].value
                                    }
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['resolution', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  marginLeft: labelWidth,
                                  marginTop: 16,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 12
                                }}
                              >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                  <Form.Item name={['resolution', 'value']} noStyle>
                                    <Select
                                      options={[
                                        ...resolutionOptions,
                                        {
                                          label: t('create.fingerprint.custom'),
                                          value: '__custom__'
                                        }
                                      ]}
                                      placeholder={t('create.batch.selectResolution')}
                                      style={{ width: '25rem', height: 40 }}
                                      showSearch
                                      filterOption={(input, option) =>
                                        (option?.value as string)
                                          ?.toLowerCase()
                                          .includes(input.toLowerCase())
                                      }
                                      onChange={() => {
                                        form.setFieldsValue({
                                          resolution: {
                                            customWidth: undefined,
                                            customHeight: undefined
                                          }
                                        })
                                      }}
                                    />
                                  </Form.Item>
                                  <img
                                    src={RefreshIcon}
                                    onClick={() => handleRandomize('resolution')}
                                    alt={t('create.batch.refresh')}
                                    style={{ cursor: 'pointer', width: 24, height: 24 }}
                                  />
                                </div>
                                {getFieldValue(['resolution', 'value']) === '__custom__' && (
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <Form.Item name={['resolution', 'customWidth']} noStyle>
                                      <Input
                                        type="number"
                                        min={1}
                                        placeholder={t('create.batch.windowWidth')}
                                        style={{ width: '11rem', height: 40 }}
                                      />
                                    </Form.Item>
                                    <span style={{ color: '#666' }}>x</span>
                                    <Form.Item name={['resolution', 'customHeight']} noStyle>
                                      <Input
                                        type="number"
                                        min={1}
                                        placeholder={t('create.batch.windowHeight')}
                                        style={{ width: '11rem', height: 40 }}
                                      />
                                    </Form.Item>
                                  </div>
                                )}
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* 窗口尺寸 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('form.windowSize')}
                          labelAlign="left"
                          name={['windowSize', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.default'), value: 'default' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['windowSize', 'value'])
                                if (!currentValue?.width || !currentValue?.height) {
                                  form.setFieldsValue({
                                    windowSize: {
                                      mode: 'custom',
                                      value: { width: 1000, height: 1000 }
                                    }
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['windowSize', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 8,
                                  marginTop: 8,
                                  marginLeft: labelWidth
                                }}
                              >
                                <Form.Item name={['windowSize', 'value', 'width']} noStyle>
                                  <Input
                                    type="number"
                                    min={0}
                                    max={7680}
                                    placeholder={t('create.batch.windowWidthPlaceholder')}
                                    style={{ width: '11rem', height: 40 }}
                                  />
                                </Form.Item>
                                <span style={{ color: '#666' }}>x</span>
                                <Form.Item name={['windowSize', 'value', 'height']} noStyle>
                                  <Input
                                    type="number"
                                    min={0}
                                    max={4320}
                                    placeholder={t('create.batch.windowHeightPlaceholder')}
                                    style={{ width: '11rem', height: 40 }}
                                  />
                                </Form.Item>
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* 字体 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.fontLabel')}
                          labelAlign="left"
                          name={['fonts', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.default'), value: 'default' },
                              { label: t('create.options.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['fonts', 'value'])
                                if (!currentValue) {
                                  form.setFieldsValue({
                                    fonts: {
                                      mode: 'custom',
                                      value: randomFonts(undefined, form.getFieldValue('os'))
                                    }
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['fonts', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center', // 让子元素垂直居中
                                  gap: '0.75rem',
                                  alignSelf: 'stretch',
                                  marginLeft: labelWidth,
                                  height: '4.6875rem',
                                  marginTop: '1.5625rem',
                                  marginBottom: '-1.25rem'
                                }}
                              >
                                <ProFormTextArea
                                  name={['fonts', 'value']}
                                  placeholder={t('create.batch.fontPlaceholder')}
                                  disabled
                                  fieldProps={{
                                    style: { width: '25rem', height: 76 }
                                  }}
                                />
                                <img
                                  src={RefreshIcon}
                                  onClick={() => handleRandomize('fonts')}
                                  alt={t('create.batch.refresh')}
                                  style={{
                                    cursor: 'pointer',
                                    width: 24,
                                    height: 24,
                                    marginTop: -20
                                  }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* WebGL */}
                      <Col span={24}>
                        <ProForm.Item
                          label="WebGL"
                          labelAlign="left"
                          name={['webgl', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.real'), value: 'real' },
                              { label: t('create.options.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentVendor = form.getFieldValue([
                                  'webgl',
                                  'value',
                                  'glVendor'
                                ])
                                const currentRender = form.getFieldValue([
                                  'webgl',
                                  'value',
                                  'glRender'
                                ])
                                if (!currentVendor && !currentRender) {
                                  const currentOS = form.getFieldValue('os') || 'Windows'
                                  const randomDev = getCreateDeviceByOS(currentOS)
                                  form.setFieldsValue({
                                    webgl: {
                                      mode: 'custom',
                                      value: {
                                        glVendor: randomDev.glVendor,
                                        glRender: randomDev.glRender
                                      }
                                    }
                                  })

                                  // 如果WebGPU模式是"基于WebGL"，同时更新WebGPU设置
                                  const webgpuMode = form.getFieldValue(['webgpu', 'mode'])
                                  if (webgpuMode === 'webgl') {
                                    const gpuInfo = getGPUInfo(
                                      randomDev.glRender,
                                      randomDev.glVendor
                                    )
                                    if (gpuInfo) {
                                      form.setFieldsValue({
                                        webgpu: {
                                          mode: 'webgl',
                                          value: {
                                            gpuVendor: gpuInfo.gpuVendor,
                                            gpuArch: gpuInfo.gpuArch
                                          }
                                        }
                                      })
                                    }
                                  }
                                }
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['webgl', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  ...BATCH_IMPORT_STYLES.fingerprintRow
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    paddingLeft: `${labelWidth}px`,
                                    alignItems: 'center',
                                    gap: '1rem',
                                    alignSelf: 'stretch',
                                    height: 45
                                  }}
                                >
                                  <div style={BATCH_IMPORT_STYLES.webglLabel}>WebGL Vendor</div>
                                  <ProFormText
                                    name={['webgl', 'value', 'glVendor']}
                                    placeholder={t('create.batch.randomGenerate')}
                                    fieldProps={{
                                      readOnly: true,
                                      style: { width: '25rem', height: 40, marginTop: 30 }
                                    }}
                                  />
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    paddingLeft: `${labelWidth}px`,
                                    alignItems: 'center',
                                    gap: '1rem',
                                    alignSelf: 'stretch',
                                    height: 45
                                  }}
                                >
                                  <div style={BATCH_IMPORT_STYLES.webglLabel}>WebGL Render</div>
                                  <Form.Item name={['webgl', 'value', 'glRender']} noStyle>
                                    <Input
                                      placeholder={t('create.batch.randomGenerate')}
                                      style={{ width: '25rem', height: 40, marginTop: 30 }}
                                    />
                                  </Form.Item>
                                  <img
                                    src={RefreshIcon}
                                    onClick={() => handleRandomize('webgl')}
                                    alt={t('create.batch.refresh')}
                                    style={{
                                      cursor: 'pointer',
                                      width: 24,
                                      height: 24,
                                      marginTop: 10
                                    }}
                                  />
                                </div>
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* WebGPU */}
                      <Col span={24}>
                        <ProForm.Item
                          label="WebGPU"
                          labelAlign="left"
                          name={['webgpu', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.basedOnWebGL'), value: 'webgl' },
                              { label: t('create.options.real'), value: 'real' },
                              { label: t('create.fingerprint.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'webgl') {
                                // 当选择"基于WebGL"时，自动从WebGL设置中获取GPU信息
                                const currentWebGL = form.getFieldValue(['webgl', 'value'])
                                if (
                                  currentWebGL &&
                                  currentWebGL.glVendor &&
                                  currentWebGL.glRender
                                ) {
                                  const gpuInfo = getGPUInfo(
                                    currentWebGL.glRender,
                                    currentWebGL.glVendor
                                  )
                                  if (gpuInfo) {
                                    form.setFieldsValue({
                                      webgpu: {
                                        mode: 'webgl',
                                        value: {
                                          gpuVendor: gpuInfo.gpuVendor,
                                          gpuArch: gpuInfo.gpuArch
                                        }
                                      }
                                    })
                                  }
                                }
                              }
                            }}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* Canvas */}
                      <Col span={24}>
                        <ProForm.Item
                          label="Canvas指纹"
                          labelAlign="left"
                          name={['canvas', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.randomNoise'), value: 'random' },
                              { label: t('create.options.real'), value: 'real' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* AudioContext */}
                      <Col span={24}>
                        <ProForm.Item
                          label="AudioContext"
                          labelAlign="left"
                          name={['audioContext', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.randomNoise'), value: 'random' },
                              { label: t('create.options.real'), value: 'real' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* Speech Voices */}
                      <Col span={24}>
                        <ProForm.Item
                          label="Speech Voices"
                          labelAlign="left"
                          name={['speechVoices', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.randomNoise'), value: 'random' },
                              { label: t('create.options.real'), value: 'real' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* Client Rects */}
                      <Col span={24}>
                        <ProForm.Item
                          label="Client Rects"
                          labelAlign="left"
                          name={['clientRects', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.randomNoise'), value: 'random' },
                              { label: t('create.options.real'), value: 'real' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* CPU */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.cpuLabel')}
                          labelAlign="left"
                          name={['cpu', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.real'), value: 'real' },
                              { label: t('create.options.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['cpu', 'value'])
                                if (!currentValue) {
                                  // cpu / ram 取自同一次抽样，保持「同一台设备」的配对关系；
                                  // 已填写的另一字段不覆盖（尊重用户自定义）
                                  const hardwareProfile = getReasonableHardwareProfile(formData.os)
                                  const ramValue = form.getFieldValue(['ram', 'value'])
                                  form.setFieldsValue({
                                    cpu: {
                                      mode: 'custom',
                                      value: hardwareProfile.cpu
                                    },
                                    ...(ramValue
                                      ? {}
                                      : {
                                          ram: {
                                            mode: 'custom',
                                            value: hardwareProfile.ram
                                          }
                                        })
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['cpu', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.75rem',
                                  marginTop: '1.25rem',
                                  marginLeft: labelWidth,
                                  marginBottom: '-1.5625rem',
                                  height: '2.8125rem'
                                }}
                              >
                                <ProFormSelect
                                  name={['cpu', 'value']}
                                  placeholder={t('create.batch.selectCPUCores')}
                                  options={cpuSelectOptions}
                                  style={{ width: '25rem', height: 40 }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* RAM */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.ramLabel')}
                          labelAlign="left"
                          name={['ram', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.real'), value: 'real' },
                              { label: t('create.options.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['ram', 'value'])
                                if (!currentValue) {
                                  // cpu / ram 取自同一次抽样，保持「同一台设备」的配对关系；
                                  // 已填写的另一字段不覆盖（尊重用户自定义）
                                  const hardwareProfile = getReasonableHardwareProfile(formData.os)
                                  const cpuValue = form.getFieldValue(['cpu', 'value'])
                                  form.setFieldsValue({
                                    ram: {
                                      mode: 'custom',
                                      value: hardwareProfile.ram
                                    },
                                    ...(cpuValue
                                      ? {}
                                      : {
                                          cpu: {
                                            mode: 'custom',
                                            value: hardwareProfile.cpu
                                          }
                                        })
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['ram', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.75rem',
                                  marginTop: '1.25rem',
                                  marginLeft: labelWidth,
                                  marginBottom: '-1.5625rem',
                                  height: '2.8125rem'
                                }}
                              >
                                <ProFormSelect
                                  name={['ram', 'value']}
                                  placeholder={t('create.batch.selectRAM')}
                                  options={ramSelectOptions}
                                  style={{ width: '25rem', height: 40 }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* 设备媒体 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.fingerprint.deviceMedia')}
                          labelAlign="left"
                          name={['deviceMedia', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.fingerprint.random'), value: 'random' },
                              { label: t('create.fingerprint.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* 设备名称 */}
                      <Col span={24}>
                        {/* 设备模式选择 */}
                        <ProForm.Item
                          label={t('create.batch.deviceNameLabel')}
                          labelAlign="left"
                          name={['deviceName', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.real'), value: 'real' },
                              { label: t('create.options.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['deviceName', 'value'])
                                if (!currentValue) {
                                  form.setFieldsValue({
                                    deviceName: {
                                      mode: 'custom',
                                      value: generateRandomDeviceNameForOS(
                                        formData.os,
                                        formData.mobileDevice
                                      )
                                    }
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>

                        {/* 自定义输入框，只在选择“自定义”时显示 */}
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['deviceName', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.75rem',
                                  marginTop: '1.25rem',
                                  marginLeft: labelWidth,
                                  marginBottom: '-1.5625rem',
                                  height: '2.8125rem'
                                }}
                              >
                                <ProFormText
                                  name={['deviceName', 'value']}
                                  placeholder={t('create.batch.deviceNamePlaceholder')}
                                  fieldProps={{
                                    style: {
                                      width: '25rem',
                                      height: '2.5rem'
                                    }
                                  }}
                                />
                                <img
                                  src={RefreshIcon}
                                  onClick={() => handleRandomize('deviceName')}
                                  alt={t('create.batch.refresh')}
                                  style={{
                                    cursor: 'pointer',
                                    width: 24,
                                    height: 24,
                                    marginTop: -20
                                  }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* MAC 地址 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.macAddress')}
                          labelAlign="left"
                          name={['macAddress', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.real'), value: 'real' },
                              { label: t('create.batch.custom'), value: 'custom' }
                            ]}
                            className={styles.segmentedContainer}
                            onChange={(value) => {
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['macAddress', 'value'])
                                if (!currentValue) {
                                  form.setFieldsValue({
                                    macAddress: {
                                      mode: 'custom',
                                      value: generateRandomMacAddress()
                                    }
                                  })
                                }
                              }
                            }}
                          />
                        </ProForm.Item>

                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['macAddress', 'mode']) === 'custom' && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.75rem',
                                  marginTop: '1.25rem',
                                  marginLeft: labelWidth,
                                  marginBottom: '-1.5625rem',
                                  height: '2.8125rem'
                                }}
                              >
                                <ProFormText
                                  name={['macAddress', 'value']}
                                  placeholder={t('create.batch.macAddressPlaceholder')}
                                  fieldProps={{
                                    style: {
                                      width: '25rem',
                                      height: '2.5rem'
                                    }
                                  }}
                                />
                                <img
                                  src={RefreshIcon}
                                  onClick={() => handleRandomize('macAddress')}
                                  alt={t('create.batch.refresh')}
                                  style={{
                                    cursor: 'pointer',
                                    width: 24,
                                    height: 24,
                                    marginTop: -20
                                  }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* Do Not Track */}
                      <Col span={24}>
                        <ProForm.Item
                          label="Do Not Track"
                          labelAlign="left"
                          name={['doNotTrack', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.enable'), value: 'enable' },
                              { label: t('create.options.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* 端口扫描保护 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.portScanProtectionLabel')}
                          labelAlign="left"
                          name={['portScanProtection', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.enable'), value: 'enable' },
                              { label: t('create.options.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['portScanProtection', 'mode']) === 'enable' && (
                              <div style={{ marginLeft: labelWidth, marginTop: 10 }}>
                                <ProFormTextArea
                                  name={['portScanProtection', 'value']}
                                  placeholder={t('create.batch.allowedPortsPlaceholder')}
                                  fieldProps={{
                                    style: { width: '25rem', height: 76 }
                                  }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* 蓝牙 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.bluetoothLabel')}
                          labelAlign="left"
                          name={['bluetooth', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.privacy'), value: 'privacy' },
                              { label: t('create.options.real'), value: 'real' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* 电池 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.batteryLabel')}
                          labelAlign="left"
                          name={['battery', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.privacy'), value: 'privacy' },
                              { label: t('create.options.real'), value: 'real' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* 硬件加速 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.hardwareAccelerationLabel')}
                          labelAlign="left"
                          name={['hardwareAcceleration', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.enable'), value: 'enable' },
                              { label: t('create.options.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* 禁用TLS特性 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.disableTLSLabel')}
                          labelAlign="left"
                          name={['disableTLS', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.enable'), value: 'enable' },
                              { label: t('create.options.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) =>
                            getFieldValue(['disableTLS', 'mode']) === 'enable' && (
                              <div
                                style={{
                                  marginLeft: labelWidth,
                                  marginTop: 15,
                                  height: 45,
                                  marginBottom: -10
                                }}
                              >
                                <ProFormSelect
                                  name={['disableTLS', 'value']}
                                  mode="multiple"
                                  options={cipherTls}
                                  placeholder={t('create.batch.selectCipherSuites')}
                                  rules={[
                                    {
                                      required: true,
                                      message: t('create.batch.cipherSuitesRequired')
                                    }
                                  ]}
                                  fieldProps={{
                                    maxTagCount: 1,
                                    maxTagPlaceholder: (omittedValues) =>
                                      t('create.batch.headerStringFormat', {
                                        count: omittedValues.length
                                      }),
                                    style: { width: '25rem', height: 40 }
                                  }}
                                />
                              </div>
                            )
                          }
                        </Form.Item>
                      </Col>

                      {/* 禁用沙盒 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.disableSandboxLabel')}
                          labelAlign="left"
                          name={['disableSandbox', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.options.enable'), value: 'enable' },
                              { label: t('create.options.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <Form.Item
                          label={t('create.batch.startupParams')}
                          labelAlign="left"
                          style={{ marginBottom: 0 }}
                        >
                          <ProFormTextArea
                            name="startupParams"
                            placeholder={t('create.batch.startupParamsPlaceholder')}
                            fieldProps={{ style: { width: '25rem', height: 76 } }}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </div>
                ),
                extra: genExtra(),
                styles: {
                  header: {
                    borderRadius: 10,
                    background: 'var(--Basic_light-2, #EDF1F7)',
                    marginBottom: 16
                  }
                }
              },
              {
                key: 'preferences',
                label: t('create.options.preferences'),
                children: (
                  <div style={{ paddingLeft: (20 / 1920) * windowWidth }}>
                    <Row gutter={[0, 24]}>
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.clearCacheOnStartLabel')}
                          labelAlign="left"
                          name="clearCacheOnStart"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.clearCachePreserveExtensionsOnStartLabel')}
                          labelAlign="left"
                          name="clearCachePreserveExtensionsOnStart"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.clearCookiesOnStartLabel')}
                          labelAlign="left"
                          name="clearCookiesOnStart"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.clearHistoryOnStartLabel')}
                          labelAlign="left"
                          name="clearHistoryOnStart"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.disableImagesLabel')}
                          labelAlign="left"
                          name="disableImages"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <ProForm.Item
                            label={t('create.batch.blockLargeImagesLabel')}
                            labelAlign="left"
                            name="blockLargeImages"
                            valuePropName="checked"
                            labelCol={commonLabelCol}
                            style={{ marginBottom: 0 }}
                          >
                            <Switch />
                          </ProForm.Item>
                          <ProFormDigit
                            name="maxImageKB"
                            min={0}
                            fieldProps={{ style: { width: 100 } }}
                            formItemProps={{ style: { marginBottom: 0 } }}
                          />
                          <span style={{ color: 'var(--app-text-muted)' }}>KB</span>
                        </div>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.randomFingerprintOnStartLabel')}
                          labelAlign="left"
                          name="randomFingerprint"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.syncCookiesLabel')}
                          tooltip={t('create.batch.syncCookiesTooltip')}
                          labelAlign="left"
                          name="syncCookies"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.syncPasswordsLabel')}
                          tooltip={t('create.batch.syncPasswordsTooltip')}
                          labelAlign="left"
                          name="syncPasswords"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>
                      {import.meta.env.DEV && (
                        <>
                          <Col span={24}>
                            <ProForm.Item
                              label={t('create.batch.syncTabsLabel')}
                              tooltip={t('create.batch.syncTabsTooltip')}
                              labelAlign="left"
                              name="syncTabs"
                              valuePropName="checked"
                              labelCol={commonLabelCol}
                              style={{ marginBottom: 0 }}
                            >
                              <Switch />
                            </ProForm.Item>
                          </Col>

                          <Col span={24}>
                            <ProForm.Item
                              label={t('create.batch.syncIndexedDbLabel')}
                              tooltip={t('create.batch.syncIndexedDbTooltip')}
                              labelAlign="left"
                              name="syncIndexedDb"
                              valuePropName="checked"
                              labelCol={commonLabelCol}
                              style={{ marginBottom: 0 }}
                            >
                              <Switch />
                            </ProForm.Item>
                          </Col>

                          <Col span={24}>
                            <ProForm.Item
                              label={t('create.batch.syncLocalStorageLabel')}
                              tooltip={t('create.batch.syncLocalStorageTooltip')}
                              labelAlign="left"
                              name="syncLocalStorage"
                              valuePropName="checked"
                              labelCol={commonLabelCol}
                              style={{ marginBottom: 0 }}
                            >
                              <Switch />
                            </ProForm.Item>
                          </Col>

                          <Col span={24}>
                            <ProForm.Item
                              label={t('create.batch.syncBookmarkLabel')}
                              tooltip={t('create.batch.syncBookmarkTooltip')}
                              labelAlign="left"
                              name="syncBookmark"
                              valuePropName="checked"
                              labelCol={commonLabelCol}
                              style={{ marginBottom: 0 }}
                            >
                              <Switch />
                            </ProForm.Item>
                          </Col>

                          <Col span={24}>
                            <ProForm.Item
                              label={t('create.batch.syncHistoryLabel')}
                              tooltip={t('create.batch.syncHistoryTooltip')}
                              labelAlign="left"
                              name="syncHistory"
                              valuePropName="checked"
                              labelCol={commonLabelCol}
                              style={{ marginBottom: 0 }}
                            >
                              <Switch />
                            </ProForm.Item>
                          </Col>

                          <Col span={24}>
                            <ProForm.Item
                              label={t('create.batch.syncExtensionsLabel')}
                              tooltip={t('create.batch.syncExtensionsTooltip')}
                              labelAlign="left"
                              name="syncExtensions"
                              valuePropName="checked"
                              labelCol={commonLabelCol}
                              style={{ marginBottom: 0 }}
                            >
                              <Switch />
                            </ProForm.Item>
                          </Col>
                        </>
                      )}

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.disableMediaAutoplayLabel')}
                          labelAlign="left"
                          name="disableMediaAutoplay"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.muteAllMediaLabel')}
                          labelAlign="left"
                          name="muteAllMedia"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.disableGoogleTranslateLabel')}
                          labelAlign="left"
                          name="disableGoogleTranslate"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.disableSavePasswordPromptLabel')}
                          labelAlign="left"
                          name="disableSavePasswordPrompt"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.disableNotificationsLabel')}
                          labelAlign="left"
                          name="disableNotifications"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.blockClipboardReadLabel')}
                          labelAlign="left"
                          name="blockClipboardRead"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.stopOnNetworkIssueLabel')}
                          labelAlign="left"
                          name="stopOnNetworkIssue"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.stopOnIPChangeLabel')}
                          labelAlign="left"
                          name="stopOnIPChange"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>

                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.stopOnCountryChangeLabel')}
                          labelAlign="left"
                          name="stopOnCountryChange"
                          valuePropName="checked"
                          labelCol={commonLabelCol}
                          style={{ marginBottom: 0 }}
                        >
                          <Switch />
                        </ProForm.Item>
                      </Col>
                    </Row>
                  </div>
                ),
                styles: {
                  header: {
                    borderRadius: 10,
                    background: 'var(--Basic_light-2, #EDF1F7)',
                    marginBottom: 16
                  }
                }
              }
            ]}
          />
        </ProForm>
      </div>

      {/* 固定底部按钮区域 */}
      <div style={{ borderTop: '0.0625rem solid #f0f0f0', background: '#fff' }}>
        <div style={BATCH_IMPORT_STYLES.footerButtonContainer}>
          <Button
            onClick={() => form.resetFields()}
            disabled={loading}
            style={{ ...BATCH_IMPORT_STYLES.cancelButton, height: 48 }}
          >
            {t('create.batch.cancel')}
          </Button>
          <Button
            onClick={handleImportCreateSubmit}
            loading={loading}
            disabled={loading}
            style={{ ...BATCH_IMPORT_STYLES.confirmButton, height: 48 }}
          >
            {loading && uploadProgress > 0
              ? `${t('create.batch.uploading')} ${uploadProgress}%`
              : t('create.batch.confirm')}
          </Button>
        </div>
      </div>

      {/* 平台选择弹窗 */}
      <Modal
        title={t('create.import.selectImportPlatform')}
        open={platformModalVisible}
        onCancel={() => setPlatformModalVisible(false)}
        footer={null}
        width={600}
        centered
      >
        <div style={BATCH_IMPORT_STYLES.platformModalContainer}>
          <Button
            type="default"
            size="large"
            style={BATCH_IMPORT_STYLES.platformSelectButton}
            onClick={() => handlePlatformFileSelect('AdsPower')}
          >
            <img src={AdsPowerIcon} alt="AdsPower" style={{ width: '3rem', height: '3rem' }} />
            <span>AdsPower</span>
          </Button>
          <Button
            type="default"
            size="large"
            style={BATCH_IMPORT_STYLES.platformSelectButton}
            onClick={() => handlePlatformFileSelect('BitBrowser')}
          >
            <img src={BitBrowserIcon} alt="BitBrowser" style={{ width: '3rem', height: '3rem' }} />
            <span>BitBrowser</span>
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default BatchImportBrowser
