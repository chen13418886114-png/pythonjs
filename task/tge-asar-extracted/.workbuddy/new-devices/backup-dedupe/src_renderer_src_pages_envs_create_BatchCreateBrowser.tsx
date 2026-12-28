import { useEffect, useState, useMemo, useCallback, useRef } from 'react'

import {
  Button,
  Col,
  Collapse,
  Dropdown,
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
  Tooltip
} from 'antd'
import { useUnsavedChangesStore } from '@renderer/stores/unsavedChanges'

import {
  ProForm,
  ProFormDigit,
  ProFormList,
  ProFormSelect,
  ProFormText,
  ProFormTextArea
} from '@ant-design/pro-components'

import styles from './index.module.css'
import { BATCH_CREATE_STYLES, BATCH_CREATE_FOOTER_STYLES } from '../styles'
// 定义表单数据类型
import useWindowSize from '@renderer/hooks/useWindowSize'
import { createEnvs, cancelEnvBatch } from '@renderer/service/envs/api'
import { createGroup, getGroupsData } from '@renderer/service/groups/api'
import { recordEnvironmentCreate } from '@renderer/service/team/api'

import { getCoreVersions } from '@renderer/service/api'
import { kernelToUA, timezones, languages, type MobileDevice } from '../constants'
import { ANDROID_VERSION_OPTIONS, IOS_VERSION_OPTIONS } from '../versionOptions'
import { getOSDisplayLabel } from '../osVersionLabel.js'
import { cipherTls, deviceAndroid_iOS_v2 } from '../constants-heavy'
import { FormData, GroupItem, SubmitData, VersionItem, ProxyResult } from '../types'
import {
  getProxyGroups,
  getProxyList,
  updateProxy,
  getCheckerOptions
} from '@renderer/service/proxy/api'
import { API } from '@renderer/service/typings'
import checkCircleOkIcon from '@renderer/assets/icon/check-circle-ok.svg'
import checkCircleCloseIcon from '@renderer/assets/icon/check-circle-close.svg'
import checkCircleErrorIcon from '@renderer/assets/icon/check-circle-error.svg'
import checkCircleLoadingIcon from '@renderer/assets/icon/CheckLoading.svg'
import {
  getCreateDeviceByOS,
  generateRandomDeviceNameForOS,
  generateRandomUserAgent,
  getRandomDeviceByOS,
  getRandomMobileDeviceForOS,
  getRandomResolutionForOS,
  getResolutionOptionsForOS,
  getGPUInfo,
  randomFonts,
  buildProxyConfig,
  extractApiProxyForSubmit,
  generateRandomMacAddress,
  getCpuOptionsForOS,
  getRamOptionsForOS,
  getReasonableHardwareProfile
} from '../utils'
import { useInitialState } from '@renderer/stores/initialState'
import { usePlanAccess } from '@renderer/components/Context/PlanAccessContext'
import { useDailyLimitPrompt } from '@renderer/components/UpgradePrompt'
import AltArrowDownIcon from '@renderer/assets/icon/AltArrowDown.svg'
import AltArrowDownActiveIcon from '@renderer/assets/icon/AltArrowDown-Active.svg'
import ChromeIcon from '@renderer/assets/icon/chrome.svg'
import FirefoxIcon from '@renderer/assets/icon/Firefox.svg'
import iconWin from '@renderer/assets/icon/Windows.svg'
import iconMac from '@renderer/assets/icon/macOS.svg'
import iconIOS from '@renderer/assets/icon/iOS.svg'
import iconAndroid from '@renderer/assets/icon/Android.svg'
import iconLinux from '@renderer/assets/icon/Linux.svg'
import vectorIcon from '@renderer/assets/icon/Vector.svg'
import eyeClosedIcon from '@renderer/assets/icon/EyeClosed.svg'
import refreshIcon from '@renderer/assets/icon/Refresh.svg'
import eyeClosed from '@renderer/assets/icon/EyeClosed.svg'
import eyeShow from '@renderer/assets/icon/EyeShow.svg'
import copyIcon from '@renderer/assets/icon/Copy.svg'
import { useNavigate } from 'react-router-dom'
import useSimpleMessage from '@renderer/hooks/useSimpleMessage'
import { useTranslation } from 'react-i18next'
import { buildProxyAddress, trimProxyParts } from '@renderer/utils/proxyAddress'
import { copyToClipboard } from '@renderer/utils/clipboard'
import { uploadEnvCountForPrivateDeployment } from '@renderer/utils/envCount'
import { getGlobalSettings } from '@renderer/service/setting'
import { PLATFORM_ICONS, PLATFORM_OPTIONS } from '@renderer/assets/icon/platforms'
import { handlePasteCookie, isHeaderStringFormat } from '@renderer/utils/cookieParser'
import { isPrivateDeployment } from '@renderer/utils/deploymentConfig'

