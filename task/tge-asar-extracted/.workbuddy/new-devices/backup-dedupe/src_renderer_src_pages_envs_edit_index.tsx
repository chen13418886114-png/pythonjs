/* eslint-disable react/prop-types */
import React, { useCallback, useEffect, useMemo, useState } from 'react'

import {
  Button,
  Col,
  Collapse,
  Divider,
  Form,
  Input,
  Modal,
  Pagination,
  Radio,
  Row,
  Segmented,
  Select,
  Space,
  Tooltip,
  Spin,
  Switch,
  Upload
} from 'antd'

import TextArea from 'antd/es/input/TextArea'

import {
  PageContainer,
  ProForm,
  ProFormDependency,
  ProFormList,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormDigit
} from '@ant-design/pro-components'

import useSimpleMessage from '@renderer/hooks/useSimpleMessage'
import { useAntdMessage } from '@renderer/hooks/useAntdMessage'
import useUnifiedErrorHandler from '@renderer/hooks/useUnifiedErrorHandler'
import useWindowSize from '@renderer/hooks/useWindowSize'
import { getEnv, updateEnv } from '@renderer/service/envs/api'
import { createGroup, getGroupsData } from '@renderer/service/groups/api'
import {
  getProxy,
  getProxyGroups,
  getProxyList,
  updateProxy,
  getCheckerOptions
} from '@renderer/service/proxy/api'
import { BusinessErrorHandler } from '@renderer/utils/businessErrorHandler'

import { getCoreVersions } from '@renderer/service/api'
import { API } from '@renderer/service/typings'
import {
  fonts,
  generateRandomUA,
  kernelToUA,
  languages,
  timezones,
  type MobileDevice
} from '../constants'
import { cipherTls, deviceAndroid_iOS_v2, glDeviceCandidates } from '../constants-heavy'
import { ANDROID_VERSION_OPTIONS, IOS_VERSION_OPTIONS } from '../versionOptions'
import { filterFontsForOS } from '@shared/font-os'

import {
  buildProxyConfig,
  extractApiProxyForSubmit,
  type ProxyConfig,
  generateRandomDeviceNameForOS,
  IOS_CREATE_GPU_DEVICE,
  getCreateDeviceByOS,
  getRandomMobileDeviceForOS,
  getRandomResolutionForOS,
  getReasonableHardwareProfile,
  getResolutionOptionsForOS,
  isPresetResolutionForOS,
  // 与 create/Batch* 共用同一份「按 OS 过滤」实现（本文件内的同名局部函数为历史重复实现）
  randomFonts as buildRandomFonts
} from '../utils'
import {
  AccountItem,
  CookieLike,
  EditEnvFormData,
  EditFingerprintSource,
  EditStartInfoSource,
  FormData,
  GlobalSettingsCache,
  GroupItem,
  GroupOptionSource,
  ProxyResult,
  RandomGenerator,
  StoredValue,
  SubmitData
} from '../types'
import {
  FONT_STYLES,
  FORM_FIELD_STYLES,
  // BUTTON_STYLES,
  // HINT_STYLES,
  // LINK_STYLES,
  CREATE_PAGE_STYLES,
  EDIT_PAGE_STYLES
} from '../styles'
import { renderBrowserLabel, renderOSOption } from './components'
import styles from './index.module.css'
import { useNavigate, useParams } from 'react-router-dom'
import arrowRightIcon from '@renderer/assets/icon/ArrowRight.svg'
import checkCircleOkIcon from '@renderer/assets/icon/check-circle-ok.svg'
import exclamationCircleIcon from '@renderer/assets/icon/exclamation-circle.svg'
import checkCircleErrorIcon from '@renderer/assets/icon/check-circle-error.svg'
import checkCircleLoadingIcon from '@renderer/assets/icon/CheckLoading.svg'
import checkCircleCloseIcon from '@renderer/assets/icon/check-circle-close.svg'
import vectorIcon from '@renderer/assets/icon/Vector.svg'
import eyeClosedIcon from '@renderer/assets/icon/EyeClosed.svg'
import refreshIcon from '@renderer/assets/icon/Refresh.svg'
import copyIcon from '@renderer/assets/icon/Copy.svg'
import { UpdateEnvsDto } from '@renderer/service/types/api.types'
import { useTranslation } from 'react-i18next'
import { buildProxyAddress, trimProxyParts } from '@renderer/utils/proxyAddress'
import { copyToClipboard } from '@renderer/utils/clipboard'
import { PLATFORM_ICONS, PLATFORM_OPTIONS } from '@renderer/assets/icon/platforms'
import { handlePasteCookie, isHeaderStringFormat } from '@renderer/utils/cookieParser'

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

