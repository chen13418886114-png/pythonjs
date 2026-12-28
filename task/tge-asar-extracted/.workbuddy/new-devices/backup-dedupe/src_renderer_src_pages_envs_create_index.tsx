/* eslint-disable react/prop-types */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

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
  Switch,
  Tabs,
  Tooltip,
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

import useWindowSize from '@renderer/hooks/useWindowSize'
import { useUnsavedChangesStore } from '@renderer/stores/unsavedChanges'
import { createEnv } from '@renderer/service/envs/api'
import { createGroup, getGroupsData } from '@renderer/service/groups/api'
import {
  getProxy,
  getProxyGroups,
  getProxyList,
  updateProxy,
  getCheckerOptions
} from '@renderer/service/proxy/api'
import { recordEnvironmentCreate } from '@renderer/service/team/api'

import { getCoreVersions } from '@renderer/service/api'
import { languages, timezones } from '../constants'
import { ANDROID_VERSION_OPTIONS, IOS_VERSION_OPTIONS } from '../versionOptions'
import { cipherTls, deviceAndroid_iOS_v2 } from '../constants-heavy'
import {
  CookieLike,
  EnvTemplateSettings,
  FormData,
  GlobalSettingsCache,
  GlobalSettingsWithTemplate,
  GroupItem,
  GroupOptionSource,
  ProxyResult,
  StoredValue,
  SubmitData
} from '../types'
import {
  generateRandomDeviceNameForOS,
  generateRandomUserAgent,
  getCreateDeviceByOS,
  getGPUInfo,
  getRandomMobileDeviceForOS,
  getRandomDeviceByOS,
  getRandomResolutionForOS,
  getResolutionOptionsForOS,
  getReasonableHardwareProfile,
  randomFonts,
  buildProxyConfig,
  extractApiProxyForSubmit
} from '../utils'
import BatchCreateBrowser from './BatchCreateBrowser'
import BatchImportBrowser from './BatchImportBrowser'
import { renderBrowserLabel, renderOSOption } from './components'
import styles from './index.module.css'
import { CREATE_PAGE_STYLES } from '../styles'
import { useInitialState } from '@renderer/stores/initialState'
import { usePlanAccess } from '@renderer/components/Context/PlanAccessContext'
import { useDailyLimitPrompt } from '@renderer/components/UpgradePrompt'
import checkCircleOkIcon from '@renderer/assets/icon/check-circle-ok.svg'
import checkCircleCloseIcon from '@renderer/assets/icon/check-circle-close.svg'
import checkCircleErrorIcon from '@renderer/assets/icon/check-circle-error.svg'
import checkCircleLoadingIcon from '@renderer/assets/icon/CheckLoading.svg'
import exclamationCircleIcon from '@renderer/assets/icon/exclamation-circle.svg'
import vectorIcon from '@renderer/assets/icon/Vector.svg'
import eyeClosedIcon from '@renderer/assets/icon/EyeClosed.svg'
import refreshIcon from '@renderer/assets/icon/Refresh.svg'
import arrowRightIcon from '@renderer/assets/icon/ArrowRight.svg'
import rulerCrossPenOpenIcon from '@renderer/assets/icon/RulerCrossPenOpen.svg'
import rulerCrossPenOpenActiveIcon from '@renderer/assets/icon/RulerCrossPenOpen-Active.svg'
import starIcon from '@renderer/assets/icon/Star.svg'
import starActiveIcon from '@renderer/assets/icon/Star-Active.svg'
import importsIcon from '@renderer/assets/icon/Imports.svg'
import importsActiveIcon from '@renderer/assets/icon/Imports-Active.svg'
import copyIcon from '@renderer/assets/icon/Copy.svg'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { API } from '@renderer/service/typings'
import { CreateEnvsDto } from '@renderer/service/types/api.types'
import useSimpleMessage from '@renderer/hooks/useSimpleMessage'
import { useAntdMessage } from '@renderer/hooks/useAntdMessage'
import { useTranslation } from 'react-i18next'
import { buildProxyAddress, trimProxyParts } from '@renderer/utils/proxyAddress'
import { copyToClipboard } from '@renderer/utils/clipboard'
import { uploadEnvCountForPrivateDeployment } from '@renderer/utils/envCount'
import { isPrivateDeployment } from '@renderer/utils/deploymentConfig'
import { getGlobalSettings } from '@renderer/service/setting'
import { PLATFORM_ICONS, PLATFORM_OPTIONS } from '@renderer/assets/icon/platforms'
import { captureError, addBreadcrumb } from '@renderer/utils/sentry'

interface CreateBrowserProps {
  onFormDataChange?: (data: FormData) => void
  refreshTrigger?: number // 用于触发刷新指纹
}

// 类型定义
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