const iconsMap: Record<string, string | undefined> = {
  Windows: iconWin,
  macOS: iconMac,
  iOS: iconIOS,
  Android: iconAndroid,
  Linux: iconLinux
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

const BatchCreateBrowser: React.FC = () => {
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
  const [loading, setLoading] = useState(false)
  const createSubmitRequestedRef = useRef(false)
  const createSubmitInFlightRef = useRef(false)
  const [uploadProgress, setUploadProgress] = useState(0) // 上传进度百分比
  const [batchStatus, setBatchStatus] = useState<string>('') // 批量上传状态标记
  const navigationBlockedRef = useRef(false)
  const currentBatchIdRef = useRef<string | null>(null)
  const cancelRequestedRef = useRef(false)
  const currentRequestIdRef = useRef<string | null>(null)
  const { setHasUnsavedChanges } = useUnsavedChangesStore()

  const resetCreateSubmitState = useCallback(() => {
    createSubmitRequestedRef.current = false
    createSubmitInFlightRef.current = false
    setLoading(false)
  }, [])

  const handleBatchCreateFailed = useCallback(() => {
    if (!createSubmitInFlightRef.current) {
      createSubmitRequestedRef.current = false
      setLoading(false)
    }
  }, [])

  // 同步加载状态到全局未保存更改存储
  useEffect(() => {
    setHasUnsavedChanges(loading)
  }, [loading, setHasUnsavedChanges])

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
            defaultValue: '正在批量创建环境，离开此页面将中断操作。确定要离开吗？'
          }),
          okText: t('create.batch.confirmLeave', { defaultValue: '确定离开' }),
          cancelText: t('create.batch.continueUpload', { defaultValue: '继续创建' }),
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

  // 简化导航拦截 - 主要依赖全局未保存更改机制和浏览器后退拦截
  // 复杂的点击拦截已被移除，依赖全局状态管理

  const [form] = Form.useForm()
  const proxyHostValue = Form.useWatch<string | undefined>('proxyHost', form)
  const proxyPortValue = Form.useWatch<string | number | undefined>('proxyPort', form)
  const proxyUsernameValue = Form.useWatch<string | undefined>('proxyUsername', form)
  const proxyPasswordValue = Form.useWatch<string | undefined>('proxyPassword', form)

  const [proxyLoading, setProxyLoading] = useState(false)
  const [proxyResult, setProxyResult] = useState<ProxyResult | null>(null)
  const [apiProxyLoading, setApiProxyLoading] = useState(false)
  const [apiProxyPreview, setApiProxyPreview] = useState<string | null>(null)
  const [proxyList, setProxyList] = useState<API.ProxyListItem[]>([])
  const [proxyInputType, setProxyInputType] = useState<'new' | 'existing' | 'api'>('new')
  const [currentProxyType, setCurrentProxyType] = useState<string>('direct')
  const [proxyPage, setProxyPage] = useState(1)
  const [proxyPageSize, setProxyPageSize] = useState(10)
  const [proxyTotal, setProxyTotal] = useState(0)
  const [proxyGroupId, setProxyGroupId] = useState<string | undefined>(undefined)
  const [proxyGroups, setProxyGroups] = useState<{ label: string; value: string }[]>([])
  const [batchChecking, setBatchChecking] = useState(false)
  const [proxyDropdownOpen, setProxyDropdownOpen] = useState<boolean | undefined>(undefined)

  const proxyCopyPreview = useMemo(() => {
    const preview = buildProxyAddress({
      host: proxyHostValue,
      port: proxyPortValue,
      username: proxyUsernameValue,
      password: proxyPasswordValue
    })
    if (preview) return preview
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
    } catch {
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

  const updateProxyItem = useCallback(
    (id: string | number, patch: Partial<API.ProxyListItem> & Record<string, unknown>) => {
      setProxyList((prev) =>
        prev.map((p) => (String(p.id) === String(id) ? { ...p, ...patch } : p))
      )
    },
    []
  )

  const truncateProxyText = (s?: string, max = 12): string => {
    if (!s) return ''
    return s.length > max ? `${s.slice(0, max)}…` : s
  }
  const [count, setCount] = useState(1)
  const [groups, setGroups] = useState<GroupItem[]>([])
  const [autoNameByGroup, setAutoNameByGroup] = useState(false) // 是否按分组自动命名
  const currentUser = useInitialState((state) => state.currentUser)
  const setInitialState = useInitialState((state) => state.setInitialState)
  const refresh = useInitialState((state) => state.refresh)
  const [platformSelectModalVisible, setPlatformSelectModalVisible] = useState(false)
  const [pendingHeaderString, setPendingHeaderString] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState<string>('openai')
  const [customDomain, setCustomDomain] = useState<string>('')

  const [ipCheckerDefault, setIpCheckerDefault] = useState<string>('https://iprust.io/ip.json')
  const [checkerOptions, setCheckerOptions] = useState<{ value: string; label: string }[]>([])

  useEffect(() => {
    getCheckerOptions().then(setCheckerOptions)
  }, [])

  const syncEnvCountIfNeeded = useCallback(async () => {
    const teamId = currentUser?.currentTeamId
    if (!teamId) return
    await uploadEnvCountForPrivateDeployment(String(teamId))
  }, [currentUser?.currentTeamId])

  const defaultRandomDevice = getRandomDeviceByOS('Windows')

  // 默认 cpu/ram 取**同一台**真实设备的配对配置（此前两者各自从选项池独立随机）
  const defaultHardwareProfile = getReasonableHardwareProfile('Windows')

  const defaultEnv: FormData = {
    browserName: '',
    os: 'Windows',
    browser: 'chrome',
    platformVersion: '15.0.0',
    kernel: '135',
    userAgent: generateRandomUserAgent('135', 'Windows'),
    isEncrypt: false,
    proxyType: 'direct',
    proxy: '',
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
    fonts: { mode: 'default', value: '' },
    webgl: {
      mode: 'custom',
      value: {
        glVendor: defaultRandomDevice.glVendor,
        glRender: defaultRandomDevice.glRender
      }
    },
    webgpu: {
      mode: 'webgl',
      value: {
        gpuVendor: defaultRandomDevice.gpuVendor,
        gpuArch: defaultRandomDevice.gpuArch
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
      mode: 'last',
      value: []
    },
    otherConfig: {
      openConfigPage: true,
      checkPage: true,
      extensionTab: false
    },
    accountInfo: [],
    proxyId: undefined,
    proxyTimezone: '',
    IPChecker: '',
    remark: '',
    tags: [],
    cookie: '',
    seed: 0,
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

  const [formData, setFormData] = useState<FormData>(defaultEnv)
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

  const commonLabelCol = { style: { width: 260, whiteSpace: 'normal', wordBreak: 'break-word' } }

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
  }, [])

  useEffect(() => {
    const initIPChecker = async (): Promise<void> => {
      const fallback = 'https://iprust.io/ip.json'
      let next = fallback

      if (window.api && typeof window.api.get === 'function') {
        try {
          const teamIdRes = await window.api.get('currentTeamId')
          const teamId = (teamIdRes as { data?: number | string | null })?.data
          if (teamId !== undefined && teamId !== null) {
            const cacheKey = `globalSettings_${teamId}`
            const res = await window.api.get(cacheKey)
            const data = (res as { data?: { ipCheckList?: unknown } | null }).data
            const list =
              data && Array.isArray((data as { ipCheckList?: unknown }).ipCheckList)
                ? (data as { ipCheckList?: unknown }).ipCheckList
                : undefined
            if (Array.isArray(list) && typeof list[0] === 'string' && list[0]) {
              next = list[0]
            }
          }
        } catch {}
      }

      setIpCheckerDefault(next)

      const current = form.getFieldValue('IPChecker') as string | undefined
      if (!current) {
        form.setFieldsValue({ IPChecker: next })
      }
    }

    void initIPChecker()
  }, [form])

  useEffect(() => {
    const loadEnvTemplate = async (): Promise<void> => {
      const cacheKey = `globalSettings_${currentUser?.currentTeamId}`
      let envTemplate: unknown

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
      const tmpl = (envTemplate as any) || {}

      const normalized: Partial<FormData> = {
        disableImages: !!tmpl.disableImages,
        randomFingerprint: !!tmpl.randomFingerprint,
        syncCookies: tmpl.syncCookies !== undefined ? !!tmpl.syncCookies : defaultEnv.syncCookies,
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
            : defaultEnv.maxImageKB,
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
  }, [currentUser?.currentTeamId, defaultEnv.maxImageKB, defaultEnv.syncCookies, form])

  const testProxy = async () => {
    if (!form.getFieldValue('proxyHost') || !form.getFieldValue('proxyPort')) {
      return null
    }
    const IPChecker = form.getFieldValue('IPChecker')
    setProxyResult(null)
    setProxyLoading(true)
    const proxyData = {
      protocol: form.getFieldValue('proxyType'),
      host: form.getFieldValue('proxyHost'),
      port: form.getFieldValue('proxyPort'),
      username: form.getFieldValue('proxyUsername'),
      password: form.getFieldValue('proxyPassword'),
      ipChecker: IPChecker,
      fetchUrl: form.getFieldValue('apiProxyUrl'),
      fetchStrategy: form.getFieldValue('fetchStrategy')
    }

    if (window.api && typeof window.api.check === 'function') {
      try {
        const result = await window.api.check(proxyData)
        if (result.success && result.data) {
          setProxyResult({
            success: true,
            data: result.data
          })
        } else {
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
    }
    return null
  }

  const handleTestProxyClick = async () => {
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
      id: proxyId,
      status: patch.status as number | undefined,
      lastIp: patch.lastIp as string | undefined,
      lastCountry: patch.lastCountry as string | undefined,
      lastCountryCode: patch.lastCountryCode as string | undefined,
      lastLocation: patch.lastLocation as string | undefined,
      timezone: patch.timezone as string | undefined,
      realIp: patch.realIp as string | undefined
    } as any)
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
        proxyTimezone: (proxy as any).timezone ?? '',
        IPChecker:
          typeof (proxy as any).ipChecker === 'string' && (proxy as any).ipChecker
            ? (proxy as any).ipChecker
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
          id,
          status: patch.status as number | undefined,
          lastIp: patch.lastIp as string | undefined,
          lastCountry: patch.lastCountry as string | undefined,
          lastCountryCode: patch.lastCountryCode as string | undefined,
          lastLocation: patch.lastLocation as string | undefined,
          timezone: patch.timezone as string | undefined,
          realIp: patch.realIp as string | undefined
        } as any)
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

  const loadProxyList = useCallback(
    async (page = 1, pageSizeOverride?: number, groupId?: string) => {
      try {
        const size = pageSizeOverride ?? proxyPageSize
        const params: any = { current: page, pageSize: size }
        const effectiveGroupId = groupId ?? proxyGroupId
        if (effectiveGroupId) {
          params.groupId = effectiveGroupId
        }
        const res = await getProxyList(params)
        const list = Array.isArray((res as { data?: unknown }).data)
          ? ((res as { data?: unknown }).data as API.ProxyListItem[])
          : Array.isArray((res as { data?: { list?: unknown } }).data?.list)
            ? ((res as { data?: { list?: unknown } }).data?.list as unknown as API.ProxyListItem[])
            : []
        const nextTotal = (res as { total?: number }).total ?? list.length
        setProxyList(list)
        setProxyPage(page)
        setProxyTotal(nextTotal)
        if (pageSizeOverride) setProxyPageSize(pageSizeOverride)
      } catch (error) {
        showError(t('create.batch.batchCreateFailed'))
      }
    },
    [showError, t, proxyPageSize, proxyGroupId]
  )

  useEffect(() => {
    loadProxyList(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 加载代理分组列表
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await getProxyGroups()
        const data =
          res?.data?.map((g: any) => ({
            label: g.name,
            value: g.id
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
      loadProxyList(1)
    }
  }, [proxyGroupId, proxyInputType])

  const [versions, setVersions] = useState<CoreVersion[]>([])
  const [moreOpen, setMoreOpen] = useState(false)

  // ✅ 优化：只在组件挂载时获取版本列表，移除 t 和 form 依赖避免重复请求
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

  // Cookie处理函数
  // Cookie 解析函数已移至 utils/cookieParser.ts，直接使用导入的函数

  // 处理粘贴Cookie事件
  const handleCookiePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedData = e.clipboardData.getData('text')

    if (isHeaderStringFormat(pastedData)) {
      setPendingHeaderString(pastedData)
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

  // 确认平台选择
  const handlePlatformConfirm = () => {
    const converted = handlePasteCookie(pendingHeaderString, selectedPlatform, customDomain)
    form.setFieldsValue({ cookie: converted })
    form.validateFields(['cookie']).catch(() => {
      /* ignore */
    })
    setPlatformSelectModalVisible(false)
    setPendingHeaderString('')
    setSelectedPlatform('openai')
    setCustomDomain('')
  }

  const validateCookieFormat = (_: any, value: string) => {
    if (!value || value.trim() === '') {
      return Promise.resolve()
    }
    try {
      if (value.trim().startsWith('[')) {
        const cookies = JSON.parse(value)
        if (!Array.isArray(cookies)) {
          return Promise.reject(new Error(t('modal.updateForm.cookieFormatError')))
        }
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

  // 随机生成高级配置参数
  const handleRandomize = (field: keyof FormData) => {
    // 🔥 修复：使用表单当前值而不是 formData state
    const currentValues = form.getFieldsValue()
    const newData = { ...currentValues }

    switch (field) {
      case 'userAgent': {
        const version = newData.kernel
        const os_fp = newData.os
        // 如果是移动端系统，刷新 UA 时同时随机选择新设备
        if (os_fp === 'Android' || os_fp === 'iOS') {
          const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)
          if (randomDevice) {
            newData.mobileDevice = randomDevice
            newData.resolution = {
              mode: 'custom',
              value: randomDevice.resolution
            }
            newData.userAgent = generateRandomUserAgent(
              version,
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
        } else {
          const newUA = generateRandomUserAgent(version, os_fp)
          newData.userAgent = newUA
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
        const randomDevice = getCreateDeviceByOS(newData.os)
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

  // 初始化时设置随机模式（批量创建时每个环境会独立随机生成）
  const initializedRef = useRef(false)

  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true

    const initRandomParams = () => {
      // 使用 defaultEnv 作为基础，而不是 formData（避免闭包问题）
      const newData = { ...defaultEnv }

      // 时区 - 默认基于IP
      newData.timezone = {
        mode: 'ip',
        value: ''
      }
      newData.timezoneBaseIp = true

      // 语言默认基于 IP
      newData.language = {
        mode: 'ip',
        value: ''
      }

      // UI 语言默认基于 IP
      newData.uiLanguage = {
        mode: 'ip',
        value: ''
      }

      // 分辨率 - 设置为 random 模式，每个环境会随机生成
      newData.resolution = {
        mode: 'random',
        value: ''
      }

      const randomDevice = getCreateDeviceByOS(newData.os || 'Windows')

      // 字体 - 设置为 custom 但 value 为空，在批量创建时会为每个环境随机生成
      newData.fonts = {
        mode: 'custom',
        value: ''
      }

      // WebGL 默认随机一组，和单个创建保持一致
      newData.webgl = {
        mode: 'custom',
        value: {
          glVendor: randomDevice.glVendor,
          glRender: randomDevice.glRender
        }
      }

      // WebGPU (基于WebGL)
      newData.webgpu = {
        mode: 'webgl',
        value: {
          gpuArch: randomDevice.gpuArch,
          gpuVendor: randomDevice.gpuVendor
        }
      }

      // 设备名称默认按平台随机生成
      const batchDeviceName = generateRandomDeviceNameForOS(newData.os, newData.mobileDevice)
      newData.deviceName = {
        mode: 'custom',
        value: batchDeviceName
      }

      // cpu/ram 取同一台真实设备的配对配置（与上面生成的机型 / OS 对应）
      const batchHardwareProfile = getReasonableHardwareProfile(
        newData.os,
        undefined,
        batchDeviceName
      )
      newData.cpu = {
        mode: 'custom',
        value: batchHardwareProfile.cpu
      }

      newData.ram = {
        mode: 'custom',
        value: batchHardwareProfile.ram
      }

      // 地理位置 - 设置为 custom 但 value 为空，在批量创建时会为每个环境随机生成
      newData.geolocation = {
        mode: 'ip',
        value: {
          lat: '',
          lng: ''
        }
      }
      newData.geolocationBaseIp = true

      // Canvas/AudioContext/SpeechVoices/ClientRects 默认随机噪声
      newData.canvas = { mode: 'random', value: true }
      newData.audioContext = { mode: 'random', value: true }
      newData.speechVoices = { mode: 'random', value: true }
      newData.clientRects = { mode: 'random', value: true }

      setFormData(newData)
      form.setFieldsValue(newData)
    }

    initRandomParams()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form])

  const processFormData = (data: FormData): SubmitData => {
    const result: Partial<SubmitData> = {
      browserName: data.browserName,
      os: data.os,
      platformVersion: data.platformVersion,
      kernel: data.kernel,
      browser: data.browser,
      userAgent: data.userAgent,
      proxyType: data.proxyType || 'direct',
      proxy: '',
      proxyHost: data.proxyHost || '',
      proxyUsername: data.proxyUsername || '',
      proxyPassword: data.proxyPassword || '',
      proxyPort: data.proxyPort || 0,
      webrtc: data.webrtc || 'disable',
      startupParams: data.startupParams || '' // 使用表单设置值（批量创建时所有环境保持一致，不会随机）
    }

    // 移动设备名称（仅移动端系统时传递，用于回显）
    if (data.mobileDevice?.name) {
      result.mobileDeviceName = data.mobileDevice.name
    }

    ;(result as any).apiProxyProvider = (data as any).apiProxyProvider
    ;(result as any).apiProxyProtocol = (data as any).apiProxyProtocol
    ;(result as any).fetchStrategy = (data as any).fetchStrategy
    ;(result as any).avoidUsedIp = (data as any).avoidUsedIp
    ;(result as any).apiProxyUrl = (data as any).apiProxyUrl

    // 处理启动页设置 - 使用用户输入或默认值
    result.startPage = data.startPage || {
      mode: 'last',
      value: []
    }

    // 处理其他配置 - 使用用户输入或默认值
    result.otherConfig = data.otherConfig || {
      openConfigPage: true,
      checkPage: true,
      extensionTab: false
    }

    // 处理账号信息 - 使用用户输入或空数组
    result.accountInfo = data.accountInfo || []

    // 处理Cookie - 使用用户输入
    result.cookie = data.cookie || ''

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

    // 处理字体 - 使用表单数据或随机生成
    if (data.fonts && data.fonts.mode === 'custom' && data.fonts.value) {
      result.fonts = data.fonts.value
    } else {
      result.fonts = randomFonts(undefined, data.os)
    }

    // 处理WebGL - 使用表单数据或随机生成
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

    // 处理WebGPU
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

    // 处理doNotTrack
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

    // 端口扫描保护
    if (data.portScanProtection?.mode === 'enable') {
      result.portScanProtection = data.portScanProtection.value || ''
    } else {
      result.portScanProtection = ''
    }

    // 分组设置
    if (data.groupId !== '') {
      result.groupId = data.groupId
    }

    // 处理 preferences 字段，合并到返回的结果中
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

    // seed 将在提交时为每个环境单独生成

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

  // API 模式下自动提取代理（提交前调用）
  const extractApiProxy = async (): Promise<boolean> => {
    setApiProxyLoading(true)
    try {
      return await extractApiProxyForSubmit({
        form,
        getCurrentProxyType: () => formData.proxyType,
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

  const handleBatchCreateSubmit = useCallback(() => {
    if (createSubmitRequestedRef.current || createSubmitInFlightRef.current) {
      return
    }

    createSubmitRequestedRef.current = true
    setLoading(true)
    form.submit()
  }, [form])

  const handleBatchCreate = async (_values: FormData) => {
    if (createSubmitInFlightRef.current) {
      return
    }

    createSubmitRequestedRef.current = false
    createSubmitInFlightRef.current = true

    // 合并 values 和 formData，确保数据完整
    const currentFormValues = form.getFieldsValue(true) as Partial<FormData>
    const mergedData = { ...formData, ...currentFormValues, ..._values }
    try {
      // 检查每日创建限制
      if (!planAccess.canCreateEnvToday) {
        const used = planAccess.dailyCreateLimit - planAccess.dailyCreateRemaining
        showDailyLimitPrompt('create', used, planAccess.dailyCreateLimit)
        return
      }

      const limit = currentUser?.subscriptionInfo?.env?.limit ?? 0
      const used = currentUser?.subscriptionInfo?.env?.used ?? 0
      const remaining = limit - used
      const requested = count
      if (used >= limit) {
        showEnvLimitPrompt(used, limit)
        return
      }
      if (requested > remaining) {
        showEnvLimitExceedPrompt(remaining, requested)
        return
      }
      // 根据开关状态决定命名方式
      let groupName = ''
      if (autoNameByGroup && value !== undefined && value !== null) {
        const selectedGroup = groups.find((g) => g.value === value)
        groupName = selectedGroup ? selectedGroup.label : ''
      }

      // 计算序号位数（10个用2位，100个用3位，1000个用4位）
      const digits = count.toString().length

      setLoading(true)

      // API 模式下，如果 host/port 为空，自动提取（在批量创建循环之前执行一次）
      const currentProxyHost = mergedData.proxyHost || form.getFieldValue('proxyHost')
      const currentProxyPort = mergedData.proxyPort || form.getFieldValue('proxyPort')
      if (proxyInputType === 'api' && (!currentProxyHost || !currentProxyPort)) {
        const extracted = await extractApiProxy()
        if (!extracted) {
          setLoading(false)
          createSubmitInFlightRef.current = false
          return
        }
        // 提取后更新 mergedData
        mergedData.proxyHost = form.getFieldValue('proxyHost')
        mergedData.proxyPort = form.getFieldValue('proxyPort')
        mergedData.proxyUsername = form.getFieldValue('proxyUsername') || mergedData.proxyUsername
        mergedData.proxyPassword = form.getFieldValue('proxyPassword') || mergedData.proxyPassword
      }

      const newEnvs = Array.from({ length: count }, (_, i) => {
        let browserName = `${i + 1}`
        if (autoNameByGroup && groupName) {
          // 格式化序号，补零
          const index = (i + 1).toString().padStart(digits, '0')
          browserName = `${groupName}_${index}`
        }
        return {
          ...mergedData,
          browserName,
          seed: Math.floor(Math.random() * 10000)
        }
      })

      const data = newEnvs.map((env) => {
        // 在批量创建时，对每个环境都调用 processFormData
        // 这样如果某个字段需要随机生成，每个环境都会得到不同的随机值
        const processedData = processFormData(env)
        const {
          browserName,
          proxyType,
          proxyHost,
          proxyPort,
          proxyPassword,
          proxyUsername,
          timezone,
          timezoneBaseIp,
          groupId,
          startPage,
          otherConfig,
          accountInfo,
          cookie,
          ...fingerprintData
        } = processedData
        const isDirect = proxyType === 'direct'

        const apiProvider = (processedData as any).apiProxyProvider
        const apiFetchStrategy = (processedData as any).fetchStrategy
        const apiUrl = (processedData as any).apiProxyUrl
        const apiAvoidUsedIp = (processedData as any).avoidUsedIp
        const apiProtocol = (processedData as any).apiProxyProtocol

        // 每个环境生成不同的 seed 和 UA
        const version = fingerprintData.kernel
        const os_fp = fingerprintData.os

        // 判断是否为移动端系统并随机选择设备
        const isMobile = os_fp === 'Android' || os_fp === 'iOS'
        let selectedMobileDevice: MobileDevice | undefined = undefined

        if (isMobile) {
          selectedMobileDevice = getRandomMobileDeviceForOS(os_fp, fingerprintData.platformVersion)
        }

        // 生成 UA 时传入移动设备信息
        const ua = generateRandomUserAgent(
          version,
          os_fp,
          fingerprintData.platformVersion,
          selectedMobileDevice
        )
        fingerprintData.seed = Math.floor(Math.random() * 10000)

        // 为每个环境重新随机化指纹参数，避免所有环境指纹相同
        const envRandomDevice = getCreateDeviceByOS(os_fp, selectedMobileDevice?.name)
        fingerprintData.glVendor = envRandomDevice.glVendor
        fingerprintData.glRender = envRandomDevice.glRender
        fingerprintData.gpuVendor = envRandomDevice.gpuVendor
        fingerprintData.gpuArch = envRandomDevice.gpuArch
        fingerprintData.resolution = getRandomResolutionForOS(os_fp, selectedMobileDevice)

        // 如果是移动端，设置移动设备名称
        if (isMobile && selectedMobileDevice) {
          fingerprintData.deviceName = selectedMobileDevice.name
          fingerprintData.mobileDeviceName = selectedMobileDevice.name
        } else {
          // 桌面端按平台重新随机化设备名称
          fingerprintData.deviceName = generateRandomDeviceNameForOS(os_fp)
        }

        // cpu/ram 取同一台真实设备的配对配置（与上面确定的机型 / OS 对应）
        const envHardwareProfile = getReasonableHardwareProfile(
          os_fp,
          undefined,
          fingerprintData.deviceName
        )
        fingerprintData.cpu = envHardwareProfile.cpu
        fingerprintData.ram = envHardwareProfile.ram

        // 为每个环境重新随机化MAC地址，避免所有环境使用相同MAC
        if (fingerprintData.macAddress !== '') {
          fingerprintData.macAddress = generateRandomMacAddress()
        }

        const proxyBase = buildProxyConfig({
          proxyInputType,
          proxyType,
          primaryHost: proxyHost,
          primaryPort: proxyPort,
          primaryUsername: proxyUsername,
          primaryPassword: proxyPassword,
          primaryTimezone: timezone,
          fallbackHost: formData.proxyHost,
          fallbackPort: formData.proxyPort,
          fallbackUsername: formData.proxyUsername,
          fallbackPassword: formData.proxyPassword,
          fallbackTimezone: formData.proxyTimezone,
          apiProxyProvider: apiProvider,
          apiProxyProtocol: apiProtocol,
          fetchStrategy: apiFetchStrategy,
          avoidUsedIp: apiAvoidUsedIp,
          apiProxyUrl: apiUrl
        })

        const finalHost = proxyBase.host
        const finalPort = proxyBase.port
        const finalUsername = proxyBase.username
        const finalPassword = proxyBase.password

        const proxyConfig = {
          ...proxyBase,
          proxy: !isDirect ? `${finalHost}:${finalPort}:${finalUsername}:${finalPassword}` : '',
          timezone: isDirect ? '' : proxyBase.timezone // 直连模式不设置时区
        }

        return {
          browserName,
          proxy: proxyConfig as any,
          fingerprint: {
            ...fingerprintData,
            userAgent: ua,
            timezone: timezone || '', // 添加时区字段
            timezoneBaseIp: timezoneBaseIp ?? true // 添加时区基于IP标记
          },
          groupId,
          startInfo: {
            startPage,
            otherConfig
          },
          accountInfo,
          cookie: cookie || ''
        }
      })

      // 分析数据包大小
      const dataStr = JSON.stringify(data)
      const dataSizeBytes = new Blob([dataStr]).size
      const dataSizeKB = (dataSizeBytes / 1024).toFixed(2)
      const dataSizeMB = (dataSizeBytes / 1024 / 1024).toFixed(2)

      console.log('📦 批量创建数据包分析:')
      console.log(`  - 环境数量: ${data.length}`)
      console.log(`  - 数据包大小: ${dataSizeBytes} bytes (${dataSizeKB} KB / ${dataSizeMB} MB)`)
      console.log(`  - 平均每个环境: ${(dataSizeBytes / data.length).toFixed(2)} bytes`)

      // 设置批量上传状态标记
      setBatchStatus(t('create.batch.status.preparing', { defaultValue: '准备上传中...' }))

      // 分批创建逻辑
      const BATCH_SIZE = 100 // 每批100个环境
      const MAX_BATCH_SIZE_MB = 5 // 每批最大5MB

      if (data.length > BATCH_SIZE || dataSizeBytes > MAX_BATCH_SIZE_MB * 1024 * 1024) {
        console.log('🔄 数据量较大，启用分批创建')

        let successCount = 0
        const totalBatches = Math.ceil(data.length / BATCH_SIZE)
        // 本次导入的全局批次信息（一个导入对应一个 batchId）
        const batchId = `env_batch_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
        currentBatchIdRef.current = batchId
        const batchTotal = data.length

        for (let i = 0; i < data.length; i += BATCH_SIZE) {
          if (cancelRequestedRef.current) {
            throw new Error('Batch creation cancelled')
          }
          const batch = data.slice(i, i + BATCH_SIZE).map((item) => ({
            ...item,
            groupId: item.groupId != null ? String(item.groupId) : undefined,
            batchId,
            batchTotal
          }))
          const currentBatch = Math.floor(i / BATCH_SIZE) + 1

          // 更新进度
          const progress = Math.round((currentBatch / totalBatches) * 100)
          setUploadProgress(progress)
          setBatchStatus(
            t('create.batch.status.uploading', {
              defaultValue: `上传中 ${progress}%`
            })
          )

          console.log(`📤 正在创建第 ${currentBatch}/${totalBatches} 批 (${batch.length} 个环境)`)

          try {
            const requestId = `envs_batch_http_${batchId}_${currentBatch}`
            currentRequestIdRef.current = requestId
            await createEnvs(batch, requestId)
            successCount += batch.length
            console.log(`✅ 第 ${currentBatch} 批创建成功`)
          } catch (error) {
            console.error(`❌ 第 ${currentBatch} 批创建失败:`, error)
            setUploadProgress(0)
            setBatchStatus(
              t('create.batch.status.failed', {
                defaultValue: '上传失败'
              })
            )
            throw new Error(`第 ${currentBatch} 批创建失败，已成功创建 ${successCount} 个环境`)
          }
        }

        console.log(`✅ 分批创建完成，共创建 ${successCount} 个环境`)
        setUploadProgress(0)
        setBatchStatus(
          t('create.batch.status.completed', {
            defaultValue: `上传完成: ${successCount} 个环境`,
            successCount
          })
        )
        showSuccess(t('create.batch.createSuccess', { count: successCount }))
      } else {
        // 数据量不大，直接一次性创建（仍然携带批次信息）
        setUploadProgress(100)
        setBatchStatus(
          t('create.batch.status.uploadingSingle', {
            defaultValue: '上传中 100%'
          })
        )
        const singleBatchId = `env_batch_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
        currentBatchIdRef.current = singleBatchId
        const singleBatch = data.map((item) => ({
          ...item,
          groupId: item.groupId != null ? String(item.groupId) : undefined,
          batchId: singleBatchId,
          batchTotal: data.length
        }))
        if (cancelRequestedRef.current) {
          throw new Error('Batch creation cancelled')
        }
        const requestId = `envs_batch_http_${singleBatchId}_single`
        currentRequestIdRef.current = requestId
        await createEnvs(singleBatch, requestId)
        setUploadProgress(0)
        setBatchStatus(
          t('create.batch.status.completed', {
            defaultValue: `上传完成: ${data.length} 个环境`,
            successCount: data.length
          })
        )
        showSuccess(t('create.batch.createSuccess', { count: data.length }))
      }

      updateEnvsUsed(data.length)
      await refresh()
      await syncEnvCountIfNeeded()

      // 如果是私有化服务，记录创建环境
      try {
        const isPrivateDeploy = await isPrivateDeployment()

        if (isPrivateDeploy && currentUser?.teamInfo?.teamId) {
          await recordEnvironmentCreate(String(currentUser.teamInfo.teamId), data.length)
        }
      } catch (error) {
        console.error('记录私有化创建环境失败:', error)
        // 不影响主流程，只记录错误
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

      showError(t('create.batch.batchCreateFailed'))
    } finally {
      currentBatchIdRef.current = null
      resetCreateSubmitState()
    }
  }

  const handleKernelChange = (value: string) => {
    const newData = {
      ...formData,
      kernel: value,
      userAgent: kernelToUA[value] || ''
    }
    setFormData(newData)
    form.setFieldsValue(newData)
  }

  const renderOSOption = (osName: string, iconName: string, versionItems: VersionItem[]) => {
    const isActive = formData.os === osName

    const dropdownMenu = {
      items: versionItems.map(({ key, label, version }) => ({
        key,
        label: (
          <span
            style={{
              fontSize: 16,
              fontWeight: 500,
              width: 110,
              display: 'inline-block'
            }}
          >
            {label}
          </span>
        ),
        onClick: () => {
          const chromeVersion = formData.kernel
          const os_fp = formData.os
          const newUA = generateRandomUserAgent(chromeVersion, os_fp)
          const newData = {
            ...formData,
            os: osName,
            platformVersion: version,
            userAgent: newUA
          }
          setFormData(newData)
          form.setFieldsValue(newData)
        }
      }))
    }

    return {
      label: (
        <Dropdown trigger={['click']} placement="bottom" menu={dropdownMenu}>
          <div style={BATCH_CREATE_STYLES.dropdownContainer}>
            <div
              style={{
                width: 16,
                height: 16,
                display: 'flex',
                filter: isActive
                  ? iconName === 'Linux'
                    ? 'none'
                    : 'brightness(0) invert(1)'
                  : 'grayscale(1) opacity(0.8)'
              }}
            >
              <img
                src={iconsMap[iconName]}
                alt={String(osName)}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            <span style={{ fontSize: 14, fontWeight: 500 }}>
              {formData.os === osName
                ? getOSDisplayLabel(formData.os, formData.platformVersion)
                : osName}
            </span>
            <div
              style={{
                width: 16,
                height: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {isActive ? (
                <img
                  src={AltArrowDownActiveIcon}
                  alt={t('create.batch.down')}
                  style={{ width: 16, height: 16 }}
                />
              ) : (
                <img
                  src={AltArrowDownIcon}
                  alt={t('create.batch.down')}
                  style={{ width: 16, height: 16 }}
                />
              )}
            </div>
          </div>
        </Dropdown>
      ),
      value: osName
    }
  }
  const renderBrowserLabel = (browserKey: string, versions: CoreVersion[]) => {
    const isSelected = formData.browser === browserKey
    const icons: Record<string, string> = {
      chrome: ChromeIcon,
      firefox: FirefoxIcon
    }
    const names: Record<string, string> = {
      chrome: 'Chrome',
      firefox: 'Firefox'
    }

    const menuItems = versions.map((v) => ({
      key: v.label,
      label: (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <span
            style={{
              fontSize: '1rem',
              fontWeight: 500,
              color: 'var(--Basic_light-10, #101426)'
            }}
          >
            {names[browserKey]}
          </span>
          <span
            style={{
              fontSize: '1rem',
              fontWeight: 500,
              color: 'var(--Basic_light-10, #101426)'
            }}
          >
            {v.label}
          </span>
        </div>
      ),
      onClick: () => handleKernelChange(v.label)
    }))

    return (
      <Dropdown trigger={['click']} placement="bottom" menu={{ items: menuItems }}>
        <div style={{ ...BATCH_CREATE_STYLES.dropdownContainer, textAlign: 'center' }}>
          <img src={icons[browserKey]} alt={names[browserKey]} style={{ width: 16, height: 16 }} />
          <span style={{ fontSize: 14, fontWeight: 500 }}>
            {names[browserKey]} {isSelected ? formData.kernel || '' : ''}
          </span>
          {isSelected ? (
            <img
              src={AltArrowDownActiveIcon}
              alt={t('create.batch.down')}
              style={{ width: 16, height: 16 }}
            />
          ) : (
            <img
              src={AltArrowDownIcon}
              alt={t('create.batch.down')}
              style={{ width: 16, height: 16 }}
            />
          )}
        </div>
      </Dropdown>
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
      const newGroup = { label: name, value: res.data.id, name: name, id: res.data.id }
      // ✅ 立即插入到末尾（或你想要的位置）
      setGroups((prev) => [...prev, newGroup])
      form.setFieldsValue({ groupId: res.data.id })
      // ✅ 立即选中该项
      setValue(newGroup.value)
      showSuccess(t('create.batch.addGroup', { name }))
      setSearchText('')
    } catch (error) {
      console.error('添加失败:', error)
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
          label: `➕ ${t('create.batch.addGroup', { name: searchText })}`,
          value: '__create__'
        }
      ]
    }
    return filtered
  }

  return (
    <div style={{ height: windowHeight - 298, display: 'flex', flexDirection: 'column' }}>
      <div
        style={{ flex: 1, overflow: 'auto', paddingRight: 8, marginTop: 15 }}
        className="custom-scrollbar"
      >
        <ProForm
          form={form}
          layout="horizontal"
          colon={false}
          labelCol={{ flex: `${labelWidth}px` }} // 👈 重点！label固定宽度，左边齐
          wrapperCol={{ flex: 'auto' }} // 输入框自适应
          // onFinish={(values) => handleCountChange(values.count, values.prefix)}
          onFinish={handleBatchCreate}
          onFinishFailed={handleBatchCreateFailed}
          onValuesChange={(_, allValues) => {
            setFormData((prev) => ({ ...prev, ...(allValues as Partial<FormData>) }))
          }}
          submitter={false}
          initialValues={defaultEnv}
          style={{
            maxHeight: '55vh',
            overflowY: 'auto',
            paddingRight: 8
          }}
          className="custom-scrollbar"
        >
          <ProForm.Item label={t('create.batch.browser')} labelAlign="left" name="browser">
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
                  label: renderBrowserLabel('chrome', versions)
                }
                // {
                //   value: 'firefox',
                //   label: (
                //     <Tooltip title="暂未上线" placement="right">
                //       <span>{renderBrowserLabel('firefox')}</span>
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
                  selectedMobileDevice = getRandomMobileDeviceForOS(osName, defaultVersion)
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
                          value: generateRandomDeviceNameForOS(osName, selectedMobileDevice)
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
                const fallbackHardwareProfile = getReasonableHardwareProfile(osName)

                if (
                  newData.cpu?.mode === 'custom' &&
                  !getCpuOptionsForOS(osName).includes(Number(newData.cpu.value))
                ) {
                  newData.cpu = {
                    ...newData.cpu,
                    value: fallbackHardwareProfile.cpu
                  }
                }

                if (
                  newData.ram?.mode === 'custom' &&
                  !getRamOptionsForOS(osName).includes(Number(newData.ram.value))
                ) {
                  newData.ram = {
                    ...newData.ram,
                    value: fallbackHardwareProfile.ram
                  }
                }

                setFormData(newData)
                form.setFieldsValue(newData)
              }}
              options={[
                renderOSOption('Windows', 'Windows', [
                  { key: '10.0.0', label: 'Windows 10', version: '10.0.0' },
                  { key: '15.0.0', label: 'Windows 11', version: '15.0.0' }
                ]),
                renderOSOption('macOS', 'macOS', [
                  { key: '10.15.7', label: 'macOS 10', version: '10.15.7' },
                  { key: '11.7.10', label: 'macOS 11', version: '11.7.10' },
                  { key: '12.6.3', label: 'macOS 12', version: '12.6.3' },
                  { key: '13.3.0', label: 'macOS 13', version: '13.3.0' },
                  { key: '14.7.2', label: 'macOS 14', version: '14.7.2' },
                  { key: '15.7.6', label: 'macOS 15', version: '15.7.6' }
                ]),
                renderOSOption('Android', 'Android', ANDROID_VERSION_OPTIONS),
                renderOSOption('iOS', 'iOS', IOS_VERSION_OPTIONS),
                renderOSOption('Linux', 'Linux', [{ key: '6.2.0', label: 'ALL', version: '6.2.0' }])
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
                    const selectedDevice = deviceAndroid_iOS_v2.find((d) => d.name === value)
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
                                value: generateRandomDeviceNameForOS(formData.os, selectedDevice)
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

          <ProFormDigit
            label={t('create.batch.createCount')}
            labelAlign="left"
            min={1}
            max={1000}
            placeholder={t('create.batch.createCountPlaceholder')}
            rules={[{ required: true, message: t('create.batch.createCountRequired') }]}
            value={count} // 绑定状态值
            onChange={(value: number) => setCount(value)} // 绑定状态修改
            fieldProps={{
              style: { width: '5.625rem', height: 32 }
            }}
          />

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
                  // 选择默认分组时，自动勾选分组命名开关
                  if (String(val) === '0') {
                    setAutoNameByGroup(true)
                  }
                }
              }}
              filterOption={false} // 禁用默认过滤，使用我们自定义的 getOptions
            />
          </ProForm.Item>

          {/* 自动命名开关 - 始终显示 */}
          {value !== undefined && value !== null && (
            <ProForm.Item label=" " colon={false} labelAlign="left">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Switch
                  checked={autoNameByGroup}
                  onChange={(checked) => setAutoNameByGroup(checked)}
                />
                <span style={{ fontSize: '0.875rem', color: 'var(--app-text-muted)' }}>
                  {t('create.batch.autoNameByGroup')}
                  {(() => {
                    const selectedGroup = groups.find((g) => g.value === value)
                    const groupName = selectedGroup
                      ? selectedGroup.label
                      : t('create.batch.groupName')
                    return `${groupName}_001，${groupName}_002，${groupName}_003`
                  })()}
                  ）
                </span>
              </div>
            </ProForm.Item>
          )}

          {/* 黄色提醒文字 */}
          <div style={BATCH_CREATE_STYLES.tipBox}>{t('create.batch.quickCreateTip')}</div>

          {/* 展开更多按钮 */}
          <div
            style={{ marginTop: 8, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <div
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'var(--Basic_light-6, #2E3A59)'
              }}
            >
              {t('create.batch.otherSettings')}
            </div>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setMoreOpen((v) => !v)
              }}
              style={{ color: '#1677ff' }}
            >
              {moreOpen ? (
                <div style={BATCH_CREATE_STYLES.toggleLinkActive}>
                  {t('create.batch.show')}
                  <img
                    src={eyeShow}
                    alt={t('create.batch.show')}
                    style={{ width: 16, height: 16 }}
                  />
                </div>
              ) : (
                <div style={BATCH_CREATE_STYLES.toggleLinkDefault}>
                  {t('create.batch.hide')}
                  <img
                    src={eyeClosed}
                    alt={t('create.batch.hide')}
                    style={{ width: 16, height: 16 }}
                  />
                </div>
              )}
            </a>
          </div>

          {/* 更多设置折叠面板 */}
          {moreOpen && (
            <Collapse
              ghost
              defaultActiveKey={[]}
              style={{ marginTop: 8, padding: 0 }}
              items={[
                {
                  key: 'proxy',
                  label: t('create.batch.proxySettings'),
                  children: (
                    <div style={{ paddingLeft: (20 / 1920) * windowWidth }}>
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
                                    ...(clearedApi as any)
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
                                    ;(apiDefaults as any).apiProxyProvider = 'common'
                                  }
                                  if (!currentProtocol) {
                                    ;(apiDefaults as any).apiProxyProtocol = 'http'
                                  }
                                  if (!currentStrategy) {
                                    ;(apiDefaults as any).fetchStrategy = 'on_env_open'
                                  }

                                  if (Object.keys(apiDefaults).length > 0) {
                                    form.setFieldsValue(apiDefaults)
                                    setFormData((prev: FormData) => ({
                                      ...prev,
                                      ...(apiDefaults as any)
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
                              fieldProps={{
                                onChange: (value: string) => {
                                  setCurrentProxyType(value)
                                  setFormData((prev: FormData) => ({ ...prev, proxyType: value }))
                                  form.setFieldsValue({ proxyType: value })
                                }
                              }}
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
                                    loadProxyList(1)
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
                                              void loadProxyList(page, newPageSize)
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
                                  onChange: (id: string, option?: any) => {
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
                                      proxyTimezone: (sel as any).timezone ?? '',
                                      IPChecker:
                                        typeof (sel as any).ipChecker === 'string' &&
                                        (sel as any).ipChecker
                                          ? (sel as any).ipChecker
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
                                    const status = (p as any).status as number | undefined
                                    const lastCheckedTime = (p as any).lastCheckedTime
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
                                            >{`IPV4 | ${truncateProxyText(p.username, 36)} | ${t('modal.proxy.boundEnv', { defaultValue: '已绑环境' })}: ${(p as any).envs?.length ?? 0}`}</span>
                                            <span
                                              style={{
                                                color: 'var(--app-text-muted)',
                                                fontSize: '0.75rem'
                                              }}
                                            >
                                              {p.realIp ?? '-'} |{' '}
                                              {formatProxyLastChecked(p.lastCheckedTime as any)}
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
                                style={{ ...BATCH_CREATE_STYLES.primaryButtonStyle, flexShrink: 0 }}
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
                                    <span style={BATCH_CREATE_STYLES.formLabelStyle}>
                                      {t('create.batch.apiUrl', { defaultValue: '提取链接' })}{' '}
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
                                    }
                                  ]}
                                  fieldProps={{
                                    style: BATCH_CREATE_STYLES.formInputStyle
                                  }}
                                />
                              </Col>
                              <Col
                                span={24}
                                style={{
                                  marginLeft: labelWidth,
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 10
                                }}
                              >
                                <Button
                                  style={BATCH_CREATE_STYLES.primaryButtonStyle}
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
                                        showWarning(
                                          t('create.batch.apiTestFetchFailed', {
                                            defaultValue: '提取失败，请检查链接是否正确'
                                          })
                                        )
                                        setApiProxyPreview(null)
                                        return
                                      }

                                      const text = String(res.data ?? '')
                                      const firstLine =
                                        text
                                          .split(/\r?\n/)
                                          .map((line) => line.trim())
                                          .find((line) => line.length > 0) || ''

                                      if (!firstLine) {
                                        showWarning(
                                          t('create.batch.apiTestFetchEmpty', {
                                            defaultValue: '提取结果为空，请检查链接'
                                          })
                                        )
                                        setApiProxyPreview(null)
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

                                      // 判断是否为有效的host（IP地址或域名）
                                      const isValidHost = (str: string): boolean => {
                                        // IPv4
                                        if (/^\d{1,3}(\.\d{1,3}){3}$/.test(str)) return true
                                        // 域名
                                        if (
                                          /^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$/.test(
                                            str
                                          )
                                        )
                                          return true
                                        return false
                                      }

                                      if (parts.length === 2) {
                                        const [host, port] = parts
                                        if (host && port) {
                                          result = `${host}:${port}`
                                          nextHost = host
                                          nextPort = Number(port) || 0
                                        }
                                      } else if (parts.length === 4) {
                                        // 支持两种格式：
                                        // 1. host:port:username:password
                                        // 2. username:password:host:port
                                        const [p0, p1, p2, p3] = parts
                                        if (isValidHost(p0) && /^\d+$/.test(p1)) {
                                          // 格式: host:port:username:password
                                          nextHost = p0
                                          nextPort = Number(p1) || 0
                                          nextUsername = p2 || ''
                                          nextPassword = p3 || ''
                                        } else if (isValidHost(p2) && /^\d+$/.test(p3)) {
                                          // 格式: username:password:host:port
                                          nextUsername = p0 || ''
                                          nextPassword = p1 || ''
                                          nextHost = p2
                                          nextPort = Number(p3) || 0
                                        }
                                        if (nextHost) {
                                          result =
                                            nextUsername || nextPassword
                                              ? `${nextHost}:${nextPort}:${nextUsername}:${nextPassword}`
                                              : `${nextHost}:${nextPort}`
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
                                          proxyType: nextProxyType || 'direct',
                                          proxyHost: nextHost,
                                          proxyPort: nextPort,
                                          proxyUsername: nextUsername,
                                          proxyPassword: nextPassword
                                        }
                                        form.setFieldsValue(updated)
                                        setFormData((prev: FormData) => ({ ...prev, ...updated }))
                                        setApiProxyPreview(result)
                                      } else {
                                        showWarning(
                                          t('create.batch.apiTestInvalidFormat', {
                                            defaultValue:
                                              '代理格式不正确，支持格式: host:port 或 host:port:username:password'
                                          })
                                        )
                                        setApiProxyPreview(null)
                                      }
                                    } catch (error) {
                                      showWarning(
                                        t('create.batch.apiTestFetchError', {
                                          defaultValue: '提取失败，请稍后重试'
                                        })
                                      )
                                      setApiProxyPreview(null)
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
                        ) : null}

                        {proxyInputType === 'new' && currentProxyType !== 'direct' && (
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
                                      style: BATCH_CREATE_STYLES.formInputStyle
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
                                            placeholder={t('create.batch.hostPlaceholder')}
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
                                                form.setFieldsValue(updated)
                                                setFormData((prev: FormData) => ({
                                                  ...prev,
                                                  ...updated
                                                }))
                                              } else {
                                                form.setFieldsValue({ proxyHost: value })
                                                setFormData((prev: FormData) => ({
                                                  ...prev,
                                                  proxyHost: value
                                                }))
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
                                            placeholder={t('create.batch.portPlaceholderInput')}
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
                                          }}
                                        >
                                          <img
                                            src={copyIcon}
                                            style={{
                                              cursor: 'pointer',
                                              width: 20,
                                              height: 20
                                            }}
                                            onClick={handleProxyCopy}
                                          />
                                        </span>
                                      </Tooltip>
                                      <Button
                                        style={{
                                          ...BATCH_CREATE_STYLES.primaryButtonStyle,
                                          flexShrink: 0
                                        }}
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
                                    fieldProps={{
                                      style: BATCH_CREATE_STYLES.formInputStyle,
                                      allowClear: true
                                    }}
                                  />
                                </Col>
                                <Col span={24}>
                                  <ProFormText
                                    name="proxyPassword"
                                    labelAlign="left"
                                    label={t('create.batch.password')}
                                    placeholder={t('create.batch.passwordPlaceholderInput')}
                                    fieldProps={{
                                      style: BATCH_CREATE_STYLES.formInputStyle,
                                      allowClear: true
                                    }}
                                  />
                                </Col>
                              </Row>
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
                          </>
                        )}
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
                },
                {
                  key: 'account',
                  label: t('create.batch.account'),
                  children: (
                    <div style={{ paddingLeft: (20 / 1920) * windowWidth }}>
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
                              ...BATCH_CREATE_STYLES.accountCardStyle,
                              width: `calc(${labelWidth}px + 27rem)`
                            }}
                          >
                            <div style={BATCH_CREATE_STYLES.accountCardHeader}>
                              <span style={BATCH_CREATE_STYLES.accountCardTitle}>
                                {t('create.batch.account')} {index + 1}
                              </span>
                              <div style={{ textAlign: 'right' }}>{action}</div>
                            </div>
                            {listDom}
                          </div>
                        )}
                        copyIconProps={{
                          tooltipText: t('create.batch.copyAccount')
                        }}
                        deleteIconProps={{
                          tooltipText: t('create.batch.deleteAccount')
                        }}
                      >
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
                              (option?.label as string)
                                ?.toLowerCase()
                                .includes(input.toLowerCase()),
                            optionRender: (option) => (
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <img
                                  src={PLATFORM_ICONS[option.value as string]}
                                  alt=""
                                  style={{ width: 20, height: 20, borderRadius: 4 }}
                                />
                                <span>{option.label}</span>
                              </div>
                            ),
                            labelRender: (props) => (
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <img
                                  src={PLATFORM_ICONS[props.value as string]}
                                  alt=""
                                  style={{ width: 16, height: 16, borderRadius: 2 }}
                                />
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

                        <ProFormText
                          name={['account']}
                          labelAlign="left"
                          labelCol={{ style: { width: labelWidth } }}
                          wrapperCol={{
                            style: { width: `calc(100% - ${labelWidth}px)` }
                          }}
                          placeholder={t('create.batch.accountPlaceholder')}
                          fieldProps={{
                            style: BATCH_CREATE_STYLES.formInputStyle
                          }}
                          rules={[
                            { required: true, message: t('create.batch.accountRequired') },
                            { min: 3, message: t('create.batch.accountMinLength') }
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
                            style: BATCH_CREATE_STYLES.formInputStyle,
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
                          rules={[{ required: true, message: t('create.batch.passwordRequired') }]}
                          required={false}
                          colon={false}
                          label={
                            <>
                              {t('create.batch.password')}
                              <span style={{ color: '#ff4d4f', marginLeft: 4 }}>*</span>
                            </>
                          }
                        />

                        <ProFormText
                          name={['twofa']}
                          label={t('create.batch.twoFA')}
                          labelAlign="left"
                          labelCol={{ style: { width: labelWidth } }}
                          wrapperCol={{
                            style: { width: `calc(100% - ${labelWidth}px)` }
                          }}
                          placeholder={t('create.batch.twoFAPlaceholder')}
                          rules={[
                            {
                              max: 1000,
                              message: t('create.batch.twoFAFormatError'),
                              required: false
                            }
                          ]}
                          fieldProps={{
                            style: BATCH_CREATE_STYLES.formInputStyle
                          }}
                        />
                      </ProFormList>
                    </div>
                  ),
                  styles: {
                    header: {
                      borderRadius: 10,
                      background: 'var(--Basic_light-2, #EDF1F7)',
                      marginBottom: 16
                    }
                  }
                },
                {
                  key: 'cookie',
                  label: 'Cookie',
                  children: (
                    <div style={{ paddingLeft: (20 / 1920) * windowWidth }}>
                      <Form.Item label="Cookie" labelAlign="left" style={{ marginBottom: 0 }}>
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
                            style: { width: 400, height: 100 },
                            onPaste: handleCookiePaste
                          }}
                        />
                      </Form.Item>
                    </div>
                  ),
                  styles: {
                    header: {
                      borderRadius: 10,
                      background: 'var(--Basic_light-2, #EDF1F7)',
                      marginBottom: 16
                    }
                  }
                },
                {
                  key: 'startPage',
                  label: t('create.batch.startPage'),
                  children: (
                    <div style={{ paddingLeft: (20 / 1920) * windowWidth }}>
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
                            gap: 8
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
                                        gap: 8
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
                                        style={BATCH_CREATE_FOOTER_STYLES.addRemoveButton}
                                      >
                                        +
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => remove(field.name)}
                                        disabled={fields.length === 1}
                                        style={{
                                          ...BATCH_CREATE_FOOTER_STYLES.addRemoveButton,
                                          cursor: fields.length === 1 ? 'not-allowed' : 'pointer',
                                          opacity: fields.length === 1 ? 0.5 : 1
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
                              <span style={BATCH_CREATE_FOOTER_STYLES.betaTagStyle}>Beta</span>
                            </div>
                          </div>
                        </div>
                      </Form.Item>
                    </div>
                  ),
                  styles: {
                    header: {
                      borderRadius: 10,
                      background: 'var(--Basic_light-2, #EDF1F7)',
                      marginBottom: 16
                    }
                  }
                },
                {
                  key: 'advanced',
                  label: t('create.batch.advancedConfig'),
                  children: (
                    <div style={{ paddingLeft: (20 / 1920) * windowWidth }}>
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
                            {({ getFieldValue }) =>
                              getFieldValue(['timezone', 'mode']) === 'custom' && (
                                <div
                                  style={{
                                    marginLeft: labelWidth,
                                    marginTop: 15,
                                    marginBottom: -10
                                  }}
                                >
                                  <ProFormSelect
                                    name={['timezone', 'value']}
                                    options={timezones.map((tz) => ({ label: tz, value: tz }))}
                                    placeholder={t('create.fingerprint.selectTimezone')}
                                    showSearch
                                    fieldProps={{
                                      style: { width: '25rem', height: 40 }
                                    }}
                                  />
                                </div>
                              )
                            }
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
                                <div
                                  style={{
                                    marginTop: 10,
                                    marginLeft: labelWidth
                                  }}
                                >
                                  <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
                                    <ProFormText
                                      name={['geolocation', 'value', 'lat']}
                                      placeholder={t('create.fingerprint.latPlaceholder')}
                                      fieldProps={{
                                        style: { width: '12rem', height: 40 }
                                      }}
                                    />
                                    <ProFormText
                                      name={['geolocation', 'value', 'lng']}
                                      placeholder={t('create.fingerprint.lngPlaceholder')}
                                      fieldProps={{
                                        style: { width: '12rem', height: 40 }
                                      }}
                                    />
                                    <img
                                      src={refreshIcon}
                                      alt={t('create.fingerprint.refresh')}
                                      onClick={() => handleRandomize('geolocation')}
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
                                    marginTop: 15,
                                    marginBottom: -10
                                  }}
                                >
                                  <ProFormSelect
                                    name={['language', 'value']}
                                    options={languages}
                                    placeholder={t('create.fingerprint.selectLanguage')}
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
                            label={t('create.batch.uiLanguage')}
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
                                      src={refreshIcon}
                                      alt="刷新"
                                      onClick={() => handleRandomize('resolution')}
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
                                { label: t('create.options.default'), value: 'default' },
                                { label: t('create.options.custom'), value: 'custom' }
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
                                    marginTop: 10,
                                    marginLeft: labelWidth,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12
                                  }}
                                >
                                  <ProFormTextArea
                                    name={['fonts', 'value']}
                                    placeholder={t('create.batch.fontPlaceholder')}
                                    fieldProps={{
                                      disabled: true,
                                      style: { width: '25rem', height: 76 }
                                    }}
                                  />
                                  <img
                                    src={refreshIcon}
                                    alt="刷新"
                                    onClick={() => handleRandomize('fonts')}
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
                                    marginTop: 10,
                                    marginLeft: labelWidth
                                  }}
                                >
                                  <div style={{ marginBottom: 8 }}>
                                    <ProFormText
                                      name={['webgl', 'value', 'glVendor']}
                                      placeholder="WebGL Vendor（点击随机生成）"
                                      fieldProps={{
                                        readOnly: true,
                                        style: { width: '25rem', height: 40 }
                                      }}
                                    />
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <Form.Item name={['webgl', 'value', 'glRender']} noStyle>
                                      <Input
                                        placeholder="WebGL Render（点击随机生成）"
                                        style={{ width: '25rem', height: 40 }}
                                      />
                                    </Form.Item>
                                    <img
                                      src={refreshIcon}
                                      alt="刷新"
                                      onClick={() => handleRandomize('webgl')}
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
                                    const hardwareProfile = getReasonableHardwareProfile(
                                      formData.os
                                    )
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
                                    marginLeft: labelWidth,
                                    marginTop: 15,
                                    marginBottom: -10
                                  }}
                                >
                                  <ProFormSelect
                                    name={['cpu', 'value']}
                                    placeholder={t('create.batch.selectCPUCores')}
                                    options={cpuSelectOptions}
                                    fieldProps={{
                                      style: { width: '25rem', height: 40 }
                                    }}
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
                                    const hardwareProfile = getReasonableHardwareProfile(
                                      formData.os
                                    )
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
                                    marginLeft: labelWidth,
                                    marginTop: 15,
                                    marginBottom: -10
                                  }}
                                >
                                  <ProFormSelect
                                    name={['ram', 'value']}
                                    placeholder={t('create.batch.selectRAM')}
                                    options={ramSelectOptions}
                                    fieldProps={{
                                      style: { width: '25rem', height: 40 }
                                    }}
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
                          <Form.Item noStyle shouldUpdate>
                            {({ getFieldValue }) =>
                              getFieldValue(['deviceName', 'mode']) === 'custom' && (
                                <div
                                  style={{
                                    marginTop: 10,
                                    marginLeft: labelWidth,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12
                                  }}
                                >
                                  <ProFormText
                                    name={['deviceName', 'value']}
                                    placeholder={t('create.batch.deviceNamePlaceholder')}
                                    fieldProps={{
                                      style: { width: '25rem', height: 40 }
                                    }}
                                  />
                                  <img
                                    src={refreshIcon}
                                    alt="刷新"
                                    onClick={() => handleRandomize('deviceName')}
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
                                    marginTop: 10,
                                    marginLeft: labelWidth,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12
                                  }}
                                >
                                  <ProFormText
                                    name={['macAddress', 'value']}
                                    placeholder={t('create.batch.macAddressPlaceholder')}
                                    fieldProps={{
                                      style: { width: '25rem', height: 40 }
                                    }}
                                  />
                                  <img
                                    src={refreshIcon}
                                    alt="刷新"
                                    onClick={() => handleRandomize('macAddress')}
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
                                <div
                                  style={{
                                    marginTop: 10,
                                    marginLeft: labelWidth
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
                                    marginTop: 10,
                                    marginLeft: labelWidth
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

                        {/* 启动参数 */}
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
          )}
        </ProForm>
      </div>
      {/* 表单外的按钮区域 */}
      <div style={{ borderTop: '0.0625rem solid #f0f0f0', background: '#fff' }}>
        <div style={BATCH_CREATE_FOOTER_STYLES.footerContainer}>
          <Button
            onClick={() => form.resetFields()}
            disabled={loading}
            style={{ ...BATCH_CREATE_FOOTER_STYLES.resetButton, height: 48 }}
          >
            {t('create.batch.cancel')}
          </Button>
          <Button
            onClick={handleBatchCreateSubmit}
            loading={loading}
            disabled={loading}
            style={{ ...BATCH_CREATE_FOOTER_STYLES.submitButton, height: 48 }}
          >
            {loading && uploadProgress > 0
              ? `上传中 ${uploadProgress}%`
              : t('create.batch.confirm')}
          </Button>

          {/* 批量上传状态标记 */}
          {batchStatus && (
            <div
              style={{
                marginTop: 8,
                fontSize: 12,
                color: 'var(--app-text-muted)',
                textAlign: 'center'
              }}
            >
              {batchStatus}
            </div>
          )}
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
            检测到您粘贴的是Header
            String格式的Cookie，请选择Cookie所属的平台以自动设置正确的domain：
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
    </div>
  )
}

export default BatchCreateBrowser
