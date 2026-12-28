const FONT_STYLES = {
  // 页面标题
  pageTitle: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1.625rem",
    // 26px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "2rem"
    // 32px
  },
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 正文
  bodyText: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 表格标题
  tableTitle: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  }
};
const FLAG_ICON_STYLES = {
  // 国旗图标占位符
  placeholder: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    border: "1px solid rgba(229, 231, 235, var(--tw-border-opacity))",
    boxSizing: "border-box"
  },
  // 国旗图标
  icon: {
    borderRadius: "50%",
    objectFit: "cover",
    border: "1px solid rgba(229, 231, 235, var(--tw-border-opacity))",
    boxSizing: "border-box"
  }
};
const BATCH_ADD_STYLES = {
  // 表单行
  formRow: {
    display: "flex",
    height: "1.375rem",
    // 22px
    padding: "0.5625rem 0",
    // 9px 0
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    flexShrink: 0
  },
  // 表单标签
  formLabel: {
    color: "var(--character-primary-88, rgba(0, 0, 0, 0.85))",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 代理信息容器
  proxyInfoContainer: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch"
  },
  // 代理信息标签区
  proxyInfoLabelArea: {
    display: "flex",
    paddingTop: "0.375rem",
    // 6px
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 代理详情容器
  proxyDetailContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem"
    // 4px
  },
  // 代理详情行
  proxyDetailRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.125rem"
    // 2px
  },
  // 代理详情标签
  proxyDetailLabel: {
    width: "2.5rem",
    // 40px
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.625rem",
    // 10px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1rem"
    // 16px
  },
  // 代理详情值
  proxyDetailValue: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.625rem",
    // 10px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1rem"
    // 16px
  },
  // 代理详情行（带间距）
  proxyDetailRowWithGap: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem",
    // 6px
    alignSelf: "stretch"
  },
  // 标题文本
  titleText: {
    color: "var(--app-text-primary)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600
  }
};
const BATCH_ADD_PAGE_STYLES = {
  // 右侧规则面板
  rulesPanel: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: 1,
    alignSelf: "stretch",
    borderRadius: "0.75rem",
    // 12px
    background: "var(--Basic_light-2, #EDF1F7)",
    minHeight: "12.5rem"
    // 200px
  },
  // 规则文本
  rulesText: {
    width: "100%",
    margin: 0,
    whiteSpace: "pre-wrap",
    wordWrap: "break-word",
    color: "var(--Basic_light-9, #151A30)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 规则说明文本
  rulesDescription: {
    width: "100%",
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1rem",
    // 16px
    marginTop: "0.625rem"
    // 10px
  },
  // 解析成功提示
  parseSuccessContainer: {
    display: "flex",
    padding: "0.5rem 0.75rem",
    // 8px 12px
    alignItems: "center",
    gap: "2.5rem",
    // 40px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--010, rgba(0, 0, 0, 0.10))",
    background: "var(--success-1, #E5FFF3)"
  },
  // 解析成功文本
  parseSuccessText: {
    color: "var(--success-6, #00BA79)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 关闭文本
  closeText: {
    color: "var(--app-text-secondary)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 工具栏按钮
  toolbarButton: {
    display: "flex",
    padding: "0.375rem 0.75rem",
    // 6px 12px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.25rem",
    // 4px
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: 36
  },
  // 解析按钮
  parseButton: {
    display: "flex",
    padding: "0.25rem 0.75rem",
    // 4px 12px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.25rem",
    // 4px
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.5rem"
    // 24px
  },
  // 选择器样式（小）
  selectSmall: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    minWidth: "6.25rem",
    // 100px
    height: 32
  },
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    width: "100%",
    padding: "0.625rem 1rem",
    // 10px 16px
    justifyContent: "flex-end",
    gap: "1rem",
    // 16px
    boxSizing: "border-box",
    height: "4.25rem",
    // 68px
    flexShrink: 0
  },
  // 取消按钮
  cancelButton: {
    display: "flex",
    width: "8.75rem",
    // 140px
    height: "3rem",
    // 48px
    padding: "0.5rem 1rem",
    // 8px 16px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    flexShrink: 0,
    borderRadius: "0.625rem",
    // 10px
    border: "1px solid #C5C5C5",
    background: "var(--White, #FFF)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 确认按钮
  confirmButton: {
    display: "flex",
    width: "8.75rem",
    // 140px
    height: "3rem",
    // 48px
    padding: "0.5rem 1rem",
    // 8px 16px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    flexShrink: 0,
    borderRadius: "0.625rem",
    // 10px
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "var(--White, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 空状态容器
  emptyContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "10.3125rem"
    // 165px
  },
  // 表格容器
  tableContainer: {
    width: "100%",
    padding: "0.3125rem 1rem",
    // 5px 16px
    boxSizing: "border-box",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    overflow: "hidden"
  }
};
const pxToRem = (px) => `${px / 16}rem`;
const ADD_PAGE_STYLES = {
  // 表单输入框
  formInput: {
    width: "25rem",
    // 400px
    height: 40,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)"
  },
  // 表单选择器
  formSelect: {
    width: "25rem",
    // 400px
    height: 40
  },
  // API 测试按钮
  apiTestButton: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    height: 36
  },
  // 状态指示器容器
  statusIndicator: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 分隔线
  divider: {
    height: "1px",
    backgroundColor: "var(--Basic_light-3)",
    marginTop: "auto",
    marginBottom: "0.625rem"
    // 10px
  },
  // 输入框组合（左侧）
  inputGroupLeft: {
    width: "70%",
    borderTopLeftRadius: "0.5rem",
    // 8px
    borderBottomLeftRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)"
  },
  // 输入框组合（右侧）
  inputGroupRight: {
    width: "30%",
    borderTopRightRadius: "0.5rem",
    // 8px
    borderBottomRightRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)"
  }
};
const BUY_PROXY_MODAL_STYLES = {
  // Modal 内容样式
  modalContent: {
    padding: 0,
    borderRadius: "1rem",
    // 16px
    overflow: "hidden",
    boxShadow: "0 0.25rem 0.75rem 0 rgba(0, 0, 0, 0.06), 0 0 1px 0 rgba(0, 0, 0, 0.25)"
  },
  // 弹窗头部
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1rem 1.25rem",
    // 16px 20px
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)"
  },
  // 弹窗标题
  headerTitle: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    color: "var(--Basic_light-10)"
  },
  // 关闭图标
  closeIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem",
    // 20px
    cursor: "pointer"
  },
  // 弹窗内容容器
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    // 16px
    padding: "1.25rem",
    // 20px
    maxHeight: "60vh",
    // 限制最大高度
    overflow: "hidden"
    // 隐藏溢出
  },
  // 折扣信息提示
  discountInfo: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    padding: "0.625rem 0.75rem",
    // 10px 12px
    background: "var(--Basic_light-0)",
    border: "1px solid rgba(0, 0, 0, 0.1)",
    borderRadius: "0.5rem",
    // 8px
    boxShadow: "0 0.25rem 1.25rem -0.125rem rgba(50, 50, 71, 0.15), 0 0 1px 0 rgba(12, 26, 75, 0.1)",
    flexShrink: 0
    // 防止被压缩
  },
  // 折扣信息图标
  discountIcon: {
    width: "1rem",
    // 16px
    height: "1rem"
    // 16px
  },
  // 折扣信息文本
  discountText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    color: "var(--Basic_light-10)"
  },
  // 代理卡片列表容器
  cardListContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    // 16px
    overflowY: "auto",
    // 允许垂直滚动
    maxHeight: "calc(60vh - 8rem)",
    // 减去其他元素的高度
    paddingRight: "0.5rem"
    // 为滚动条留出空间
  },
  // 代理卡片
  proxyCard: {
    flex: "0 0 calc(50% - 0.5rem)",
    // 一行两个，减去 gap 的一半
    display: "flex",
    flexDirection: "column",
    gap: "-2.25rem",
    // -36px
    background: "var(--Basic_light-0)",
    border: "1px solid #E4E9F2",
    borderRadius: "0.75rem",
    // 12px
    boxShadow: "0 0.625rem 1rem -0.1875rem rgba(16, 17, 19, 0.06), 0 0.25rem 0.5rem 0 rgba(16, 17, 19, 0.06)",
    overflow: "hidden",
    minHeight: "18rem"
    // 减小最小高度
  },
  // 卡片内容
  cardContent: {
    display: "flex",
    flexDirection: "column",
    gap: "0.625rem",
    // 10px
    padding: "1rem",
    // 16px
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(1.25rem)",
    // blur(20px)
    height: "100%"
    // 占满整个卡片高度
  },
  // 应用信息容器
  appInfoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1rem"
    // 16px
  },
  // Logo 占位
  logoPlaceholder: {
    width: "4rem",
    // 64px
    height: "4rem",
    // 64px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-2)",
    border: "1px solid rgba(0, 0, 0, 0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  // 应用名称容器
  appNameContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem"
    // 4px
  },
  // 应用名称
  appName: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    color: "var(--Basic_light-7)"
  },
  // 标签容器
  tagsContainer: {
    display: "flex",
    gap: "0.25rem"
    // 4px
  },
  // 标签
  tag: {
    padding: "0.125rem 0.25rem",
    // 2px 4px
    background: "var(--Basic_light-2)",
    borderRadius: "0.25rem",
    // 4px
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 400,
    lineHeight: "1rem",
    // 16px
    color: "var(--Basic_light-6)"
  },
  // 描述文本
  description: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    color: "var(--Basic_light-7)",
    display: "-webkit-box",
    WebkitLineClamp: 3,
    // 固定显示3行
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    minHeight: "calc(1.375rem * 3)"
    // 确保占据3行的高度
  },
  // 特别支持容器
  specialSupportContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem"
    // 4px
  },
  // 特别支持文本
  specialSupportText: {
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1.375rem",
    // 22px
    color: "#5050FA"
  },
  // 功能列表容器
  featureListContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.375rem",
    // 6px
    padding: "0.75rem",
    // 12px
    background: "#EDEDFF",
    borderRadius: "0.5rem"
    // 8px
  },
  // 功能项
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem"
    // 8px
  },
  // 功能图标
  featureIcon: {
    width: "0.875rem",
    // 14px
    height: "0.875rem"
    // 14px
  },
  // 功能文本
  featureText: {
    fontFamily: "PingFang SC",
    fontSize: "0.8125rem",
    // 13px
    fontWeight: 500,
    lineHeight: "1.375rem",
    // 22px
    color: "#5050FA"
  },
  // 购买按钮
  buyButton: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    padding: "0.375rem 1.25rem",
    // 6px 20px
    background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
    border: "none",
    borderRadius: "0.5rem",
    // 8px
    boxShadow: "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    marginTop: "auto"
    // 推到底部
  },
  // 购买按钮图标
  buyButtonIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem"
    // 20px
  },
  // 购买按钮文本
  buyButtonText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    lineHeight: "1.5rem",
    // 24px
    color: "#FFFFFF"
  },
  // 购买按钮背景图标
  buyButtonBgIcon: {
    position: "absolute",
    right: "-1.46875rem",
    // -23.5px
    top: "-1.46875rem",
    // -23.5px
    width: "3.1875rem",
    // 51px
    height: "3.1875rem",
    // 51px
    opacity: 0.1
  },
  // 更多代理提示容器
  moreProxyContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.875rem",
    // 14px
    padding: "0.75rem",
    // 12px
    background: "var(--Basic_light-2)",
    borderRadius: "0.75rem",
    // 12px
    flexShrink: 0
    // 防止被压缩
  },
  // 更多代理提示左侧
  moreProxyLeft: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    paddingLeft: "0.25rem",
    // 4px
    flex: 1
  },
  // 更多代理图标
  moreProxyIcon: {
    width: "1rem",
    // 16px
    height: "1rem"
    // 16px
  },
  // 更多代理文本
  moreProxyText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    color: "var(--Basic_light-7)"
  },
  // 联系我们按钮
  contactButton: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem",
    // 6px
    padding: "0.25rem 1rem",
    // 4px 16px
    background: "var(--Basic_light-0)",
    border: "1px solid #C5C5C5",
    borderRadius: "0.5rem",
    // 8px
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    cursor: "pointer"
  },
  // 联系我们图标
  contactIcon: {
    width: "1rem",
    // 16px
    height: "1rem"
    // 16px
  },
  // 联系我们文本
  contactText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    color: "var(--Basic_light-6)"
  },
  // 兑换区域
  redeemContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.625rem",
    // 10px
    padding: "1rem 1.25rem",
    // 16px 20px
    borderTop: "1px solid rgba(0, 0, 0, 0.1)",
    flexShrink: 0
    // 防止被压缩
  },
  // 兑换信息容器
  redeemInfoContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 0
  },
  // 兑换标题
  redeemTitle: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    color: "var(--Basic_light-6)"
  },
  // 兑换描述
  redeemDescription: {
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    color: "var(--app-text-muted)"
  },
  // 兑换输入容器
  redeemInputContainer: {
    display: "flex",
    width: "20rem"
    // 320px
  },
  // 兑换输入框
  redeemInput: {
    flex: 1,
    height: 40,
    borderRadius: "0.375rem 0 0 0.375rem",
    // 6px 0 0 6px
    borderRight: "none"
  },
  // 兑换按钮
  redeemButton: {
    height: 40,
    borderRadius: "0 0.375rem 0.375rem 0",
    // 0 6px 6px 0
    background: "#5050FA",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400
  }
};
const BUY_PROXY_DETAIL_MODAL_STYLES = {
  // Modal 内容样式
  modalContent: {
    padding: 0,
    borderRadius: "1rem",
    // 16px
    overflow: "hidden",
    boxShadow: "0 0.25rem 0.75rem 0 rgba(0, 0, 0, 0.06), 0 0 1px 0 rgba(0, 0, 0, 0.25)"
  },
  // 弹窗头部
  header: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    // 16px
    padding: "1rem 1.25rem",
    // 16px 20px
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)"
  },
  // 返回图标
  backIcon: {
    width: "1.5rem",
    // 24px
    height: "1.5rem",
    // 24px
    cursor: "pointer"
  },
  // 头部内容
  headerContent: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    // 16px
    flex: 1
  },
  // Logo 占位
  logoPlaceholder: {
    width: "3rem",
    // 48px
    height: "3rem",
    // 48px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-2)",
    border: "1px solid rgba(0, 0, 0, 0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  // 提供商信息容器
  providerInfoContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem"
    // 4px
  },
  // 提供商名称
  providerName: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    color: "var(--Basic_light-7)"
  },
  // 标签容器
  tagsContainer: {
    display: "flex",
    gap: "0.25rem"
    // 4px
  },
  // 标签
  tag: {
    padding: "0.125rem 0.25rem",
    // 2px 4px
    background: "var(--Basic_light-2)",
    borderRadius: "0.25rem",
    // 4px
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    color: "var(--Basic_light-6)"
  },
  // 关闭图标
  closeIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem",
    // 20px
    cursor: "pointer"
  },
  // 左侧表单容器
  formContainer: {
    padding: "1.25rem 3rem",
    // 20px 48px
    display: "flex",
    flexDirection: "column",
    gap: "1rem"
    // 16px
  },
  // 表单项容器
  formItemContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.625rem",
    // 10px
    width: "16rem"
    // 256px
  },
  // 表单标签
  formLabel: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    color: "var(--Basic_light-6)"
  },
  // 套餐选择容器
  packageContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.625rem"
    // 10px
  },
  // 套餐标题
  packageTitle: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    color: "var(--Basic_light-7)"
  },
  // 套餐列表
  packageList: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.6875rem"
    // 11px
  },
  // 套餐卡片
  packageCard: {
    width: "7.3125rem",
    // 117px
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "flex-start",
    // 内容左对齐
    gap: "0.5rem",
    // 8px
    padding: "0.75rem",
    // 12px
    borderRadius: "0.5rem",
    // 8px
    cursor: "pointer",
    position: "relative"
  },
  // 套餐卡片选中状态
  packageCardSelected: {
    background: "#EDEDFF",
    border: "1.5px solid #5050FA",
    boxShadow: "0 0 0 0.125rem rgba(111, 143, 114, 0.2)"
    // 0 0 0 2px
  },
  // 套餐卡片默认状态
  packageCardDefault: {
    background: "var(--Basic_light-1)",
    border: "none"
  },
  // 免费标签容器
  freeTagContainer: {
    position: "absolute",
    top: "-0.015625rem",
    // -0.25px
    right: 0,
    padding: "0.125rem 0.25rem 0.125rem 0.375rem",
    // 2px 4px 2px 6px
    background: "var(--Basic_light-0)",
    borderRadius: "0 0 0 0.375rem"
    // 0 0 0 6px
  },
  // 免费标签文本
  freeTagText: {
    fontFamily: "PingFang SC",
    fontSize: "0.6875rem",
    // 11px
    fontWeight: 600,
    color: "#5050FA"
  },
  // 套餐详情容器
  packageDetailContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem"
    // 4px
  },
  // 套餐流量容器
  packageTrafficContainer: {
    display: "flex",
    gap: "0.5rem"
    // 8px
  },
  // 套餐流量信息
  packageTrafficInfo: {
    display: "flex",
    alignItems: "center",
    gap: "0.125rem"
    // 2px
  },
  // 套餐流量值
  packageTrafficValue: {
    fontFamily: "DIN",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 700
  },
  // 套餐单价
  packagePricePerG: {
    fontFamily: "PingFang SC",
    fontSize: "0.625rem",
    // 10px
    color: "var(--app-text-muted)"
  },
  // 套餐总价容器
  packageTotalContainer: {
    display: "flex",
    alignItems: "center",
    // 垂直居中对齐
    gap: "0.5rem"
    // 8px
  },
  // 套餐总价
  packageTotalPrice: {
    fontFamily: "DIN",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 700,
    color: "var(--Basic_light-7)"
  },
  // 套餐总价标签
  packageTotalLabel: {
    fontFamily: "PingFang SC",
    fontSize: "0.625rem",
    // 10px
    color: "var(--Basic_light-7)"
  },
  // 特性容器
  featureContainer: {
    display: "flex",
    gap: "2.25rem",
    // 36px
    padding: "0.5rem 0.75rem",
    // 8px 12px
    background: "#EDEDFF",
    borderRadius: "0.5rem"
    // 8px
  },
  // 特性项
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem"
    // 8px
  },
  // 特性图标
  featureIcon: {
    width: "0.875rem",
    // 14px
    height: "0.875rem"
    // 14px
  },
  // 特性文本
  featureText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    color: "#5050FA"
  },
  // 时长选择容器
  durationContainer: {
    display: "flex",
    gap: "0.125rem",
    // 2px
    padding: "0.25rem",
    // 4px
    background: "rgba(255, 255, 255, 0.6)",
    border: "1px solid #C5CEE0",
    borderRadius: "0.375rem"
    // 6px
  },
  // 时长按钮
  durationButton: {
    flex: 1,
    padding: "0.25rem 0.75rem",
    // 4px 12px
    border: "none",
    borderRadius: "0.25rem",
    // 4px
    cursor: "pointer",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    whiteSpace: "nowrap"
  },
  // 时长按钮选中
  durationButtonSelected: {
    background: "#5050FA",
    fontWeight: 500,
    color: "#FFFFFF"
  },
  // 时长按钮默认
  durationButtonDefault: {
    background: "transparent",
    fontWeight: 400,
    color: "var(--app-text-primary)"
  },
  // 支付方式容器
  paymentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.625rem"
    // 10px
  },
  // 支付方式标题
  paymentTitle: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    color: "var(--Basic_light-7)"
  },
  // 支付方式列表
  paymentList: {
    display: "flex",
    gap: "0.625rem"
    // 10px
  },
  // 支付方式按钮
  paymentButton: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    padding: "0.75rem 1.5rem",
    // 12px 24px
    borderRadius: "0.5rem",
    // 8px
    cursor: "pointer",
    position: "relative"
  },
  // 支付方式按钮选中
  paymentButtonSelected: {
    background: "#EDEDFF",
    border: "1.5px solid #5050FA"
  },
  // 支付方式按钮默认
  paymentButtonDefault: {
    background: "var(--Basic_light-1)",
    border: "none"
  },
  // 支付方式图标
  paymentIcon: {
    width: "1.5rem",
    // 24px
    height: "1.5rem"
    // 24px
  },
  // 支付方式文本
  paymentText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem"
    // 14px
  },
  // 余额文本
  balanceText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    color: "#5050FA"
  },
  // 注意事项容器
  notesContainer: {
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px (从 13.5px 减小)
    color: "var(--app-text-muted)",
    // 灰色 (从 #000000 改为灰色)
    lineHeight: "1.125rem"
    // 18px (相应调整行高)
  },
  // 注意事项标题
  notesTitle: {
    fontWeight: 600,
    marginBottom: "0.25rem"
    // 4px
  },
  // 注意事项列表
  notesList: {
    display: "flex",
    flexDirection: "column",
    gap: "0.125rem"
    // 2px
  },
  // 底部价格容器
  priceContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "0.625rem",
    // 10px
    paddingTop: "1rem",
    // 16px
    borderTop: "1px solid rgba(0, 0, 0, 0.1)"
  },
  // 价格标签
  priceLabel: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    color: "var(--Basic_light-10)",
    flex: 1
  },
  // 总价行
  totalRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 现价
  currentPrice: {
    fontFamily: "DIN",
    fontSize: "1rem",
    // 16px
    fontWeight: 700,
    background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },
  // 支付按钮
  payButton: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    padding: "0.375rem 1.25rem",
    // 6px 20px
    background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
    border: "none",
    borderRadius: "0.5rem",
    // 8px
    boxShadow: "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden"
  },
  // 支付按钮文本
  payButtonText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    color: "#FFFFFF"
  },
  // 支付按钮背景图标
  payButtonBgIcon: {
    position: "absolute",
    right: "-1.46875rem",
    // -23.5px
    top: "-1.46875rem",
    // -23.5px
    width: "3.1875rem",
    // 51px
    height: "3.1875rem",
    // 51px
    opacity: 0.1
  },
  // 右侧订单容器
  orderContainer: {
    flex: 1,
    padding: "1.25rem 3rem 1.25rem 0",
    // 20px 48px 20px 0
    display: "flex",
    flexDirection: "column",
    gap: "1rem"
    // 16px
  },
  // 警告提示
  warningContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    padding: "0.625rem 0.75rem",
    // 10px 12px
    background: "var(--Basic_light-0)",
    border: "1px solid rgba(0, 0, 0, 0.1)",
    borderRadius: "0.5rem",
    // 8px
    boxShadow: "0 0.25rem 1.25rem -0.125rem rgba(50, 50, 71, 0.15), 0 0 1px 0 rgba(12, 26, 75, 0.1)"
  },
  // 警告图标
  warningIcon: {
    width: "1rem",
    // 16px
    height: "1rem"
    // 16px
  },
  // 警告文本
  warningText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    color: "var(--Basic_light-10)",
    flex: 1
  },
  // 订单详情卡片
  orderDetailCard: {
    background: "var(--Basic_light-1)",
    borderRadius: "0.625rem",
    // 10px
    padding: "0.875rem 0.875rem 1.5rem",
    // 14px 14px 24px
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem"
    // 24px
  },
  // 订单信息区块
  orderInfoSection: {
    display: "flex",
    flexDirection: "column",
    gap: "0.625rem"
    // 10px
  },
  // 订单信息标题容器
  orderInfoTitleContainer: {
    background: "var(--Basic_light-3)",
    borderRadius: "0.375rem",
    // 6px
    padding: "0.375rem"
    // 6px
  },
  // 订单信息标题
  orderInfoTitle: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    color: "rgba(0, 0, 0, 0.7)",
    paddingLeft: "0.25rem"
    // 4px
  },
  // 订单信息列表
  orderInfoList: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
    // 8px
  },
  // 订单信息行
  orderInfoRow: {
    display: "flex",
    alignItems: "center",
    padding: "0 0.625rem"
    // 0 10px
  },
  // 订单信息标签
  orderInfoLabel: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    color: "var(--Basic_light-10)",
    flex: 1
  },
  // 订单信息值
  orderInfoValue: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    color: "#5050FA"
  },
  // 右侧价格容器
  rightPriceContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "0.625rem",
    // 10px
    padding: "0 0.625rem"
    // 0 10px
  }
};
const PROXY_FORM_STYLES = {
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 必填标记
  requiredMark: {
    color: "red",
    marginLeft: 4
  },
  // 必填标记（小间距）
  requiredMarkSmall: {
    color: "red",
    marginLeft: 2
  },
  // 提交按钮
  submitButton: {
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)"
  },
  // 输入框
  formInput: {
    width: "25rem",
    // 400px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0px 2px 0px 0px
    height: 40
  },
  // API 测试按钮
  apiTestButton: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    height: 36
  },
  // API 预览文本
  apiPreviewText: {
    marginTop: "0.5rem",
    // 8px
    fontSize: "0.75rem",
    // 12px
    color: "var(--Basic_light-6, #2E3A59)"
  },
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    width: "100%",
    gap: "0.5rem"
    // 8px
  },
  // 测试结果容器
  testResultContainer: {
    marginTop: "1rem",
    // 16px
    fontSize: "0.875rem",
    // 14px
    display: "flex",
    alignItems: "flex-start",
    gap: "0.375rem",
    // 6px
    lineHeight: "1.25rem",
    // 20px
    wordBreak: "break-word",
    whiteSpace: "normal"
  }
};
const EMPTY_STATE_STYLES = {
  // 文本容器
  textContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch"
  },
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1.625rem",
    // 26px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "2rem"
    // 32px
  },
  // 描述
  description: {
    alignSelf: "stretch",
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 添加按钮
  addButton: {
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    height: 48,
    color: "var(--White, #FFF)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  }
};
const PROXY_STORE_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignSelf: "stretch",
    gap: "0.625rem"
    // 10px
    // padding: '1rem 1.25rem 1.25rem 1.875rem' // 16px 20px 20px 30px
  },
  // 代理表格区域
  tableArea: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignSelf: "stretch",
    gap: "0.625rem",
    // 10px
    height: "34.75rem"
    // 556px
  },
  // 功能操作栏
  toolbar: {
    display: "flex",
    flexDirection: "column",
    alignSelf: "stretch",
    gap: "0.625rem"
    // 10px
  },
  // 筛选行
  filterRow: {
    display: "flex",
    flexDirection: "row",
    gap: "0.625rem"
    // 10px
  },
  // 筛选标签组容器
  filterGroup: {
    display: "flex",
    flexDirection: "row",
    padding: "0.375rem",
    // 6px
    background: "var(--Basic_light-2)",
    borderRadius: "0.625rem"
    // 10px
  },
  // 筛选按钮（激活状态）
  filterButtonActive: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    padding: "0.25rem 1rem",
    // 4px 16px
    background: "#5050FA",
    borderRadius: "0.375rem",
    // 6px
    border: "none",
    cursor: "pointer",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    lineHeight: "1.5rem",
    // 24px
    color: "#FFFFFF",
    textAlign: "center"
  },
  // 筛选按钮（默认状态）
  filterButtonDefault: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    padding: "0.25rem 1rem",
    // 4px 16px
    background: "transparent",
    borderRadius: "0.625rem",
    // 10px
    border: "none",
    cursor: "pointer",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    color: "var(--Basic_light-7)",
    textAlign: "center"
  },
  // 代理类型图标
  proxyTypeIcon: {
    width: "0.875rem",
    // 14px
    height: "0.875rem"
    // 14px
  },
  // 已选择提示
  selectedHint: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    color: "var(--app-text-muted)"
  },
  // 空状态容器
  emptyContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    alignSelf: "stretch",
    gap: "2.25rem"
    // 36px
  },
  // 空状态图片
  emptyImage: {
    width: "15rem",
    // 240px
    height: "13.0625rem"
    // 209px
  },
  // 空状态文案区域
  emptyTextArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    alignSelf: "stretch",
    gap: "1rem"
    // 16px
  },
  // 空状态标题描述容器
  emptyTitleContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    alignSelf: "stretch",
    gap: "0.5rem"
    // 8px
  },
  // 空状态标题
  emptyTitle: {
    fontFamily: "PingFang SC",
    fontSize: "1.625rem",
    // 26px
    fontWeight: 600,
    lineHeight: "2rem",
    // 32px
    color: "var(--Basic_light-6)",
    textAlign: "center"
  },
  // 空状态描述
  emptyDescription: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    color: "var(--app-text-muted)",
    textAlign: "center"
  },
  // 按钮组
  buttonGroup: {
    display: "flex",
    flexDirection: "row",
    gap: "1rem"
    // 16px
  },
  // 添加代理按钮
  addButton: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    padding: "0.625rem 1.25rem",
    // 10px 20px
    height: "3rem",
    // 48px
    background: "var(--Basic_light-0)",
    border: "1px solid #C5C5C5",
    borderRadius: "0.5rem",
    // 8px
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    cursor: "pointer",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    color: "var(--Basic_light-6)"
  },
  // 添加代理按钮图标
  addButtonIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem"
    // 20px
  },
  // 购买代理按钮
  buyButton: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    padding: "0.75rem 1.25rem",
    // 12px 20px
    height: "3rem",
    // 48px
    background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
    border: "none",
    borderRadius: "0.5rem",
    // 8px
    boxShadow: "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
    cursor: "pointer",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    color: "#FFFFFF",
    position: "relative",
    overflow: "hidden"
  },
  // 购买代理按钮图标
  buyButtonIcon: {
    width: "1.5rem",
    // 24px
    height: "1.5rem"
    // 24px
  },
  // 购买代理按钮背景图标
  buyButtonBgIcon: {
    position: "absolute",
    right: "-0.71875rem",
    // -11.5px
    top: "-0.71875rem",
    // -11.5px
    width: "3.1875rem",
    // 51px
    height: "3.1875rem",
    // 51px
    opacity: 0.1
  }
};
const SET_GROUP_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0 0 0"
    // 5px 0 0 0
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.5rem 2.75rem 1.25rem 2.75rem",
    // 24px 44px 20px 44px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
    // 24px
    flex: "1 0 0"
  },
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 选择器
  select: {
    width: "18.5rem",
    // 296px
    height: 40
  },
  // 空状态提示
  emptyHint: {
    padding: "0.5rem",
    // 8px
    color: "var(--app-text-muted)"
  },
  // 选项行
  optionRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  // 创建新分组提示
  createNewHint: {
    padding: "0.5rem",
    // 8px
    cursor: "pointer",
    borderTop: "1px solid #eee"
  }
};
const EDIT_IP_CHECKER_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0 0 0"
    // 5px 0 0 0
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.5rem 2.75rem 1.25rem 2.75rem",
    // 24px 44px 20px 44px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
    // 24px
    flex: "1 0 0"
  },
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 选择器
  select: {
    width: "18.5rem",
    // 296px
    height: 40
  }
};
export {
  ADD_PAGE_STYLES as A,
  BUY_PROXY_DETAIL_MODAL_STYLES as B,
  EDIT_IP_CHECKER_MODAL_STYLES as E,
  FLAG_ICON_STYLES as F,
  PROXY_FORM_STYLES as P,
  SET_GROUP_MODAL_STYLES as S,
  BUY_PROXY_MODAL_STYLES as a,
  PROXY_STORE_STYLES as b,
  FONT_STYLES as c,
  EMPTY_STATE_STYLES as d,
  BATCH_ADD_STYLES as e,
  BATCH_ADD_PAGE_STYLES as f,
  pxToRem as p
};