const CreateBrowser: React.FC<CreateBrowserProps> = ({ onFormDataChange, refreshTrigger }) => {
  const { t, i18n } = useTranslation('envs')
  const navigate = useNavigate()
  const planAccess = usePlanAccess()
  const { showDailyLimitPrompt, showEnvLimitPrompt } = useDailyLimitPrompt()
  const { showSuccess, showError, showWarning } = useSimpleMessage()
  const message = useAntdMessage()
  const { height: windowHeight, width: windowWidth } = useWindowSize()

  // Calculate label width based on language (English and Russian need more space)
  const isEn = i18n?.language?.toLowerCase().startsWith('en') === true
  const isRu = i18n?.language?.toLowerCase().startsWith('ru') === true
  const labelBaseWidth = isRu ? 240 : isEn ? 200 : 150
  const labelWidth = (labelBaseWidth / 1920) * windowWidth
  const [loading, setLoading] = useState(false)
  const createSubmitRequestedRef = useRef(false)
  const createSubmitInFlightRef = useRef(false)
  const [proxyLoading, setProxyLoading] = useState(false)
  const [proxyResult, setProxyResult] = useState<ProxyResult | null>(null)
  const [apiProxyLoading, setApiProxyLoading] = useState(false)
  const [apiProxyPreview, setApiProxyPreview] = useState<string | null>(null)
  const [proxyList, setProxyList] = useState<API.ProxyListItem[]>([])
  const [proxyInputType, setProxyInputType] = useState<'new' | 'existing' | 'api'>('new')
  const [form] = Form.useForm()
  const [groups, setGroups] = useState<GroupItem[]>([])
  const currentUser = useInitialState((state) => state.currentUser)
  const setInitialState = useInitialState((state) => state.setInitialState)
  const refresh = useInitialState((state) => state.refresh)
  const [proxyPage, setProxyPage] = useState(1)
  const [proxyPageSize, setProxyPageSize] = useState(10)
  const [proxyTotal, setProxyTotal] = useState(0)
  const [proxyGroupId, setProxyGroupId] = useState<string | undefined>(undefined)
  const [proxyGroups, setProxyGroups] = useState<{ label: string; value: string }[]>([])
  const loadProxyListRef = useRef<AbortController | null>(null)
  const [batchChecking, setBatchChecking] = useState(false)
  const [proxyDropdownOpen, setProxyDropdownOpen] = useState<boolean | undefined>(undefined)
  const [mergeCookieModalVisible, setMergeCookieModalVisible] = useState(false)
  const [newCookieValue, setNewCookieValue] = useState('')
  const [platformSelectModalVisible, setPlatformSelectModalVisible] = useState(false)
  const [pendingHeaderString, setPendingHeaderString] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState<string>('openai')
  const [customDomain, setCustomDomain] = useState<string>('')
  const [cookieInputSource, setCookieInputSource] = useState<'main' | 'merge'>('main')

  const proxyHostValue = Form.useWatch<string | undefined>('proxyHost', form)
  const proxyPortValue = Form.useWatch<string | number | undefined>('proxyPort', form)
  const proxyUsernameValue = Form.useWatch<string | undefined>('proxyUsername', form)
  const proxyPasswordValue = Form.useWatch<string | undefined>('proxyPassword', form)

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
            reject(new Error(t('create.batch.parseFailed')))
          }
        }
        img.onerror = () => reject(new Error(t('create.batch.parseFailed')))
        img.src = e.target?.result as string
      }
      reader.onerror = () => reject(new Error(t('create.batch.parseFailed')))
      reader.readAsDataURL(file)
    })
  }

  const randomDevice = getRandomDeviceByOS('Windows') // 默认使用Windows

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

  const [ipCheckerDefault, setIpCheckerDefault] = useState<string>('https://iprust.io/ip.json')
  const [checkerOptions, setCheckerOptions] = useState<{ value: string; label: string }[]>([])

  useEffect(() => {
    getCheckerOptions().then(setCheckerOptions)
  }, [])

  useEffect(() => {
    const initIPChecker = async (): Promise<void> => {
      const fallback = 'https://iprust.io/ip.json'
      let next = fallback

      if (window.api && typeof window.api.get === 'function') {
        try {
          const cacheKey = `globalSettings_${currentUser?.currentTeamId}`
          const res = await window.api.get(cacheKey)
          const data = (res as StoredValue<GlobalSettingsCache>).data
          const list = Array.isArray(data?.ipCheckList) ? data.ipCheckList : undefined
          if (Array.isArray(list) && typeof list[0] === 'string' && list[0]) {
            next = list[0]
          }
        } catch {
          /* empty */
        }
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

  // 默认 cpu/ram 取**同一台**真实设备的配对配置（此前两者各自从选项池独立随机，会产出 4 核 64G 这类市面不存在的组合）
  const defaultHardwareProfile = getReasonableHardwareProfile('Windows')

  // 初始表单数据
  const initialFormData: FormData = {
    browserName: '',
    os: 'Windows',
    browser: 'chrome',
    platformVersion: '15.0.0',
    kernel: '135',
    userAgent: generateRandomUserAgent('135', 'Windows'),
    mobileDevice: undefined,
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
    IPChecker: ipCheckerDefault,
    proxyHost: '',
    proxyUsername: '',
    proxyPassword: '',
    proxyPort: 0,
    proxyTimezone: '',
    groupId: '',
    startPage: {
      mode: 'last',
      value: []
    },
    otherConfig: {
      openConfigPage: true,
      checkPage: true,
      extensionTab: false
    },
    accountInfo: [],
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
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const hasAppliedEnvTemplateRef = useRef(false)

  const commonLabelCol = { style: { width: 260, whiteSpace: 'normal', wordBreak: 'break-word' } }
  const resolutionOptions = useMemo(
    () => getResolutionOptionsForOS(formData.os).map((res) => ({ label: res, value: res })),
    [formData.os]
  )

  useEffect(() => {
    onFormDataChange?.(formData)
  }, [formData, onFormDataChange])

  useEffect(() => {
    const loadEnvTemplate = async (): Promise<void> => {
      const cacheKey = `globalSettings_${currentUser?.currentTeamId}`
      let envTemplate: EnvTemplateSettings | undefined
      let browserStartPage: string[] | undefined

      try {
        const cached = (await window.api.get(cacheKey)) as StoredValue<GlobalSettingsWithTemplate>
        envTemplate = cached.data?.envTemplate
        browserStartPage = cached.data?.browserStartPage
      } catch (error) {
        console.error('Failed to read global settings cache for env template', error)
      }

      if (!envTemplate && browserStartPage === undefined) {
        try {
          const res = await getGlobalSettings()
          if (res.success) {
            const settings = res.data as GlobalSettingsWithTemplate | undefined
            envTemplate = settings?.envTemplate
            browserStartPage = settings?.browserStartPage
            await window.api.save(cacheKey, res.data)
          }
        } catch (error) {
          console.error('Failed to fetch global settings for env template', error)
        }
      }

      // 即使 envTemplate 为空，也要应用默认值
      const tmpl = envTemplate || {}

      const normalized = {
        disableImages: !!tmpl.disableImages,
        randomFingerprint: !!tmpl.randomFingerprint,
        syncCookies:
          tmpl.syncCookies !== undefined ? !!tmpl.syncCookies : initialFormData.syncCookies,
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
        // 高级配置
        ...(tmpl.webrtc ? { webrtc: tmpl.webrtc } : {}),
        ...(tmpl.timezone ? { timezone: { mode: tmpl.timezone, value: '' } } : {}),
        ...(tmpl.geolocation
          ? { geolocation: { mode: tmpl.geolocation, value: { lat: '', lng: '' } } }
          : {}),
        ...(tmpl.language ? { language: { mode: tmpl.language, value: '' } } : {}),
        ...(tmpl.uiLanguage ? { uiLanguage: { mode: tmpl.uiLanguage, value: '' } } : {}),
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

      // 应用 browserStartPage 设置
      let startPageConfig: { mode: string; value: string[] } | undefined
      if (browserStartPage !== undefined && Array.isArray(browserStartPage)) {
        if (browserStartPage.length === 0) {
          // 空数组表示"继续上次打开的网页"
          startPageConfig = { mode: 'last', value: [] }
        } else {
          // 有URL表示"打开指定网页"
          startPageConfig = { mode: 'custom', value: browserStartPage }
        }
      }

      const mergedForForm = {
        ...form.getFieldsValue(),
        ...normalized,
        ...(startPageConfig ? { startPage: startPageConfig } : {})
      }

      hasAppliedEnvTemplateRef.current = true
      // 只把简单 boolean/number 字段同步到 formData state，复杂的 { mode, value } 字段只设置到 form
      const complexKeys = new Set([
        'webrtc',
        'timezone',
        'geolocation',
        'language',
        'uiLanguage',
        'canvas',
        'audioContext',
        'speechVoices',
        'clientRects',
        'doNotTrack',
        'portScanProtection',
        'bluetooth',
        'battery',
        'hardwareAcceleration',
        'disableSandbox',
        'disableTLS',
        'cpu',
        'ram',
        'startPage'
      ])
      const simpleNormalized = Object.fromEntries(
        Object.entries(normalized).filter(([k]) => !complexKeys.has(k))
      )
      setFormData((prev) => ({ ...prev, ...simpleNormalized }))
      form.setFieldsValue(mergedForForm)
    }

    loadEnvTemplate()
  }, [currentUser?.currentTeamId, form, initialFormData.maxImageKB, initialFormData.syncCookies])

  useEffect(() => {
    const initIPChecker = async (): Promise<void> => {
      const fallback = 'https://iprust.io/ip.json'
      let next = fallback

      if (window.api && typeof window.api.get === 'function') {
        try {
          const cacheKey = `globalSettings_${currentUser?.currentTeamId}`
          const res = await window.api.get(cacheKey)
          const data = (res as StoredValue<GlobalSettingsCache>).data
          const list = Array.isArray(data?.ipCheckList) ? data.ipCheckList : undefined
          if (Array.isArray(list) && typeof list[0] === 'string' && list[0]) {
            next = list[0]
          }
        } catch {
          /* empty */
        }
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

  const testProxy = useCallback(async (): Promise<ProxyResult | null> => {
    // 使用表单当前值而不是 state，避免覆盖用户未保存的修改
    const currentValues = form.getFieldsValue(true) as FormData
    if (!currentValues.proxyHost || !currentValues.proxyPort) {
      return null
    }
    const IPChecker = form.getFieldValue('IPChecker')
    setProxyResult(null)
    setProxyLoading(true)
    const proxyData = {
      protocol: currentValues.proxyType,
      host: currentValues.proxyHost,
      port: currentValues.proxyPort,
      username: currentValues.proxyUsername,
      password: currentValues.proxyPassword,
      ipChecker: IPChecker,
      fetchUrl: currentValues.apiProxyUrl,
      fetchStrategy: currentValues.fetchStrategy
    }

    if (window.api && typeof window.api.check === 'function') {
      try {
        const result = await window.api.check(proxyData)
        if (result.success && result.data) {
          // showSuccess(`代理检测成功`);
          const newData: FormData = {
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
          // showError(`代理检测失败: ${result.message || ''}`);
          setProxyResult({
            success: false,
            message: result.message
          })
        }
        return result
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : t('create.unknown')
        showError(`Electron API错误: ${errorMessage}`)
        setProxyResult(null)
        return null
      } finally {
        setProxyLoading(false)
      }
    } else {
      showWarning(t('modal.proxyForm.electronOnly'))
      return null
    }
  }, [form, showError, showWarning, t])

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
      const data = Array.isArray((res as { data?: unknown }).data)
        ? ((res as { data?: unknown }).data as API.ProxyListItem[])
        : Array.isArray((res as { data?: { list?: unknown } }).data?.list)
          ? ((res as { data?: { list?: unknown } }).data?.list as unknown as API.ProxyListItem[])
          : []
      const nextTotal = (res as { total?: number }).total ?? data.length

      setProxyList(data)
      setProxyPage(page)
      setProxyTotal(nextTotal)
      if (pageSizeOverride) setProxyPageSize(pageSizeOverride)

      // ✅ 检查 formData 中的 proxyId 是否存在于列表
      let selectedProxy: API.ProxyListItem | null = null

      if (checkProxyId && formData?.proxyId) {
        const allList = [...data]

        const match = allList.find((p) => p.id === formData.proxyId)
        if (match) {
          selectedProxy = match
        } else {
          // ❗ 不存在则获取补充的 proxy 数据
          const proxy = await getProxy(formData.proxyId)
          if (proxy) {
            const newItem = proxy.data // ✅ 只取 data
            if (newItem) {
              setProxyList((prev: API.ProxyListItem[]) => {
                const alreadyExists = prev.some((p) => p.id === newItem.id)
                return alreadyExists ? prev : [...prev, newItem]
              })
              selectedProxy = newItem
            }
          }
        }

        // ✅ 自动填充表单字段
        if (selectedProxy) {
          const updated: Partial<FormData> = {
            proxyId: String(selectedProxy.id ?? ''),
            proxyHost: selectedProxy.host ?? '',
            proxyPort: selectedProxy.port ?? 0,
            proxyUsername: selectedProxy.username ?? '',
            proxyPassword: selectedProxy.password ?? '',
            proxyType: selectedProxy.protocol ?? 'direct', // 默认值保证为 string
            proxyTimezone: selectedProxy.timezone ?? '',
            IPChecker: selectedProxy.ipChecker ?? ipCheckerDefault
          }
          setFormData((prev: FormData) => ({ ...prev, ...updated }))
          form.setFieldsValue(updated)
        }
      }
    } catch {
      // 错误提示已在 request 层统一处理
    }
  }

  // ⚠️ 避免 proxyId 变化反复触发请求（首次加载一次）
  useEffect(() => {
    loadProxyList(1, true) // 一次性加载 + 检查 proxyId 是否缺失
    // Initial proxy selection is intentionally resolved only once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 加载代理分组列表
  useEffect(() => {
    const fetchGroups = async (): Promise<void> => {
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
    fetchGroups()
  }, [])

  // 分组变化时重新加载代理列表
  useEffect(() => {
    if (proxyInputType === 'existing') {
      setProxyList([])
      setProxyPage(1)
      setProxyTotal(0)
      loadProxyList(1, false)
    }
    // Group changes are the trigger; the loader reads the latest pagination state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [proxyGroupId, proxyInputType])

  const [versions, setVersions] = useState<CoreVersion[]>([])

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
  }, [form])

  const handleRandomize = (field: keyof FormData): void => {
    // 使用表单当前值而不是 state，避免覆盖用户未保存的修改
    const currentValues = form.getFieldsValue(true) as FormData
    const newData = { ...currentValues }
    switch (field) {
      case 'userAgent': {
        const version = newData.kernel
        const os_fp = newData.os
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
      case 'mobileDevice': {
        // 刷新移动设备选择
        const os_fp = newData.os
        if (os_fp === 'Android' || os_fp === 'iOS') {
          const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)
          if (randomDevice) {
            newData.mobileDevice = randomDevice
            newData.resolution = {
              mode: 'custom',
              value: randomDevice.resolution
            }
            // 同时更新 UA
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
      case 'timezone':
        newData.timezone = {
          mode: 'custom',
          value: timezones[Math.floor(Math.random() * timezones.length)]
        }
        newData.timezoneBaseIp = false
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
      userAgent: generateRandomUserAgent(
        currentValues.kernel,
        currentValues.os,
        currentValues.platformVersion,
        nextMobileDevice
      ),
      resolution: {
        mode: 'custom',
        value: getRandomResolutionForOS(currentValues.os, nextMobileDevice)
      },
      fonts: { mode: 'custom', value: randomFonts(newSeed, currentValues.os) },
      webgl: {
        mode: 'custom',
        value: {
          glVendor: newRandomDevice.glVendor,
          glRender: newRandomDevice.glRender
        }
      },
      webgpu:
        currentValues.webgpu?.mode === 'webgl'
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
      }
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
      let mobileDevice = currentValues.mobileDevice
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

  // 监听refreshTrigger变化来触发刷新指纹
  useEffect(() => {
    if (refreshTrigger && refreshTrigger > 0) {
      refreshFingerprint()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTrigger])

  const processFormData = (data: FormData): SubmitData => {
    const result: Partial<SubmitData> = {
      browserName: data.browserName,
      os: data.os,
      platformVersion: data.platformVersion,
      kernel: data.kernel,
      browser: data.browser,
      userAgent: data.userAgent,
      proxyType: data.proxyType,
      proxy: data.proxy,
      proxyId: data.proxyId,
      proxyHost: data.proxyHost,
      proxyUsername: data.proxyUsername,
      proxyPassword: data.proxyPassword,
      proxyPort: data.proxyPort,
      proxyTimezone: data.proxyTimezone,
      IPChecker: data.IPChecker,
      webrtc: data.webrtc,
      startupParams: data.startupParams,
      otherConfig: data.otherConfig,
      remark: data.remark,
      seed: data.seed,
      disableImages: data.disableImages,
      randomFingerprint: data.randomFingerprint,
      syncCookies: data.syncCookies,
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
      stopOnCountryChange: data.stopOnCountryChange,
      syncTabs: data.syncTabs,
      syncIndexedDb: data.syncIndexedDb,
      syncLocalStorage: data.syncLocalStorage,
      syncBookmark: data.syncBookmark,
      syncPasswords: data.syncPasswords,
      syncHistory: data.syncHistory,
      syncExtensions: data.syncExtensions,
      syncSessionStorage: data.syncSessionStorage
    }

    result.apiProxyProvider = data.apiProxyProvider
    result.apiProxyProtocol = data.apiProxyProtocol
    result.fetchStrategy = data.fetchStrategy
    result.apiProxyUrl = data.apiProxyUrl
    result.avoidUsedIp = data.avoidUsedIp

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
    result.accountInfo = Array.isArray(data.accountInfo)
      ? data.accountInfo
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

    // 处理MAC地址 - 传递自定义MAC地址字符串，空字符串表示使用真实MAC
    if (data.macAddress?.mode === 'custom') {
      result.macAddress = data.macAddress.value // 传递自定义MAC地址
    } else {
      result.macAddress = '' // 空字符串表示使用真实MAC地址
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

    // 提交用户输入的 Cookie 字段
    result.cookie = data.cookie

    // 移动设备名称（仅移动端系统时传递，用于回显）
    if (data.mobileDevice?.name) {
      result.mobileDeviceName = data.mobileDevice.name
    }

    return result as SubmitData
  }

  const updateEnvsUsed = (count = 1): void => {
    setInitialState((prevState) => {
      const currentUserState = prevState.currentUser
      const subscriptionInfo = currentUserState?.subscriptionInfo
      if (!currentUserState || !subscriptionInfo) return {}

      const prevUsed = subscriptionInfo.env?.used ?? 0
      const prevDailyCreateUsed = subscriptionInfo.dailyCreate.used ?? 0
      return {
        currentUser: {
          ...currentUserState,
          subscriptionInfo: {
            ...subscriptionInfo,
            env: {
              used: prevUsed + count,
              cloudused: subscriptionInfo.env?.cloudused ?? 0,
              limit: subscriptionInfo.env?.limit ?? 0
            },
            dailyCreate: {
              ...subscriptionInfo.dailyCreate,
              used: prevDailyCreateUsed + count
            }
          }
        }
      }
    })
  }

  // 修改handleCreate函数
  const syncEnvCountIfNeeded = useCallback(async () => {
    const teamId = currentUser?.currentTeamId
    if (!teamId) return
    await uploadEnvCountForPrivateDeployment(String(teamId))
  }, [currentUser?.currentTeamId])

  const resetCreateSubmitState = useCallback(() => {
    createSubmitRequestedRef.current = false
    createSubmitInFlightRef.current = false
    setLoading(false)
  }, [])

  const handleCreateFailed = useCallback(() => {
    if (!createSubmitInFlightRef.current) {
      createSubmitRequestedRef.current = false
      setLoading(false)
    }
  }, [])

  // API 模式下自动提取代理（提交前调用）
  const extractApiProxy = async (): Promise<boolean> => {
    setApiProxyLoading(true)
    try {
      return await extractApiProxyForSubmit({
        form,
        getCurrentProxyType: () => formData.proxyType,
        onSuccess: (preview) => {
          setFormData((prev: FormData) => ({
            ...prev,
            proxyType: form.getFieldValue('proxyType') as string,
            proxyHost: form.getFieldValue('proxyHost') as string,
            proxyPort: form.getFieldValue('proxyPort') as number,
            proxyUsername: form.getFieldValue('proxyUsername') as string,
            proxyPassword: form.getFieldValue('proxyPassword') as string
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

  const handleCreateSubmit = useCallback(() => {
    if (createSubmitRequestedRef.current || createSubmitInFlightRef.current) {
      return
    }

    createSubmitRequestedRef.current = true
    setLoading(true)
    form.submit()
  }, [form])

  const handleCreate = async (_values: FormData): Promise<void> => {
    if (createSubmitInFlightRef.current) {
      return
    }

    createSubmitRequestedRef.current = false
    createSubmitInFlightRef.current = true

    // 添加面包屑
    addBreadcrumb('Environment creation started', 'user-action', {
      browserName: _values.browserName,
      os: _values.os,
      proxyInputType
    })

    // 合并 values 和 formData，确保数据完整（values 优先，因为是表单最新提交的值）
    const mergedData = { ...formData, ..._values }

    try {
      // 检查每日创建限制
      if (!planAccess.canCreateEnvToday) {
        const used = planAccess.dailyCreateLimit - planAccess.dailyCreateRemaining
        showDailyLimitPrompt('create', used, planAccess.dailyCreateLimit)
        return
      }

      const limit = currentUser?.subscriptionInfo?.env?.limit ?? 0
      const used = currentUser?.subscriptionInfo?.env?.used ?? 0
      if (used >= limit) {
        showEnvLimitPrompt(used, limit)
        return
      }

      setLoading(true)

      // 处理表单数据 - 使用 mergedData 确保数据完整
      const processedData = processFormData(mergedData)

      // 从 processedData 中解构出 browserName，剩余属性放入 rest
      const {
        browserName,
        proxyId,
        groupId,
        remark,
        startPage,
        otherConfig,
        accountInfo,
        ...fingerprintData
      } = processedData

      const {
        proxyType,
        proxyHost,
        proxyPort,
        proxyPassword,
        proxyUsername,
        proxyTimezone,
        IPChecker
      } = processedData

      if (fingerprintData.seed === 0) {
        fingerprintData.seed = Math.floor(Math.random() * 10000)
      }

      // 调用 API 提交数据
      const payload: CreateEnvsDto = {
        browserName,
        startInfo: {
          startPage,
          otherConfig
        },
        fingerprint: fingerprintData,
        groupId: groupId ? String(groupId) : undefined,
        remark,
        accountInfo,
        cookie: processedData.cookie ?? null
      }

      // API 模式下，如果 host/port 为空，自动提取
      if (proxyInputType === 'api' && (!proxyHost || !proxyPort)) {
        const extracted = await extractApiProxy()
        if (!extracted) {
          setLoading(false)
          createSubmitInFlightRef.current = false
          return
        }
      }

      const shouldUseExistingProxy =
        proxyInputType === 'existing' && proxyId !== undefined && proxyId !== null && proxyId !== ''

      if (shouldUseExistingProxy) {
        payload.proxyId = proxyId != null ? proxyId : undefined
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

        const apiProvider = latestFormValues.apiProxyProvider ?? processedData.apiProxyProvider
        const apiFetchStrategy = latestFormValues.fetchStrategy ?? processedData.fetchStrategy
        const apiUrl = latestFormValues.apiProxyUrl ?? processedData.apiProxyUrl
        const apiAvoidUsedIp = latestFormValues.avoidUsedIp ?? processedData.avoidUsedIp
        const apiProtocol = latestFormValues.apiProxyProtocol ?? processedData.apiProxyProtocol

        const proxyConfig = buildProxyConfig({
          proxyInputType,
          proxyType: finalProxyType,
          primaryHost: finalProxyHost,
          primaryPort: finalProxyPort,
          primaryUsername: finalProxyUsername,
          primaryPassword: finalProxyPassword,
          primaryTimezone: finalProxyTimezone,
          ipChecker:
            finalIPChecker && finalIPChecker.length > 0 ? finalIPChecker : ipCheckerDefault,
          apiProxyProvider: apiProvider,
          apiProxyProtocol: apiProtocol,
          fetchStrategy: apiFetchStrategy,
          avoidUsedIp: apiAvoidUsedIp,
          apiProxyUrl: apiUrl
        })

        payload.proxy = proxyConfig
      }

      // 调用 createEnv
      await createEnv(payload)
      showSuccess(t('messages.createSuccess'))

      // 添加成功面包屑
      addBreadcrumb('Environment created successfully', 'success', {
        browserName: payload.browserName,
        os: fingerprintData.os
      })

      // await refresh();
      updateEnvsUsed(1)
      await refresh()
      await syncEnvCountIfNeeded()

      // 如果是私有化服务，记录创建环境
      try {
        const isPrivateDeploy = await isPrivateDeployment()

        if (isPrivateDeploy && currentUser?.teamInfo?.teamId) {
          await recordEnvironmentCreate(String(currentUser.teamInfo.teamId), 1)
        }
      } catch (error) {
        console.error(t('create.batch.recordPrivateEnvFailed'), error)
        // 不影响主流程，只记录错误
      }

      navigate(-1)
    } catch (error) {
      console.error(t('create.batch.createEnvFailed'), error)

      // 捕获错误到 Sentry
      captureError(error as Error, {
        action: 'create_environment',
        browserName: _values.browserName,
        os: _values.os,
        proxyInputType,
        userId: currentUser?.id?.toString(),
        teamId: currentUser?.currentTeamId?.toString()
      })

      showError(t('create.batch.batchCreateFailed'))
    } finally {
      resetCreateSubmitState()
    }
  }

  const handleFormChange = (changedValues: Partial<FormData>): void => {
    setFormData((prevData) => {
      const newData = {
        ...prevData,
        ...changedValues
      }
      return newData
    })
  }

  useEffect(() => {
    // 取消之前的请求
    if (loadProxyListRef.current) {
      loadProxyListRef.current.abort()
    }

    // 创建新的AbortController
    loadProxyListRef.current = new AbortController()

    // 延迟执行以避免快速连续变化
    const timeoutId = setTimeout(() => {
      if (!loadProxyListRef.current?.signal.aborted) {
        loadProxyList(1)
      }
    }, 300)

    return () => {
      clearTimeout(timeoutId)
      if (loadProxyListRef.current) {
        loadProxyListRef.current.abort()
      }
    }
    // OS changes are the only trigger; the loader uses current form state when invoked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.os])

  const fetchGroups = async (): Promise<void> => {
    try {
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
    } catch (error) {
      console.error(t('create.batch.fetchGroupsFailed'), error)
      showError(t('create.batch.addGroupFailed'))
    }
  }

  useEffect(() => {
    fetchGroups()
    // Group labels are initialized once with the current locale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const genExtra = (text: string): React.ReactNode => {
    console.log(text)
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
  const handleAddGroup = async (): Promise<void> => {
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
      console.error(t('create.batch.addGroupFailed'), error)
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
          label: `➕ 添加分组 "${searchText}"`,
          value: '__create__'
        }
      ]
    }
    return filtered
  }

  const parseCookieArray = (raw: string): CookieLike[] => {
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as CookieLike[]) : []
  }

  const handlePasteCookie = (
    pasted: string,
    platform?: string,
    customDomainValue?: string
  ): string => {
    try {
      // 1️⃣ JSON 格式
      if (pasted.trim().startsWith('[')) {
        const cookies = JSON.parse(pasted)
        const now = Date.now()
        // 默认过期时间：1年后的 Unix 时间戳（秒）
        const defaultExpires = Math.floor(now / 1000) + 365 * 24 * 60 * 60

        const converted = cookies.map((c) => {
          // 处理 domain：如果 hostOnly 为 false 且没有前导点，添加前导点
          let domain = c.domain || ''
          if (domain && !domain.startsWith('.') && c.hostOnly === false) {
            domain = '.' + domain
          }

          // 处理 expires：优先使用原值，没有则生成默认值
          let expires = c.expires ?? c.expiry
          if (expires === undefined || expires === null || expires === '') {
            expires = defaultExpires
          }

          // session 始终为 true（与 AdsPower 保持一致）
          const session = true

          // 处理 sameSite：统一转换为小写字符串
          let sameSite = 'lax' // 默认值
          if (c.sameSite !== undefined) {
            sameSite =
              typeof c.sameSite === 'string'
                ? c.sameSite.toLowerCase()
                : c.sameSite === 0
                  ? 'no_restriction'
                  : c.sameSite === 1
                    ? 'lax'
                    : c.sameSite === 2
                      ? 'strict'
                      : 'lax'
          } else if (c.samesite !== undefined) {
            sameSite =
              typeof c.samesite === 'string'
                ? c.samesite.toLowerCase()
                : c.samesite === 0
                  ? 'no_restriction'
                  : c.samesite === 1
                    ? 'lax'
                    : c.samesite === 2
                      ? 'strict'
                      : 'lax'
          } else if (c.same_site !== undefined) {
            sameSite = typeof c.same_site === 'string' ? c.same_site.toLowerCase() : 'lax'
          }

          // 新格式：只保留必要字段
          return {
            name: c.name || c.key || '',
            value: c.value ?? '',
            domain,
            path: c.path || '/',
            httpOnly: !!(c.http_only ?? c.httpOnly),
            secure: !!(c.secure ?? false),
            session,
            expires,
            sameSite
          }
        })
        return JSON.stringify(converted) // 压缩成一行
      }

      // 2️⃣ Header 格式 (oai-did=xxx; key=value; ...)
      if (pasted.includes('=') && pasted.includes(';')) {
        // 根据平台设置domain
        let domain = ''
        if (platform) {
          if (platform === 'other') {
            // 如果选择其他，使用自定义domain
            domain = customDomainValue || ''
          } else {
            const platformDomainMap: Record<string, string> = {
              openai: '.openai.com',
              chatgpt: '.chatgpt.com',
              claude: '.claude.ai',
              google: '.google.com',
              bing: '.bing.com',
              github: '.github.com',
              twitter: '.twitter.com',
              x: '.x.com',
              facebook: '.facebook.com',
              instagram: '.instagram.com',
              linkedin: '.linkedin.com',
              reddit: '.reddit.com',
              youtube: '.youtube.com',
              tiktok: '.tiktok.com',
              amazon: '.amazon.com',
              netflix: '.netflix.com',
              baidu: '.baidu.com',
              bilibili: '.bilibili.com',
              douyin: '.douyin.com',
              juejin: '.juejin.cn',
              kuaishou: '.kuaishou.com',
              meituan: '.meituan.com'
            }
            domain = platformDomainMap[platform] || ''
          }
        }

        const now = Math.floor(Date.now() / 1000)
        const defaultExpires = now + 365 * 24 * 60 * 60 // 1年后

        const cookies = pasted.split(';').map((item) => {
          const [name, ...rest] = item.trim().split('=')
          const value = rest.join('=')
          return {
            name,
            value,
            domain,
            path: '/',
            httpOnly: false,
            secure: false,
            session: false,
            expires: defaultExpires,
            sameSite: 'lax'
          }
        })
        return JSON.stringify(cookies)
      }

      return ''
    } catch (err) {
      console.warn(t('create.batch.parseFailed'), err)
      return ''
    }
  }

  // 检测是否为Header String格式
  const isHeaderStringFormat = (text: string): boolean => {
    return text.includes('=') && text.includes(';') && !text.trim().startsWith('[')
  }

  // （已移除未使用的合并粘贴处理函数）

  // 确认平台选择
  const handlePlatformConfirm = (): void => {
    const converted = handlePasteCookie(pendingHeaderString, selectedPlatform, customDomain)

    // 根据输入源将转换后的cookie填入对应位置
    if (cookieInputSource === 'main') {
      form.setFieldsValue({ cookie: converted })
      form.validateFields(['cookie']).catch(() => {
        /* ignore */
      })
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
        const cookies = parseCookieArray(value)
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
      console.error(t('modal.updateForm.mergeFailed'), err)
      message.error(t('modal.updateForm.mergeFailed'))
    }
  }

  return (
    <div style={{ height: windowHeight - 298, display: 'flex', flexDirection: 'column' }}>
      {/* 内容区域：表单 + 可滚动 */}

      <div
        style={{ flex: 1, minWidth: '50rem', overflow: 'auto', paddingRight: 4 }}
        className="custom-scrollbar"
      >
        <ProForm<FormData>
          form={form}
          onFinish={handleCreate}
          onFinishFailed={handleCreateFailed}
          layout="horizontal"
          labelCol={{ flex: `${labelWidth}px` }}
          wrapperCol={{ flex: 'auto' }}
          onValuesChange={handleFormChange}
          initialValues={initialFormData}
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
            style={{ padding: 0 }}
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
                    <ProFormText name="seed" hidden={true} />

                    <ProFormText
                      name="browserName"
                      label={t('create.batch.environmentName')}
                      labelAlign="left"
                      placeholder={t('form.namePlaceholder')}
                      rules={[{ transform: (v) => v?.trim() }]}
                      fieldProps={{
                        style: {
                          width: '25rem', // 400px
                          borderRadius: '0.5rem', // 8px
                          border: '1px solid var(--Basic_light-4, #C5CEE0)',
                          background: 'var(--Basic_light-0, #FFF)',
                          height: 38
                        },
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

                    <ProForm.Item
                      label={t('create.batch.os')}
                      labelAlign="left"
                      name="os"
                      style={{ minWidth: '36rem' }}
                    >
                      <Segmented
                        value={formData.os}
                        onChange={(osName) => {
                          // 如果点击的是当前已选中的 OS，不处理（让 Dropdown 处理版本切换）
                          if (osName === formData.os) return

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

                          // 处理移动设备选择
                          let selectedMobileDevice: typeof formData.mobileDevice = undefined
                          if (isMobile) {
                            // 切换到移动系统时，自动选择一个随机设备
                            selectedMobileDevice = getRandomMobileDeviceForOS(
                              osName,
                              defaultVersion
                            )
                          }

                          // 生成新的 UA
                          const newUA = generateRandomUserAgent(
                            formData.kernel,
                            osName,
                            defaultVersion,
                            selectedMobileDevice
                          )

                          // 切换系统时按新 OS 重算显卡/字体，避免残留上一个平台的值
                          // （否则会出现 macOS 环境带 Windows Direct3D 显卡、Windows 专有字体）
                          const osDevice = getCreateDeviceByOS(osName, selectedMobileDevice?.name)
                          const osGpuInfo = getGPUInfo(osDevice.glRender, osDevice.glVendor)

                          const newData = {
                            ...formData,
                            os: osName,
                            platformVersion: defaultVersion,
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
                                : formData.webgpu,
                            userAgent: newUA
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
                        marginBottom: formData.os === 'Android' || formData.os === 'iOS' ? 16 : 45
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.5rem',
                          width: '25rem'
                        }} // 8px
                      >
                        <div style={{ position: 'relative', width: '100%' }}>
                          <Form.Item name="userAgent" noStyle>
                            <TextArea
                              placeholder={t('create.batch.defaultOrCustom')}
                              spellCheck={false}
                              style={{
                                height: 76,
                                width: '100%',
                                color: 'var(--Basic_light-5, #8F9BB3)',
                                fontFamily: '"PingFang SC"',
                                fontSize: '0.875rem', // 14px
                                fontStyle: 'normal',
                                fontWeight: 400,
                                lineHeight: '1.375rem' // 22px
                              }}
                            />
                          </Form.Item>
                          <span
                            onClick={() => handleRandomize('userAgent')}
                            style={{
                              position: 'absolute',
                              right: '-0.625rem', // -10px
                              bottom: '-1.5625rem', // -25px
                              padding: '0.25rem 0.5rem', // 4px 8px
                              height: 'auto',
                              color: '#5050FA',
                              textAlign: 'right',
                              fontFamily: '"PingFang SC"',
                              fontSize: '0.875rem', // 14px
                              fontStyle: 'normal',
                              fontWeight: 400,
                              lineHeight: '1.375rem', // 22px
                              cursor: 'pointer',
                              userSelect: 'none'
                            }}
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

                    {/* <ProForm.Item
                      labelAlign='left'
                      label={t('create.options.endToEndEncryption')}
                      name='isEncrypt'
                      extra={
                        <span
                          style={{
                            color: 'var(--Basic_light-5, #8F9BB3)',
                            fontFamily: 'PingFang SC',
                            fontSize: 14,
                            fontWeight: 500,
                            lineHeight: '1.375rem', // 22px
                          }}
                        >
                          开启后，只有通过密钥授信的账号和设备可以解密和访问此环境
                        </span>
                      }
                    >
                      <Segmented
                        options={[
                          { label: t('create.batch.enable'), value: true },
                          { label: t('create.batch.disable'), value: false },
                        ]}
                        className={styles.segmentedContainer}
                      />
                    </ProForm.Item> */}

                    <ProForm.Item label={t('create.batch.group')} name="groupId" labelAlign="left">
                      <Select
                        showSearch
                        placeholder={t('create.batch.groupPlaceholder')}
                        style={{ width: '25rem', height: 40 }} // 400px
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
                label: t('create.batch.proxySettings'),
                children: (
                  <div
                    style={{
                      paddingLeft: (20 / 1920) * windowWidth
                    }}
                  >
                    <Row gutter={[0, 2]}>
                      <Col span={24}>
                        <Form.Item label={t('create.proxy')} labelAlign="left">
                          <Segmented
                            options={[
                              { label: t('create.newProxy'), value: 'new' },
                              {
                                label: t('create.batch.apiProxy', { defaultValue: 'API 提取' }),
                                value: 'api'
                              },
                              { label: t('create.selectExistingProxy'), value: 'existing' }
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
                              } else if (!(proxyInputType === 'api' && nextType !== 'api')) {
                                const updatedFields = {
                                  proxyType: 'direct',
                                  proxyHost: '',
                                  proxyPort: 0,
                                  proxyUsername: '',
                                  proxyPassword: ''
                                }

                                form.setFieldsValue(updatedFields)
                                setFormData((prev: FormData) => ({ ...prev, ...updatedFields }))
                              }

                              if (nextType === 'api') {
                                const currentProvider = form.getFieldValue('apiProxyProvider')
                                const currentProtocol = form.getFieldValue('apiProxyProtocol')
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
                                    ...(apiDefaults as Partial<FormData>)
                                  }))
                                }
                              }

                              setProxyInputType(nextType)
                            }}
                            className={styles.segmentedContainer}
                          />
                        </Form.Item>
                      </Col>
                      {proxyInputType === 'new' && (
                        <Col span={24}>
                          <ProFormSelect
                            name="proxyType"
                            label={t('create.batch.proxyType')}
                            labelAlign="left"
                            options={[
                              { label: t('create.batch.direct'), value: 'direct' },
                              { label: 'HTTP', value: 'http' },
                              { label: 'SOCKS5', value: 'socks5' }
                            ]}
                            placeholder={t('create.batch.selectProxyType')}
                            style={{ width: '25rem', height: 40 }}
                          />
                        </Col>
                      )}
                      {proxyInputType === 'existing' ? (
                        <Col span={24}>
                          {proxyGroups.length > 0 && (
                            <Form.Item
                              label={t('modal.proxy.groupFilter', { defaultValue: '分组筛选' })}
                              labelAlign="left"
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
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <ProFormSelect
                              name="proxyId"
                              label={t('create.batch.proxyAddress')}
                              labelAlign="left"
                              placeholder={t('create.batch.selectExistingProxyFromList')}
                              showSearch
                              formItemProps={{
                                style: { marginBottom: 0 },
                                extra: (
                                  <span
                                    style={{
                                      color: 'var(--Basic_light-5, #8F9BB3)',
                                      fontSize: 12
                                    }}
                                  >
                                    {t('create.existingProxyPurchaseHint')}
                                  </span>
                                )
                              }}
                              fieldProps={{
                                style: { width: 400, height: 40 },
                                optionLabelProp: 'title',
                                open: batchChecking ? true : proxyDropdownOpen,
                                onDropdownVisibleChange: (v: boolean) => {
                                  if (!batchChecking) setProxyDropdownOpen(v)
                                },
                                dropdownRender: (menu) => {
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
                                },
                                filterOption: (input, option) => {
                                  const item = (
                                    option as {
                                      item?: API.ProxyListItem
                                    }
                                  )?.item
                                  const text =
                                    `${item?.protocol}://${item?.host}:${item?.port} ${item?.realIp ?? item?.host ?? ''} - ${item?.username ?? ''}`.toLowerCase()
                                  return text.includes(String(input).toLowerCase())
                                },
                                onChange: (
                                  id: string,
                                  option?:
                                    | { item?: API.ProxyListItem }
                                    | Array<{ item?: API.ProxyListItem }>
                                ) => {
                                  const opt = Array.isArray(option) ? option?.[0] : option
                                  const currentList = proxyList
                                  const sel =
                                    opt?.item ||
                                    currentList.find((p) => String(p.id ?? '') === String(id))
                                  if (!id || !sel) {
                                    const cleared = {
                                      proxyId: '',
                                      proxyHost: '',
                                      proxyPort: 0,
                                      proxyUsername: '',
                                      proxyPassword: '',
                                      proxyType: '',
                                      proxyTimezone: ''
                                    }
                                    setFormData((prev: FormData) => ({ ...prev, ...cleared }))
                                    form.setFieldsValue(cleared)
                                    return
                                  }
                                  const updated = {
                                    proxyId: String(sel.id ?? ''),
                                    proxyHost: sel.host ?? '',
                                    proxyPort: Number(sel.port ?? 0),
                                    proxyUsername: sel.username ?? '',
                                    proxyPassword: sel.password ?? '',
                                    proxyType: sel.protocol ?? '',
                                    proxyTimezone: sel.timezone ?? '',
                                    IPChecker:
                                      typeof sel.ipChecker === 'string' && sel.ipChecker
                                        ? sel.ipChecker
                                        : ipCheckerDefault
                                  }
                                  setFormData((prev: FormData) => ({ ...prev, ...updated }))
                                  form.setFieldsValue(updated)
                                }
                              }}
                              options={proxyList
                                .filter(
                                  (p) => p.protocol && ['http', 'socks5'].includes(p.protocol)
                                )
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
                                            {p.realIp ?? '-'} |{' '}
                                            {formatProxyLastChecked(p.lastCheckedTime)}
                                          </span>
                                        </div>
                                        {(isChecked || isChecking) && (
                                          <img
                                            src={iconSrc}
                                            alt=""
                                            className={isChecking ? 'spin' : undefined}
                                            style={{
                                              width: '1rem',
                                              height: '1rem',
                                              flexShrink: 0,
                                              cursor: 'pointer'
                                            }}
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
                                })}
                            />
                            <Tooltip
                              title={t('create.batch.copyTooltip', { value: proxyCopyPreview })}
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
                                  style={{ cursor: 'pointer', width: 20, height: 20 }}
                                  onClick={handleProxyCopy}
                                />
                              </span>
                            </Tooltip>
                            <Button
                              style={{ ...CREATE_PAGE_STYLES.primaryButton, flexShrink: 0 }}
                              onClick={handleTestProxyClick}
                              loading={proxyLoading}
                            >
                              {t('create.batch.checkProxy')}
                            </Button>
                          </div>

                          {proxyResult !== null && (
                            <div style={{ marginTop: 10, marginLeft: labelWidth }}>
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
                                      style={{
                                        width: '1rem',
                                        height: '1rem'
                                      }}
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
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                  >
                                    {proxyResult?.data?.timezone && (
                                      <span>
                                        {t('modal.proxyForm.timezone')}：{proxyResult.data.timezone}
                                      </span>
                                    )}
                                    {proxyResult?.data?.country && (
                                      <span>
                                        {t('modal.proxyForm.region')}：{proxyResult.data.country}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                  <img
                                    src={checkCircleCloseIcon}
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
                      ) : proxyInputType === 'api' ? (
                        <Col span={24}>
                          <Row gutter={[0, 8]}>
                            <Col span={24}>
                              <ProFormSelect
                                name="apiProxyProvider"
                                labelAlign="left"
                                label={t('create.batch.apiProvider', { defaultValue: '服务商' })}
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
                                label={t('create.batch.apiProtocol', { defaultValue: '代理协议' })}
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
                                  <span style={CREATE_PAGE_STYLES.formLabel}>
                                    {t('create.batch.apiUrl', { defaultValue: '提取链接' })}{' '}
                                    <span style={CREATE_PAGE_STYLES.requiredMark}>*</span>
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
                                  style: CREATE_PAGE_STYLES.formInput,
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
                                ...CREATE_PAGE_STYLES.buttonContainer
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
                                    let nextProxyType = formData.proxyType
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
                                      // 支持两种格式:
                                      // 1. host:port:username:password (第二段是纯数字端口)
                                      // 2. username:password:host:port (第四段是纯数字端口)
                                      const isHostPortFirst = /^\d+$/.test(parts[1])
                                      let host: string,
                                        port: string,
                                        username: string,
                                        password: string
                                      if (isHostPortFirst) {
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

                                    const apiProtocol = form.getFieldValue('apiProxyProtocol') as
                                      | string
                                      | undefined
                                    if (apiProtocol) {
                                      nextProxyType = apiProtocol
                                    }

                                    if (result) {
                                      const updated = {
                                        proxyType: nextProxyType,
                                        proxyHost: nextHost,
                                        proxyPort: nextPort,
                                        proxyUsername: nextUsername,
                                        proxyPassword: nextPassword
                                      }
                                      form.setFieldsValue(updated)
                                      setFormData((prev: FormData) => ({ ...prev, ...updated }))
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
                                {t('create.batch.apiTestFetch', { defaultValue: '测试提取' })}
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
                      ) : (
                        proxyInputType === 'new' &&
                        formData.proxyType !== 'direct' && (
                          <>
                            <Col span={24}>
                              <Row gutter={[0, 8]}>
                                <Col span={24}>
                                  <ProFormSelect
                                    name="IPChecker"
                                    labelAlign="left"
                                    label={t('create.batch.ipQueryChannel')}
                                    placeholder={t('modal.proxy.ipQueryPlaceholder')}
                                    fieldProps={{
                                      style: {
                                        ...CREATE_PAGE_STYLES.formInput
                                      }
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
                                        gap: '0.5rem'
                                      }}
                                    >
                                      {' '}
                                      {/* 8px */}
                                      <Space.Compact style={{ width: '25rem' }}>
                                        <Form.Item
                                          name="proxyHost"
                                          noStyle
                                          rules={[
                                            {
                                              required: formData.proxyType !== 'direct',
                                              message: t('create.batch.hostRequired')
                                            },
                                            { transform: (v) => v?.trim() }
                                          ]}
                                        >
                                          <Input
                                            style={{ width: '70%' }}
                                            className={styles.inputContainer}
                                            placeholder={t('create.batch.hostPlaceholder')}
                                            allowClear
                                            onChange={(e) => {
                                              const value = e.target.value
                                              const parts = trimProxyParts(value)

                                              if (parts.length >= 2) {
                                                const updated = {
                                                  proxyHost: parts[0],
                                                  proxyPort: Number(parts[1]) || 0,
                                                  proxyUsername: parts[2] || '',
                                                  proxyPassword: parts[3] || ''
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
                                                form.setFieldsValue({ proxyHost: value })
                                              }
                                            }}
                                            onBlur={(e) => {
                                              const trimmed = e.target.value.trim()
                                              if (trimmed !== e.target.value) {
                                                setFormData((prev) => ({
                                                  ...prev,
                                                  proxyHost: trimmed
                                                }))
                                                form.setFieldsValue({ proxyHost: trimmed })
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
                                            },
                                            { transform: (v) => v?.trim() }
                                          ]}
                                        >
                                          <Input
                                            style={{ width: '30%' }}
                                            placeholder={t('create.batch.portPlaceholderInput')}
                                            allowClear
                                            onBlur={(e) => {
                                              const trimmed = e.target.value.trim()
                                              if (trimmed !== e.target.value) {
                                                form.setFieldsValue({ proxyPort: trimmed })
                                              }
                                            }}
                                          />
                                        </Form.Item>
                                      </Space.Compact>
                                      <Tooltip
                                        title={t('create.batch.copyTooltip', {
                                          value: proxyCopyPreview
                                        })}
                                      >
                                        <span
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            height: 40
                                            // marginBottom: 20
                                          }}
                                        >
                                          <img
                                            src={copyIcon}
                                            style={{ cursor: 'pointer', width: 20, height: 20 }}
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
                                    label={t('create.batch.account')}
                                    placeholder={t('create.batch.usernamePlaceholderInput')}
                                    rules={[{ transform: (v) => v?.trim() }]}
                                    fieldProps={{
                                      style: CREATE_PAGE_STYLES.formInput,
                                      onBlur: (e) => {
                                        const trimmed = e.target.value.trim()
                                        if (trimmed !== e.target.value) {
                                          form.setFieldsValue({ proxyUsername: trimmed })
                                        }
                                      }
                                    }}
                                  />
                                </Col>
                                <Col span={24}>
                                  <ProFormText
                                    name="proxyPassword"
                                    labelAlign="left"
                                    label={t('create.batch.password')}
                                    placeholder={t('create.batch.passwordPlaceholderInput')}
                                    rules={[{ transform: (v) => v?.trim() }]}
                                    fieldProps={{
                                      style: CREATE_PAGE_STYLES.formInput,
                                      onBlur: (e) => {
                                        const trimmed = e.target.value.trim()
                                        if (trimmed !== e.target.value) {
                                          form.setFieldsValue({ proxyPassword: trimmed })
                                        }
                                      }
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
                                            style={{
                                              width: '1rem',
                                              height: '1rem'
                                            }}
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
                                  </Col>
                                )}
                              </Row>
                            </Col>
                          </>
                        )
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
                label: t('create.batch.account'),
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
                          height: 40,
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
                            background: '#fff',
                            border: '1px solid var(--Basic_light-3, #E4E9F2)',
                            borderRadius: '0.5rem', // 8px
                            padding: '1rem', // 16px
                            marginBottom: '1rem', // 16px
                            position: 'relative',
                            width: `calc(${labelWidth}px + 27rem)`
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              marginBottom: '0.75rem', // 12px
                              paddingBottom: '0.5rem', // 8px
                              borderBottom: '1px solid var(--Basic_light-2, #EDF1F7)'
                            }}
                          >
                            <span
                              style={{
                                fontWeight: 600,
                                color: 'var(--Basic_light-6, #2E3A59)',
                                fontSize: '0.875rem' // 14px
                              }}
                            >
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
                          style: CREATE_PAGE_STYLES.formInput
                        }}
                        hidden={true}
                      />

                      <ProFormSelect
                        name={['platform']}
                        labelAlign="left"
                        labelCol={{ style: { width: labelWidth } }}
                        wrapperCol={{
                          style: { width: `calc(100% - ${labelWidth}px)` }
                        }}
                        options={PLATFORM_OPTIONS}
                        fieldProps={{
                          placeholder: t('create.batch.platformPlaceholder'),
                          style: { height: 40, width: '25rem' },
                          showSearch: true,
                          filterOption: (input, option) =>
                            (option?.label as string)?.toLowerCase().includes(input.toLowerCase()),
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
                        rules={[{ required: true, message: t('create.batch.platformRequired') }]}
                        required={false}
                        colon={false}
                        label={
                          <>
                            {t('create.batch.platform')}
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
                              wrapperCol={{ style: { width: `calc(100% - ${labelWidth}px)` } }}
                              placeholder={t('create.batch.platformCustomUrlPlaceholder')}
                              fieldProps={{
                                style: CREATE_PAGE_STYLES.formInput,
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
                          style: { width: `calc(100% - ${labelWidth}px)` }
                        }}
                        placeholder={t('create.batch.accountPlaceholder')}
                        fieldProps={{
                          style: CREATE_PAGE_STYLES.formInput,
                          onBlur: (e) => {
                            const trimmed = e.target.value.trim()
                            if (trimmed !== e.target.value) {
                              form.setFieldsValue({ account: trimmed })
                            }
                          }
                        }}
                        rules={[
                          { required: true, message: t('create.batch.accountRequired') },
                          { min: 3, message: t('create.batch.accountMinLength') },
                          { transform: (v) => v?.trim() }
                        ]}
                        required={false}
                        colon={false}
                        label={
                          <>
                            {t('create.batch.account')}
                            <span style={{ color: '#ff4d4f', marginLeft: 4 }}>*</span>
                          </>
                        }
                      />

                      <ProFormText.Password
                        name={['password']}
                        labelAlign="left"
                        labelCol={{ style: { width: labelWidth } }}
                        wrapperCol={{
                          style: { width: `calc(100% - ${labelWidth}px)` }
                        }}
                        placeholder={t('create.batch.password')}
                        fieldProps={{
                          style: CREATE_PAGE_STYLES.formInput,
                          iconRender: (visible: boolean) => (
                            <div
                              style={{
                                width: 45,
                                height: 56,
                                display: 'flex',
                                alignItems: 'center'
                              }}
                            >
                              <img
                                alt="logo"
                                src={visible ? vectorIcon : eyeClosedIcon}
                                style={{
                                  width: 24,
                                  height: 24,
                                  marginLeft: 12,
                                  marginRight: 10
                                }}
                              />
                            </div>
                          )
                        }}
                        rules={[
                          { required: true, message: t('create.batch.passwordRequired') },
                          { min: 6, message: t('create.batch.passwordMinLength', { min: 6 }) }
                        ]}
                        required={false}
                        colon={false}
                        label={
                          <>
                            {t('create.batch.password')}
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
                          style: { width: `calc(100% - ${labelWidth}px)` }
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
                                <div
                                  style={{
                                    width: 45,
                                    height: 56,
                                    display: 'flex',
                                    alignItems: 'center'
                                  }}
                                >
                                  <img
                                    alt="logo"
                                    src={visible ? vectorIcon : eyeClosedIcon}
                                    style={{
                                      width: 24,
                                      height: 24,
                                      marginLeft: 12,
                                      marginRight: 10
                                    }}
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
                                console.error(t('create.batch.qrCodeParseError'), error)
                              }
                              return false // 阻止实际上传
                            }}
                          >
                            <Button style={{ height: 40 }}>{t('create.batch.uploadQRCode')}</Button>
                          </Upload>
                        </Space.Compact>
                      </ProForm.Item>

                      <ProForm.Item
                        label={t('create.batch.passwordProtection')}
                        name={['security']}
                        labelAlign="left"
                        labelCol={{ style: { width: labelWidth } }}
                        wrapperCol={{
                          style: { width: `calc(100% - ${labelWidth}px)` }
                        }}
                      >
                        <Segmented
                          options={[
                            { label: t('create.batch.enable'), value: 'enable' },
                            { label: t('create.batch.disable'), value: 'disable' }
                          ]}
                          className={styles.segmentedContainer}
                        />
                        <div>
                          <span
                            style={{
                              color: 'var(--Basic_light-5, #8F9BB3)',
                              fontSize: '0.875rem', // 14px
                              fontWeight: 500,
                              lineHeight: '1.375rem' // 22px
                            }}
                          >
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
                label: 'Cookie',
                children: (
                  <div
                    style={{
                      paddingLeft: (20 / 1920) * windowWidth
                    }}
                  >
                    <Form.Item label="Cookie" labelAlign="left" style={{ marginBottom: 0 }}>
                      <div
                        style={{ position: 'relative', width: '25rem', display: 'inline-block' }}
                      >
                        {' '}
                        {/* 400px */}
                        <ProFormTextArea
                          name="cookie"
                          placeholder={t('create.batch.cookiePlaceholder')}
                          rules={[
                            {
                              validator: validateCookieFormat
                            }
                          ]}
                          formItemProps={{
                            validateTrigger: ['onChange', 'onBlur']
                          }}
                          fieldProps={{
                            style: { width: '25rem', height: 100 }, // 400px
                            onPaste: (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
                              const pastedData = e.clipboardData.getData('text')
                              if (isHeaderStringFormat(pastedData)) {
                                setPendingHeaderString(pastedData)
                                setCookieInputSource('main')
                                setPlatformSelectModalVisible(true)
                                e.preventDefault()
                              } else {
                                const converted = handlePasteCookie(pastedData)
                                form.setFieldsValue({ cookie: converted })
                                form.validateFields(['cookie']).catch(() => {
                                  /* ignore */
                                })
                                e.preventDefault()
                              }
                            }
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
                          {t('create.batch.mergeCookie')}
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
                label: t('create.batch.startPageLabel'),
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
                        className="custom-radio"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.5rem' // 8px
                        }}
                        options={[
                          { value: 'last', label: t('create.batch.continueLastPage') },
                          { value: 'custom', label: t('create.batch.openSpecificPage') },
                          { value: 'none', label: t('create.batch.openNoPage') }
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
                                      marginBottom: '0.5rem', // 8px
                                      gap: '0.5rem' // 8px 按钮和输入框间距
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
                                        height: 40,
                                        padding: '0 0.75rem', // 0 12px
                                        fontSize: 20,
                                        cursor: 'pointer',
                                        lineHeight: '2.5rem', // 40px
                                        userSelect: 'none',
                                        marginBottom: 25
                                      }}
                                    >
                                      +
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => remove(field.name)}
                                      disabled={fields.length === 1} // 只有一个时禁用按钮
                                      style={{
                                        height: 40,
                                        padding: '0 0.75rem', // 0 12px
                                        fontSize: 20,
                                        cursor: fields.length === 1 ? 'not-allowed' : 'pointer',
                                        lineHeight: '2.5rem', // 40px
                                        userSelect: 'none',
                                        opacity: fields.length === 1 ? 0.5 : 1, // 禁用时半透明
                                        marginBottom: 25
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
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {' '}
                            {/* 8px */}
                            {t('create.batch.extensionTabMode')}
                            <span
                              style={{
                                display: 'inline-flex',
                                padding: '0 0.375rem', // 0 6px
                                alignItems: 'center',
                                borderRadius: '0.25rem', // 4px
                                background: 'rgba(24, 144, 255, 0.1)',
                                color: '#1890ff',
                                fontSize: '0.75rem', // 12px
                                fontWeight: 500,
                                lineHeight: '1.25rem' // 20px
                              }}
                            >
                              Beta
                            </span>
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
                          label={t('create.batch.webrtcLabel')}
                          labelAlign="left"
                          name="webrtc"
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.realIP'), value: 'real' },
                              { label: t('create.batch.replaceIP'), value: 'replace' },
                              { label: t('create.fingerprint.disable'), value: 'disable' }
                            ]}
                            className={styles.segmentedContainer}
                          />
                        </ProForm.Item>
                      </Col>

                      {/* 时区 */}
                      <Col span={24}>
                        <ProForm.Item
                          label={t('create.batch.timezoneLabel')}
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
                                  placeholder={t('create.batch.selectTimezone')}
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
                          label={t('create.batch.geolocationLabel')}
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
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'flex-start',
                                  gap: '0.5rem', // 8px
                                  alignSelf: 'stretch',
                                  marginTop: 10
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    paddingLeft: '9.375rem', // 150px
                                    alignItems: 'center',
                                    gap: '1rem', // 16px
                                    alignSelf: 'stretch',
                                    height: 45
                                  }}
                                >
                                  <div
                                    style={{
                                      width: '3.75rem', // 60px
                                      color: 'var(--Basic_light-5, #8F9BB3)',
                                      fontFamily: '"PingFang SC"',
                                      fontSize: '0.875rem', // 14px
                                      fontStyle: 'normal',
                                      fontWeight: 600,
                                      lineHeight: '1.375rem' // 22px
                                    }}
                                  >
                                    lat
                                  </div>

                                  <ProFormText
                                    name={['geolocation', 'value', 'lat']}
                                    placeholder={t('create.fingerprint.latPlaceholder')}
                                    fieldProps={{
                                      style: { width: '25rem', height: 40, marginTop: 30 }
                                    }}
                                  />
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    paddingLeft: '9.375rem', // 150px
                                    alignItems: 'center',
                                    gap: '1rem', // 16px
                                    alignSelf: 'stretch',
                                    height: 45
                                  }}
                                >
                                  <div
                                    style={{
                                      width: '3.75rem', // 60px
                                      color: 'var(--Basic_light-5, #8F9BB3)',
                                      fontFamily: '"PingFang SC"',
                                      fontSize: '0.875rem', // 14px
                                      fontStyle: 'normal',
                                      fontWeight: 600,
                                      lineHeight: '1.375rem' // 22px
                                    }}
                                  >
                                    lng
                                  </div>
                                  <ProFormText
                                    name={['geolocation', 'value', 'lng']}
                                    placeholder={t('create.fingerprint.lngPlaceholder')}
                                    fieldProps={{
                                      style: { width: '25rem', height: 40, marginTop: 30 }
                                    }}
                                  />
                                  <img
                                    src={refreshIcon}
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
                          label={t('create.batch.languageLabel')}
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
                              if (value === 'custom') {
                                const currentValue = form.getFieldValue(['language', 'value'])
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
                                  height: 45,
                                  marginTop: 15,
                                  marginBottom: -10
                                }}
                              >
                                <ProFormSelect
                                  name={['language', 'value']}
                                  options={languages}
                                  placeholder={t('create.batch.selectLanguage')}
                                  showSearch
                                  fieldProps={{
                                    style: { width: 400, height: 40 },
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
                          label={t('create.batch.uiLanguageLabel')}
                          labelAlign="left"
                          name={['uiLanguage', 'mode']}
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
                                const currentValue = form.getFieldValue(['uiLanguage', 'value'])
                                if (!currentValue && languages.length > 0) {
                                  form.setFieldsValue({
                                    uiLanguage: { mode: 'custom', value: languages[0].value }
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
                                  height: 45,
                                  marginTop: 15,
                                  marginBottom: -10
                                }}
                              >
                                <ProFormSelect
                                  name={['uiLanguage', 'value']}
                                  options={languages}
                                  placeholder={t('create.batch.selectUILanguage')}
                                  showSearch
                                  fieldProps={{
                                    style: { width: 400, height: 40 },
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
                          label={t('create.batch.resolutionLabel')}
                          labelAlign="left"
                          name={['resolution', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.random'), value: 'random' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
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
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 12,
                                  marginTop: 16,
                                  marginLeft: labelWidth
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
                                    src={refreshIcon}
                                    onClick={() => handleRandomize('resolution')}
                                    alt="刷新"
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
                              { label: t('create.batch.default'), value: 'default' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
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
                                  gap: '0.75rem', // 12px
                                  alignSelf: 'stretch',
                                  marginLeft: labelWidth,
                                  height: 75,
                                  marginTop: 25,
                                  marginBottom: -20
                                }}
                              >
                                {/* <ProFormSelect
                                  name={['fonts', 'value']}
                                  mode="multiple"
                                  options={fonts.map((font) => ({ label: font, value: font }))}
                                  placeholder={t('create.batch.selectFont')}
                                  style={{ width: '25rem', height: 40 }}
                                /> */}
                                <ProFormTextArea
                                  name={['fonts', 'value']}
                                  placeholder={t('create.batch.fontPlaceholder')}
                                  disabled
                                  fieldProps={{
                                    style: { width: '25rem', height: 76 }
                                  }}
                                />
                                <img
                                  src={refreshIcon}
                                  onClick={() => handleRandomize('fonts')}
                                  alt="刷新"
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
                          label={t('create.batch.webglLabel')}
                          labelAlign="left"
                          name={['webgl', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.real'), value: 'real' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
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
                                  gap: '0.5rem', // 8px
                                  alignSelf: 'stretch',
                                  marginTop: 10
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    paddingLeft: `${labelWidth}px`,
                                    alignItems: 'center',
                                    gap: '1rem', // 16px
                                    alignSelf: 'stretch',
                                    height: 45
                                  }}
                                >
                                  <div
                                    style={{
                                      width: '8.125rem', // 130px
                                      color: 'var(--Basic_light-5, #8F9BB3)',
                                      fontFamily: '"PingFang SC"',
                                      fontSize: '0.875rem', // 14px
                                      fontStyle: 'normal',
                                      fontWeight: 600,
                                      lineHeight: '1.375rem' // 22px
                                    }}
                                  >
                                    WebGL Vendor
                                  </div>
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
                                    gap: '1rem', // 16px
                                    alignSelf: 'stretch',
                                    height: 45
                                  }}
                                >
                                  <div
                                    style={{
                                      width: '8.125rem', // 130px
                                      color: 'var(--Basic_light-5, #8F9BB3)',
                                      fontFamily: '"PingFang SC"',
                                      fontSize: '0.875rem', // 14px
                                      fontStyle: 'normal',
                                      fontWeight: 600,
                                      lineHeight: '1.375rem' // 22px
                                    }}
                                  >
                                    WebGL Render
                                  </div>
                                  <Form.Item name={['webgl', 'value', 'glRender']} noStyle>
                                    <Input
                                      placeholder={t('create.batch.randomGenerate')}
                                      style={{ width: '25rem', height: 40, marginTop: 30 }}
                                    />
                                  </Form.Item>
                                  <img
                                    src={refreshIcon}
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
                          label={t('create.batch.webgpuLabel')}
                          labelAlign="left"
                          name={['webgpu', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.basedOnWebGL'), value: 'webgl' },
                              { label: t('create.batch.real'), value: 'real' },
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
                          label={t('create.batch.canvasLabel')}
                          labelAlign="left"
                          name={['canvas', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.randomNoise'), value: 'random' },
                              { label: t('create.batch.real'), value: 'real' }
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
                          label="SpeechVoices"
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
                              { label: t('create.batch.real'), value: 'real' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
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
                                  gap: '0.75rem', // 12px
                                  marginTop: 20,
                                  marginLeft: labelWidth,
                                  marginBottom: -25,
                                  height: 45
                                }}
                              >
                                <ProFormSelect
                                  name={['cpu', 'value']}
                                  placeholder={t('create.batch.selectCPUCores')}
                                  options={[
                                    { label: '4核', value: 4 },
                                    { label: '8核', value: 8 },
                                    { label: '10核', value: 10 },
                                    { label: '12核', value: 12 },
                                    { label: '16核', value: 16 },
                                    { label: '20核', value: 20 },
                                    { label: '24核', value: 24 },
                                    { label: '32核', value: 32 }
                                  ]}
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
                              { label: t('create.batch.real'), value: 'real' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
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
                                  gap: '0.75rem', // 12px
                                  marginTop: 20,
                                  marginLeft: labelWidth,
                                  marginBottom: -25,
                                  height: 45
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
                          label={t('create.batch.deviceNameLabel')}
                          labelAlign="left"
                          name={['deviceName', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.real'), value: 'real' },
                              { label: t('create.fingerprint.custom'), value: 'custom' }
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
                                  gap: '0.75rem', // 12px
                                  marginTop: 20,
                                  marginLeft: labelWidth,
                                  marginBottom: -25,
                                  height: 45
                                }}
                              >
                                <ProFormText
                                  name={['deviceName', 'value']}
                                  placeholder={t('create.batch.deviceNamePlaceholder')}
                                  fieldProps={{
                                    style: {
                                      width: '25rem', // 400px
                                      height: 40
                                    }
                                  }}
                                />
                                <img
                                  src={refreshIcon}
                                  onClick={() => handleRandomize('deviceName')}
                                  alt="刷新"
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
                              { label: t('create.batch.real'), value: 'real' },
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
                                  marginTop: 20,
                                  marginLeft: labelWidth,
                                  marginBottom: -25,
                                  height: 45
                                }}
                              >
                                <ProFormText
                                  name={['macAddress', 'value']}
                                  placeholder={t('create.batch.macAddressPlaceholder')}
                                  fieldProps={{
                                    style: {
                                      width: '25rem',
                                      height: 40
                                    }
                                  }}
                                />
                                <img
                                  src={refreshIcon}
                                  onClick={handleRandomizeMacAddress}
                                  alt="刷新"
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
                          label={t('create.batch.doNotTrackLabel')}
                          labelAlign="left"
                          name={['doNotTrack', 'mode']}
                          style={{ marginBottom: 0 }}
                        >
                          <Segmented
                            options={[
                              { label: t('create.batch.enable'), value: 'enable' },
                              { label: t('create.batch.disable'), value: 'disable' }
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
                              { label: t('create.batch.enable'), value: 'enable' },
                              { label: t('create.batch.disable'), value: 'disable' }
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
                              { label: t('create.batch.privacy'), value: 'privacy' },
                              { label: t('create.batch.real'), value: 'real' }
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
                              { label: t('create.batch.privacy'), value: 'privacy' },
                              { label: t('create.batch.real'), value: 'real' }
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
                              { label: t('create.batch.enable'), value: 'enable' },
                              { label: t('create.batch.disable'), value: 'disable' }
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
                              { label: t('create.batch.enable'), value: 'enable' },
                              { label: t('create.batch.disable'), value: 'disable' }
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
                              { label: t('create.batch.enable'), value: 'enable' },
                              { label: t('create.batch.disable'), value: 'disable' }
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
                extra: genExtra('5'),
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
                          <Col span={24}>
                            {/* 同步标签页 */}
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
      </div>

      {/* 固定底部按钮区域 */}
      <div style={{ borderTop: '0.0625rem solid #f0f0f0', background: '#fff' }}>
        <div
          style={{
            display: 'flex',
            padding: '1.25rem', // 20px
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: '1rem' // 16px
          }}
        >
          <Button
            onClick={() => {
              navigate('/envs/list')
            }}
            style={{
              borderRadius: '0.625rem', // 10px
              boxShadow: '0 0 0 0.125rem rgba(217, 217, 218, 0.25)', // 0 0 0 2px
              color: 'var(--app-text-secondary)',
              fontSize: '1rem', // 16px
              fontWeight: 600,
              width: 140,
              height: 48
            }}
          >
            {t('create.batch.cancel')}
          </Button>
          <Button
            onClick={handleCreateSubmit}
            loading={loading}
            style={{
              borderRadius: '0.625rem', // 10px
              background: '#5050FA',
              boxShadow: '0 0 0 0.125rem rgba(217, 217, 218, 0.25)', // 0 0 0 2px
              color: '#FFF',
              fontSize: '1rem', // 16px
              fontWeight: 600,
              width: 140,
              height: 48
            }}
          >
            {t('create.batch.confirm')}
          </Button>
        </div>
      </div>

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
            placeholder={t('create.batch.selectCookiePlatform')}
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
              { value: 'baidu', label: t('create.batch.platformBaidu') },
              { value: 'bilibili', label: t('create.batch.platformBilibili') },
              { value: 'douyin', label: t('create.batch.platformDouyin') },
              { value: 'juejin', label: t('create.batch.platformJuejin') },
              { value: 'kuaishou', label: t('create.batch.platformKuaishou') },
              { value: 'meituan', label: t('create.batch.platformMeituan') },
              { value: 'other', label: t('create.batch.platformOther') }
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
        title={t('create.batch.mergeCookie')}
        open={mergeCookieModalVisible}
        onOk={handleMergeCookie}
        onCancel={() => {
          setMergeCookieModalVisible(false)
          setNewCookieValue('')
        }}
        okText={t('create.batch.mergeCookie')}
        cancelText={t('create.batch.cancel')}
        width={600}
      >
        <div style={{ marginBottom: 8 }}>
          <p style={{ marginBottom: 8, color: 'var(--app-text-muted)' }}>
            {t('create.batch.mergeCookieDescription')}
          </p>
          <TextArea
            value={newCookieValue}
            onChange={(e) => setNewCookieValue(e.target.value)}
            onPaste={(e) => {
              const pastedData = e.clipboardData.getData('text')
              if (isHeaderStringFormat(pastedData)) {
                setPendingHeaderString(pastedData)
                setCookieInputSource('merge')
                setPlatformSelectModalVisible(true)
                e.preventDefault()
              } else {
                const converted = handlePasteCookie(pastedData)
                setNewCookieValue(converted)
                e.preventDefault()
              }
            }}
            placeholder={t('create.batch.cookiePlaceholder')}
            rows={8}
            style={{ width: '100%' }}
          />
          <p style={{ marginTop: 8, fontSize: 12, color: 'var(--app-text-muted)' }}>
            {t('create.batch.mergeCookieTip')}
          </p>
        </div>
      </Modal>
    </div>
  )
}

const BrowserEnvironmentManager: React.FC = () => {
  const { t } = useTranslation('envs')
  const [searchParams, setSearchParams] = useSearchParams()
  const { height: windowHeight, width: windowWidth } = useWindowSize()
  const tab = searchParams?.get('tab') || 'single'
  const [collapsed, setCollapsed] = useState(true)
  const [formValues, setFormValues] = useState<FormData>({} as FormData)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const { hasUnsavedChanges } = useUnsavedChangesStore()

  // 监听表单变化
  const handleFormValuesChange = (values: FormData): void => {
    // console.log('Received form values from child:', values);
    setFormValues(values)
  }

  // 刷新指纹
  const handleRefreshFingerprint = (): void => {
    setRefreshTrigger((prev) => prev + 1)
  }

  const handleTabChange = (newTab: string): void => {
    // 如果有未保存的更改（如正在批量创建），弹出确认对话框
    if (hasUnsavedChanges) {
      Modal.confirm({
        title: t('create.batch.confirmLeaveTitle', { defaultValue: '确认离开' }),
        content: t('create.batch.confirmLeaveContent', {
          defaultValue: '正在批量创建环境，离开此页面将中断操作。确定要离开吗？'
        }),
        okText: t('create.batch.confirmLeave', { defaultValue: '确定离开' }),
        cancelText: t('create.batch.continueUpload', { defaultValue: '继续创建' }),
        okButtonProps: { danger: true },
        onOk: () => {
          setSearchParams({ tab: newTab })
        }
      })
    } else {
      setSearchParams({ tab: newTab })
    }
  }

  const capitalizeFirstLetter = (str: string): string => {
    return str?.charAt(0).toUpperCase() + str?.slice(1)
  }

  return (
    <div style={{ display: 'flex', width: '100%', height: windowHeight - 218 }}>
      <div style={{ flex: 1, transition: 'all 0.3s' }}>
        <PageContainer
          header={{
            style: {
              height: 60
            }
          }}
          title={
            <div
              style={{
                color: ' var(--Basic_light-10, #101426)',
                fontFamily: 'PingFang SC',
                fontSize: '1.625rem', // 26px
                fontStyle: 'normal',
                fontWeight: 600,
                lineHeight: '2rem' // 32px
              }}
            >
              {t('create.batch.createEnv')}
            </div>
          }
          extra={
            (tab === 'single' || tab === 'import') && (
              <div style={{ position: 'relative', height: '0' }}>
                <div
                  style={{
                    position: 'absolute',
                    top: '1.75rem', // 28px
                    right: 10,
                    zIndex: 1000,
                    display: 'inline-flex',
                    height: '2.875rem', // 46px
                    padding: '0.625rem 1.25rem', // 10px 20px
                    alignItems: 'center',
                    borderRadius: '0.75rem', // 12px
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                    background: 'var(--Basic_light-0, #FFF)',
                    boxShadow: '0 0.25rem 1rem 0 rgba(0, 0, 0, 0.08)', // 0 4px 16px 0
                    cursor: 'pointer'
                  }}
                  onClick={() => setCollapsed(!collapsed)}
                >
                  <img
                    src={arrowRightIcon}
                    alt={t('create.batch.collapse')}
                    style={{
                      width: 24,
                      height: 24,
                      minWidth: 24, // 防止挤压塌陷
                      display: 'block',
                      flexShrink: 0
                    }}
                  />
                </div>
              </div>
            )
          }
        >
          {/* 左侧 Tabs 区域 */}
          <div style={{ flex: 1, transition: 'all 0.3s' }}>
            <Tabs
              activeKey={tab}
              onChange={handleTabChange}
              items={[
                {
                  key: 'batch',
                  label: (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <img
                        src={tab !== 'batch' ? rulerCrossPenOpenIcon : rulerCrossPenOpenActiveIcon}
                        alt=""
                        style={{ width: 16, height: 16, marginRight: 6 }}
                      />
                      <span
                        style={{
                          color:
                            tab === 'batch'
                              ? 'var(--Global-Colors-Navy-400, #5050FA)'
                              : 'var(--Basic_light-5, #8F9BB3',
                          fontFamily: 'PingFang SC',
                          fontSize: '1rem', // 16px
                          fontStyle: 'normal',
                          fontWeight: 600,
                          lineHeight: '1.5rem' // 24px
                        }}
                      >
                        {t('create.batch.quickCreate')}
                      </span>
                    </div>
                  ),
                  children: <BatchCreateBrowser />
                },
                {
                  key: 'single',
                  label: (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <img
                        src={tab !== 'single' ? starIcon : starActiveIcon}
                        alt=""
                        style={{ width: 16, height: 16, marginRight: 6 }}
                      />
                      <span
                        style={{
                          color:
                            tab === 'single'
                              ? 'var(--Global-Colors-Navy-400, #5050FA)'
                              : 'var(--Basic_light-5, #8F9BB3',
                          fontFamily: 'PingFang SC',
                          fontSize: '1rem', // 16px
                          fontStyle: 'normal',
                          fontWeight: 600,
                          lineHeight: '1.5rem' // 24px
                        }}
                      >
                        {t('create.batch.advancedCreate')}
                      </span>
                    </div>
                  ),
                  children: (
                    <CreateBrowser
                      onFormDataChange={handleFormValuesChange}
                      refreshTrigger={refreshTrigger}
                    />
                  )
                },

                {
                  key: 'import',
                  label: (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <img
                        src={tab !== 'import' ? importsIcon : importsActiveIcon}
                        alt=""
                        style={{ width: 16, height: 16, marginRight: 6 }}
                      />
                      <span
                        style={{
                          color:
                            tab === 'import'
                              ? 'var(--Global-Colors-Navy-400, #5050FA)'
                              : 'var(--Basic_light-5, #8F9BB3',
                          fontFamily: 'PingFang SC',
                          fontSize: '1rem', // 16px
                          fontStyle: 'normal',
                          fontWeight: 600,
                          lineHeight: '1.5rem' // 24px
                        }}
                      >
                        {t('create.batch.batchImport')}
                      </span>
                    </div>
                  ),
                  children: <BatchImportBrowser />
                }
              ]}
            />
          </div>
        </PageContainer>
      </div>

      {!collapsed && (tab === 'single' || tab === 'import') && (
        <div
          style={{
            position: 'relative',
            zIndex: 1000,
            top: -35, // 自行调整下移多少像素
            right: -30,
            width: (550 / 1920) * windowWidth,
            transition: 'width 0.3s',
            borderLeft: '1px solid #f0f0f0',
            background: '#FFF',
            padding: '0.5rem', // 8px
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: collapsed ? 'center' : 'stretch',
            height: (935 / 1080) * windowHeight - 30
            // maxWidth: '100vw', // 最大宽度为屏幕宽度，避免溢出
          }}
        >
          <div
            style={{
              display: 'flex',
              padding: '0.5rem 0.75rem', // 8px 12px
              alignItems: 'center',
              gap: '0.75rem', // 12px
              alignSelf: 'stretch'
            }}
          >
            <img
              src={collapsed ? arrowRightIcon : arrowRightIcon}
              alt={collapsed ? t('create.batch.expand') : t('create.batch.collapse')}
              style={{ width: 24, height: 24 }}
              onClick={() => setCollapsed(!collapsed)}
            />
            {!collapsed && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem', // 4px
                  flex: '1 0 0',
                  color: ' var(--Basic_light-10, #101426)',
                  fontFamily: 'PingFang SC',
                  fontSize: '1rem', // 16px
                  fontStyle: 'normal',
                  fontWeight: 600,
                  lineHeight: '1.5rem' // 24px
                }}
              >
                {t('create.batch.envInfo')}
              </div>
            )}

            {!collapsed && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem' // 8px
                }}
              >
                <Button
                  onClick={handleRefreshFingerprint}
                  style={{
                    marginRight: 24,
                    borderRadius: '0.5rem', // 8px
                    border: '1px solid var(--Global-Colors-Navy-400, #5050FA)',
                    background: 'var(--Global-Colors-Navy-400, #5050FA)',
                    color: 'var(--Fixed-F, #FFF)',
                    textAlign: 'center',
                    fontFamily: 'PingFang SC',
                    fontSize: '0.875rem', // 14px
                    fontStyle: 'normal',
                    fontWeight: 600,
                    lineHeight: '1.375rem', // 22px
                    height: 32
                  }}
                >
                  {t('create.batch.refreshFingerprint')}
                </Button>
              </div>
            )}
          </div>

          <Divider style={{ marginTop: 2 }} />

          {!collapsed && (
            <div
              style={{
                // marginTop: 12,
                flex: 1,
                overflow: 'auto',
                background: '#fff',
                borderRadius: 8,
                padding: 16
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
                    label: t('create.quick.browser'),
                    value: capitalizeFirstLetter(formValues.browser) || t('create.quick.notSet')
                  },
                  { label: 'UserAgent', value: formValues.userAgent || t('create.quick.notSet') },
                  { label: t('create.quick.os'), value: formValues.os || t('create.quick.notSet') },
                  {
                    label: t('create.fingerprint.timezone'),
                    value: formValues.timezone?.value || t('create.quick.basedOnIP')
                  },
                  {
                    label: 'WebRTC',
                    value:
                      formValues.webrtc === 'disable'
                        ? t('create.quick.disabled')
                        : t('create.quick.enabled')
                  },
                  {
                    label: t('create.fingerprint.geolocation'),
                    value:
                      formValues.geolocation?.mode === 'ip'
                        ? t('create.quick.basedOnIP')
                        : formValues.geolocation?.mode === 'custom'
                          ? `${t('create.quick.longitude')}: ${formValues.geolocation?.value?.lng}, ${t('create.quick.latitude')}: ${formValues.geolocation?.value?.lat}`
                          : t('create.quick.prohibited')
                  },
                  {
                    label: t('create.fingerprint.language'),
                    value:
                      formValues.language?.mode === 'ip'
                        ? t('create.quick.basedOnIP')
                        : formValues.language?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('create.batch.resolution'),
                    value:
                      formValues.resolution?.mode === 'random'
                        ? t('create.batch.random')
                        : formValues.resolution?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('form.windowSize'),
                    value:
                      formValues.windowSize?.mode === 'default'
                        ? t('create.batch.default')
                        : formValues.windowSize?.value
                          ? `${formValues.windowSize.value.width} x ${formValues.windowSize.value.height}`
                          : t('create.quick.notSet')
                  },
                  {
                    label: t('create.batch.fonts'),
                    value:
                      formValues.fonts?.mode === 'default'
                        ? t('create.batch.default')
                        : formValues.fonts?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('create.batch.canvas'),
                    value:
                      formValues.canvas?.mode === 'random'
                        ? t('create.batch.random')
                        : t('create.batch.real')
                  },
                  {
                    label: t('create.batch.webgl'),
                    value:
                      formValues.webgl?.mode === 'real'
                        ? t('create.batch.real')
                        : `${formValues.webgl?.value?.glVendor || ''} - ${formValues.webgl?.value?.glRender || ''}`
                  },
                  {
                    label: t('create.batch.cpu'),
                    value:
                      formValues.cpu?.mode === 'real'
                        ? t('create.batch.real')
                        : `${formValues.cpu?.value || ''}${t('create.batch.cores')}`
                  },
                  {
                    label: t('create.batch.ram'),
                    value:
                      formValues.ram?.mode === 'real'
                        ? t('create.batch.real')
                        : `${formValues.ram?.value || ''}GB`
                  },
                  {
                    label: t('create.batch.deviceName'),
                    value:
                      formValues.deviceName?.mode === 'real'
                        ? t('create.batch.real')
                        : formValues.deviceName?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('create.batch.macAddress'),
                    value:
                      formValues.macAddress?.mode === 'real'
                        ? t('create.batch.real')
                        : formValues.macAddress?.value || t('create.quick.notSet')
                  },
                  {
                    label: t('create.batch.portScanProtection'),
                    value:
                      formValues.portScanProtection?.mode === 'enable'
                        ? t('create.batch.enable')
                        : t('create.batch.disable')
                  },
                  {
                    label: t('create.batch.bluetooth'),
                    value:
                      formValues.bluetooth?.mode === 'real'
                        ? t('create.batch.real')
                        : t('create.batch.privacy')
                  },
                  {
                    label: t('create.batch.battery'),
                    value:
                      formValues.battery?.mode === 'real'
                        ? t('create.batch.real')
                        : t('create.batch.privacy')
                  },
                  {
                    label: t('create.batch.hardwareAcceleration'),
                    value:
                      formValues.hardwareAcceleration?.mode === 'enable'
                        ? t('create.batch.enable')
                        : t('create.batch.disable')
                  },
                  {
                    label: t('create.batch.disableTLS'),
                    value:
                      formValues.disableTLS?.mode === 'enable'
                        ? t('create.batch.enable')
                        : t('create.batch.disable')
                  },
                  {
                    label: t('create.batch.disableSandbox'),
                    value:
                      formValues.disableSandbox?.mode === 'enable'
                        ? t('create.batch.enable')
                        : t('create.batch.disable')
                  }
                ].map((item) => (
                  <div
                    key={item.label}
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
                    <span style={{ fontWeight: 500 }}>{item.label}</span>
                    <Tooltip title={item.value}>
                      {/* 悬浮显示完整内容 */}
                      <span
                        style={{
                          marginLeft: '2.5rem',
                          whiteSpace: 'nowrap', // 强制不换行
                          overflow: 'hidden', // 隐藏溢出
                          textOverflow: 'ellipsis', // 显示省略号
                          maxWidth: '31.25rem' // 500px - 限制最大宽度（按需调整）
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
    </div>
  )
}

export default BrowserEnvironmentManager