const EditBrowser: React.FC = () => {
  const { t, i18n } = useTranslation('envs')
  const navigate = useNavigate()
  const { handleError, handleProxyError, handleEnvError } = useUnifiedErrorHandler()
  const { showSuccess, showError, showWarning } = useSimpleMessage()
  const message = useAntdMessage()
  const { height: windowHeight, width: windowWidth } = useWindowSize()

  // Calculate label width based on language (English and Russian need more space)
  const isEn = i18n?.language?.toLowerCase().startsWith('en') === true
  const isRu = i18n?.language?.toLowerCase().startsWith('ru') === true
  const labelBaseWidth = isRu ? 240 : isEn ? 200 : 150
  const labelWidth = (labelBaseWidth / 1920) * windowWidth
  const [loading, setLoading] = useState(false)
  const [proxyLoading, setProxyLoading] = useState(false)
  const [form] = Form.useForm()
  const [proxyResult, setProxyResult] = useState<ProxyResult | null>(null)
  const [proxyList, setProxyList] = useState<API.ProxyListItem[]>([])
  const [proxyPage, setProxyPage] = useState(1)
  const [proxyTotal, setProxyTotal] = useState(0)
  const [proxyPageSize, setProxyPageSize] = useState(10)
  const [proxyGroupId, setProxyGroupId] = useState<string | undefined>(undefined)
  const [proxyGroups, setProxyGroups] = useState<{ label: string; value: string }[]>([])
  const [isLoadingProxyList, setIsLoadingProxyList] = useState(false) // 标记是否正在加载代理列表
  const [batchChecking, setBatchChecking] = useState(false)
  const [proxyDropdownOpen, setProxyDropdownOpen] = useState<boolean | undefined>(undefined)
  const [apiProxyLoading, setApiProxyLoading] = useState(false)
  const [apiProxyPreview, setApiProxyPreview] = useState<string | null>(null)
  const [ipCheckerDefault, setIpCheckerDefault] = useState<string>('https://iprust.io/ip.json')
  const [checkerOptions, setCheckerOptions] = useState<{ value: string; label: string }[]>([])
  const [mergeCookieModalVisible, setMergeCookieModalVisible] = useState(false)
  const [newCookieValue, setNewCookieValue] = useState('')
  const [platformSelectModalVisible, setPlatformSelectModalVisible] = useState(false)
  const [pendingHeaderString, setPendingHeaderString] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState<string>('openai')
  const [customDomain, setCustomDomain] = useState<string>('')
  const [cookieInputSource, setCookieInputSource] = useState<'main' | 'merge'>('main') // 标识是哪个输入框

  const proxyHostValue = Form.useWatch<string | undefined>('proxyHost', form)
  const proxyPortValue = Form.useWatch<string | number | undefined>('proxyPort', form)
  const proxyUsernameValue = Form.useWatch<string | undefined>('proxyUsername', form)
  const proxyPasswordValue = Form.useWatch<string | undefined>('proxyPassword', form)
  const proxyIdValue = Form.useWatch<string | undefined>('proxyId', form)

  const proxyCopyPreview = useMemo(() => {
    const preview = buildProxyAddress({
      host: proxyHostValue,
      port: proxyPortValue,
      username: proxyUsernameValue,
      password: proxyPasswordValue
    })
    if (preview) {
      return preview
    }
    return t('create.batch.copyTooltipEmpty')
  }, [proxyHostValue, proxyPortValue, proxyUsernameValue, proxyPasswordValue, t])

  const formatProxyLastChecked = (ts?: string | Date): string => {
    if (!ts) {
      return t('modal.proxy.lastCheckedNever', {
        defaultValue: '未检测过'
      })
    }
    const d = typeof ts === 'string' ? new Date(ts) : ts
    if (Number.isNaN(d.getTime())) {
      return t('modal.proxy.lastCheckedNever', {
        defaultValue: '未检测过'
      })
    }
    const diffMs = Date.now() - d.getTime()
    if (diffMs < 60 * 1000) {
      return t('modal.proxy.lastCheckedJustNow', {
        defaultValue: '刚刚'
      })
    }
    const diffMinutes = Math.floor(diffMs / (1000 * 60))
    if (diffMinutes < 60) {
      return t('modal.proxy.lastCheckedMinutes', {
        count: diffMinutes,
        defaultValue: `${diffMinutes}分钟`
      })
    }
    const diffHours = Math.floor(diffMinutes / 60)
    if (diffHours < 24) {
      return t('modal.proxy.lastCheckedHours', {
        count: diffHours,
        defaultValue: `${diffHours}小时`
      })
    }
    const diffDays = Math.floor(diffHours / 24)
    return t('modal.proxy.lastCheckedDays', {
      count: diffDays,
      defaultValue: `${diffDays}天`
    })
  }

  const truncateProxyText = (s?: string, max = 12): string => {
    if (!s) return ''
    return s.length > max ? `${s.slice(0, max)}…` : s
  }

  const updateProxyItem = useCallback(
    (id: string | number, patch: Partial<API.ProxyListItem> & Record<string, unknown>) => {
      setProxyList((prev) =>
        prev.map((p) => (String(p.id) === String(id) ? { ...p, ...patch } : p))
      )
    },
    []
  )

  const proxyOptions = useMemo(() => {
    return proxyList
      .filter((p) => p.protocol && ['http', 'socks5'].includes(p.protocol))
      .map((p) => {
        const status = p.status
        const lastCheckedTime = p.lastCheckedTime
        const isChecked = !!lastCheckedTime
        const isOk = status === 1 || status === 2
        const isChecking = status === 4
        let iconSrc: string = checkCircleCloseIcon
        if (isChecking) {
          iconSrc = checkCircleLoadingIcon
        } else if (isOk) {
          iconSrc = checkCircleOkIcon
        } else if (status === 3) {
          iconSrc = checkCircleErrorIcon
        }

        return {
          label: (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <span>{`${p.protocol}://${p.host}:${p.port}`}</span>
                <span
                  style={{
                    color: 'var(--app-text-muted)',
                    fontSize: '0.75rem'
                  }}
                >{`IPV4 | ${truncateProxyText(p.username, 36)} | ${t('modal.proxy.boundEnv', { defaultValue: '已绑环境' })}: ${p.envs?.length ?? 0}`}</span>
                <span
                  style={{
                    color: 'var(--app-text-muted)',
                    fontSize: '0.75rem'
                  }}
                >
                  {p.realIp ?? '-'} | {formatProxyLastChecked(p.lastCheckedTime)}
                </span>
              </div>
              {(isChecked || isChecking) && (
                <img
                  src={iconSrc}
                  alt=""
                  className={isChecking ? 'spin' : undefined}
                  style={{ width: '1rem', height: '1rem', flexShrink: 0, cursor: 'pointer' }}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    void handleInlineCheck(p)
                  }}
                />
              )}
            </div>
          ),
          title: `${p.protocol}://${p.host}:${p.port}`,
          value: String(p.id ?? ''),
          item: p
        }
      })
    // handleInlineCheck is declared later because it depends on proxy testing state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [proxyList])

  // 计算有效的 proxyId 值（如果不在 options 中则返回 undefined）
  const validProxyId = useMemo(() => {
    if (proxyIdValue === undefined || proxyIdValue === null) return undefined
    const exists = proxyOptions.some((opt) => opt.value === proxyIdValue)
    return exists ? proxyIdValue : undefined
  }, [proxyIdValue, proxyOptions])

  const handleProxyCopy = useCallback(async () => {
    const proxyAddress = buildProxyAddress({
      host: form.getFieldValue('proxyHost'),
      port: form.getFieldValue('proxyPort'),
      username: form.getFieldValue('proxyUsername'),
      password: form.getFieldValue('proxyPassword')
    })

    if (!proxyAddress) {
      showWarning(t('create.batch.copyEmptyWarning'))
      return
    }

    try {
      await copyToClipboard(proxyAddress)
      showSuccess(t('create.batch.copySuccess'))
    } catch (error) {
      console.error('Copy proxy address failed:', error)
      showError(t('create.batch.copyFailed'))
    }
  }, [form, showError, showSuccess, showWarning, t])

  // 二维码解析函数
  const parseQRCode = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          // 创建一个canvas来绘制图片
          const canvas = document.createElement('canvas')
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            reject(new Error(t('create.batch.parseFailed')))
            return
          }

          canvas.width = img.width
          canvas.height = img.height
          ctx.drawImage(img, 0, 0)

          // 获取图片数据
          ctx.getImageData(0, 0, canvas.width, canvas.height)

          // 简单的二维码解析逻辑（这里需要实际的二维码解析库）
          // 由于没有安装专门的二维码库，这里提供一个基础实现
          try {
            // 这里应该使用专业的二维码解析库如 qrcode-reader 或 jsqr
            // 暂时返回一个模拟的2FA密钥
            const mockSecret = 'JBSWY3DPEHPK3PXP'
            resolve(mockSecret)
          } catch {
            reject(new Error(t('create.batch.qrCodeParseFailed')))
          }
        }
        img.onerror = () => reject(new Error(t('create.batch.parseFailed')))
        img.src = e.target?.result as string
      }
      reader.onerror = () => reject(new Error(t('create.batch.parseFailed')))
      reader.readAsDataURL(file)
    })
  }

  const randomDevice = getCreateDeviceByOS('Windows') // 默认使用Windows

  const seedRandom = (seed: number): RandomGenerator => {
    let x = Math.sin(seed) * 10000
    return () => {
      x = Math.sin(x) * 10000
      return x - Math.floor(x)
    }
  }

  const randint = (rand: RandomGenerator, a: number, b: number): number => {
    return Math.floor(rand() * (b - a + 1)) + a
  }

  const randomFonts = (os?: string): string => {
    // 随机生成的字体必须与目标 OS 对应；os 缺失/未知时退化为仅跨平台字体（fail-safe，不退回全池）
    const pool = filterFontsForOS(fonts, os)
    const randomFonts: string[] = []
    const seed = Math.floor(Math.random() * 10000)
    const rand = seedRandom(seed)
    for (let i = seed % 23; i < 50; i++) {
      const rd = randint(rand, 0, pool.length - 1)
      randomFonts.push(pool[rd])
    }
    return randomFonts.join(',')
  }

  // 生成随机MAC地址
  const generateRandomMacAddress = (): string => {
    const hexDigits = '0123456789ABCDEF'
    const octets: string[] = []

    // 第一个字节：设置为本地管理地址（第二位为1），单播地址（第一位为0）
    // 例如：x2, x6, xA, xE
    const firstByte = ['02', '06', '0A', '0E'][Math.floor(Math.random() * 4)]
    octets.push(firstByte)

    // 生成剩余5个字节
    for (let i = 0; i < 5; i++) {
      const octet =
        hexDigits[Math.floor(Math.random() * 16)] + hexDigits[Math.floor(Math.random() * 16)]
      octets.push(octet)
    }

    return octets.join(':')
  }

  // 默认 cpu/ram 取**同一台**真实设备的配对配置（此前两者各自从选项池独立随机）

  const defaultHardwareProfile = getReasonableHardwareProfile('Windows')

  // 初始表单数据
  const initialFormData: FormData = {
    browserName: '',
    os: 'Windows',
    browser: 'chrome',
    platformVersion: '15.0.0',
    kernel: '135',
    userAgent: generateRandomUA('135', 'Windows'),
    isEncrypt: false,
    proxyType: 'direct',
    proxyId: undefined,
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
    fonts: { mode: 'custom', value: randomFonts('Windows') },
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
    doNotTrack: { mode: 'disable', value: false },
    cpu: { mode: 'custom', value: defaultHardwareProfile.cpu },
    ram: { mode: 'custom', value: defaultHardwareProfile.ram },
    deviceMedia: { mode: 'random', value: true },
    deviceName: { mode: 'custom', value: generateRandomDeviceNameForOS('Windows') },
    macAddress: { mode: 'custom', value: generateRandomMacAddress() },
    portScanProtection: { mode: 'disable', value: '' },
    hardwareAcceleration: { mode: 'enable', value: true },
    battery: { mode: 'privacy', value: true },
    bluetooth: { mode: 'privacy', value: true },
    disableTLS: { mode: 'disable', value: [] },
    disableSandbox: { mode: 'disable', value: false },
    startupParams: '',
    IPChecker: 'https://iprust.io/ip.json',
    proxyHost: '',
    proxyUsername: '',
    proxyPassword: '',
    proxyPort: 0,
    proxyTimezone: '',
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

  const { id } = useParams<{ id: string }>()
  const [proxyInputType, setProxyInputType] = useState<'new' | 'existing' | 'api'>('new')
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const commonLabelCol = { style: { width: 260, whiteSpace: 'normal', wordBreak: 'break-word' } }
  const resolutionOptions = useMemo(
    () => getResolutionOptionsForOS(formData.os).map((res) => ({ label: res, value: res })),
    [formData.os]
  )
  const [groups, setGroups] = useState<GroupItem[]>([])

  const getGlobalIpCheckerDefault = async (): Promise<string> => {
    const fallback = 'https://iprust.io/ip.json'
    let next = fallback

    if (window.api && typeof window.api.get === 'function') {
      try {
        const teamIdRes = await window.api.get('currentTeamId')
        const teamId = (teamIdRes as { data?: number | string | null })?.data
        if (teamId !== undefined && teamId !== null) {
          const cacheKey = `globalSettings_${teamId}`
          const res = await window.api.get(cacheKey)
          const data = (res as StoredValue<GlobalSettingsCache>).data
          const list = Array.isArray(data?.ipCheckList) ? data.ipCheckList : undefined
          if (Array.isArray(list) && typeof list[0] === 'string' && list[0]) {
            next = list[0]
          }
        }
      } catch {
        /* empty */
      }
    }

    setIpCheckerDefault(next)
    return next
  }

  const isObjectRecord = (value: unknown): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
  }

  const parseObjectValue = <T extends object>(value: unknown, fallback: T, label: string): T => {
    try {
      if (!value) return fallback
      const parsed = typeof value === 'string' ? (JSON.parse(value) as unknown) : value
      return isObjectRecord(parsed) ? (parsed as T) : fallback
    } catch (err) {
      console.error(`${label} 解析失败:`, err)
      return fallback
    }
  }

  const parseAccountInfo = (value: unknown): AccountItem[] => {
    try {
      if (!value) return []
      const parsed = typeof value === 'string' ? (JSON.parse(value) as unknown) : value
      return (Array.isArray(parsed) ? (parsed as AccountItem[]) : []).map((item) => ({
        ...item,
        ...(item.platform === 'custom' ? { customUrl: item.url } : {})
      }))
    } catch (err) {
      console.error('accountInfo 解析失败:', err)
      return []
    }
  }

  const convertApiDataToFormData = (
    apiData: API.EditResponseData,
    defaultIpChecker: string
  ): EditEnvFormData => {
    const fingerprint = parseObjectValue<EditFingerprintSource>(
      apiData.fingerprint,
      {},
      'fingerprint'
    )
    const accountInfoJson = parseAccountInfo(apiData.accountInfo)
    const proxy = parseObjectValue<Partial<ProxyConfig>>(apiData.proxy, {}, 'proxy')
    const startInfo = parseObjectValue<EditStartInfoSource>(apiData.startInfo, {}, 'startInfo')
    const otherConfig = startInfo.otherConfig ?? {}

    // 处理 timezoneBaseIp
    const timezoneBaseIp = fingerprint.timezoneBaseIp ?? true
    const languageBaseIp = fingerprint.languageBaseIp ?? true
    const uiLanguageBaseIp = fingerprint.uiLanguageBaseIp ?? true
    const geolocationBaseIp = fingerprint.geolocationBaseIp ?? true

    // 处理地理位置模式 - 支持新旧两种格式
    // 新格式：fingerprint.lat/lng
    // 旧格式：fingerprint.geolocation.lat/lng
    let geolocationMode: 'ip' | 'custom' | 'disable' = 'ip'
    const lat = fingerprint.lat ?? fingerprint.geolocation?.lat
    const lng = fingerprint.lng ?? fingerprint.geolocation?.lng

    if (geolocationBaseIp) {
      geolocationMode = 'ip'
    } else {
      // geolocationBaseIp 为 false，检查是否有自定义值
      const hasGeolocation = lat || lng
      // 如果 lat 或 lng 为 'disable'，则模式为 disable
      const isDisabled = lat === 'disable' || lng === 'disable'
      geolocationMode = isDisabled ? 'disable' : hasGeolocation ? 'custom' : 'disable'
    }

    return {
      browserName: apiData.browserName ?? '',
      os: fingerprint.os ?? '',
      browser: fingerprint.browser ?? 'chrome',
      platformVersion: fingerprint.platformVersion ?? '',
      kernel: fingerprint.kernel ?? '',
      userAgent:
        fingerprint.userAgent ?? (fingerprint.kernel ? kernelToUA[fingerprint.kernel] : '') ?? '',
      isEncrypt: fingerprint.isEncrypt ?? false,
      proxyId: apiData.proxyId ?? '',
      proxy: '',
      rawProxyInput: '',
      proxyType: proxy.protocol ?? 'direct',
      proxyHost: proxy.host ?? '',
      proxyPort: proxy.port ?? 0,
      proxyUsername: proxy.username ?? '',
      proxyPassword: proxy.password ?? '',
      proxyTimezone: proxy.timezone ?? '',
      IPChecker:
        typeof proxy.ipChecker === 'string' && proxy.ipChecker ? proxy.ipChecker : defaultIpChecker,
      webrtc: fingerprint.webrtc ?? 'real',
      timezone: {
        mode: timezoneBaseIp ? 'ip' : 'custom',
        value: fingerprint.timezone ?? ''
      },
      timezoneBaseIp: timezoneBaseIp,
      geolocation: {
        mode: geolocationMode,
        value: {
          lat: lat ?? '',
          lng: lng ?? ''
        }
      },
      geolocationBaseIp: geolocationBaseIp,
      language: {
        mode: languageBaseIp ? 'ip' : 'custom',
        value: fingerprint.language ?? 'en-US'
      },
      languageBaseIp: languageBaseIp,
      uiLanguage: {
        mode: uiLanguageBaseIp ? 'ip' : 'custom',
        value: fingerprint.uiLanguage ?? ''
      },
      uiLanguageBaseIp: uiLanguageBaseIp,
      resolution: (() => {
        if (!fingerprint.resolution) return { mode: 'random' as const, value: '' }
        if (isPresetResolutionForOS(fingerprint.os, fingerprint.resolution)) {
          return { mode: 'custom' as const, value: fingerprint.resolution }
        }
        const parts = fingerprint.resolution.split('x')
        return {
          mode: 'custom' as const,
          value: '__custom__',
          customWidth: parts[0] ? Number(parts[0]) : undefined,
          customHeight: parts[1] ? Number(parts[1]) : undefined
        }
      })(),
      windowSize: {
        mode: fingerprint.windowWidth && fingerprint.windowHeight ? 'custom' : 'default',
        value: {
          width: fingerprint.windowWidth ?? 1000,
          height: fingerprint.windowHeight ?? 1000
        }
      },
      fonts: {
        mode: fingerprint.fonts ? 'custom' : 'default',
        value: fingerprint.fonts ?? ''
      },
      webgl: {
        mode: fingerprint.glVendor || fingerprint.glRender || fingerprint.webgl ? 'custom' : 'real',
        value: {
          glVendor: fingerprint.glVendor ?? fingerprint.webgl?.glVendor ?? '',
          glRender: fingerprint.glRender ?? fingerprint.webgl?.glRender ?? ''
        }
      },
      webgpu: (() => {
        const gpuVendor = fingerprint.gpuVendor
        const gpuArch = fingerprint.gpuArch
        if (gpuVendor === 'disable' || gpuArch === 'disable') {
          return { mode: 'disable', value: { gpuVendor: '', gpuArch: '' } }
        }
        if (gpuVendor === 'real' || gpuArch === 'real') {
          return { mode: 'real', value: { gpuVendor: '', gpuArch: '' } }
        }
        // webgl 模式：根据当前 glRender/glVendor 重新匹配
        const glVendor = fingerprint.glVendor ?? fingerprint.webgl?.glVendor ?? ''
        const glRender = fingerprint.glRender ?? fingerprint.webgl?.glRender ?? ''
        const gpuInfo = getGPUInfo(glRender, glVendor) || { gpuVendor: '', gpuArch: '' }
        return { mode: 'webgl', value: { gpuVendor: gpuInfo.gpuVendor, gpuArch: gpuInfo.gpuArch } }
      })(),
      canvas: {
        mode: fingerprint.canvas ? 'random' : 'real',
        value: fingerprint.canvas ?? true
      },
      audioContext: {
        mode: fingerprint.audioContext ? 'random' : 'real',
        value: fingerprint.audioContext ?? true
      },
      speechVoices: {
        mode: fingerprint.speechVoices ? 'random' : 'real',
        value: fingerprint.speechVoices ?? true
      },
      clientRects: {
        mode: fingerprint.clientRects ? 'random' : 'real',
        value: fingerprint.clientRects ?? true
      },
      doNotTrack: {
        mode: fingerprint.doNotTrack ? 'enable' : 'disable',
        value: fingerprint.doNotTrack ?? false
      },
      cpu: {
        mode: fingerprint.cpu ? 'custom' : 'real',
        value: fingerprint.cpu ?? 8
      },
      ram: {
        mode: fingerprint.ram ? 'custom' : 'real',
        value: fingerprint.ram ?? 16
      },
      deviceMedia: {
        mode:
          fingerprint.deviceMedia !== undefined && fingerprint.deviceMedia !== false
            ? 'random'
            : 'disable',
        value: Boolean(fingerprint.deviceMedia ?? true)
      },
      deviceName: {
        mode: fingerprint.deviceName ? 'custom' : 'real',
        value: fingerprint.deviceName ?? ''
      },
      macAddress: {
        mode: fingerprint.macAddress ? 'custom' : 'real',
        value: fingerprint.macAddress ?? ''
      },
      portScanProtection: {
        mode: fingerprint.portScanProtection ? 'enable' : 'disable',
        value: fingerprint.portScanProtection ?? ''
      },
      hardwareAcceleration: {
        mode: fingerprint.hardwareAcceleration ? 'enable' : 'disable',
        value: !!fingerprint.hardwareAcceleration
      },
      battery: {
        mode: fingerprint.battery ? 'privacy' : 'real',
        value: !!fingerprint.battery
      },
      bluetooth: {
        mode: fingerprint.bluetooth ? 'privacy' : 'real',
        value: !!fingerprint.bluetooth
      },
      disableTLS: {
        mode:
          (Array.isArray(fingerprint.disableTLS) && fingerprint.disableTLS.length === 0) ||
          !fingerprint.disableTLS
            ? 'disable'
            : 'enable',
        value: fingerprint.disableTLS ?? []
      },
      disableSandbox: {
        mode: fingerprint.disableSandbox ? 'enable' : 'disable',
        value: !!fingerprint.disableSandbox
      },
      startupParams: fingerprint.startupParams ?? '',
      groupId: apiData.groupId ?? undefined,
      remark: apiData.remark ?? '',
      tags: [],
      seed: fingerprint.seed ?? Math.floor(Math.random() * 10000),
      cookie: apiData.cookie ?? '',
      startPage: {
        mode:
          startInfo.startPage?.mode === 'custom'
            ? 'custom'
            : startInfo.startPage?.mode === 'last'
              ? 'last'
              : 'none',
        value: startInfo.startPage?.value ?? []
      },
      otherConfig: {
        openConfigPage: otherConfig.openConfigPage ?? false,
        checkPage: otherConfig.checkPage ?? false,
        extensionTab: otherConfig.extensionTab ?? false
      },
      accountInfo: accountInfoJson,
      disableImages: fingerprint.disableImages ?? false,
      randomFingerprint: fingerprint.randomFingerprint ?? false,
      syncCookies: fingerprint.syncCookies ?? false,
      syncTabs: fingerprint.syncTabs ?? false,
      syncIndexedDb: fingerprint.syncIndexedDb ?? false,
      syncLocalStorage: fingerprint.syncLocalStorage ?? false,
      syncBookmark: fingerprint.syncBookmark ?? false,
      syncPasswords: fingerprint.syncPasswords ?? false,
      syncHistory: fingerprint.syncHistory ?? false,
      syncExtensions: fingerprint.syncExtensions ?? false,
      syncSessionStorage: fingerprint.syncSessionStorage ?? false,
      clearCacheOnStart: fingerprint.clearCacheOnStart ?? false,
      clearCachePreserveExtensionsOnStart: fingerprint.clearCachePreserveExtensionsOnStart ?? false,
      clearCookiesOnStart: fingerprint.clearCookiesOnStart ?? false,
      clearHistoryOnStart: fingerprint.clearHistoryOnStart ?? false,
      blockLargeImages: fingerprint.blockLargeImages ?? false,
      maxImageKB: fingerprint.maxImageKB ?? 300,
      disableMediaAutoplay: fingerprint.disableMediaAutoplay ?? false,
      muteAllMedia: fingerprint.muteAllMedia ?? false,
      disableGoogleTranslate: fingerprint.disableGoogleTranslate ?? false,
      disableSavePasswordPrompt: fingerprint.disableSavePasswordPrompt ?? false,
      disableNotifications: fingerprint.disableNotifications ?? false,
      blockClipboardRead: fingerprint.blockClipboardRead ?? false,
      stopOnNetworkIssue: fingerprint.stopOnNetworkIssue ?? false,
      stopOnIPChange: fingerprint.stopOnIPChange ?? false,
      stopOnCountryChange: fingerprint.stopOnCountryChange ?? false,
      apiProxyProvider: proxy.provider ?? '',
      apiProxyProtocol: proxy.protocol ?? '',
      fetchStrategy: proxy.fetchStrategy ?? '',
      avoidUsedIp: Boolean(proxy.avoidUsedIp),
      apiProxyUrl: proxy.fetchUrl ?? '',
      _originFingerprint: fingerprint,
      // 移动设备回显 - 从 fingerprint.mobileDeviceName 中恢复
      mobileDevice: fingerprint.mobileDeviceName
        ? deviceAndroid_iOS_v2.find((d) => d.name === fingerprint.mobileDeviceName)
        : undefined
    }
  }

  const getGPUInfo = (
    glRender: string,
    glVendor: string
  ): { gpuVendor: string; gpuArch: string } | null => {
    // 首先尝试完全匹配
    const exactMatch = glDeviceCandidates.find(
      (device) => device.glVendor === glVendor && device.glRender === glRender
    )

    if (exactMatch) {
      return {
        gpuVendor: exactMatch.gpuVendor,
        gpuArch: exactMatch.gpuArch
      }
    }

    // 如果没有完全匹配，尝试模糊匹配（仅匹配供应商和部分渲染器字符串）
    const partialMatch = glDeviceCandidates.find(
      (device) =>
        device.glVendor === glVendor && glRender.includes(device.glRender.split(' Direct3D11')[0])
    )

    if (partialMatch) {
      return {
        gpuVendor: partialMatch.gpuVendor,
        gpuArch: partialMatch.gpuArch
      }
    }

    return null
  }

  const testProxy = useCallback(async (): Promise<ProxyResult | null> => {
    // 使用表单当前值而不是 state，避免覆盖用户未保存的修改
    const currentValues = form.getFieldsValue(true) as FormData
    if (!currentValues.proxyHost || !currentValues.proxyPort) {
      return null
    }
    setProxyResult(null)
    setProxyLoading(true)
    const proxyData = {
      protocol: currentValues.proxyType,
      host: currentValues.proxyHost,
      port: currentValues.proxyPort,
      username: currentValues.proxyUsername,
      password: currentValues.proxyPassword,
      ipChecker: currentValues.IPChecker,
      fetchUrl: currentValues.apiProxyUrl,
      fetchStrategy: currentValues.fetchStrategy
    }

    if (window.api && typeof window.api.check === 'function') {
      try {
        const result = await window.api.check(proxyData)

        if (result.success && result.data) {
          showSuccess(t('modal.proxyForm.testSuccess'))
          const newData = {
            ...currentValues,
            proxyTimezone: result.data.timezone || ''
          }
          setFormData(newData)
          form.setFieldsValue({ proxyTimezone: result.data.timezone || '' })
          setProxyResult({
            success: true,
            data: result.data
          })
        } else {
          handleProxyError('connection', `${t('modal.proxyForm.testFailed')}: ${result.message}`)
          setProxyResult({
            success: false,
            message: result.message
          })
        }
        return result
      } catch (error: unknown) {
        showError(
          `Electron API${t('create.unknown')}: ${error instanceof Error ? error.message : String(error)}`
        )
        setProxyResult(null)
        return null
      } finally {
        setProxyLoading(false)
      }
    } else {
      showWarning(t('modal.proxyForm.electronOnly'))
      return null
    }
  }, [form, handleProxyError, showError, showSuccess, showWarning, t])

  const handleTestProxyClick = async (): Promise<void> => {
    const result = await testProxy()
    if (!result) return

    const proxyId = form.getFieldValue('proxyId') as string | undefined
    if (!proxyId) return

    const data = result.data || {}
    const country = data?.country || ''
    const countryCode = data?.countryCode || ''
    const location = data?.loc
      ? data.loc
      : data?.latitude && data?.longitude
        ? `${data.latitude},${data.longitude}`
        : ''

    const patch: Partial<API.ProxyListItem> & Record<string, unknown> = {
      status: result.success ? 2 : 3,
      timezone: data?.timezone || '',
      realIp: data?.ip || '',
      lastIp: data?.ip || '',
      lastCountry: country,
      lastCountryCode: countryCode,
      lastLocation: location,
      lastCheckedTime: new Date()
    }

    updateProxyItem(proxyId, patch)

    void updateProxy({
      id: String(proxyId),
      status: patch.status as number | undefined,
      lastIp: patch.lastIp as string | undefined,
      lastCountry: patch.lastCountry as string | undefined,
      lastCountryCode: patch.lastCountryCode as string | undefined,
      lastLocation: patch.lastLocation as string | undefined,
      timezone: patch.timezone as string | undefined,
      realIp: patch.realIp as string | undefined
    })
  }

  const handleInlineCheck = useCallback(
    async (proxy: API.ProxyListItem) => {
      const id = proxy.id
      if (!id) return

      const updated = {
        proxyId: String(proxy.id ?? ''),
        proxyHost: proxy.host ?? '',
        proxyPort: Number(proxy.port ?? 0),
        proxyUsername: proxy.username ?? '',
        proxyPassword: proxy.password ?? '',
        proxyType: proxy.protocol || 'direct',
        proxyTimezone: proxy.timezone ?? '',
        IPChecker:
          typeof proxy.ipChecker === 'string' && proxy.ipChecker
            ? proxy.ipChecker
            : ipCheckerDefault
      }
      setFormData((prev: FormData) => ({ ...prev, ...updated }))
      form.setFieldsValue(updated)

      updateProxyItem(id, { status: 4 })

      const result = await testProxy()
      if (!result) {
        updateProxyItem(id, { status: 3 })
        return
      }

      const data = result.data || {}
      const country = data?.country || ''
      const countryCode = data?.countryCode || ''
      const location = data?.loc
        ? data.loc
        : data?.latitude && data?.longitude
          ? `${data.latitude},${data.longitude}`
          : ''

      const patch: Partial<API.ProxyListItem> & Record<string, unknown> = {
        status: result.success ? 2 : 3,
        timezone: data?.timezone || '',
        realIp: data?.ip || '',
        lastIp: data?.ip || '',
        lastCountry: country,
        lastCountryCode: countryCode,
        lastLocation: location,
        lastCheckedTime: new Date()
      }

      updateProxyItem(id, patch)

      if (typeof id === 'number') {
        void updateProxy({
          id: String(id),
          status: patch.status as number | undefined,
          lastIp: patch.lastIp as string | undefined,
          lastCountry: patch.lastCountry as string | undefined,
          lastCountryCode: patch.lastCountryCode as string | undefined,
          lastLocation: patch.lastLocation as string | undefined,
          timezone: patch.timezone as string | undefined,
          realIp: patch.realIp as string | undefined
        })
      }
    },
    [form, ipCheckerDefault, setFormData, testProxy, updateProxyItem]
  )

  const handleInlineCheckAll = useCallback(async () => {
    const list = proxyList.filter((p) => p.protocol && ['http', 'socks5'].includes(p.protocol))
    if (!list.length) {
      showWarning(t('modal.proxyForm.testFailed'))
      return
    }
    setBatchChecking(true)
    try {
      for (const p of list) {
        await handleInlineCheck(p)
      }
    } finally {
      setBatchChecking(false)
    }
  }, [handleInlineCheck, proxyList, showWarning, t])

  const loadProxyList = async (
    page = 1,
    checkProxyId = true,
    pageSizeOverride?: number,
    groupId?: string
  ): Promise<void> => {
    setIsLoadingProxyList(true)
    try {
      const size = pageSizeOverride ?? proxyPageSize
      const params: { current: number; pageSize: number; groupId?: string } = {
        current: page,
        pageSize: size
      }
      const effectiveGroupId = groupId ?? proxyGroupId
      if (effectiveGroupId) {
        params.groupId = effectiveGroupId
      }
      const res = await getProxyList(params)
      const data =
        (res as { data?: unknown }).data && Array.isArray((res as { data?: unknown }).data)
          ? ((res as { data?: unknown }).data as API.ProxyListItem[])
          : Array.isArray((res as { data?: { list?: unknown } }).data?.list)
            ? ((res as { data?: { list?: unknown } }).data?.list as unknown as API.ProxyListItem[])
            : []
      const nextPageSize = (res as { pageSize?: number }).pageSize ?? size
      const nextTotal = (res as { total?: number }).total ?? data.length

      setProxyList(data)
      setProxyPage(page)
      setProxyPageSize(nextPageSize)
      setProxyTotal(nextTotal)

      if (checkProxyId && formData?.proxyId) {
        const proxyId = formData.proxyId

        // 先从最新proxyListResult找
        let selectedProxy = data.find((p) => String(p.id) === proxyId)

        if (!selectedProxy) {
          // 不存在则调用接口获取
          try {
            const { data: proxy } = await getProxy(proxyId)
            if (proxy) {
              // 使用回调函数确保状态更新是同步的
              setProxyList((prev) => {
                const alreadyExists = prev.some((p) => p.id === proxy.id)
                return alreadyExists ? prev : [...prev, proxy]
              })
              selectedProxy = proxy
            }
          } catch (error) {
            console.error('Failed to load proxy:', error)
            // 获取失败，清空 proxyId，让用户重新选择
            const cleared = {
              proxyId: undefined,
              proxyHost: '',
              proxyPort: 0,
              proxyUsername: '',
              proxyPassword: '',
              proxyType: 'direct',
              proxyTimezone: ''
            }
            setFormData((prev: FormData) => ({ ...prev, ...cleared }))
            form.setFieldsValue(cleared)
            return
          }
        }

        if (selectedProxy) {
          if (selectedProxy?.protocol !== 'direct') {
            const updated = {
              proxyId: String(selectedProxy.id ?? ''),
              proxyHost: selectedProxy.host ?? '',
              proxyPort: selectedProxy.port ?? 0,
              proxyUsername: selectedProxy.username ?? '',
              proxyPassword: selectedProxy.password ?? '',
              proxyType: selectedProxy.protocol ?? '',
              proxyTimezone: selectedProxy.timezone ?? '',
              IPChecker:
                typeof selectedProxy.ipChecker === 'string' && selectedProxy.ipChecker
                  ? selectedProxy.ipChecker
                  : ipCheckerDefault
            }
            setFormData((prev: FormData) => ({ ...prev, ...updated }))
            form.setFieldsValue(updated)
          }
        } else {
          // 如果找不到对应的代理，清空 proxyId
          const cleared = {
            proxyId: undefined,
            proxyHost: '',
            proxyPort: 0,
            proxyUsername: '',
            proxyPassword: '',
            proxyType: 'direct',
            proxyTimezone: ''
          }
          setFormData((prev: FormData) => ({ ...prev, ...cleared }))
          form.setFieldsValue(cleared)
        }
      }
    } finally {
      setIsLoadingProxyList(false)
    }
  }

  useEffect(() => {
    getCheckerOptions().then(setCheckerOptions)
  }, [])

  const [versions, setVersions] = useState<CoreVersion[]>([])

  // ✅ 优化：只在组件挂载时获取版本列表，移除 t 依赖避免重复请求
  useEffect(() => {
    getCoreVersions().then((res) => {
      if (res.success) {
        setVersions(res.data)

        // 设置默认内核为第一个版本（仅在初始化时）
        if (res.data.length > 0 && !id) {
          const defaultKernel = res.data[0]
          const kernelValue = defaultKernel.label
          const newUA = generateRandomUA(kernelValue, formData.os)
          const newData = {
            ...formData,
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

  const handleRandomize = (field: keyof FormData): void => {
    // 使用表单当前值而不是 state，避免覆盖用户未保存的修改
    const currentValues = form.getFieldsValue(true) as FormData
    const newData = { ...currentValues }

    switch (field) {
      case 'userAgent': {
        const version = newData.kernel
        const os_fp = currentValues.os
        // 刷新 UA 时保留当前设备，不随机选择新设备
        const newUA = generateRandomUA(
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
          mode: 'custom',
          value: languages[Math.floor(Math.random() * languages.length)].value
        }
        break
      case 'uiLanguage':
        newData.uiLanguage = {
          mode: 'custom',
          value: languages[Math.floor(Math.random() * languages.length)].value
        }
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
          value: randomFonts(newData.os)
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

        // 确保 webgpu 存在并检查模式
        const currentWebgpu = newData.webgpu || {
          mode: 'real',
          value: { gpuVendor: '', gpuArch: '' }
        }
        if (currentWebgpu.mode === 'webgl') {
          newData.webgpu = {
            mode: 'webgl',
            value: {
              gpuArch: randomDevice.gpuArch,
              gpuVendor: randomDevice.gpuVendor
            }
          }
        } else if (currentOS === 'iOS') {
          newData.webgpu = {
            mode: 'webgl',
            value: {
              gpuArch: IOS_CREATE_GPU_DEVICE.gpuArch,
              gpuVendor: IOS_CREATE_GPU_DEVICE.gpuVendor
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
            newData.userAgent = generateRandomUA(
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
            newData.userAgent = generateRandomUA(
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

  // 刷新指纹函数 - 刷新seed控制的参数
  const refreshFingerprint = useCallback(() => {
    // 使用表单当前值而不是 state，避免覆盖用户未保存的修改
    const currentValues = form.getFieldsValue(true) as FormData
    const newSeed = Math.floor(Math.random() * 10000)
    const nextMobileDevice =
      currentValues.os === 'Android' || currentValues.os === 'iOS'
        ? currentValues.mobileDevice ||
          getRandomMobileDeviceForOS(currentValues.os, currentValues.platformVersion)
        : undefined
    // GPU 需在机型确定之后抽样：Android 会按机型收窄到该机型真实 SoC 阵营的 GPU
    const newRandomDevice = getCreateDeviceByOS(
      currentValues.os || 'Windows',
      nextMobileDevice?.name
    )

    const fontPool = filterFontsForOS(fonts, currentValues.os)
    const newFontsArr: string[] = []
    const rand = seedRandom(newSeed)
    for (let i = newSeed % 23; i < 50; i++) {
      const rd = randint(rand, 0, fontPool.length - 1)
      newFontsArr.push(fontPool[rd])
    }

    const newDeviceName = generateRandomDeviceNameForOS(currentValues.os, nextMobileDevice)
    // 重新随机时 cpu/ram 必须与新的机型 / OS 配对（取同一台真实设备的配置）
    const newHardwareProfile = getReasonableHardwareProfile(
      currentValues.os,
      undefined,
      newDeviceName
    )

    const newData: FormData = {
      ...currentValues,
      seed: newSeed,
      mobileDevice: nextMobileDevice,
      userAgent: generateRandomUA(
        currentValues.kernel,
        currentValues.os,
        currentValues.platformVersion,
        nextMobileDevice
      ),
      resolution: {
        mode: 'custom',
        value: getRandomResolutionForOS(currentValues.os, nextMobileDevice)
      },
      fonts: { mode: 'custom', value: newFontsArr.join(',') },
      webgl: {
        mode: 'custom',
        value: {
          glVendor: newRandomDevice.glVendor,
          glRender: newRandomDevice.glRender
        }
      },
      webgpu:
        currentValues.os === 'iOS'
          ? {
              mode: 'webgl',
              value: {
                gpuVendor: IOS_CREATE_GPU_DEVICE.gpuVendor,
                gpuArch: IOS_CREATE_GPU_DEVICE.gpuArch
              }
            }
          : currentValues.webgpu?.mode === 'webgl'
            ? {
                mode: 'webgl',
                value: {
                  gpuVendor: newRandomDevice.gpuVendor,
                  gpuArch: newRandomDevice.gpuArch
                }
              }
            : currentValues.webgpu || { mode: 'real', value: { gpuVendor: '', gpuArch: '' } },
      cpu: { mode: 'custom', value: newHardwareProfile.cpu },
      ram: { mode: 'custom', value: newHardwareProfile.ram },
      deviceName: {
        mode: 'custom',
        value: newDeviceName
      },
      macAddress: { mode: 'custom', value: generateRandomMacAddress() }
    }

    setFormData(newData)
    form.setFieldsValue(newData)
  }, [form])

  // 单独处理MAC地址刷新
  const handleRandomizeMacAddress = useCallback(() => {
    // 使用表单当前值而不是 state，避免覆盖用户未保存的修改
    const currentValues = form.getFieldsValue(true) as FormData
    const newMacAddress = generateRandomMacAddress()
    const newData: FormData = {
      ...currentValues,
      macAddress: { mode: 'custom' as const, value: newMacAddress }
    }
    setFormData(newData)
    form.setFieldsValue(newData)
  }, [form])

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

      // 生成新的 UA（传递 version 和 mobileDevice）
      const newUA = generateRandomUA(currentValues.kernel, osName, version, mobileDevice)

      // 如果WebGL模式是自定义，根据新的操作系统更新显卡设置
      let updatedWebGL = currentValues.webgl
      let updatedWebGPU = currentValues.webgpu

      if (currentValues.webgl?.mode === 'custom') {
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

      if (osName === 'iOS') {
        updatedWebGPU = {
          mode: 'webgl',
          value: {
            gpuVendor: IOS_CREATE_GPU_DEVICE.gpuVendor,
            gpuArch: IOS_CREATE_GPU_DEVICE.gpuArch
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
        // 用模块级 buildRandomFonts（而非组件内同名局部函数），避免 useCallback 依赖抖动
        fonts:
          currentValues.os !== osName
            ? { mode: 'custom' as const, value: buildRandomFonts(undefined, osName) }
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
    // 为可能为 undefined 的字段提供默认值
    const safeData: FormData = {
      ...data,
      webgpu: data.webgpu || { mode: 'real', value: { gpuVendor: '', gpuArch: '' } },
      webgl: data.webgl || { mode: 'real', value: { glVendor: '', glRender: '' } },
      timezone: data.timezone || { mode: 'ip', value: '' },
      geolocation: data.geolocation || { mode: 'ip', value: { lat: '', lng: '' } },
      language: data.language || { mode: 'ip', value: 'en-US' },
      uiLanguage: data.uiLanguage || { mode: 'ip', value: 'en-US' },
      resolution: data.resolution || { mode: 'random', value: '' },
      fonts: data.fonts || { mode: 'default', value: '' },
      canvas: data.canvas || { mode: 'real', value: false },
      audioContext: data.audioContext || { mode: 'real', value: false },
      speechVoices: data.speechVoices || { mode: 'real', value: false },
      clientRects: data.clientRects || { mode: 'real', value: false },
      doNotTrack: data.doNotTrack || { mode: 'disable', value: false },
      cpu: data.cpu || { mode: 'real', value: 8 },
      ram: data.ram || { mode: 'real', value: 4 },
      deviceMedia: data.deviceMedia || { mode: 'disable', value: false },
      deviceName: data.deviceName || { mode: 'real', value: '' },
      macAddress: data.macAddress || { mode: 'real', value: '' },
      hardwareAcceleration: data.hardwareAcceleration || { mode: 'disable', value: false },
      battery: data.battery || { mode: 'real', value: false },
      bluetooth: data.bluetooth || { mode: 'real', value: false },
      disableSandbox: data.disableSandbox || { mode: 'disable', value: false },
      disableTLS: data.disableTLS || { mode: 'disable', value: [] },
      portScanProtection: data.portScanProtection || { mode: 'disable', value: '' },
      startPage: data.startPage || { mode: 'last', value: [] }
    }

    const result: Partial<SubmitData> = {
      browserName: safeData.browserName,
      os: safeData.os,
      platformVersion: safeData.platformVersion,
      kernel: safeData.kernel,
      browser: safeData.browser,
      userAgent: safeData.userAgent,
      proxyType: safeData.proxyType,
      proxyId: safeData.proxyId ?? '',
      proxy: safeData.proxy,
      proxyHost: safeData.proxyHost,
      proxyUsername: safeData.proxyUsername,
      proxyPassword: safeData.proxyPassword,
      proxyPort: safeData.proxyPort,
      proxyTimezone: safeData.proxyTimezone,
      IPChecker: safeData.IPChecker,
      webrtc: safeData.webrtc,
      startupParams: safeData.startupParams,
      groupId: safeData.groupId,
      remark: safeData.remark,
      tags: safeData.tags,
      otherConfig: safeData.otherConfig,
      // accountInfo: safeData.accountInfo,
      seed: data.seed,
      cookie: data.cookie,
      disableImages: data.disableImages,
      randomFingerprint: data.randomFingerprint,
      syncCookies: data.syncCookies,
      syncTabs: data.syncTabs,
      syncIndexedDb: data.syncIndexedDb,
      syncLocalStorage: data.syncLocalStorage,
      syncBookmark: data.syncBookmark,
      syncPasswords: data.syncPasswords,
      syncHistory: data.syncHistory,
      syncExtensions: data.syncExtensions,
      syncSessionStorage: data.syncSessionStorage,
      clearCacheOnStart: data.clearCacheOnStart,
      clearCachePreserveExtensionsOnStart: data.clearCachePreserveExtensionsOnStart,
      clearCookiesOnStart: data.clearCookiesOnStart,
      clearHistoryOnStart: data.clearHistoryOnStart,
      blockLargeImages: data.blockLargeImages,
      maxImageKB: data.maxImageKB,
      disableMediaAutoplay: data.disableMediaAutoplay,
      muteAllMedia: data.muteAllMedia,
      disableGoogleTranslate: data.disableGoogleTranslate,
      disableSavePasswordPrompt: data.disableSavePasswordPrompt,
      disableNotifications: data.disableNotifications,
      blockClipboardRead: data.blockClipboardRead,
      stopOnNetworkIssue: data.stopOnNetworkIssue,
      stopOnIPChange: data.stopOnIPChange,
      stopOnCountryChange: data.stopOnCountryChange
    }

    // 移动设备名称（仅移动端系统时传递，用于回显）
    if (data.mobileDevice?.name) {
      result.mobileDeviceName = data.mobileDevice.name
    }

    result.apiProxyProvider = data.apiProxyProvider
    result.apiProxyProtocol = data.apiProxyProtocol
    result.fetchStrategy = data.fetchStrategy
    result.avoidUsedIp = data.avoidUsedIp
    result.apiProxyUrl = data.apiProxyUrl

    const platformUrlMap: Record<string, string> = {
      x: 'https://x.com/',
      'login.live': 'https://login.live.com/',
      discord: 'https://discord.com/',
      tiktok: 'https://www.tiktok.com/',
      youtube: 'https://www.youtube.com/',
      linkedin: 'https://www.linkedin.com/',
      facebook: 'https://www.facebook.com/',
      stripe: 'https://dashboard.stripe.com/',
      instagram: 'https://www.instagram.com/',
      reddit: 'https://www.reddit.com/',
      quora: 'https://www.quora.com/',
      tumblr: 'https://www.tumblr.com/',
      whatsapp: 'https://web.whatsapp.com/',
      line: 'https://line.me/',
      zalo: 'https://zalo.me/',
      telegram: 'https://telegram.org/',
      netflix: 'https://www.netflix.com/',
      steam: 'https://steampowered.com/',
      shopify: 'https://www.shopify.com/',
      amazon: 'https://www.amazon.com/',
      alibaba: 'https://www.alibaba.com/',
      shopee: 'https://www.shopee.com/',
      google: 'https://accounts.google.com/',
      hotmail: 'https://hotmail.com/',
      yahoo: 'https://mail.yahoo.com/',
      rambler: 'https://mail.rambler.ru/',
      paypal: 'https://www.paypal.com/',
      alipay: 'https://www.alipay.com/',
      temu: 'https://www.temu.com/',
      chatgpt: 'https://chatgpt.com/',
      midjourney: 'https://www.midjourney.com/',
      pinduoduo: 'https://mms.pinduoduo.com/',
      taobao: 'https://login.taobao.com/',
      'douyin-shop': 'https://fxg.jinritemai.com/',
      jd: 'https://passport.jd.com/',
      csdn: 'https://passport.csdn.net/',
      toutiao: 'https://mp.toutiao.com/',
      weibo: 'https://passport.weibo.com/',
      github: 'https://github.com/'
    }

    // 处理账号信息
    result.accountInfo = Array.isArray(safeData.accountInfo)
      ? safeData.accountInfo
          .filter(
            (item) =>
              item &&
              item.account &&
              item.account.trim() !== '' &&
              item.platform &&
              item.platform.trim() !== ''
          )
          .map((item) => {
            const url =
              item.platform === 'custom'
                ? item.customUrl || ''
                : platformUrlMap[item.platform] || ''
            return {
              url,
              platform: item.platform,
              account: item.account.trim(),
              password: item.password || '',
              twofa: item.twofa || '',
              security: item.security !== undefined ? item.security : true
            }
          })
      : []

    if (safeData.startPage.mode === 'custom') {
      result.startPage = {
        mode: 'custom',
        value: safeData.startPage.value
      }
    } else if (safeData.startPage.mode === 'none') {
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
    if (safeData.isEncrypt) {
      result.isEncrypt = safeData.isEncrypt
    } else {
      result.isEncrypt = false
    }

    // 处理时区
    if (safeData.timezone.mode === 'custom') {
      result.timezone = safeData.timezone.value
      result.timezoneBaseIp = false
    } else if (safeData.timezone.mode === 'ip') {
      // 基于IP：清空自定义值，设置 timezoneBaseIp = true
      result.timezone = ''
      result.timezoneBaseIp = true
    }
    // 处理地理位置
    if (safeData.geolocation.mode === 'custom') {
      result.lat = safeData.geolocation.value.lat
      result.lng = safeData.geolocation.value.lng
      result.geolocationBaseIp = false
    } else if (safeData.geolocation.mode === 'ip') {
      // 基于IP：清空自定义值，设置 geolocationBaseIp = true
      result.lat = ''
      result.lng = ''
      result.geolocationBaseIp = true
    } else if (safeData.geolocation.mode === 'disable') {
      // 禁止模式：geolocationBaseIp 为 false，清空 geolocation
      result.lat = 'disable'
      result.lng = 'disable'
      result.geolocationBaseIp = false
    }

    // 处理语言
    if (safeData.language.mode === 'custom') {
      result.language = safeData.language.value
      result.languageBaseIp = false
    } else {
      result.language = 'en-US'
      result.languageBaseIp = true
    }

    // 处理界面语言
    if (safeData.uiLanguage.mode === 'custom') {
      result.uiLanguage = safeData.uiLanguage.value
      result.uiLanguageBaseIp = false
    } else {
      result.uiLanguage = 'en-US'
      result.uiLanguageBaseIp = true
    }

    // 处理分辨率
    if (safeData.resolution.mode === 'custom') {
      if (safeData.resolution.value === '__custom__') {
        const w = safeData.resolution.customWidth
        const h = safeData.resolution.customHeight
        if (w && h) result.resolution = `${w}x${h}`
      } else {
        result.resolution = safeData.resolution.value
      }
    } else if (safeData.resolution.mode === 'random') {
      // 随机选择一个分辨率
      result.resolution = getRandomResolutionForOS(safeData.os, safeData.mobileDevice)
    }

    // 处理窗口尺寸
    if (safeData.windowSize.mode === 'custom') {
      result.windowWidth = safeData.windowSize.value.width
      result.windowHeight = safeData.windowSize.value.height
    }

    // 处理字体
    const fontPool = filterFontsForOS(fonts, safeData.os)
    if (safeData.fonts.mode === 'custom') {
      const randomFonts: string[] = []
      const seed = safeData.seed
      const rand = seedRandom(seed)
      for (let i = seed % 23; i < 50; i++) {
        const rd = randint(rand, 0, fontPool.length - 1)
        randomFonts.push(fontPool[rd])
      }

      const isEmptyArray = Array.isArray(safeData.fonts.value) && safeData.fonts.value.length === 0
      result.fonts = isEmptyArray
        ? randomFonts.join(',')
        : Array.isArray(safeData.fonts.value)
          ? safeData.fonts.value.join(',')
          : safeData.fonts.value
    } else {
      const randomFonts: string[] = []
      const seed = safeData.seed
      const rand = seedRandom(seed)
      for (let i = seed % 23; i < 50; i++) {
        const rd = randint(rand, 0, fontPool.length - 1)
        randomFonts.push(fontPool[rd])
      }
      result.fonts = randomFonts.join(',')
    }

    // 处理WebGL
    if (safeData.webgl.mode === 'custom') {
      result.glVendor = safeData.webgl.value.glVendor
      result.glRender = safeData.webgl.value.glRender
    } else {
      result.glVendor = ''
      result.glRender = ''
    }

    // 处理webgpu

    if (safeData.webgpu.mode === 'webgl') {
      const gpuInfo = getGPUInfo(result.glRender, result.glVendor) || {
        gpuArch: '',
        gpuVendor: ''
      }
      result.gpuArch = gpuInfo.gpuArch
      result.gpuVendor = gpuInfo.gpuVendor
    } else if (safeData.webgpu.mode === 'real') {
      result.gpuArch = 'real'
      result.gpuVendor = 'real'
    } else {
      result.gpuArch = 'disable'
      result.gpuVendor = 'disable'
    }

    // 处理Canvas
    if (safeData.os === 'iOS') {
      result.glVendor = IOS_CREATE_GPU_DEVICE.glVendor
      result.glRender = IOS_CREATE_GPU_DEVICE.glRender
      result.gpuVendor = IOS_CREATE_GPU_DEVICE.gpuVendor
      result.gpuArch = IOS_CREATE_GPU_DEVICE.gpuArch
    }

    if (safeData.canvas.mode === 'random') {
      result.canvas = true
    } else {
      result.canvas = false
    }

    // 处理AudioContext
    if (safeData.audioContext.mode === 'random') {
      result.audioContext = true
    } else {
      result.audioContext = false
    }

    // 处理语音
    if (safeData.speechVoices.mode === 'random') {
      result.speechVoices = true
    } else {
      result.speechVoices = false
    }

    // 处理Client Rects
    if (safeData.clientRects.mode === 'random') {
      result.clientRects = true
    } else {
      result.clientRects = false
    }

    // 处理Do Not Track
    if (safeData.doNotTrack.mode === 'enable') {
      result.doNotTrack = true
    } else {
      result.doNotTrack = false
    }

    // 处理CPU
    if (safeData.cpu.mode === 'custom') {
      result.cpu = safeData.cpu.value
    } else {
      result.cpu = 8
    }

    // 处理内存
    if (safeData.ram.mode === 'custom') {
      result.ram = safeData.ram.value
    } else {
      result.ram = 4
    }

    // 处理设备媒体
    if (safeData.deviceMedia.mode === 'random') {
      result.deviceMedia = true
    } else {
      result.deviceMedia = false
    }

    // 处理设备名称
    if (safeData.deviceName.mode === 'custom') {
      result.deviceName = safeData.deviceName.value
    } else {
      result.deviceName = ''
    }

    // 处理MAC地址 - 传递自定义MAC地址字符串，空字符串表示使用真实MAC
    if (safeData.macAddress.mode === 'custom') {
      result.macAddress = safeData.macAddress.value // 传递自定义MAC地址
    } else {
      result.macAddress = '' // 空字符串表示使用真实MAC地址
    }

    if (safeData.hardwareAcceleration.mode === 'enable') {
      result.hardwareAcceleration = true
    } else {
      result.hardwareAcceleration = false
    }

    if (safeData.battery.mode === 'privacy') {
      result.battery = true
    } else {
      result.battery = false
    }

    if (safeData.bluetooth.mode === 'privacy') {
      result.bluetooth = true
    } else {
      result.bluetooth = false
    }

    if (safeData.disableSandbox.mode === 'enable') {
      result.disableSandbox = true
    } else {
      result.disableSandbox = false
    }

    // 处理tis设置
    if (safeData.disableTLS.mode === 'enable') {
      result.disableTLS = safeData.disableTLS.value
    } else {
      result.disableTLS = []
    }
    // 端口扫描
    if (safeData.portScanProtection.mode === 'enable') {
      result.portScanProtection = safeData.portScanProtection.value
    } else {
      result.portScanProtection = ''
    }

    return result as SubmitData
  }

  // API 模式下自动提取代理（提交前调用）
  const extractApiProxy = async (): Promise<boolean> => {
    setApiProxyLoading(true)
    try {
      return await extractApiProxyForSubmit({
        form,
        getCurrentProxyType: () => (form.getFieldValue('proxyType') as string) || '',
        onSuccess: (preview) => {
          setFormData((prev) => ({
            ...prev,
            proxyType: form.getFieldValue('proxyType'),
            proxyHost: form.getFieldValue('proxyHost'),
            proxyPort: form.getFieldValue('proxyPort'),
            proxyUsername: form.getFieldValue('proxyUsername'),
            proxyPassword: form.getFieldValue('proxyPassword')
          }))
          setApiProxyPreview(preview)
        },
        showWarning,
        t
      })
    } catch {
      setApiProxyPreview(null)
      return false
    } finally {
      setApiProxyLoading(false)
    }
  }

  // 修改handleUpdate函数
  const handleUpdate = async (values: FormData): Promise<void> => {
    // 合并 values 和 formData，确保数据完整
    const mergedData = { ...formData, ...values }

    setLoading(true)

    // 处理表单数据 - 使用 mergedData 确保数据完整
    const processedData = processFormData(mergedData)

    try {
      // 从 processedData 中解构出 browserName，剩余属性放入 rest
      const {
        browserName,
        proxyType,
        proxyId,
        proxyHost,
        proxyPort,
        proxyPassword,
        proxyUsername,
        proxyTimezone,
        IPChecker,
        groupId,
        remark,
        startPage,
        otherConfig,
        accountInfo,
        cookie,
        apiProxyProvider,
        apiProxyProtocol,
        fetchStrategy,
        avoidUsedIp,
        apiProxyUrl,
        ...restFingerprint
      } = processedData
      const originFingerprint = (
        mergedData as FormData & { _originFingerprint?: Record<string, unknown> }
      )._originFingerprint
      const fingerprint =
        originFingerprint && typeof originFingerprint === 'object'
          ? { ...originFingerprint, ...restFingerprint }
          : restFingerprint
      if (fingerprint.seed === 0) {
        fingerprint.seed = Math.floor(Math.random() * 100)
      }

      const payload: UpdateEnvsDto = {
        browserName,
        startInfo: {
          startPage,
          otherConfig
        },
        fingerprint,
        groupId,
        remark,
        accountInfo,
        cookie
      }

      // API 模式下，如果 host/port 为空，自动提取
      if (proxyInputType === 'api' && (!proxyHost || !proxyPort)) {
        const extracted = await extractApiProxy()
        if (!extracted) {
          setLoading(false)
          return
        }
      }

      const shouldUseExistingProxy =
        proxyInputType === 'existing' && proxyId !== undefined && proxyId !== null && proxyId !== ''

      if (shouldUseExistingProxy) {
        payload.proxyId = proxyId
      } else {
        // 重新读取当前表单值，避免 React state 落后一拍导致代理未绑定
        const latestFormValues = form.getFieldsValue(true) as Partial<FormData>
        const finalProxyType =
          (latestFormValues.proxyType as string | undefined) || proxyType || 'direct'
        const finalProxyHost = (latestFormValues.proxyHost as string | undefined) || proxyHost || ''
        const finalProxyPort = Number(latestFormValues.proxyPort ?? proxyPort ?? 0) || 0
        const finalProxyUsername =
          (latestFormValues.proxyUsername as string | undefined) || proxyUsername || ''
        const finalProxyPassword =
          (latestFormValues.proxyPassword as string | undefined) || proxyPassword || ''
        const finalProxyTimezone =
          (latestFormValues.proxyTimezone as string | undefined) || proxyTimezone || ''
        const finalIPChecker = (latestFormValues.IPChecker as string | undefined) || IPChecker

        const finalApiProvider = latestFormValues.apiProxyProvider ?? apiProxyProvider
        const finalApiProtocol = latestFormValues.apiProxyProtocol ?? apiProxyProtocol
        const finalFetchStrategy = latestFormValues.fetchStrategy ?? fetchStrategy
        const finalAvoidUsedIp = latestFormValues.avoidUsedIp ?? avoidUsedIp
        const finalApiProxyUrl = latestFormValues.apiProxyUrl ?? apiProxyUrl

        const proxyConfig = buildProxyConfig({
          proxyInputType,
          proxyType: finalProxyType,
          primaryHost: finalProxyHost,
          primaryPort: finalProxyPort,
          primaryUsername: finalProxyUsername,
          primaryPassword: finalProxyPassword,
          primaryTimezone: finalProxyTimezone,
          ipChecker: finalIPChecker,
          apiProxyProvider: finalApiProvider,
          apiProxyProtocol: finalApiProtocol,
          fetchStrategy: finalFetchStrategy,
          avoidUsedIp: finalAvoidUsedIp,
          apiProxyUrl: finalApiProxyUrl
        })

        payload.proxy = proxyConfig
      }

      // 调用 API 提交数据
      if (!id) {
        throw new Error('Environment ID is required')
      }
      await updateEnv(id, payload)

      BusinessErrorHandler.showPredefinedSuccess('ENV_UPDATED')
      history.back()
    } catch (error) {
      handleEnvError('update', t('list.messages.updateEnvFailed'))
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (changedValues: Partial<FormData>): void => {
    setFormData((prevData) => ({
      ...prevData,
      ...changedValues
    }))
  }

  const getOneEnv = async (id: string): Promise<void> => {
    try {
      setLoading(true)
      const res = await getEnv(String(id))
      if (res?.data) {
        const defaultIpChecker = await getGlobalIpCheckerDefault()
        const formData = convertApiDataToFormData(res.data, defaultIpChecker)

        const isApiProxy = Boolean(
          formData.apiProxyUrl || formData.apiProxyProvider || formData.fetchStrategy
        )

        if (isApiProxy) {
          setProxyInputType('api')
        } else if (res.data?.proxyId && formData.proxyType !== 'direct') {
          setProxyInputType('existing')
        } else {
          setProxyInputType('new')
        }

        form.setFieldsValue(formData)
        setFormData(formData)
        // 同步分组的 value 状态，使 Select 组件能够正确回显
        setValue(formData.groupId)
      }
    } catch (error) {
      // 检查是否是403权限错误，如果是就不显示额外的message，因为已经有modal处理了
      handleError(error, t('list.errors.getEnvDataFailed'))
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      await getOneEnv(id!) // 等待完成，保证 formData 已更新
    }
    fetchData()
    // Environment data is reloaded only when the route id changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    if (formData?.proxyId) {
      // 异步加载代理列表
      loadProxyList(1, true).catch((error) => {
        console.error('Failed to load proxy list:', error)
      })
    } else if (proxyInputType === 'existing') {
      // 如果是已有代理模式但没有 proxyId，也加载列表供用户选择
      loadProxyList(1, false).catch((error) => {
        console.error('Failed to load proxy list:', error)
      })
    }
    // Proxy identity/mode changes are the intended reload triggers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData?.proxyId, proxyInputType])

  // 检查当前 proxyId 是否在 options 中，如果不在则清空
  useEffect(() => {
    // 只在不加载时检查，避免在加载过程中误清空
    if (proxyInputType === 'existing' && !isLoadingProxyList) {
      const currentProxyId = form.getFieldValue('proxyId')
      if (currentProxyId !== undefined && proxyOptions.length > 0) {
        const exists = proxyOptions.some((opt) => opt.value === currentProxyId)
        if (!exists) {
          // 不在列表中，清空
          form.setFieldValue('proxyId', undefined)
          setFormData((prev) => ({ ...prev, proxyId: undefined }))
        }
      }
    }
  }, [proxyOptions, proxyInputType, form, isLoadingProxyList])

  // 当 validProxyId 与表单值不一致时，同步更新表单
  useEffect(() => {
    if (proxyInputType === 'existing' && !isLoadingProxyList) {
      const currentValue = form.getFieldValue('proxyId')
      if (
        currentValue !== validProxyId &&
        validProxyId === undefined &&
        currentValue !== undefined
      ) {
        // 只在需要清空时更新
        form.setFieldValue('proxyId', undefined)
      }
    }
  }, [validProxyId, proxyInputType, isLoadingProxyList, form])

  // 加载代理分组列表
  useEffect(() => {
    const fetchProxyGroups = async (): Promise<void> => {
      try {
        const res = await getProxyGroups()
        const data =
          (Array.isArray(res?.data) ? (res.data as GroupOptionSource[]) : []).map((g) => ({
            label: g.name,
            value: String(g.id)
          })) ?? []
        setProxyGroups(data)
      } catch {
        // ignore
      }
    }
    fetchProxyGroups()
  }, [])

  // 分组变化时重新加载代理列表
  useEffect(() => {
    if (proxyInputType === 'existing') {
      setProxyList([])
      setProxyPage(1)
      setProxyTotal(0)
      loadProxyList(1, false)
    }
    // Group changes are the intended reload trigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [proxyGroupId, proxyInputType])

  useEffect(() => {
    const fetchGroups = async (): Promise<void> => {
      const res = await getGroupsData() // 可分页处理
      if (res && res.data) {
        const transformedGroups = res.data.map((group: GroupItem) => ({
          ...group,
          value: group.id,
          label: group.name
        }))
        const groupsWithDefault = [
          { value: 0, label: t('list.defaultGroup') }, // 新增的默认选项
          ...transformedGroups // 原始数据
        ]
        setGroups(groupsWithDefault)
      }
    }
    fetchGroups()
  }, [t])

  const genExtra = (text: string): React.ReactNode => {
    console.log(text)
    return (
      <div
        onClick={(event) => {
          event.stopPropagation() // 阻止冒泡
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

  const [collapsed, setCollapsed] = useState(false)

  const capitalizeFirstLetter = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  const [value, setValue] = useState<string | undefined>(undefined) // ✅ 默认就是”默认分组”
  const [searchText, setSearchText] = useState('')

  // 创建分组逻辑
  const handleAddGroup = async (): Promise<void> => {
    const name = searchText.trim()
    if (!name) return

    const existed = groups.find((g) => g.label === name)
    if (existed) {
      showWarning(t('create.batch.groupExists'))
      setValue(existed.value)
      return
    }

    try {
      const res = await createGroup({ name })
      const newGroup: GroupItem = {
        id: res.data.id, // 后端返回的唯一 id
        name: name, // 分组名
        label: name, // 用于 Select 显示
        value: res.data.id // Select 的 value
      }
      setGroups((prev) => [...prev, newGroup])
      form.setFieldsValue({ groupId: res.data.id })
      setValue(newGroup.value)
      showSuccess(t('create.batch.addGroup', { name }))
      setSearchText('')
    } catch (err) {
      console.error(err)
      showError(t('create.batch.addGroupFailed'))
    }
  }

  // 构造下拉选项
  const getOptions = (): Array<{ label: string; value: string; id?: string; name?: string }> => {
    const filtered = groups.filter((g) => g.label.toLowerCase().includes(searchText.toLowerCase()))
    // 如果输入的文本不在已有分组中，追加“添加”按钮
    const exist = groups.some((g) => g.label.toLowerCase() === searchText.toLowerCase())
    if (searchText && !exist) {
      return [
        ...filtered,
        {
          label: `➕ ${t('create.batch.addGroup', { name: searchText })}`,
          value: '__create__'
        }
      ]
    }
    return filtered
  }

  // Cookie 解析函数已移至 utils/cookieParser.ts，直接使用导入的函数

  // 处理粘贴Cookie事件（主输入框）
  const handleCookiePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>): void => {
    const pastedData = e.clipboardData.getData('text')

    // 如果是Header String格式，弹出平台选择对话框
    if (isHeaderStringFormat(pastedData)) {
      setPendingHeaderString(pastedData)
      setCookieInputSource('main')
      setPlatformSelectModalVisible(true)
      e.preventDefault()
    } else {
      // JSON格式直接处理
      const converted = handlePasteCookie(pastedData)
      form.setFieldsValue({ cookie: converted })
      e.preventDefault()
    }
  }

  // 处理粘贴Cookie事件（合并Cookie输入框）
  const handleMergeCookiePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>): void => {
    const pastedData = e.clipboardData.getData('text')

    // 如果是Header String格式，弹出平台选择对话框
    if (isHeaderStringFormat(pastedData)) {
      setPendingHeaderString(pastedData)
      setCookieInputSource('merge')
      setPlatformSelectModalVisible(true)
      e.preventDefault()
    } else {
      // JSON格式直接处理
      const converted = handlePasteCookie(pastedData)
      setNewCookieValue(converted)
      e.preventDefault()
    }
  }

  // 确认平台选择
  const handlePlatformConfirm = (): void => {
    const converted = handlePasteCookie(pendingHeaderString, selectedPlatform, customDomain)

    // 根据输入源将转换后的cookie填入对应位置
    if (cookieInputSource === 'main') {
      form.setFieldsValue({ cookie: converted })
    } else if (cookieInputSource === 'merge') {
      setNewCookieValue(converted)
    }

    setPlatformSelectModalVisible(false)
    setPendingHeaderString('')
    setSelectedPlatform('openai') // 重置为默认值
    setCustomDomain('') // 重置自定义domain
  }

  // Cookie格式校验函数
  const validateCookieFormat = (_: unknown, value: string): Promise<void> => {
    if (!value || value.trim() === '') {
      return Promise.resolve() // 允许为空
    }

    try {
      // 1️⃣ 尝试解析JSON格式
      if (value.trim().startsWith('[')) {
        const cookies = JSON.parse(value)
        if (!Array.isArray(cookies)) {
          return Promise.reject(new Error(t('modal.updateForm.cookieFormatError')))
        }
        // 验证每个cookie对象的基本结构
        for (let i = 0; i < cookies.length; i++) {
          const c = cookies[i]
          const hasName = typeof c?.name === 'string'
          const hasKey = typeof c?.key === 'string' && c.key.trim() !== ''
          const hasValue = c?.value !== undefined && c?.value !== null
          const hasDomain = typeof c?.domain === 'string' && c.domain.trim() !== ''
          if (!(hasName || hasKey) || !hasValue || !hasDomain) {
            const missing: string[] = []
            if (!(hasName || hasKey)) missing.push('name')
            if (!hasValue) missing.push('value')
            if (!hasDomain) missing.push('domain')
            return Promise.reject(
              new Error(
                `${t('modal.updateForm.cookieFormatError')}: #${i + 1} 缺少 ${missing.join(', ')}`
              )
            )
          }
        }
        return Promise.resolve()
      }

      // 2️⃣ 验证Header格式 (name=value; name2=value2)
      if (value.includes('=')) {
        const parts = value.split(';')
        for (const part of parts) {
          const trimmed = part.trim()
          if (trimmed && !trimmed.includes('=')) {
            return Promise.reject(new Error(t('modal.updateForm.cookieFormatError')))
          }
        }
        return Promise.resolve()
      }

      return Promise.reject(new Error(t('modal.updateForm.cookieFormatError')))
    } catch {
      return Promise.reject(new Error(t('modal.updateForm.cookieFormatError')))
    }
  }

  // 合并Cookie函数
  const parseCookieArray = (raw: string): CookieLike[] => {
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as CookieLike[]) : []
  }

  const handleMergeCookie = (): void => {
    try {
      const currentCookie = form.getFieldValue('cookie') || ''
      let currentCookies: CookieLike[] = []
      let newCookies: CookieLike[] = []

      // 解析当前cookie
      if (currentCookie.trim()) {
        try {
          currentCookies = parseCookieArray(currentCookie)
        } catch {
          // 如果当前cookie不是JSON格式，先转换
          const converted = handlePasteCookie(currentCookie)
          if (converted) {
            currentCookies = parseCookieArray(converted)
          }
        }
      }

      // 解析新cookie
      const converted = handlePasteCookie(newCookieValue)
      if (converted) {
        newCookies = parseCookieArray(converted)
      }

      // 合并并去重：使用Map，key为name+domain，相同的会被覆盖实现去重
      const cookieMap = new Map<string, CookieLike>()
      let duplicateCount = 0

      // 先添加当前的cookies
      currentCookies.forEach((cookie) => {
        const key = `${cookie.name || ''}|${cookie.domain || ''}`
        cookieMap.set(key, cookie)
      })

      // 再添加新的cookies，如果key相同则覆盖（去重）
      newCookies.forEach((cookie) => {
        const key = `${cookie.name || ''}|${cookie.domain || ''}`
        // 如果key已存在，说明是重复的
        if (cookieMap.has(key)) {
          duplicateCount++
        }
        cookieMap.set(key, cookie)
      })

      // 转换回数组
      const mergedCookies = Array.from(cookieMap.values())

      // 统计信息
      const totalBefore = currentCookies.length + newCookies.length
      const totalAfter = mergedCookies.length
      const deduplicatedCount = totalBefore - totalAfter

      // 设置到表单
      form.setFieldsValue({ cookie: JSON.stringify(mergedCookies) })

      // 关闭弹窗并清空输入
      setMergeCookieModalVisible(false)
      setNewCookieValue('')

      // 显示合并结果
      if (deduplicatedCount > 0) {
        message.success(
          t('modal.updateForm.mergeSuccessWithDedupe', {
            total: totalAfter,
            deduped: deduplicatedCount,
            overridden: duplicateCount
          })
        )
      } else {
        message.success(t('modal.updateForm.mergeSuccess', { count: totalAfter }))
      }
    } catch (err) {
      console.error('合并Cookie失败', err)
      message.error(t('modal.updateForm.mergeFailed'))
    }
  }

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ flex: 1 }}>
        <PageContainer
          header={{
            style: {
              height: 60
            }
          }}
          title={<div style={EDIT_PAGE_STYLES.pageTitle}>{t('editEnv')}</div>}
          loading={loading}
          extra={
            <div style={EDIT_PAGE_STYLES.collapseButton} onClick={() => setCollapsed(!collapsed)}>
              <img
                src={arrowRightIcon}
                alt={t('create.batch.collapse')}
                style={EDIT_PAGE_STYLES.collapseIcon}
              />
            </div>
          }
        >
          <div style={{ height: windowHeight - 233, display: 'flex', flexDirection: 'column' }}>
            <div
              style={{ flex: 1, minWidth: '50rem', overflow: 'auto', paddingRight: 8 }}
              className="custom-scrollbar"
            >
              {loading ? (
                <Spin spinning={true}>
                  <div style={{ height: '100%', minHeight: 400 }} />
                </Spin>
              ) : (
                <ProForm<FormData>
                  form={form}
                  onFinish={handleUpdate}
                  layout="horizontal"
                  labelCol={{ flex: `${labelWidth}px` }}
                  wrapperCol={{ flex: 'auto' }}
                  onValuesChange={handleFormChange}
                  // initialValues={initialFormData}
                  submitter={false}
                  colon={false}
                  style={{
                    // height: '100%',
                    overflow: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between' // 让表单内容和底部按钮分开
                  }}
                >
                  <Collapse
                    // variant="borderless"
                    ghost
                    defaultActiveKey={['1', '2', '3', '4', '5', '6', '7']}
                    items={[
                      {
                        key: '1',
                        label: t('form.basicInfo'),
                        children: (
                          <div
                            style={{
                              paddingLeft: (20 / 1920) * windowWidth
                            }}
                          >
                            <ProFormText name="seed" hidden={true} />
                            <ProFormText
                              name="browserName"
                              labelAlign="left"
                              label={t('form.name')}
                              placeholder={t('form.namePlaceholder')}
                              rules={[{ transform: (v) => v?.trim() }]}
                              fieldProps={{
                                style: EDIT_PAGE_STYLES.formInputWithHeight,
                                onBlur: (e) => {
                                  const trimmed = e.target.value.trim()
                                  if (trimmed !== e.target.value) {
                                    form.setFieldsValue({ browserName: trimmed })
                                  }
                                }
                              }}
                              // rules={[{ required: true, message: '请输入环境名称' }]}
                            />
                            <ProForm.Item
                              label={t('form.browser')}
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
                                  //         {renderBrowserLabel(
                                  //           'firefox',
                                  //           formData,
                                  //           setFormData,
                                  //           form,
                                  //         )}
                                  //       </span>
                                  //     </Tooltip>
                                  //   ),
                                  //   disabled: true,
                                  // },
                                ]}
                                className={styles.segmentedContainer}
                              />
                              <div
                                style={{
                                  color: 'var(--Basic_danger-1,rgb(248, 183, 3))',
                                  width: 410
                                }}
                              >
                                {t('edit.form.kernelWarning')}
                              </div>
                            </ProForm.Item>

                            <ProFormText name="kernel" hidden={true} />

                            <ProForm.Item
                              label={t('form.os')}
                              labelAlign="left"
                              name="os"
                              style={{ minWidth: '36rem' }}
                              // rules={[{ required: true }]}
                            >
                              <Segmented
                                value={formData.os}
                                onChange={(osName) => {
                                  const versionMap = {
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

                                  const newUA = generateRandomUA(
                                    formData.kernel,
                                    osName,
                                    defaultVersion,
                                    selectedMobileDevice
                                  )

                                  // 切换系统时按新 OS 重算显卡/字体，避免残留上一个平台的值
                                  const osDevice = getCreateDeviceByOS(
                                    osName,
                                    selectedMobileDevice?.name
                                  )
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
                                      value: randomFonts(osName)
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

                            <Form.Item
                              label="UA"
                              labelAlign="left"
                              tooltip={t('create.batch.uaTooltip')}
                              style={{
                                marginBottom:
                                  formData.os === 'Android' || formData.os === 'iOS' ? 16 : 45
                              }}
                            >
                              <div style={EDIT_PAGE_STYLES.uaContainer}>
                                <div style={{ position: 'relative', width: '100%' }}>
                                  <Form.Item name="userAgent" noStyle>
                                    <TextArea
                                      placeholder={t('create.batch.defaultOrCustom')}
                                      spellCheck={false}
                                      style={EDIT_PAGE_STYLES.uaTextarea}
                                    />
                                  </Form.Item>
                                  <span
                                    onClick={() => handleRandomize('userAgent')}
                                    style={EDIT_PAGE_STYLES.refreshLink as React.CSSProperties}
                                  >
                                    {t('create.batch.refresh')}
                                  </span>
                                </div>
                              </div>
                            </Form.Item>

                            {/* 移动设备选择 - 仅在 Android 或 iOS 时显示 */}
                            {(formData.os === 'Android' || formData.os === 'iOS') && (
                              <Form.Item
                                label={t('create.batch.mobileDevice')}
                                labelAlign="left"
                                tooltip={t('create.batch.mobileDeviceTooltip')}
                                style={{ marginBottom: 16 }}
                              >
                                <div
                                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                >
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
                                        const newUA = generateRandomUA(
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
                                      (option?.label ?? '')
                                        .toLowerCase()
                                        .includes(input.toLowerCase())
                                    }
                                    options={deviceAndroid_iOS_v2
                                      .filter((d) => d.os === (formData.os === 'iOS' ? 4 : 3))
                                      .map((d) => ({
                                        value: d.name,
                                        label: `${d.name} (${d.resolution})`
                                      }))}
                                  />
                                  <img
                                    src={refreshIcon}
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

                            {/* <ProForm.Item label='端到端加密' labelAlign='left' name='isEncrypt'>
                              <Segmented
                                options={[
                                  {
                                    label: t('create.options.enable'),
                                    value: 'enable',
                                  },
                                  {
                                    label: t('create.options.disable'),
                                    value: 'disable',
                                  },
                                ]}
                                className={styles.segmentedContainer}
                              />
                              <div>
                                <span
                                  style={{
                                    color: 'var(--Basic_light-5, #8F9BB3)',
                                    fontFamily: 'PingFang SC',
                                    fontSize: '0.875rem', // 14px
                                    fontStyle: 'normal',
                                    fontWeight: 500,
                                    lineHeight: '1.375rem', // 22px
                                  }}
                                >
                                  开启后，只有通过密钥授信的账号和设备可以解密和访问此环境
                                </span>
                              </div>
                            </ProForm.Item> */}

                            <ProForm.Item label={t('form.groups')} name="groupId" labelAlign="left">
                              <Select
                                showSearch
                                placeholder={t('form.groupsPlaceholder')}
                                style={EDIT_PAGE_STYLES.selectStyle}
                                options={getOptions()}
                                value={value}
                                onSearch={(text) => setSearchText(text)}
                                onChange={(val) => {
                                  if (val === '__create__') {
                                    handleAddGroup()
                                  } else {
                                    setValue(val)
                                    form.setFieldsValue({ groupId: val })
                                  }
                                }}
                                filterOption={false} // 禁用默认过滤，使用我们自定义的 getOptions
                              />
                            </ProForm.Item>

                            {/* <ProForm.Item label="环境标签" labelAlign="left" name="tags">
                              <TagSelector />
                            </ProForm.Item> */}

                            <ProForm.Item
                              label={t('form.remark')}
                              labelAlign="left"
                              name="remark"
                              rules={[{ transform: (v) => v?.trim() }]}
                            >
                              <Input
                                placeholder={t('form.remarkPlaceholder')}
                                className={styles.inputContainer}
                                onBlur={(e) => {
                                  const trimmed = e.target.value.trim()
                                  if (trimmed !== e.target.value) {
                                    form.setFieldsValue({ remark: trimmed })
                                  }
                                }}
                              />
                            </ProForm.Item>
                          </div>
                        ),
                        extra: genExtra('1'),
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
                        label: t('form.proxy'),
                        children: (
                          <div
                            style={{
                              paddingLeft: (20 / 1920) * windowWidth
                            }}
                          >
                            <Row gutter={[0, 2]}>
                              <Col span={24}>
                                <Form.Item label={t('form.proxyMode')} labelAlign="left">
                                  <Segmented
                                    options={[
                                      { label: t('form.newProxy'), value: 'new' },
                                      {
                                        label: t('create.batch.apiProxy', {
                                          defaultValue: 'API 提取'
                                        }),
                                        value: 'api'
                                      },
                                      { label: t('form.useExistingProxy'), value: 'existing' }
                                    ]}
                                    value={proxyInputType}
                                    onChange={(value) => {
                                      const nextType = value as 'new' | 'existing' | 'api'

                                      if (proxyInputType === 'api' && nextType !== 'api') {
                                        const clearedApi = {
                                          apiProxyUrl: undefined,
                                          apiProxyProvider: undefined,
                                          apiProxyProtocol: undefined,
                                          fetchStrategy: undefined,
                                          avoidUsedIp: undefined
                                        }
                                        form.setFieldsValue(clearedApi)
                                        setFormData((prev: FormData) => ({
                                          ...prev,
                                          ...clearedApi
                                        }))
                                      } else if (
                                        !(proxyInputType === 'api' && nextType !== 'api')
                                      ) {
                                        const updatedFields = {
                                          proxyType: 'direct',
                                          proxyHost: '',
                                          proxyPort: 0,
                                          proxyUsername: '',
                                          proxyPassword: ''
                                        }
                                        form.setFieldsValue(updatedFields)
                                        setFormData((prev: FormData) => ({
                                          ...prev,
                                          ...updatedFields
                                        }))
                                      }

                                      if (nextType === 'api') {
                                        const currentProvider =
                                          form.getFieldValue('apiProxyProvider')
                                        const currentProtocol =
                                          form.getFieldValue('apiProxyProtocol')
                                        const currentStrategy = form.getFieldValue('fetchStrategy')
                                        const apiDefaults: Partial<FormData> = {}

                                        if (!currentProvider) {
                                          apiDefaults.apiProxyProvider = 'common'
                                        }
                                        if (!currentProtocol) {
                                          apiDefaults.apiProxyProtocol = 'http'
                                        }
                                        if (!currentStrategy) {
                                          apiDefaults.fetchStrategy = 'on_env_open'
                                        }

                                        if (Object.keys(apiDefaults).length > 0) {
                                          form.setFieldsValue(apiDefaults)
                                          setFormData((prev: FormData) => ({
                                            ...prev,
                                            ...apiDefaults
                                          }))
                                        }
                                      }

                                      setProxyInputType(nextType)

                                      // 如果切换到"已有代理"，检查 proxyId 是否在列表中
                                      if (nextType === 'existing') {
                                        const currentProxyId = form.getFieldValue('proxyId')
                                        if (currentProxyId !== undefined) {
                                          // 检查是否在当前代理列表中
                                          const exists = proxyList.some(
                                            (p) => String(p.id) === String(currentProxyId)
                                          )
                                          if (!exists) {
                                            // 如果不存在，清空 proxyId
                                            form.setFieldValue('proxyId', undefined)
                                          }
                                        }
                                      }
                                    }}
                                    className={styles.segmentedContainer}
                                  />
                                </Form.Item>
                              </Col>

                              {proxyInputType === 'api' && (
                                <Col span={24}>
                                  <Row gutter={[0, 8]}>
                                    <Col span={24}>
                                      <ProFormSelect
                                        name="apiProxyProvider"
                                        labelAlign="left"
                                        label={t('create.batch.apiProvider', {
                                          defaultValue: '服务商'
                                        })}
                                        placeholder={t('create.batch.apiProviderPlaceholder', {
                                          defaultValue: '请选择服务商'
                                        })}
                                        options={[
                                          {
                                            label: t('create.batch.apiProviderCommon', {
                                              defaultValue: '通用'
                                            }),
                                            value: 'common'
                                          }
                                        ]}
                                        style={{ width: '25rem', height: 40 }}
                                      />
                                    </Col>
                                    <Col span={24}>
                                      <ProFormSelect
                                        name="apiProxyProtocol"
                                        labelAlign="left"
                                        label={t('create.batch.apiProtocol', {
                                          defaultValue: '代理协议'
                                        })}
                                        placeholder={t('create.batch.apiProtocolPlaceholder', {
                                          defaultValue: '请选择代理协议'
                                        })}
                                        options={[
                                          { label: 'HTTP', value: 'http' },
                                          { label: 'SOCKS5', value: 'socks5' }
                                        ]}
                                        style={{ width: '25rem', height: 40 }}
                                      />
                                    </Col>
                                    <Col span={24}>
                                      <ProFormSelect
                                        name="fetchStrategy"
                                        labelAlign="left"
                                        label={t('create.batch.apiFetchStrategy', {
                                          defaultValue: '提取方式'
                                        })}
                                        placeholder={t('create.batch.apiFetchStrategyPlaceholder', {
                                          defaultValue: '请选择提取方式'
                                        })}
                                        options={[
                                          {
                                            label: t('create.batch.apiFetchStrategyOnEnvOpen', {
                                              defaultValue: '每次打开浏览器窗口都提取新 IP'
                                            }),
                                            value: 'on_env_open'
                                          },
                                          {
                                            label: t('create.batch.apiFetchStrategyOnIpInvalid', {
                                              defaultValue: '上次提取 IP 失效才提取新 IP'
                                            }),
                                            value: 'on_ip_invalid'
                                          }
                                        ]}
                                        style={{ width: '25rem', height: 40 }}
                                      />
                                    </Col>
                                    <Col span={24}>
                                      <Form.Item
                                        label={t('create.batch.apiAvoidUsedIp', {
                                          defaultValue: '校验重复'
                                        })}
                                        labelAlign="left"
                                        valuePropName="checked"
                                        name="avoidUsedIp"
                                      >
                                        <Switch />
                                      </Form.Item>
                                    </Col>
                                    <Col span={24}>
                                      <ProFormText
                                        name="apiProxyUrl"
                                        labelAlign="left"
                                        label={
                                          <span
                                            style={{
                                              ...FONT_STYLES.formLabel
                                            }}
                                          >
                                            {t('create.batch.apiUrl', {
                                              defaultValue: '提取链接'
                                            })}{' '}
                                            <span style={{ color: 'red', marginLeft: 2 }}>*</span>
                                          </span>
                                        }
                                        placeholder={t('create.batch.apiUrlPlaceholder', {
                                          defaultValue: '请输入提取链接'
                                        })}
                                        rules={[
                                          {
                                            required: true,
                                            message: t('create.batch.apiUrlEmpty', {
                                              defaultValue: '请输入提取链接'
                                            })
                                          },
                                          { transform: (v) => v?.trim() }
                                        ]}
                                        fieldProps={{
                                          style: FORM_FIELD_STYLES.input,
                                          onBlur: (e) => {
                                            const trimmed = e.target.value.trim()
                                            if (trimmed !== e.target.value) {
                                              form.setFieldsValue({ apiProxyUrl: trimmed })
                                            }
                                          }
                                        }}
                                      />
                                    </Col>
                                    <Col
                                      span={24}
                                      style={{
                                        marginLeft: labelWidth,
                                        ...EDIT_PAGE_STYLES.buttonContainerGap10
                                      }}
                                    >
                                      <Button
                                        style={CREATE_PAGE_STYLES.primaryButton}
                                        loading={apiProxyLoading}
                                        onClick={async () => {
                                          const url = form.getFieldValue('apiProxyUrl') as string
                                          if (!url) {
                                            showWarning(
                                              t('create.batch.apiUrlEmpty', {
                                                defaultValue: '请输入提取链接'
                                              })
                                            )
                                            return
                                          }
                                          try {
                                            setApiProxyLoading(true)
                                            const res = await window.api.proxyApiTest(url)
                                            if (!res || res.success === false) {
                                              setApiProxyPreview(null)
                                              showWarning(
                                                t('create.batch.apiTestFetchFailed', {
                                                  defaultValue: '提取失败，请检查链接是否正确'
                                                })
                                              )
                                              return
                                            }

                                            const text = String(res.data ?? '')
                                            const firstLine =
                                              text
                                                .split(/\r?\n/)
                                                .map((line) => line.trim())
                                                .find((line) => line.length > 0) || ''

                                            if (!firstLine) {
                                              setApiProxyPreview(null)
                                              showWarning(
                                                t('create.batch.apiTestFetchEmpty', {
                                                  defaultValue: '提取结果为空，请检查链接'
                                                })
                                              )
                                              return
                                            }

                                            let clean = firstLine
                                            clean = clean.replace(/^\s*[^:]+:\/\//, '')
                                            clean = clean.replace(/^\s*\w+\s+/, '')

                                            const parts = trimProxyParts(clean)
                                            let result = ''
                                            let nextProxyType = form.getFieldValue('proxyType') as
                                              | string
                                              | undefined
                                            let nextHost = ''
                                            let nextPort: number | string = 0
                                            let nextUsername = ''
                                            let nextPassword = ''

                                            if (parts.length === 2) {
                                              const [host, port] = parts
                                              if (host && port) {
                                                result = `${host}:${port}`
                                                nextHost = host
                                                nextPort = Number(port) || 0
                                              }
                                            } else if (parts.length === 4) {
                                              // 判断格式: host:port:username:password 或 username:password:host:port
                                              // 通过检查第二个部分是否为纯数字(端口)来区分
                                              const isHostFirst = /^\d+$/.test(parts[1])
                                              let host: string,
                                                port: string,
                                                username: string,
                                                password: string
                                              if (isHostFirst) {
                                                // host:port:username:password
                                                ;[host, port, username, password] = parts
                                              } else {
                                                // username:password:host:port
                                                ;[username, password, host, port] = parts
                                              }
                                              if (host && port) {
                                                result =
                                                  username || password
                                                    ? `${host}:${port}:${username}:${password}`
                                                    : `${host}:${port}`
                                                nextHost = host
                                                nextPort = Number(port) || 0
                                                nextUsername = username || ''
                                                nextPassword = password || ''
                                              }
                                            }

                                            const apiProtocol = form.getFieldValue(
                                              'apiProxyProtocol'
                                            ) as string | undefined
                                            if (apiProtocol) {
                                              nextProxyType = apiProtocol
                                            }

                                            if (result) {
                                              const updated = {
                                                proxyType: nextProxyType || 'direct',
                                                proxyHost: nextHost,
                                                proxyPort: nextPort,
                                                proxyUsername: nextUsername,
                                                proxyPassword: nextPassword
                                              }
                                              form.setFieldsValue(updated)
                                              setFormData((prev: FormData) => ({
                                                ...prev,
                                                ...updated
                                              }))
                                              setApiProxyPreview(result)
                                            } else {
                                              setApiProxyPreview(null)
                                              showWarning(
                                                t('create.batch.apiTestInvalidFormat', {
                                                  defaultValue:
                                                    '代理格式不正确，支持格式: host:port 或 host:port:username:password'
                                                })
                                              )
                                            }
                                          } catch {
                                            setApiProxyPreview(null)
                                            showWarning(
                                              t('create.batch.apiTestFetchError', {
                                                defaultValue: '提取失败，请稍后重试'
                                              })
                                            )
                                          } finally {
                                            setApiProxyLoading(false)
                                          }
                                        }}
                                      >
                                        {t('create.batch.apiTestFetch', {
                                          defaultValue: '测试提取'
                                        })}
                                      </Button>
                                    </Col>
                                    {apiProxyPreview && (
                                      <Col span={24} style={{ marginTop: 8 }}>
                                        <div
                                          style={{
                                            marginLeft: labelWidth,
                                            fontSize: 12,
                                            color: 'var(--Basic_light-6, #2E3A59)'
                                          }}
                                        >
                                          {apiProxyPreview}
                                        </div>
                                      </Col>
                                    )}
                                  </Row>
                                </Col>
                              )}

                              {proxyInputType === 'new' && (
                                <>
                                  <Col span={24}>
                                    <ProFormSelect
                                      name="proxyType"
                                      label={t('form.proxyType')}
                                      labelAlign="left"
                                      options={[
                                        { label: t('create.batch.direct'), value: 'direct' },
                                        { label: 'HTTP', value: 'http' },
                                        { label: 'SOCKS5', value: 'socks5' }
                                      ]}
                                      placeholder={t('create.batch.selectProxyType')}
                                      style={{ width: '25rem', height: 40 }}
                                      fieldProps={{
                                        value: formData.proxyType,
                                        onChange: (value) => {
                                          setFormData((prev) => ({ ...prev, proxyType: value }))
                                          form.setFieldsValue({ proxyType: value })
                                        }
                                      }}
                                    />
                                  </Col>
                                  {formData?.proxyType &&
                                    formData.proxyType !== 'direct' &&
                                    formData.proxyType !== '' && (
                                      <>
                                        <Col span={24}>
                                          <Row gutter={[0, 8]}>
                                            <Col span={24}>
                                              <ProFormSelect
                                                name="IPChecker"
                                                labelAlign="left"
                                                label={t('create.batch.ipQueryChannel')}
                                                placeholder={t('create.batch.ipQueryChannel')}
                                                fieldProps={{
                                                  style: FORM_FIELD_STYLES.input
                                                }}
                                                options={checkerOptions}
                                              />
                                            </Col>
                                            <Col span={24}>
                                              <Form.Item
                                                label={t('create.batch.proxyServer')}
                                                labelAlign="left"
                                              >
                                                <div
                                                  style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 8
                                                  }}
                                                >
                                                  <Space.Compact style={{ width: '25rem' }}>
                                                    <Form.Item
                                                      name="proxyHost"
                                                      noStyle
                                                      rules={[
                                                        {
                                                          required: formData.proxyType !== 'direct',
                                                          message: t('create.batch.hostRequired')
                                                        }
                                                      ]}
                                                    >
                                                      <Input
                                                        style={{ width: '70%' }}
                                                        className={styles.inputContainer}
                                                        placeholder={t(
                                                          'create.batch.hostPlaceholder'
                                                        )}
                                                        allowClear
                                                        onChange={(e) => {
                                                          const value = e.target.value
                                                          const parts = trimProxyParts(value)

                                                          if (parts.length >= 2) {
                                                            const updated = {
                                                              proxyHost: parts[0] ?? '',
                                                              proxyPort: Number(parts[1] ?? 0),
                                                              proxyUsername: parts[2] ?? '',
                                                              proxyPassword: parts[3] ?? ''
                                                            }
                                                            setFormData((prev: FormData) => ({
                                                              ...prev,
                                                              ...updated
                                                            }))
                                                            form.setFieldsValue(updated)
                                                          } else {
                                                            setFormData((prev) => ({
                                                              ...prev,
                                                              proxyHost: value
                                                            }))
                                                            form.setFieldsValue({
                                                              proxyHost: value
                                                            })
                                                          }
                                                        }}
                                                      />
                                                    </Form.Item>
                                                    <Form.Item
                                                      name="proxyPort"
                                                      noStyle
                                                      rules={[
                                                        {
                                                          required: formData.proxyType !== 'direct',
                                                          message: t('create.batch.portRequired')
                                                        }
                                                      ]}
                                                    >
                                                      <Input
                                                        style={{ width: '30%' }}
                                                        placeholder={t(
                                                          'create.batch.portPlaceholderInput'
                                                        )}
                                                        allowClear
                                                      />
                                                    </Form.Item>
                                                  </Space.Compact>
                                                  <Tooltip
                                                    title={t('create.batch.copyTooltip', {
                                                      value: proxyCopyPreview
                                                    })}
                                                  >
                                                    <span
                                                      style={EDIT_PAGE_STYLES.copyIconContainer}
                                                    >
                                                      <img
                                                        src={copyIcon}
                                                        style={EDIT_PAGE_STYLES.copyIcon}
                                                        onClick={handleProxyCopy}
                                                      />
                                                    </span>
                                                  </Tooltip>
                                                  <Button
                                                    style={CREATE_PAGE_STYLES.primaryButton}
                                                    onClick={handleTestProxyClick}
                                                    loading={proxyLoading}
                                                  >
                                                    {t('create.batch.checkProxy')}
                                                  </Button>
                                                </div>
                                              </Form.Item>
                                            </Col>
                                            <Col span={24}>
                                              <ProFormText
                                                name="proxyUsername"
                                                labelAlign="left"
                                                label={t('form.account')}
                                                placeholder={t(
                                                  'create.batch.usernamePlaceholderInput'
                                                )}
                                                fieldProps={{
                                                  style: FORM_FIELD_STYLES.input
                                                }}
                                              />
                                            </Col>
                                            <Col span={24}>
                                              <ProFormText
                                                name="proxyPassword"
                                                labelAlign="left"
                                                label={t('form.password')}
                                                placeholder={t(
                                                  'create.batch.passwordPlaceholderInput'
                                                )}
                                                fieldProps={{
                                                  style: FORM_FIELD_STYLES.input
                                                }}
                                              />
                                            </Col>
                                            {proxyResult !== null && (
                                              <Col span={24} style={{ marginLeft: labelWidth }}>
                                                {proxyResult.success ? (
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      color: '#52c41a'
                                                    }}
                                                  >
                                                    <div
                                                      style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '0.5rem',
                                                        marginBottom: '0.5rem'
                                                      }}
                                                    >
                                                      <img
                                                        src={checkCircleOkIcon}
                                                        alt=""
                                                        style={{ width: '1rem', height: '1rem' }}
                                                      />
                                                      <span style={{ fontWeight: 600 }}>
                                                        {t('modal.proxyForm.testSuccess')}
                                                      </span>
                                                      {proxyResult?.data?.ip && (
                                                        <span>
                                                          {t('modal.proxyForm.exitIP')}：
                                                          {proxyResult.data.ip}
                                                        </span>
                                                      )}
                                                    </div>
                                                    <div
                                                      style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '0.5rem'
                                                      }}
                                                    >
                                                      {proxyResult?.data?.timezone && (
                                                        <span>
                                                          {t('modal.proxyForm.timezone')}：
                                                          {proxyResult.data.timezone}
                                                        </span>
                                                      )}
                                                      {proxyResult?.data?.country && (
                                                        <span>
                                                          {t('modal.proxyForm.region')}：
                                                          {proxyResult.data.country}
                                                        </span>
                                                      )}
                                                    </div>
                                                  </div>
                                                ) : (
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center'
                                                    }}
                                                  >
                                                    <img
                                                      src={exclamationCircleIcon}
                                                      alt=""
                                                      style={{
                                                        marginRight: '0.5rem',
                                                        width: '1rem',
                                                        height: '1rem'
                                                      }}
                                                    />
                                                    <span style={{ color: '#ff4d4f' }}>
                                                      {t('modal.proxyForm.testFailed')}
                                                    </span>
                                                  </div>
                                                )}
                                              </Col>
                                            )}
                                          </Row>
                                        </Col>
                                      </>
                                    )}
                                </>
                              )}
                              {proxyInputType === 'existing' && (
                                <Col span={24}>
                                  {proxyGroups.length > 0 && (
                                    <Form.Item
                                      label={t('modal.proxy.groupFilter', {
                                        defaultValue: '分组筛选'
                                      })}
                                      labelAlign="left"
                                      labelCol={{ style: { width: labelWidth } }}
                                      wrapperCol={{
                                        style: {
                                          width: `calc(100% - ${labelWidth}px)`
                                        }
                                      }}
                                    >
                                      <Select
                                        placeholder={t('modal.proxy.allGroups', {
                                          defaultValue: '全部分组'
                                        })}
                                        allowClear
                                        value={proxyGroupId}
                                        onChange={(v) => {
                                          setProxyGroupId(v)
                                          setProxyList([])
                                          setProxyPage(1)
                                          setProxyTotal(0)
                                          loadProxyList(1, false)
                                        }}
                                        options={proxyGroups}
                                        style={{ width: 400, height: 40 }}
                                      />
                                    </Form.Item>
                                  )}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <Form.Item
                                      name="proxyId"
                                      label={t('create.batch.proxyAddress')}
                                      labelAlign="left"
                                      labelCol={{ style: { width: labelWidth } }}
                                      wrapperCol={{
                                        style: {
                                          width: `calc(100% - ${labelWidth}px)`
                                        }
                                      }}
                                      style={{ marginBottom: 0 }}
                                      extra={
                                        <span
                                          style={{
                                            color: 'var(--Basic_light-5, #8F9BB3)',
                                            fontSize: 12
                                          }}
                                        >
                                          {t('create.existingProxyPurchaseHint')}
                                        </span>
                                      }
                                    >
                                      <Select
                                        key={`proxy-select-${validProxyId ?? 'empty'}`}
                                        placeholder={t('create.batch.selectExistingProxyFromList')}
                                        showSearch
                                        optionLabelProp="title"
                                        open={batchChecking ? true : proxyDropdownOpen}
                                        onDropdownVisibleChange={(v) => {
                                          if (!batchChecking) setProxyDropdownOpen(v)
                                        }}
                                        value={validProxyId}
                                        onChange={(value, option) => {
                                          form.setFieldValue('proxyId', value)
                                          if (
                                            option &&
                                            typeof option === 'object' &&
                                            'item' in option
                                          ) {
                                            const selectedProxy = (
                                              option as { item?: API.ProxyListItem }
                                            ).item
                                            if (!selectedProxy) return
                                            const updated = {
                                              proxyId: String(selectedProxy.id ?? value ?? ''),
                                              proxyHost: selectedProxy.host ?? '',
                                              proxyPort: Number(selectedProxy.port ?? 0),
                                              proxyUsername: selectedProxy.username ?? '',
                                              proxyPassword: selectedProxy.password ?? '',
                                              proxyType: selectedProxy.protocol ?? '',
                                              proxyTimezone: selectedProxy.timezone ?? '',
                                              IPChecker:
                                                typeof selectedProxy.ipChecker === 'string' &&
                                                selectedProxy.ipChecker
                                                  ? selectedProxy.ipChecker
                                                  : ipCheckerDefault
                                            }
                                            setFormData((prev: FormData) => ({
                                              ...prev,
                                              ...updated
                                            }))
                                            form.setFieldsValue(updated)
                                          }
                                        }}
                                        style={{ width: 400, height: 40 }}
                                        dropdownRender={(menu) => {
                                          return (
                                            <>
                                              {menu}
                                              <div
                                                style={{
                                                  padding: '0.5rem',
                                                  borderTop: '1px solid #f0f0f0',
                                                  display: 'flex',
                                                  justifyContent: 'space-between',
                                                  alignItems: 'center',
                                                  gap: '0.5rem'
                                                }}
                                              >
                                                <Button
                                                  size="small"
                                                  type="link"
                                                  loading={batchChecking}
                                                  onClick={(e) => {
                                                    e.preventDefault()
                                                    e.stopPropagation()
                                                    void handleInlineCheckAll()
                                                  }}
                                                >
                                                  {t('modal.proxyForm.testAll')}
                                                </Button>
                                                <Pagination
                                                  current={proxyPage}
                                                  pageSize={proxyPageSize}
                                                  total={proxyTotal}
                                                  showSizeChanger
                                                  pageSizeOptions={[10, 20, 50, 100]}
                                                  size="small"
                                                  onChange={(page, newPageSize) => {
                                                    if (newPageSize !== proxyPageSize) {
                                                      setProxyPageSize(newPageSize)
                                                    }
                                                    void loadProxyList(page, false, newPageSize)
                                                  }}
                                                />
                                              </div>
                                            </>
                                          )
                                        }}
                                        filterOption={(
                                          input,
                                          option?: { item?: API.ProxyListItem }
                                        ) => {
                                          const item = option?.item
                                          const text =
                                            `${item?.protocol}://${item?.host}:${item?.port} ${item?.realIp ?? item?.host ?? ''} - ${item?.username ?? ''}`.toLowerCase()
                                          return text.includes(String(input).toLowerCase())
                                        }}
                                        options={proxyOptions}
                                      />
                                    </Form.Item>
                                    <Tooltip
                                      title={t('create.batch.copyTooltip', {
                                        value: proxyCopyPreview
                                      })}
                                    >
                                      <span
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          height: 40,
                                          cursor: 'pointer'
                                        }}
                                      >
                                        <img
                                          src={copyIcon}
                                          style={EDIT_PAGE_STYLES.copyIcon}
                                          onClick={handleProxyCopy}
                                        />
                                      </span>
                                    </Tooltip>
                                    <Button
                                      style={{
                                        borderRadius: '0.5rem', // 8px
                                        border: '1px solid var(--Global-Colors-Navy-400, #5050FA)',
                                        background: 'var(--Global-Colors-Navy-400, #5050FA)',
                                        color: 'var(--Fixed-F, #FFF)',
                                        textAlign: 'center',
                                        fontFamily: '"PingFang SC"',
                                        fontSize: '0.875rem', // 14px
                                        fontStyle: 'normal',
                                        fontWeight: 600,
                                        lineHeight: '1.375rem', // 22px
                                        height: 36,
                                        flexShrink: 0
                                      }}
                                      onClick={handleTestProxyClick}
                                      loading={proxyLoading}
                                    >
                                      {t('create.batch.checkProxy')}
                                    </Button>
                                  </div>
                                  {proxyResult !== null && (
                                    <div style={{ marginTop: '0.625rem', marginLeft: labelWidth }}>
                                      {proxyResult.success ? (
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            color: '#52c41a'
                                          }}
                                        >
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: '0.5rem',
                                              marginBottom: '0.5rem'
                                            }}
                                          >
                                            <img
                                              src={checkCircleOkIcon}
                                              alt=""
                                              style={{ width: '1rem', height: '1rem' }}
                                            />
                                            <span style={{ fontWeight: 600 }}>
                                              {t('modal.proxyForm.testSuccess')}
                                            </span>
                                            {proxyResult?.data?.ip && (
                                              <span>
                                                {t('modal.proxyForm.exitIP')}：{proxyResult.data.ip}
                                              </span>
                                            )}
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: '0.5rem'
                                            }}
                                          >
                                            {proxyResult?.data?.timezone && (
                                              <span>
                                                {t('modal.proxyForm.timezone')}：
                                                {proxyResult.data.timezone}
                                              </span>
                                            )}
                                            {proxyResult?.data?.country && (
                                              <span>
                                                {t('modal.proxyForm.region')}：
                                                {proxyResult.data.country}
                                              </span>
                                            )}
                                          </div>
                                        </div>
                                      ) : (
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                          <img
                                            src={exclamationCircleIcon}
                                            alt=""
                                            style={{
                                              marginRight: '0.5rem',
                                              width: '1rem',
                                              height: '1rem'
                                            }}
                                          />
                                          <span style={{ color: '#ff4d4f' }}>
                                            {t('modal.proxyForm.testFailed')}
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </Col>
                              )}
                            </Row>
                          </div>
                        ),
                        extra: genExtra('2'),
                        styles: {
                          header: {
                            borderRadius: 10,
                            background: 'var(--Basic_light-2, #EDF1F7)',
                            marginBottom: 16
                          }
                        }
                      },
                      {
                        key: '3',
                        label: t('form.account'),
                        children: (
                          <div
                            style={{
                              paddingLeft: (20 / 1920) * windowWidth
                            }}
                          >
                            <ProFormList
                              name="accountInfo"
                              creatorButtonProps={{
                                position: 'bottom',
                                creatorButtonText: t('create.batch.addAccount'),
                                style: {
                                  width: `calc(${labelWidth}px + 27rem)`,
                                  height: '2.5rem', // 40px
                                  borderRadius: '0.5rem', // 8px
                                  border: '1px dashed var(--Basic_light-4, #C5CEE0)',
                                  background: 'var(--Basic_light-1, #F7F9FC)',
                                  color: 'var(--Basic_light-6, #2E3A59)',
                                  fontWeight: 500
                                }
                              }}
                              itemRender={({ listDom, action }, { index }) => (
                                <div
                                  style={{
                                    ...(EDIT_PAGE_STYLES.accountCard as React.CSSProperties),
                                    width: `calc(${labelWidth}px + 27rem)`
                                  }}
                                >
                                  <div style={EDIT_PAGE_STYLES.accountCardHeader}>
                                    <span style={EDIT_PAGE_STYLES.accountCardTitle}>
                                      {t('create.batch.accountLabel', { index: index + 1 })}
                                    </span>
                                    <div style={{ textAlign: 'right' }}>{action}</div>
                                  </div>
                                  {listDom}
                                </div>
                              )}
                              copyIconProps={{
                                tooltipText: t('create.batch.copyAccountInfo')
                              }}
                              deleteIconProps={{
                                tooltipText: t('create.batch.deleteAccount')
                              }}
                            >
                              <ProFormText
                                name={['url']}
                                label="URL"
                                labelAlign="left"
                                labelCol={{ style: { width: labelWidth } }}
                                wrapperCol={{
                                  style: {
                                    width: `calc(100% - ${labelWidth}px)`
                                  }
                                }}
                                placeholder={t('create.batch.inputAccount')}
                                fieldProps={{
                                  style: {
                                    width: '25rem', // 400px
                                    borderRadius: '0.5rem', // 8px
                                    border: '1px solid var(--Basic_light-4, #C5CEE0)',
                                    background: 'var(--Basic_light-0, #FFF)',
                                    height: 40
                                  }
                                }}
                                hidden={true}
                              />

                              <ProFormSelect
                                name={['platform']}
                                labelAlign="left"
                                labelCol={{ style: { width: labelWidth } }}
                                wrapperCol={{
                                  style: {
                                    width: `calc(100% - ${labelWidth}px)`
                                  }
                                }}
                                options={PLATFORM_OPTIONS}
                                fieldProps={{
                                  placeholder: t('create.batch.platformPlaceholder'),
                                  style: { height: '2.5rem', width: '25rem' },
                                  showSearch: true,
                                  filterOption: (input, option) =>
                                    (option?.label as string)
                                      ?.toLowerCase()
                                      .includes(input.toLowerCase()),
                                  optionRender: (option) => (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                      {PLATFORM_ICONS[option.value as string] ? (
                                        <img
                                          src={PLATFORM_ICONS[option.value as string]}
                                          alt=""
                                          style={{ width: 20, height: 20, borderRadius: 4 }}
                                        />
                                      ) : (
                                        <svg
                                          width="20"
                                          height="20"
                                          viewBox="0 0 20 20"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                          style={{ borderRadius: 4 }}
                                        >
                                          <circle
                                            cx="10"
                                            cy="10"
                                            r="9"
                                            stroke="#8c8c8c"
                                            strokeWidth="1.2"
                                            fill="#f0f0f0"
                                          />
                                          <ellipse
                                            cx="10"
                                            cy="10"
                                            rx="4"
                                            ry="9"
                                            stroke="#8c8c8c"
                                            strokeWidth="1.2"
                                          />
                                          <line
                                            x1="1"
                                            y1="7"
                                            x2="19"
                                            y2="7"
                                            stroke="#8c8c8c"
                                            strokeWidth="1.2"
                                          />
                                          <line
                                            x1="1"
                                            y1="13"
                                            x2="19"
                                            y2="13"
                                            stroke="#8c8c8c"
                                            strokeWidth="1.2"
                                          />
                                        </svg>
                                      )}
                                      <span>{option.label}</span>
                                    </div>
                                  ),
                                  labelRender: (props) => (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                      {PLATFORM_ICONS[props.value as string] ? (
                                        <img
                                          src={PLATFORM_ICONS[props.value as string]}
                                          alt=""
                                          style={{ width: 16, height: 16, borderRadius: 2 }}
                                        />
                                      ) : (
                                        <svg
                                          width="16"
                                          height="16"
                                          viewBox="0 0 20 20"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                          style={{ borderRadius: 2 }}
                                        >
                                          <circle
                                            cx="10"
                                            cy="10"
                                            r="9"
                                            stroke="#8c8c8c"
                                            strokeWidth="1.2"
                                            fill="#f0f0f0"
                                          />
                                          <ellipse
                                            cx="10"
                                            cy="10"
                                            rx="4"
                                            ry="9"
                                            stroke="#8c8c8c"
                                            strokeWidth="1.2"
                                          />
                                          <line
                                            x1="1"
                                            y1="7"
                                            x2="19"
                                            y2="7"
                                            stroke="#8c8c8c"
                                            strokeWidth="1.2"
                                          />
                                          <line
                                            x1="1"
                                            y1="13"
                                            x2="19"
                                            y2="13"
                                            stroke="#8c8c8c"
                                            strokeWidth="1.2"
                                          />
                                        </svg>
                                      )}
                                      <span>{props.label}</span>
                                    </div>
                                  )
                                }}
                                rules={[
                                  { required: true, message: t('create.batch.platformRequired') }
                                ]}
                                required={false}
                                colon={false}
                                label={
                                  <>
                                    {t('form.platform')}
                                    <span style={{ color: '#ff4d4f', marginLeft: 4 }}>*</span>
                                  </>
                                }
                              />

                              <ProFormDependency name={[['platform']]}>
                                {({ platform }) =>
                                  platform === 'custom' ? (
                                    <ProFormText
                                      name={['customUrl']}
                                      label={t('create.batch.platformCustomUrlLabel')}
                                      labelAlign="left"
                                      labelCol={{ style: { width: labelWidth } }}
                                      wrapperCol={{
                                        style: { width: `calc(100% - ${labelWidth}px)` }
                                      }}
                                      placeholder={t('create.batch.platformCustomUrlPlaceholder')}
                                      fieldProps={{
                                        style: {
                                          width: '25rem',
                                          borderRadius: '0.5rem',
                                          border: '1px solid var(--Basic_light-4, #C5CEE0)',
                                          background: 'var(--Basic_light-0, #FFF)',
                                          height: 40
                                        },
                                        onBlur: (e) => {
                                          const trimmed = e.target.value.trim()
                                          if (trimmed !== e.target.value) {
                                            form.setFieldsValue({ customUrl: trimmed })
                                          }
                                        }
                                      }}
                                      rules={[
                                        {
                                          required: true,
                                          message: t('create.batch.platformCustomUrlRequired')
                                        },
                                        {
                                          pattern: /^https?:\/\/.+/,
                                          message: t('create.batch.platformCustomUrlInvalid')
                                        },
                                        { transform: (v) => v?.trim() }
                                      ]}
                                      required={false}
                                      colon={false}
                                    />
                                  ) : null
                                }
                              </ProFormDependency>

                              <ProFormText
                                name={['account']}
                                labelAlign="left"
                                labelCol={{ style: { width: labelWidth } }}
                                wrapperCol={{
                                  style: {
                                    width: `calc(100% - ${labelWidth}px)`
                                  }
                                }}
                                placeholder={t('create.batch.inputAccount')}
                                fieldProps={{
                                  style: {
                                    width: '25rem', // 400px
                                    borderRadius: '0.5rem', // 8px
                                    border: '1px solid var(--Basic_light-4, #C5CEE0)',
                                    background: 'var(--Basic_light-0, #FFF)',
                                    height: 40
                                  },
                                  onBlur: (e) => {
                                    const trimmed = e.target.value.trim()
                                    if (trimmed !== e.target.value) {
                                      form.setFieldsValue({ account: trimmed })
                                    }
                                  }
                                }}
                                rules={[
                                  { required: true, message: t('create.batch.inputAccount') },
                                  { min: 3, message: t('create.batch.accountMinLength') },
                                  { transform: (v) => v?.trim() }
                                ]}
                                required={false}
                                colon={false}
                                label={
                                  <>
                                    {t('form.account')}
                                    <span style={{ color: '#ff4d4f', marginLeft: 4 }}>*</span>
                                  </>
                                }
                              />

                              <ProFormText.Password
                                name={['password']}
                                labelAlign="left"
                                labelCol={{ style: { width: labelWidth } }}
                                wrapperCol={{
                                  style: {
                                    width: `calc(100% - ${labelWidth}px)`
                                  }
                                }}
                                placeholder={t('form.passwordPlaceholder')}
                                fieldProps={{
                                  style: {
                                    width: '25rem', // 400px
                                    borderRadius: '0.5rem', // 8px
                                    border: '1px solid var(--Basic_light-4, #C5CEE0)',
                                    background: 'var(--Basic_light-0, #FFF)',
                                    height: 40
                                  },
                                  iconRender: (visible: boolean) => (
                                    <div style={EDIT_PAGE_STYLES.passwordIconContainer}>
                                      <img
                                        alt="logo"
                                        src={visible ? vectorIcon : eyeClosedIcon}
                                        style={EDIT_PAGE_STYLES.passwordIcon}
                                      />
                                    </div>
                                  )
                                }}
                                rules={[
                                  { required: true, message: t('form.passwordPlaceholder') },
                                  {
                                    min: 6,
                                    message: t('create.batch.passwordMinLength', { min: 6 })
                                  }
                                ]}
                                required={false}
                                colon={false}
                                label={
                                  <>
                                    {t('form.password')}
                                    <span style={{ color: '#ff4d4f', marginLeft: 4 }}>*</span>
                                  </>
                                }
                              />
                              <ProForm.Item
                                label={t('create.batch.twoFA')}
                                name={['twofa']}
                                labelAlign="left"
                                labelCol={{ style: { width: labelWidth } }}
                                wrapperCol={{
                                  style: {
                                    width: `calc(100% - ${labelWidth}px)`
                                  }
                                }}
                                rules={[
                                  {
                                    max: 1000,
                                    message: t('create.batch.twoFAFormatError'),
                                    required: false
                                  }
                                ]}
                              >
                                <Space.Compact style={{ width: '25rem' }}>
                                  <ProFormText.Password
                                    name="twofaInput"
                                    placeholder={t('create.batch.twoFAPlaceholderInput')}
                                    fieldProps={{
                                      style: { height: 40 },
                                      iconRender: (visible: boolean) => (
                                        <div style={EDIT_PAGE_STYLES.passwordIconContainer}>
                                          <img
                                            alt="logo"
                                            src={visible ? vectorIcon : eyeClosedIcon}
                                            style={EDIT_PAGE_STYLES.passwordIcon}
                                          />
                                        </div>
                                      )
                                    }}
                                    noStyle
                                  />
                                  <Upload
                                    showUploadList={false}
                                    accept="image/*"
                                    beforeUpload={async (file) => {
                                      try {
                                        const twofaSecret = await parseQRCode(file)
                                        // 设置2FA密钥到表单字段
                                        form.setFieldValue(
                                          [
                                            'accountInfo',
                                            form.getFieldValue('accountInfo')?.length - 1 || 0,
                                            'twofa'
                                          ],
                                          twofaSecret
                                        )
                                        message.success(t('create.batch.qrCodeParseSuccess'))
                                      } catch (error) {
                                        message.error(t('create.batch.qrCodeParseFailed'))
                                        console.error('二维码解析错误:', error)
                                      }
                                      return false // 阻止实际上传
                                    }}
                                  >
                                    <Button style={{ height: 40 }}>
                                      {t('create.batch.uploadQRCode')}
                                    </Button>
                                  </Upload>
                                </Space.Compact>
                              </ProForm.Item>

                              <ProForm.Item
                                label={t('create.batch.passwordProtection')}
                                name={['security']}
                                labelAlign="left"
                                labelCol={{ style: { width: labelWidth } }}
                                wrapperCol={{
                                  style: {
                                    width: `calc(100% - ${labelWidth}px)`
                                  }
                                }}
                              >
                                <Segmented
                                  options={[
                                    { label: t('create.options.enable'), value: 'enable' },
                                    { label: t('create.options.disable'), value: 'disable' }
                                  ]}
                                  className={styles.segmentedContainer}
                                />
                                <div>
                                  <span style={EDIT_PAGE_STYLES.hintText}>
                                    {t('create.batch.passwordProtectionDescription')}
                                  </span>
                                </div>
                              </ProForm.Item>
                            </ProFormList>
                          </div>
                        ),
                        extra: genExtra('3'),
                        styles: {
                          header: {
                            borderRadius: 10,
                            background: 'var(--Basic_light-2, #EDF1F7)',
                            marginBottom: 16
                          }
                        }
                      },
                      {
                        key: '4',
                        label: t('form.cookie'),
                        children: (
                          <div
                            style={{
                              paddingLeft: (20 / 1920) * windowWidth
                            }}
                          >
                            <Form.Item
                              label={t('form.cookie')}
                              labelAlign="left"
                              style={{ marginBottom: 0 }}
                            >
                              <div
                                style={{
                                  position: 'relative',
                                  width: 400,
                                  display: 'inline-block'
                                }}
                              >
                                <ProFormTextArea
                                  name="cookie"
                                  placeholder={t('create.batch.cookiePlaceholder')}
                                  rules={[
                                    {
                                      validator: validateCookieFormat
                                    }
                                  ]}
                                  fieldProps={{
                                    style: { width: 400, height: 100 },
                                    onPaste: handleCookiePaste
                                  }}
                                />
                                <a
                                  onClick={() => setMergeCookieModalVisible(true)}
                                  style={{
                                    position: 'absolute',
                                    bottom: 6,
                                    right: 4,
                                    fontSize: 12,
                                    cursor: 'pointer',
                                    zIndex: 1,
                                    color: '#5050FA'
                                  }}
                                >
                                  {t('modal.updateForm.mergeCookie')}
                                </a>
                              </div>
                            </Form.Item>
                          </div>
                        ),
                        extra: genExtra('3'),
                        styles: {
                          header: {
                            borderRadius: 10,
                            background: 'var(--Basic_light-2, #EDF1F7)',
                            marginBottom: 16
                          }
                        }
                      },
                      {
                        key: '5',
                        label: t('form.startPage'),
                        children: (
                          <div
                            style={{
                              paddingLeft: (20 / 1920) * windowWidth
                            }}
                          >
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
                                    form.setFieldsValue({
                                      startPage: { mode: 'custom', value: [''] }
                                    })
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
                                  <Form.List name={['startPage', 'value']} initialValue={['']}>
                                    {(fields, { add, remove }) => (
                                      <div
                                        style={{
                                          marginLeft: labelWidth,
                                          marginTop: 10
                                        }}
                                      >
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
                                              style={{
                                                height: '2.5rem',
                                                padding: '0 0.75rem',
                                                fontSize: '1.25rem',
                                                cursor: 'pointer',
                                                lineHeight: '2.5rem',
                                                userSelect: 'none',
                                                marginBottom: '1.5625rem'
                                              }}
                                            >
                                              +
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => remove(field.name)}
                                              disabled={fields.length === 1} // 只有一个时禁用按钮
                                              style={{
                                                height: '2.5rem',
                                                padding: '0 0.75rem',
                                                fontSize: '1.25rem',
                                                cursor:
                                                  fields.length === 1 ? 'not-allowed' : 'pointer',
                                                lineHeight: '2.5rem',
                                                userSelect: 'none',
                                                opacity: fields.length === 1 ? 0.5 : 1, // 禁用时半透明
                                                marginBottom: '1.5625rem'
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
                                    <span style={EDIT_PAGE_STYLES.betaTag}>Beta</span>
                                  </div>
                                </div>
                              </div>
                            </Form.Item>
                          </div>
                        ),
                        extra: genExtra('4'),
                        styles: {
                          header: {
                            borderRadius: 10,
                            background: 'var(--Basic_light-2, #EDF1F7)',
                            marginBottom: 16
                          }
                        }
                      },
                      {
                        key: '6',
                        label: t('form.advancedConfig'),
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
                                      {
                                        label: t('create.fingerprint.replaceIP'),
                                        value: 'replace'
                                      },
                                      { label: t('create.fingerprint.disable'), value: 'disable' }
                                    ]}
                                    className={styles.segmentedContainer}
                                  />
                                </ProForm.Item>
                              </Col>

                              {/* 时区 */}
                              <Col span={24}>
                                <ProForm.Item
                                  label={t('form.timezone')}
                                  labelAlign="left"
                                  name={['timezone', 'mode']}
                                  style={{ marginBottom: 0 }}
                                >
                                  <Segmented
                                    options={[
                                      { label: t('create.fingerprint.basedOnIP'), value: 'ip' },
                                      { label: t('create.options.custom'), value: 'custom' }
                                    ]}
                                    className={styles.segmentedContainer}
                                    onChange={(value) => {
                                      if (value === 'custom') {
                                        const currentValue = form.getFieldValue([
                                          'timezone',
                                          'value'
                                        ])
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
                                          height: '2.8125rem',
                                          marginTop: '0.9375rem',
                                          marginBottom: '-0.625rem'
                                        }}
                                      >
                                        <ProFormSelect
                                          name={['timezone', 'value']}
                                          options={timezones.map((tz) => ({
                                            label: tz,
                                            value: tz
                                          }))}
                                          placeholder={t('create.batch.selectTimezone')}
                                          showSearch
                                          allowClear
                                          style={{ width: '25rem', height: '2.5rem' }}
                                        />
                                      </div>
                                    ) : null
                                  }}
                                </Form.Item>
                              </Col>

                              {/* 地理位置 */}
                              <Col span={24}>
                                <ProForm.Item
                                  label={t('form.geolocation')}
                                  labelAlign="left"
                                  name={['geolocation', 'mode']}
                                  style={{ marginBottom: 0 }}
                                >
                                  <Segmented
                                    options={[
                                      { label: t('create.fingerprint.basedOnIP'), value: 'ip' },
                                      { label: t('create.options.custom'), value: 'custom' },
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
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          alignItems: 'flex-start',
                                          gap: '0.5rem',
                                          alignSelf: 'stretch',
                                          marginTop: '0.625rem'
                                        }}
                                      >
                                        <div
                                          style={{
                                            display: 'flex',
                                            paddingLeft: '9.375rem',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            alignSelf: 'stretch',
                                            height: '2.8125rem'
                                          }}
                                        >
                                          <div style={EDIT_PAGE_STYLES.geolocationLabel}>lat</div>

                                          <ProFormText
                                            name={['geolocation', 'value', 'lat']}
                                            placeholder={t('create.fingerprint.latPlaceholder')}
                                            fieldProps={{
                                              style: {
                                                width: '25rem',
                                                height: '2.5rem',
                                                marginTop: '1.875rem'
                                              }
                                            }}
                                          />
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            paddingLeft: '9.375rem',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            alignSelf: 'stretch',
                                            height: '2.8125rem'
                                          }}
                                        >
                                          <div
                                            style={{
                                              width: '3.75rem',
                                              color: 'var(--Basic_light-5, #8F9BB3)',
                                              fontFamily: '"PingFang SC"',
                                              fontSize: '0.875rem',
                                              fontStyle: 'normal',
                                              fontWeight: 600,
                                              lineHeight: '1.375rem'
                                            }}
                                          >
                                            lng
                                          </div>
                                          <ProFormText
                                            name={['geolocation', 'value', 'lng']}
                                            placeholder={t('create.fingerprint.lngPlaceholder')}
                                            fieldProps={{
                                              style: {
                                                width: '25rem',
                                                height: '2.5rem',
                                                marginTop: '1.875rem'
                                              }
                                            }}
                                          />
                                          <img
                                            src={refreshIcon}
                                            onClick={() => handleRandomize('geolocation')}
                                            alt={t('create.batch.refresh')}
                                            style={{
                                              cursor: 'pointer',
                                              width: '1.5rem',
                                              height: '1.5rem',
                                              marginTop: '0.625rem'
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
                                  label={t('form.language')}
                                  labelAlign="left"
                                  name={['language', 'mode']}
                                  style={{ marginBottom: 0 }}
                                >
                                  <Segmented
                                    options={[
                                      { label: t('create.fingerprint.basedOnIP'), value: 'ip' },
                                      { label: t('create.options.custom'), value: 'custom' }
                                    ]}
                                    className={styles.segmentedContainer}
                                    onChange={(value) => {
                                      if (value === 'custom') {
                                        const currentValue = form.getFieldValue([
                                          'language',
                                          'value'
                                        ])
                                        if (!currentValue && languages.length > 0) {
                                          form.setFieldsValue({
                                            language: { mode: 'custom', value: languages[0].value }
                                          })
                                        }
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
                                          height: '2.8125rem',
                                          marginTop: '0.9375rem',
                                          marginBottom: '-0.625rem'
                                        }}
                                      >
                                        <ProFormSelect
                                          name={['language', 'value']}
                                          options={languages}
                                          placeholder={t('create.batch.selectLanguage')}
                                          showSearch
                                          fieldProps={{
                                            style: { width: '25rem', height: '2.5rem' },
                                            filterOption: (input, option) =>
                                              (option?.label ?? '')
                                                .toLowerCase()
                                                .includes(input.toLowerCase())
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
                                  label={t('form.uiLanguage')}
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
                                      if (value === 'custom') {
                                        const currentValue = form.getFieldValue([
                                          'uiLanguage',
                                          'value'
                                        ])
                                        if (!currentValue && languages.length > 0) {
                                          form.setFieldsValue({
                                            uiLanguage: {
                                              mode: 'custom',
                                              value: languages[0].value
                                            }
                                          })
                                        }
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
                                          height: '2.8125rem',
                                          marginTop: '0.9375rem',
                                          marginBottom: '-0.625rem'
                                        }}
                                      >
                                        <ProFormSelect
                                          name={['uiLanguage', 'value']}
                                          options={languages}
                                          placeholder={t('create.batch.selectUILanguage')}
                                          showSearch
                                          fieldProps={{
                                            style: { width: '25rem', height: '2.5rem' },
                                            filterOption: (input, option) =>
                                              (option?.label ?? '')
                                                .toLowerCase()
                                                .includes(input.toLowerCase())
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
                                  label={t('form.resolution')}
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
                                        const currentValue = form.getFieldValue([
                                          'resolution',
                                          'value'
                                        ])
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
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: 12,
                                          marginTop: 16,
                                          marginLeft: labelWidth
                                        }}
                                      >
                                        <div
                                          style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                                        >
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
                                            src={refreshIcon}
                                            onClick={() => handleRandomize('resolution')}
                                            alt={t('create.batch.refresh')}
                                            style={{ cursor: 'pointer', width: 24, height: 24 }}
                                          />
                                        </div>
                                        {getFieldValue(['resolution', 'value']) ===
                                          '__custom__' && (
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: 8
                                            }}
                                          >
                                            <Form.Item name={['resolution', 'customWidth']} noStyle>
                                              <Input
                                                type="number"
                                                min={1}
                                                placeholder={t('create.batch.windowWidth')}
                                                style={{ width: '11rem', height: 40 }}
                                              />
                                            </Form.Item>
                                            <span style={{ color: '#666' }}>x</span>
                                            <Form.Item
                                              name={['resolution', 'customHeight']}
                                              noStyle
                                            >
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
                                      { label: t('create.options.default'), value: 'default' },
                                      { label: t('create.options.custom'), value: 'custom' }
                                    ]}
                                    className={styles.segmentedContainer}
                                    onChange={(value) => {
                                      if (value === 'custom') {
                                        const currentValue = form.getFieldValue([
                                          'windowSize',
                                          'value'
                                        ])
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
                                  label={t('form.fonts')}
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
                                              value: randomFonts(form.getFieldValue('os'))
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
                                            style: { width: '25rem', height: '4.75rem' }
                                          }}
                                        />
                                        <img
                                          src={refreshIcon}
                                          onClick={() => handleRandomize('fonts')}
                                          alt={t('create.batch.refresh')}
                                          style={{
                                            cursor: 'pointer',
                                            width: '1.5rem',
                                            height: '1.5rem',
                                            marginTop: '-1.25rem'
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
                                          display: 'flex',
                                          flexDirection: 'column',
                                          alignItems: 'flex-start',
                                          gap: '0.5rem',
                                          alignSelf: 'stretch',
                                          marginTop: '0.625rem'
                                        }}
                                      >
                                        <div
                                          style={{
                                            display: 'flex',
                                            paddingLeft: `${labelWidth}px`,
                                            alignItems: 'center',
                                            gap: '1rem',
                                            alignSelf: 'stretch',
                                            height: '2.8125rem'
                                          }}
                                        >
                                          <div
                                            style={{
                                              width: '8.125rem',
                                              color: 'var(--Basic_light-5, #8F9BB3)',
                                              fontFamily: '"PingFang SC"',
                                              fontSize: '0.875rem',
                                              fontStyle: 'normal',
                                              fontWeight: 600,
                                              lineHeight: '1.375rem'
                                            }}
                                          >
                                            WebGL Vendor
                                          </div>
                                          <ProFormText
                                            name={['webgl', 'value', 'glVendor']}
                                            placeholder={t('create.batch.randomGenerate')}
                                            fieldProps={{
                                              readOnly: true,
                                              style: {
                                                width: '25rem',
                                                height: '2.5rem',
                                                marginTop: '1.875rem'
                                              }
                                            }}
                                          />
                                          <div style={{ width: '1.5rem', height: '1.5rem' }} />
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            paddingLeft: `${labelWidth}px`,
                                            alignItems: 'center',
                                            gap: '1rem',
                                            alignSelf: 'stretch',
                                            height: '2.8125rem'
                                          }}
                                        >
                                          <div
                                            style={{
                                              width: '8.125rem',
                                              color: 'var(--Basic_light-5, #8F9BB3)',
                                              fontFamily: '"PingFang SC"',
                                              fontSize: '0.875rem',
                                              fontStyle: 'normal',
                                              fontWeight: 600,
                                              lineHeight: '1.375rem'
                                            }}
                                          >
                                            WebGL Render
                                          </div>
                                          <ProFormText
                                            name={['webgl', 'value', 'glRender']}
                                            placeholder={t('create.batch.randomGenerate')}
                                            fieldProps={{
                                              style: {
                                                width: '25rem',
                                                height: '2.5rem',
                                                marginTop: '1.875rem'
                                              }
                                            }}
                                          />
                                          <img
                                            src={refreshIcon}
                                            onClick={() => handleRandomize('webgl')}
                                            alt={t('create.batch.refresh')}
                                            style={{
                                              cursor: 'pointer',
                                              width: '1.5rem',
                                              height: '1.5rem',
                                              marginTop: '0.625rem'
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
                                  label={t('create.batch.canvas')}
                                  labelAlign="left"
                                  name={['canvas', 'mode']}
                                  style={{ marginBottom: 0 }}
                                >
                                  <Segmented
                                    options={[
                                      { label: t('create.batch.randomNoise'), value: 'random' },
                                      { label: t('create.options.real'), value: 'real' }
                                    ]}
                                    className={styles.segmentedContainer}
                                  />
                                </ProForm.Item>
                              </Col>

                              {/* AudioContext */}
                              <Col span={24}>
                                <ProForm.Item
                                  label={t('create.batch.audioContext')}
                                  labelAlign="left"
                                  name={['audioContext', 'mode']}
                                  style={{ marginBottom: 0 }}
                                >
                                  <Segmented
                                    options={[
                                      { label: t('create.batch.randomNoise'), value: 'random' },
                                      { label: t('create.options.real'), value: 'real' }
                                    ]}
                                    className={styles.segmentedContainer}
                                  />
                                </ProForm.Item>
                              </Col>

                              {/* Speech Voices */}
                              <Col span={24}>
                                <ProForm.Item
                                  label={t('create.batch.speechVoices')}
                                  labelAlign="left"
                                  name={['speechVoices', 'mode']}
                                  style={{ marginBottom: 0 }}
                                >
                                  <Segmented
                                    options={[
                                      { label: t('create.batch.randomNoise'), value: 'random' },
                                      { label: t('create.options.real'), value: 'real' }
                                    ]}
                                    className={styles.segmentedContainer}
                                  />
                                </ProForm.Item>
                              </Col>

                              {/* Client Rects */}
                              <Col span={24}>
                                <ProForm.Item
                                  label={t('create.batch.clientRects')}
                                  labelAlign="left"
                                  name={['clientRects', 'mode']}
                                  style={{ marginBottom: 0 }}
                                >
                                  <Segmented
                                    options={[
                                      { label: t('create.batch.randomNoise'), value: 'random' },
                                      { label: t('create.options.real'), value: 'real' }
                                    ]}
                                    className={styles.segmentedContainer}
                                  />
                                </ProForm.Item>
                              </Col>

                              {/* CPU */}
                              <Col span={24}>
                                <ProForm.Item
                                  label={t('create.batch.cpu')}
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
                                          form.setFieldsValue({ cpu: { mode: 'custom', value: 4 } })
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
                                          options={[
                                            { label: `4${t('create.batch.core')}`, value: 4 },
                                            { label: `8${t('create.batch.core')}`, value: 8 },
                                            { label: `10${t('create.batch.core')}`, value: 10 },
                                            { label: `12${t('create.batch.core')}`, value: 12 },
                                            { label: `16${t('create.batch.core')}`, value: 16 },
                                            { label: `20${t('create.batch.core')}`, value: 20 },
                                            { label: `24${t('create.batch.core')}`, value: 24 },
                                            { label: `32${t('create.batch.core')}`, value: 32 }
                                          ]}
                                          style={{ width: '25rem', height: '2.5rem' }}
                                        />
                                      </div>
                                    )
                                  }
                                </Form.Item>
                              </Col>

                              {/* RAM */}
                              <Col span={24}>
                                <ProForm.Item
                                  label={t('create.batch.ram')}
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
                                          form.setFieldsValue({ ram: { mode: 'custom', value: 4 } })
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
                                          options={[
                                            { label: '4GB', value: 4 },
                                            { label: '8GB', value: 8 },
                                            { label: '16GB', value: 16 },
                                            { label: '32GB', value: 32 },
                                            { label: '64GB', value: 64 }
                                          ]}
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
                                  label={t('create.batch.deviceName')}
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
                                        const currentValue = form.getFieldValue([
                                          'deviceName',
                                          'value'
                                        ])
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

                                {/* 自定义输入框，只在选择"自定义"时显示 */}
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
                                          src={refreshIcon}
                                          onClick={() => handleRandomize('deviceName')}
                                          alt={t('create.batch.refresh')}
                                          style={{
                                            cursor: 'pointer',
                                            width: '1.5rem',
                                            height: '1.5rem',
                                            marginTop: '-1.25rem'
                                          }}
                                        />
                                      </div>
                                    )
                                  }
                                </Form.Item>
                              </Col>

                              {/* MAC地址 */}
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
                                        const currentValue = form.getFieldValue([
                                          'macAddress',
                                          'value'
                                        ])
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
                                          src={refreshIcon}
                                          onClick={handleRandomizeMacAddress}
                                          alt={t('create.batch.refresh')}
                                          style={{
                                            cursor: 'pointer',
                                            width: '1.5rem',
                                            height: '1.5rem',
                                            marginTop: '-1.25rem'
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
                                  label={t('create.batch.portScanProtection')}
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
                                      <div
                                        style={{
                                          marginLeft: labelWidth,
                                          marginTop: 10
                                        }}
                                      >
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
                                  label={t('create.batch.bluetooth')}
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
                                  label={t('create.batch.battery')}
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
                                  label={t('create.batch.hardwareAcceleration')}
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
                                  label={t('create.batch.disableTLS')}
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
                                          marginTop: '0.9375rem',
                                          height: '2.8125rem',
                                          marginBottom: '-0.625rem'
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
                                  label={t('create.batch.disableSandbox')}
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
                        extra: genExtra('3'),
                        styles: {
                          header: {
                            borderRadius: 10,
                            background: 'var(--Basic_light-2, #EDF1F7)',
                            marginBottom: 16
                          }
                        }
                      },
                      {
                        key: '7',
                        label: t('create.batch.preferences'),
                        children: (
                          <div
                            style={{
                              paddingLeft: (20 / 1920) * windowWidth
                            }}
                          >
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

                              {/* 禁止加载图片 */}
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

                              {/* 启动浏览器时随机指纹 */}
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

                              {/* 同步Cookie */}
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

                              {/* 同步已保存的用户名密码 */}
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
                                  {/* 同步标签页 */}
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

                                  {/* 同步IndexedDB */}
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

                                  {/* 同步Local Storage */}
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

                                  {/* 同步书签 */}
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

                                  {/* 同步历史记录 */}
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

                                  {/* 同步扩展应用数据 */}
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
                        extra: genExtra('6'),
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
              )}
            </div>

            {/* 表单外的按钮区域 */}
            <div style={EDIT_PAGE_STYLES.footerButtonArea}>
              <div style={EDIT_PAGE_STYLES.footerButtonContainer}>
                <Button
                  onClick={() => {
                    navigate('/envs/list')
                  }}
                  style={EDIT_PAGE_STYLES.cancelButton}
                >
                  {t('create.batch.cancel')}
                </Button>
                <Button
                  onClick={() => form.submit()}
                  loading={loading}
                  style={EDIT_PAGE_STYLES.confirmButton}
                >
                  {t('create.batch.confirm')}
                </Button>
              </div>
            </div>
          </div>
        </PageContainer>
      </div>

      {!collapsed && (
        <div
          style={{
            position: 'relative',
            zIndex: 1000,
            top: -35, // 自行调整下移多少像素
            right: -20,
            width: (380 / 1920) * windowWidth,
            transition: 'all 0.3s',
            borderLeft: '1px solid #f0f0f0',
            background: '#FFF',
            padding: '0.5rem',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: collapsed ? 'center' : 'stretch',
            height: (890 / 1080) * windowHeight - 30,
            marginLeft: '0.3125rem'
          }}
        >
          <div
            style={{
              display: 'flex',
              padding: '0.5rem 0.75rem',
              alignItems: 'center',
              gap: '0.75rem',
              alignSelf: 'stretch'
            }}
          >
            <img
              src={collapsed ? arrowRightIcon : arrowRightIcon}
              alt={collapsed ? t('create.batch.expand') : t('create.batch.collapse')}
              style={{ width: '1.5rem', height: '1.5rem' }}
              onClick={() => setCollapsed(!collapsed)}
            />
            {!collapsed && (
              <div style={EDIT_PAGE_STYLES.sidebarTitle}>{t('create.batch.envInfo')}</div>
            )}

            {!collapsed && (
              <div style={EDIT_PAGE_STYLES.sidebarButtonContainer}>
                <Button onClick={refreshFingerprint} style={EDIT_PAGE_STYLES.sidebarRefreshButton}>
                  {t('create.batch.refreshFingerprint')}
                </Button>
              </div>
            )}
          </div>
          {!collapsed && <Divider style={{ margin: '0 0 0.625rem 0' }} />}
          {!collapsed && (
            <div
              style={{
                // marginTop: 0.75rem,
                flex: 1,
                overflow: 'auto',
                background: '#fff',
                borderRadius: '0.5rem',
                padding: '1rem'
                // boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              }}
              className="custom-scrollbar"
            >
              <div
                className="env-description-content"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  alignItems: 'center' // 内容整体居中
                }}
              >
                {[
                  {
                    label: t('form.browser'),
                    value: capitalizeFirstLetter(formData.browser) || t('create.quick.notSet')
                  },
                  {
                    label: t('form.userAgent'),
                    value: formData.userAgent || t('create.quick.notSet')
                  },
                  { label: t('form.os'), value: formData.os || t('create.quick.notSet') },
                  {
                    label: t('form.timezone'),
                    value: formData.timezone?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('create.fingerprint.webrtc'),
                    value:
                      formData.webrtc === 'disable'
                        ? t('create.options.disable')
                        : t('create.options.enable')
                  },
                  {
                    label: t('form.geolocation'),
                    value:
                      formData.geolocation?.mode === 'ip'
                        ? t('create.fingerprint.basedOnIP')
                        : formData.geolocation?.mode === 'custom'
                          ? `${t('create.quick.longitude')}: ${formData.geolocation?.value?.lng}, ${t('create.quick.latitude')}: ${formData.geolocation?.value?.lat}`
                          : t('create.fingerprint.disable')
                  },
                  {
                    label: t('form.language'),
                    value:
                      formData.language?.mode === 'ip'
                        ? t('create.fingerprint.basedOnIP')
                        : formData.language?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('form.resolution'),
                    value:
                      formData.resolution?.mode === 'random'
                        ? t('create.options.random')
                        : formData.resolution?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('form.fonts'),
                    value:
                      formData.fonts?.mode === 'default'
                        ? t('create.options.default')
                        : formData.fonts?.value || '' || t('create.quick.notSet')
                  },
                  {
                    label: t('create.batch.canvas'),
                    value:
                      formData.canvas?.mode === 'random'
                        ? t('create.options.random')
                        : t('create.options.real')
                  },
                  {
                    label: t('create.batch.webgl'),
                    value:
                      formData.webgl?.mode === 'real'
                        ? t('create.options.real')
                        : `${formData.webgl?.value?.glVendor || ''} - ${formData.webgl?.value?.glRender || ''}`
                  },
                  {
                    label: t('create.batch.cpu'),
                    value:
                      formData.cpu?.mode === 'real'
                        ? t('create.options.real')
                        : `${formData.cpu?.value || ''}${t('create.batch.core')}`
                  },
                  {
                    label: t('create.batch.ram'),
                    value:
                      formData.ram?.mode === 'real'
                        ? t('create.options.real')
                        : `${formData.ram?.value || ''}GB`
                  },
                  {
                    label: t('create.batch.deviceName'),
                    value:
                      formData.deviceName?.mode === 'real'
                        ? t('create.options.real')
                        : formData.deviceName?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('create.batch.macAddress'),
                    value:
                      formData.macAddress?.mode === 'real'
                        ? t('create.options.real')
                        : formData.macAddress?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('create.batch.portScanProtection'),
                    value:
                      formData.portScanProtection?.mode === 'enable'
                        ? t('create.batch.enabled')
                        : t('create.batch.disabledText')
                  },
                  {
                    label: t('create.batch.bluetooth'),
                    value:
                      formData.bluetooth?.mode === 'real'
                        ? t('create.options.real')
                        : t('create.options.privacy')
                  },
                  {
                    label: t('create.batch.battery'),
                    value:
                      formData.battery?.mode === 'real'
                        ? t('create.options.real')
                        : t('create.options.privacy')
                  },
                  {
                    label: t('create.batch.hardwareAcceleration'),
                    value:
                      formData.hardwareAcceleration?.mode === 'enable'
                        ? t('create.batch.enabled')
                        : t('create.batch.disabledText')
                  },
                  {
                    label: t('create.batch.tlsFingerprint'),
                    value:
                      formData.disableTLS?.mode === 'enable'
                        ? t('create.batch.enabled')
                        : t('create.batch.disabledText')
                  },
                  {
                    label: t('create.batch.sandbox'),
                    value:
                      formData.disableSandbox?.mode === 'enable'
                        ? t('create.batch.enabled')
                        : t('create.batch.disabledText')
                  }
                ].map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      width: '100%',
                      maxWidth: '37.5rem',
                      justifyContent: 'space-between',
                      padding: '0.5rem 1rem',
                      background: 'var(--Basic_light-1)',
                      borderRadius: '0.375rem'
                    }}
                  >
                    <span style={{ fontWeight: 500, flexShrink: 0 }}>{item.label}</span>
                    <Tooltip title={String(item.value)} placement="topRight">
                      <span
                        style={{
                          marginLeft: '2.5rem',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          minWidth: 0
                        }}
                      >
                        {item.value}
                      </span>
                    </Tooltip>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 平台选择弹窗 */}
      <Modal
        title={t('create.batch.selectCookiePlatform')}
        open={platformSelectModalVisible}
        onOk={handlePlatformConfirm}
        onCancel={() => {
          setPlatformSelectModalVisible(false)
          setPendingHeaderString('')
          setSelectedPlatform('openai')
          setCustomDomain('')
        }}
        okText={t('create.batch.ok')}
        cancelText={t('create.batch.cancel')}
        width={500}
      >
        <div style={{ padding: '1rem 0' }}>
          <p style={{ marginBottom: 16, color: 'var(--app-text-muted)' }}>
            {t('create.batch.headerStringDetected')}
          </p>
          <Select
            value={selectedPlatform}
            onChange={(value) => setSelectedPlatform(value)}
            style={{ width: '100%' }}
            size="large"
            placeholder={t('create.batch.platformPlaceholder')}
            showSearch
            optionFilterProp="label"
            options={[
              { value: 'openai', label: 'OpenAI (.openai.com)' },
              { value: 'chatgpt', label: 'ChatGPT (.chatgpt.com)' },
              { value: 'claude', label: 'Claude (.claude.ai)' },
              { value: 'google', label: 'Google (.google.com)' },
              { value: 'bing', label: 'Bing (.bing.com)' },
              { value: 'github', label: 'GitHub (.github.com)' },
              { value: 'twitter', label: 'Twitter (.twitter.com)' },
              { value: 'x', label: 'X (.x.com)' },
              { value: 'facebook', label: 'Facebook (.facebook.com)' },
              { value: 'instagram', label: 'Instagram (.instagram.com)' },
              { value: 'linkedin', label: 'LinkedIn (.linkedin.com)' },
              { value: 'reddit', label: 'Reddit (.reddit.com)' },
              { value: 'youtube', label: 'YouTube (.youtube.com)' },
              { value: 'tiktok', label: 'TikTok (.tiktok.com)' },
              { value: 'amazon', label: 'Amazon (.amazon.com)' },
              { value: 'netflix', label: 'Netflix (.netflix.com)' },
              { value: 'baidu', label: '百度 (.baidu.com)' },
              { value: 'bilibili', label: '哔哩哔哩 (.bilibili.com)' },
              { value: 'douyin', label: '抖音 (.douyin.com)' },
              { value: 'juejin', label: '掘金 (.juejin.cn)' },
              { value: 'kuaishou', label: '快手 (.kuaishou.com)' },
              { value: 'meituan', label: '美团 (.meituan.com)' },
              { value: 'other', label: '其他/自定义domain' }
            ]}
          />
          {selectedPlatform === 'other' && (
            <div style={{ marginTop: 16 }}>
              <Input
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                placeholder={t('create.batch.customDomainPlaceholder')}
                size="large"
                style={{ width: '100%' }}
              />
              <p style={{ marginTop: 8, fontSize: 12, color: 'var(--app-text-muted)' }}>
                {t('create.batch.customDomainTip')}
              </p>
            </div>
          )}
          <p style={{ marginTop: 16, fontSize: 12, color: 'var(--app-text-muted)' }}>
            {t('create.batch.platformTip')}
          </p>
        </div>
      </Modal>

      {/* 合并Cookie弹窗 */}
      <Modal
        title={t('modal.updateForm.mergeCookieTitle')}
        open={mergeCookieModalVisible}
        onOk={handleMergeCookie}
        onCancel={() => {
          setMergeCookieModalVisible(false)
          setNewCookieValue('')
        }}
        okText={t('modal.updateForm.merge')}
        cancelText={t('create.batch.cancel')}
        width={600}
      >
        <div style={{ marginBottom: 8 }}>
          <p style={{ marginBottom: 8, color: 'var(--app-text-muted)' }}>
            {t('modal.updateForm.mergeCookieDesc')}
          </p>
          <TextArea
            value={newCookieValue}
            onChange={(e) => setNewCookieValue(e.target.value)}
            onPaste={handleMergeCookiePaste}
            placeholder={t('modal.updateForm.mergeCookiePlaceholder')}
            rows={8}
            style={{ width: '100%' }}
          />
          <p style={{ marginTop: 8, fontSize: 12, color: 'var(--app-text-muted)' }}>
            {t('modal.updateForm.mergeCookieTips')}
          </p>
        </div>
      </Modal>
    </div>
  )
}
export default EditBrowser
