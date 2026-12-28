import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { S as Icon, T as _extends, s as request, b as useTranslation, M as Modal, B as Button } from "./index-DIDChr1b.js";
import { u as useAntdMessage } from "./useAntdMessage-BZr4QI7b.js";
import { D as Divider } from "./index-B915llSv.js";
import { P as Progress } from "./progress-D1Q7e0aZ.js";
var PlayCircleOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }, { "tag": "path", "attrs": { "d": "M719.4 499.1l-296.1-215A15.9 15.9 0 00398 297v430c0 13.1 14.8 20.5 25.3 12.9l296.1-215a15.9 15.9 0 000-25.8zm-257.6 134V390.9L628.5 512 461.8 633.1z" } }] }, "name": "play-circle", "theme": "outlined" };
var PlayCircleOutlined = function PlayCircleOutlined2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon, _extends({}, props, {
    ref,
    icon: PlayCircleOutlined$1
  }));
};
var RefIcon = /* @__PURE__ */ reactExports.forwardRef(PlayCircleOutlined);
const TASK_GUIDE_MODAL_STYLES = {
  // 标题容器
  titleContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
  },
  // 标题行
  titleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: "2rem",
    marginBottom: "0.5rem"
  },
  // 标题文本
  title: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    fontWeight: 600,
    lineHeight: "1.5rem"
  },
  // 奖励徽章
  rewardBadge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "0.375rem 0.75rem",
    borderRadius: "1rem",
    background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
    boxShadow: "0 2px 8px rgba(255, 165, 0, 0.3)"
  },
  // 奖励文本
  rewardText: {
    color: "#fff",
    fontFamily: "PingFang SC",
    fontSize: "0.8125rem",
    fontWeight: 600,
    lineHeight: "1.25rem",
    textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
    whiteSpace: "nowrap"
  },
  // 进度信息容器
  progressInfo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "0.25rem"
  },
  // 进度文本
  progressText: {
    color: "var(--app-text-secondary)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: "1.375rem"
  },
  // 进度百分比
  progressPercent: {
    color: "var(--Global-Colors-Navy-400)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    fontWeight: 600,
    lineHeight: "1.375rem"
  },
  // 进度条样式
  progress: {
    strokeColor: {
      "0%": "#5050FA",
      "100%": "#7070FF"
    },
    trailColor: "var(--app-border)",
    strokeWidth: 8
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0 1.25rem 0"
  },
  // 任务列表容器
  taskList: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem"
  },
  // 任务卡片
  taskCard: {
    border: "1px solid var(--app-border)",
    borderRadius: "0.5rem",
    padding: "1rem",
    transition: "all 0.3s ease",
    backgroundColor: "var(--app-card-bg)",
    cursor: "default"
  },
  // 任务头部
  taskHeader: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: "0.75rem"
  },
  // 任务标题容器
  taskTitleContainer: {
    display: "flex",
    alignItems: "center",
    flex: 1,
    gap: "0.5rem",
    flexWrap: "wrap"
  },
  // 任务编号徽章
  taskNumber: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "1.5rem",
    height: "1.5rem",
    borderRadius: "0.25rem",
    backgroundColor: "var(--Global-Colors-Navy-400)",
    color: "#fff",
    fontSize: "0.875rem",
    fontWeight: 600,
    padding: "0 0.375rem",
    flexShrink: 0
  },
  // 任务标题
  taskTitle: {
    color: "var(--app-text-primary)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 600,
    lineHeight: "1.5rem"
  },
  // 任务内容区域（左右布局）
  taskContent: {
    display: "flex",
    gap: "1rem",
    alignItems: "flex-start"
  },
  // 步骤列表容器
  stepList: {
    flex: 1,
    minWidth: 0
  },
  // 步骤文本
  stepText: {
    color: "var(--app-text-secondary)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: "1.5",
    marginBottom: "0.25rem"
  },
  // 警告框
  warningBox: {
    marginTop: "0.75rem",
    padding: "0.75rem",
    backgroundColor: "rgba(255, 193, 7, 0.08)",
    borderLeft: "3px solid #ffc107",
    borderRadius: "0.25rem",
    fontSize: "0.875rem",
    color: "#d48806",
    lineHeight: "1.5",
    display: "flex",
    alignItems: "flex-start",
    gap: "0.5rem"
  },
  // 警告图标
  warningIcon: {
    flexShrink: 0
  },
  // 底部提示文本
  completionText: {
    textAlign: "center",
    fontSize: "0.875rem",
    color: "var(--app-text-muted)",
    marginTop: "1rem",
    fontFamily: "PingFang SC",
    lineHeight: "1.375rem"
  },
  // 视频预览容器
  videoPreviewContainer: {
    width: "18.75rem",
    flexShrink: 0
  },
  // 视频预览区域
  videoPreview: {
    position: "relative",
    width: "100%",
    height: "10.5rem",
    borderRadius: "0.5rem",
    overflow: "hidden",
    cursor: "pointer",
    backgroundColor: "#000",
    transition: "transform 0.2s ease, box-shadow 0.2s ease"
  },
  // 视频占位符
  videoPlaceholder: {
    width: "100%",
    height: "10.5rem",
    borderRadius: "0.5rem",
    backgroundColor: "var(--app-hover-bg)",
    border: "1px dashed var(--app-border)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem"
  },
  // 占位符图标
  placeholderIcon: {
    fontSize: "2.5rem",
    color: "var(--app-text-muted)",
    opacity: 0.5
  },
  // 占位符文本
  placeholderText: {
    color: "var(--app-text-muted)",
    fontSize: "0.875rem",
    fontFamily: "PingFang SC"
  },
  // 视频缩略图
  videoThumbnail: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block"
  },
  // 视频遮罩层
  videoOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    transition: "background-color 0.2s ease"
  },
  // 播放图标
  playIcon: {
    fontSize: "3rem",
    color: "#fff",
    opacity: 0.9,
    transition: "transform 0.2s ease, opacity 0.2s ease"
  },
  // 播放文本
  playText: {
    color: "#fff",
    fontSize: "0.875rem",
    fontWeight: 500,
    fontFamily: "PingFang SC",
    opacity: 0.9
  },
  // 视频容器
  videoContainer: {
    width: "100%",
    backgroundColor: "#000",
    borderRadius: "0.5rem",
    overflow: "hidden"
  },
  // 视频元素
  video: {
    width: "100%",
    height: "auto",
    maxHeight: "70vh",
    display: "block"
  },
  // 底部区域
  bottomSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
    marginTop: "1.5rem",
    paddingTop: "1.5rem",
    borderTop: "1px solid var(--app-border)"
  },
  // 开始问答按钮
  startQuizButton: {
    borderRadius: "0.375rem",
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "#fff",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 500,
    lineHeight: "1.5rem",
    height: "2.5rem",
    minWidth: "15rem",
    padding: "0 2rem"
  },
  // 问答预告信息
  quizPreInfo: {
    color: "var(--app-text-secondary)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: "1.375rem",
    textAlign: "center"
  },
  // 问答区域
  quizSection: {
    marginTop: "1.5rem",
    paddingTop: "1.5rem",
    borderTop: "1px solid var(--app-border)"
  },
  // 问答头部
  quizHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "1.5rem"
  },
  // 问答标题
  quizTitle: {
    color: "var(--app-text-primary)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    fontWeight: 600,
    lineHeight: "1.5rem"
  },
  // 问答信息
  quizInfo: {
    color: "var(--app-text-muted)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: "1.375rem"
  },
  // 问答结果
  quizResult: {
    padding: "0.75rem 1rem",
    borderRadius: "0.5rem",
    marginBottom: "1rem",
    textAlign: "center"
  },
  // 问答结果 - 成功
  quizResultSuccess: {
    color: "#52c41a",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 600
  },
  // 问答结果 - 错误
  quizResultError: {
    color: "#ff4d4f",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 600
  },
  // 问题容器
  quizQuestion: {
    marginBottom: "1.5rem"
  },
  // 问题文本
  questionText: {
    color: "var(--app-text-primary)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: "1.5",
    marginBottom: "0.75rem"
  },
  // 答案选项容器
  answerOptions: {
    display: "flex",
    gap: "1rem"
  },
  // 答案按钮
  answerButton: {
    borderRadius: "0.375rem",
    border: "1px solid var(--app-border)",
    background: "var(--app-card-bg)",
    color: "var(--app-text-primary)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: "1.375rem",
    height: "2.25rem",
    minWidth: "5rem",
    transition: "all 0.2s ease"
  },
  // 答案按钮 - 选中
  answerButtonSelected: {
    borderRadius: "0.375rem",
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-25, #EDEDFF)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    fontWeight: 600,
    lineHeight: "1.375rem",
    height: "2.25rem",
    minWidth: "5rem"
  },
  // 问答操作按钮容器
  quizActions: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginTop: "2rem"
  },
  // 提交按钮
  submitButton: {
    borderRadius: "0.375rem",
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "#fff",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 500,
    lineHeight: "1.5rem",
    height: "2.5rem",
    minWidth: "10rem"
  },
  // 重试按钮
  retryButton: {
    borderRadius: "0.375rem",
    border: "1px solid var(--app-border)",
    background: "var(--app-card-bg)",
    color: "var(--app-text-primary)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 400,
    lineHeight: "1.5rem",
    height: "2.5rem",
    minWidth: "8rem"
  },
  // 完成按钮
  finishButton: {
    borderRadius: "0.375rem",
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "#fff",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 500,
    lineHeight: "1.5rem",
    height: "2.5rem",
    minWidth: "8rem"
  },
  // 领取奖励按钮
  claimRewardButton: {
    borderRadius: "0.375rem",
    border: "1px solid #52c41a",
    background: "#52c41a",
    color: "#fff",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 500,
    lineHeight: "1.5rem",
    height: "2.5rem",
    minWidth: "8rem",
    marginRight: "0.75rem"
  },
  // 奖励已领取文本
  rewardClaimedText: {
    color: "#52c41a",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 500,
    lineHeight: "2.5rem",
    marginRight: "0.75rem"
  }
};
const checkGuideCompleted = async () => {
  const response = await request("/api/user-guide/completed", { method: "GET" });
  return response.data;
};
const submitQuiz = async (data) => {
  const response = await request("/api/user-guide/quiz", {
    method: "POST",
    data
  });
  return response.data;
};
const getQuizStatus = async () => {
  const response = await request("/api/user-guide/quiz/status", {
    method: "GET"
  });
  return response.data;
};
const TaskGuideModal = ({ open, onClose }) => {
  const { t } = useTranslation(["common"]);
  const message = useAntdMessage();
  const [videoModalOpen, setVideoModalOpen] = reactExports.useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = reactExports.useState("");
  const [currentVideoTitle, setCurrentVideoTitle] = reactExports.useState("");
  const [showQuiz, setShowQuiz] = reactExports.useState(false);
  const [quizAnswers, setQuizAnswers] = reactExports.useState({
    1: null,
    2: null,
    3: null
  });
  const [quizStartTime, setQuizStartTime] = reactExports.useState(0);
  const [quizEndTime, setQuizEndTime] = reactExports.useState(0);
  const [quizSubmitted, setQuizSubmitted] = reactExports.useState(false);
  const [quizStatus, setQuizStatus] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [watchedVideos, setWatchedVideos] = reactExports.useState(/* @__PURE__ */ new Set());
  const [isCompleted, setIsCompleted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (open) {
      loadQuizStatus();
      checkCompleted();
    }
  }, [open]);
  const loadQuizStatus = async () => {
    try {
      const status = await getQuizStatus();
      setQuizStatus(status);
    } catch (error) {
      console.error("加载答题状态失败:", error);
    }
  };
  const checkCompleted = async () => {
    try {
      const result = await checkGuideCompleted();
      setIsCompleted(result.completed);
    } catch (error) {
      console.error("检查完成状态失败:", error);
    }
  };
  const [tasks] = reactExports.useState([
    {
      id: 1,
      title: t("common:taskGuide.task1.title", { defaultValue: "批量创建 3 个浏览器环境" }),
      steps: [
        t("common:taskGuide.task1.step1", {
          defaultValue: "进入客户端主页面 → 点击「批量导入/创建」"
        }),
        t("common:taskGuide.task1.step2", {
          defaultValue: "位于「快速创建」输入环境数量 3"
        }),
        t("common:taskGuide.task1.step3", {
          defaultValue: "如需配置环境参数可以点击「其他设置」右侧展开设置"
        }),
        t("common:taskGuide.task1.step4", { defaultValue: "点击确认" })
      ],
      videoUrl: new URL("" + new URL("task-1-Cj2xDOnq.mp4", import.meta.url).href, import.meta.url).href
    },
    {
      id: 2,
      title: t("common:taskGuide.task2.title", { defaultValue: "批量启动 3 个浏览器环境" }),
      steps: [
        t("common:taskGuide.task2.step1", { defaultValue: "进入客户端位于「环境管理」" }),
        t("common:taskGuide.task2.step2", { defaultValue: "勾选 3 个环境" }),
        t("common:taskGuide.task2.step3", { defaultValue: "点击「批量启动」" }),
        t("common:taskGuide.task2.step4", { defaultValue: "启动状态变为打开中" }),
        t("common:taskGuide.task2.step5", { defaultValue: "确认 3 个窗口打开" })
      ],
      videoUrl: new URL("" + new URL("task-2-C_OaWjLq.mp4", import.meta.url).href, import.meta.url).href
    },
    {
      id: 3,
      title: t("common:taskGuide.task3.title", { defaultValue: "批量更换代理并检测" }),
      steps: [
        t("common:taskGuide.task3.step1", { defaultValue: "勾选 3 个环境" }),
        t("common:taskGuide.task3.step2", { defaultValue: "批量操作「修改代理」" }),
        t("common:taskGuide.task3.step3", {
          defaultValue: "选择「自定义」填写代理信息"
        }),
        t("common:taskGuide.task3.step4", { defaultValue: "代理协议建议选 socks5" }),
        t("common:taskGuide.task3.step5", { defaultValue: "点击「检测代理」" }),
        t("common:taskGuide.task3.step6", { defaultValue: "显示 IP 归属地" })
      ],
      warning: t("common:taskGuide.task3.warning", {
        defaultValue: "检测失败 → 检测本地浏览器是否能正常访问 Youtube（中国用户需要开启 VPN）→ 检查代理格式是否正确填入"
      }),
      videoUrl: new URL("" + new URL("task-3-Er-pVxRt.mp4", import.meta.url).href, import.meta.url).href
    },
    {
      id: 4,
      title: t("common:taskGuide.task4.title", { defaultValue: "导入扩展并配置到环境启动" }),
      steps: [
        t("common:taskGuide.task4.step1", { defaultValue: "进入「扩展」" }),
        t("common:taskGuide.task4.step2", { defaultValue: "点击「添加扩展」" }),
        t("common:taskGuide.task4.step3", { defaultValue: "上传谷歌商店 url" }),
        t("common:taskGuide.task4.step4", {
          defaultValue: "浏览器插件出现扩展打开安装按钮"
        }),
        t("common:taskGuide.task4.step5", {
          defaultValue: "点扩展上的 3 个点完成扩展配置"
        }),
        t("common:taskGuide.task4.step6", { defaultValue: "启动环境" }),
        t("common:taskGuide.task4.step7", { defaultValue: "确认工具栏出现扩展图标" })
      ],
      videoUrl: new URL("" + new URL("task-4-BH08QQdy.mp4", import.meta.url).href, import.meta.url).href
    },
    {
      id: 5,
      title: t("common:taskGuide.task5.title", { defaultValue: "添加 1 名团队成员" }),
      steps: [
        t("common:taskGuide.task5.step1", { defaultValue: "进入「团队」" }),
        t("common:taskGuide.task5.step2", { defaultValue: "点击「邀请成员」" }),
        t("common:taskGuide.task5.step3", { defaultValue: "点击「创建成员账户」" }),
        t("common:taskGuide.task5.step4", { defaultValue: "设置员工登录密码" }),
        t("common:taskGuide.task5.step5", { defaultValue: "选择范围后确认" }),
        t("common:taskGuide.task5.step6", { defaultValue: "创建成功" }),
        t("common:taskGuide.task5.step7", { defaultValue: "员工账户登录" })
      ],
      videoUrl: new URL("" + new URL("task-5-DYT0OHkO.mp4", import.meta.url).href, import.meta.url).href
    }
  ]);
  const completedCount = watchedVideos.size;
  const totalCount = tasks.length;
  const progress = Math.round(completedCount / totalCount * 100);
  const handlePlayVideo = (videoUrl, title, taskId) => {
    setCurrentVideoUrl(videoUrl);
    setCurrentVideoTitle(title);
    setVideoModalOpen(true);
    setWatchedVideos((prev) => new Set(prev).add(taskId));
  };
  const handleCloseVideo = () => {
    setVideoModalOpen(false);
    setCurrentVideoUrl("");
    setCurrentVideoTitle("");
  };
  const handleStartQuiz = () => {
    if (watchedVideos.size < totalCount) {
      message.warning(
        t("common:taskGuide.watchAllVideos", {
          defaultValue: `请先观看所有演示视频（已观看 ${watchedVideos.size}/${totalCount}）`
        })
      );
      return;
    }
    setShowQuiz(true);
    setQuizStartTime(Date.now());
    setQuizAnswers({ 1: null, 2: null, 3: null });
    setQuizSubmitted(false);
    setQuizEndTime(0);
  };
  const handleAnswerSelect = (questionId, answer) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };
  const handleSubmitQuiz = async () => {
    const allAnswered = Object.values(quizAnswers).every((answer) => answer !== null);
    if (!allAnswered) {
      message.warning(t("common:taskGuide.pleaseAnswerAll", { defaultValue: "请回答所有问题" }));
      return;
    }
    try {
      setLoading(true);
      const timeSpent = Math.floor((Date.now() - quizStartTime) / 1e3);
      const result = await submitQuiz({
        answers: quizAnswers,
        timeSpent,
        claimReward: false
      });
      setQuizEndTime(Date.now());
      setQuizSubmitted(true);
      setQuizStatus(result);
      if (result.isCorrect) {
        message.success(
          t("common:taskGuide.quizSuccess", {
            time: timeSpent
          })
        );
      } else {
        message.error(
          t("common:taskGuide.quizError", {
            defaultValue: "✗ 答案有误，请重新作答"
          })
        );
      }
    } catch (error) {
      console.error("提交答题失败:", error);
      message.error(t("common:taskGuide.submitFailed", { defaultValue: "提交失败，请重试" }));
    } finally {
      setLoading(false);
    }
  };
  const handleRetryQuiz = () => {
    setQuizAnswers({ 1: null, 2: null, 3: null });
    setQuizSubmitted(false);
    setQuizStartTime(Date.now());
    setQuizEndTime(0);
  };
  const getElapsedTime = () => {
    if (quizStartTime === 0) return 0;
    const endTime = quizEndTime || Date.now();
    return Math.floor((endTime - quizStartTime) / 1e3);
  };
  const checkAnswers = () => {
    if (quizStatus?.isCorrect !== void 0) {
      return quizStatus.isCorrect;
    }
    const correctAnswers = { 1: true, 2: true, 3: true };
    return Object.keys(correctAnswers).every(
      (key) => quizAnswers[Number(key)] === correctAnswers[Number(key)]
    );
  };
  const handleClaimReward = async () => {
    if (!quizStatus?.passed) {
      message.warning(t("common:taskGuide.passQuizFirst", { defaultValue: "请先通过答题" }));
      return;
    }
    if (quizStatus?.rewardClaimed) {
      message.info(t("common:taskGuide.rewardAlreadyClaimed", { defaultValue: "奖励已领取" }));
      return;
    }
    try {
      setLoading(true);
      const timeSpent = quizStatus.bestTime || getElapsedTime();
      const result = await submitQuiz({
        answers: quizAnswers,
        timeSpent,
        claimReward: true
      });
      setQuizStatus(result);
      if (result.rewardClaimed) {
        message.success(
          t("common:taskGuide.rewardClaimSuccess", {
            defaultValue: "🎉 恭喜！已成功领取 9 个静态数据中心 IP"
          })
        );
        setTimeout(() => {
          onClose();
        }, 2e3);
      }
    } catch (error) {
      console.error("领取奖励失败:", error);
      message.error(t("common:taskGuide.claimFailed", { defaultValue: "领取失败，请重试" }));
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.titleContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.titleRow, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: TASK_GUIDE_MODAL_STYLES.title, children: t("common:taskGuide.title", { defaultValue: "新手指引" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.rewardBadge, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: TASK_GUIDE_MODAL_STYLES.rewardText, children: [
            "✅",
            " ",
            t("common:taskGuide.rewardText", {
              defaultValue: "完成新手引导 + 答题通关，免费领 9 个静态数据中心 IP"
            }),
            " ",
            "✨"
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Progress,
          {
            percent: progress,
            strokeColor: TASK_GUIDE_MODAL_STYLES.progress.strokeColor,
            trailColor: TASK_GUIDE_MODAL_STYLES.progress.trailColor,
            showInfo: false,
            strokeWidth: TASK_GUIDE_MODAL_STYLES.progress.strokeWidth
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.progressInfo, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: TASK_GUIDE_MODAL_STYLES.progressText, children: [
            t("common:taskGuide.completed", { defaultValue: "已完成" }),
            " ",
            completedCount,
            "/",
            totalCount
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: TASK_GUIDE_MODAL_STYLES.progressPercent, children: [
            progress,
            "%"
          ] })
        ] })
      ] }),
      open,
      onCancel: onClose,
      footer: null,
      width: 800,
      centered: true,
      styles: {
        body: {
          maxHeight: "65vh",
          overflowY: "auto",
          padding: "1.5rem 1.5rem 1rem"
        }
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: TASK_GUIDE_MODAL_STYLES.divider }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.taskList, children: tasks.map((task, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.taskCard, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.taskHeader, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.taskTitleContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: TASK_GUIDE_MODAL_STYLES.taskNumber, children: index + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: TASK_GUIDE_MODAL_STYLES.taskTitle, children: task.title }),
            watchedVideos.has(task.id) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                style: {
                  marginLeft: "0.5rem",
                  color: "#52c41a",
                  fontSize: "1rem",
                  fontWeight: 500
                },
                children: [
                  "✓ ",
                  t("common:taskGuide.videoWatched", { defaultValue: "已观看" })
                ]
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.taskContent, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.stepList, children: [
              task.steps.map((step, stepIndex) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.stepText, children: [
                stepIndex + 1,
                ". ",
                step
              ] }, stepIndex)),
              task.warning && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.warningBox, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: TASK_GUIDE_MODAL_STYLES.warningIcon, children: "⚠️" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: task.warning })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.videoPreviewContainer, children: task.videoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: TASK_GUIDE_MODAL_STYLES.videoPreview,
                onClick: () => handlePlayVideo(task.videoUrl, task.title, task.id),
                onMouseEnter: (e) => {
                  const target = e.currentTarget;
                  target.style.transform = "scale(1.02)";
                  target.style.boxShadow = "0 0.5rem 1.5rem rgba(80, 80, 250, 0.2)";
                  const overlay = target.querySelector("[data-overlay]");
                  if (overlay) overlay.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
                  const icon = target.querySelector("[data-play-icon]");
                  if (icon) {
                    icon.style.transform = "scale(1.1)";
                    icon.style.opacity = "1";
                  }
                },
                onMouseLeave: (e) => {
                  const target = e.currentTarget;
                  target.style.transform = "scale(1)";
                  target.style.boxShadow = "none";
                  const overlay = target.querySelector("[data-overlay]");
                  if (overlay) overlay.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
                  const icon = target.querySelector("[data-play-icon]");
                  if (icon) {
                    icon.style.transform = "scale(1)";
                    icon.style.opacity = "0.9";
                  }
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "video",
                    {
                      src: task.videoUrl,
                      style: TASK_GUIDE_MODAL_STYLES.videoThumbnail,
                      preload: "metadata",
                      muted: true
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.videoOverlay, "data-overlay": true, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon, { style: TASK_GUIDE_MODAL_STYLES.playIcon, "data-play-icon": true }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: TASK_GUIDE_MODAL_STYLES.playText, children: t("common:taskGuide.clickToEnlarge", { defaultValue: "点击放大观看" }) })
                  ] })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.videoPlaceholder, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon, { style: TASK_GUIDE_MODAL_STYLES.placeholderIcon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: TASK_GUIDE_MODAL_STYLES.placeholderText, children: t("common:taskGuide.noVideo", { defaultValue: "暂无演示视频" }) })
            ] }) })
          ] })
        ] }, task.id)) }),
        !showQuiz ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.bottomSection, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.completionText, children: t("common:taskGuide.guideText", {
            defaultValue: "按照以上步骤完成新手任务，快速上手 TgeBrowser"
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.quizPreInfo, children: t("common:taskGuide.quizPreInfo") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleStartQuiz,
              style: TASK_GUIDE_MODAL_STYLES.startQuizButton,
              disabled: watchedVideos.size < totalCount,
              children: t("common:taskGuide.startQuiz", { defaultValue: "我已学习完毕，可以开始问答" })
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.quizSection, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.quizHeader, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: TASK_GUIDE_MODAL_STYLES.quizTitle, children: t("common:taskGuide.quizTitle", { defaultValue: "知识测试" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: TASK_GUIDE_MODAL_STYLES.quizInfo, children: t("common:taskGuide.quizInfo", {
              defaultValue: "预计花费 15 秒 · 共 3 题 · 可重试"
            }) })
          ] }),
          quizSubmitted && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.quizResult, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: checkAnswers() ? TASK_GUIDE_MODAL_STYLES.quizResultSuccess : TASK_GUIDE_MODAL_STYLES.quizResultError, children: checkAnswers() ? t("common:taskGuide.quizSuccess", {
            time: getElapsedTime()
          }) : t("common:taskGuide.quizError", {
            defaultValue: "✗ 答案有误，请重新作答"
          }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.quizQuestion, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.questionText, children: [
              "1.",
              " ",
              t("common:taskGuide.question1", {
                defaultValue: "浏览器窗口放置海外代理想顺利代理，本地网络环境是否需要保持海外网络的正常访问？（能正常打开 YouTube、Twitter 等）"
              })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.answerOptions, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: quizAnswers[1] === true ? TASK_GUIDE_MODAL_STYLES.answerButtonSelected : TASK_GUIDE_MODAL_STYLES.answerButton,
                  onClick: () => handleAnswerSelect(1, true),
                  disabled: quizSubmitted,
                  children: t("common:taskGuide.yes", { defaultValue: "是" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: quizAnswers[1] === false ? TASK_GUIDE_MODAL_STYLES.answerButtonSelected : TASK_GUIDE_MODAL_STYLES.answerButton,
                  onClick: () => handleAnswerSelect(1, false),
                  disabled: quizSubmitted,
                  children: t("common:taskGuide.no", { defaultValue: "否" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.quizQuestion, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.questionText, children: [
              "2.",
              " ",
              t("common:taskGuide.question2", {
                defaultValue: "插件拓展通过谷歌商店正常导入客户端，本地网络环境是否需要保持海外网络的正常访问？（能正常打开 YouTube、Twitter 等）"
              })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.answerOptions, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: quizAnswers[2] === true ? TASK_GUIDE_MODAL_STYLES.answerButtonSelected : TASK_GUIDE_MODAL_STYLES.answerButton,
                  onClick: () => handleAnswerSelect(2, true),
                  disabled: quizSubmitted,
                  children: t("common:taskGuide.yes", { defaultValue: "是" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: quizAnswers[2] === false ? TASK_GUIDE_MODAL_STYLES.answerButtonSelected : TASK_GUIDE_MODAL_STYLES.answerButton,
                  onClick: () => handleAnswerSelect(2, false),
                  disabled: quizSubmitted,
                  children: t("common:taskGuide.no", { defaultValue: "否" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.quizQuestion, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.questionText, children: [
              "3.",
              " ",
              t("common:taskGuide.question3", {
                defaultValue: "Tge 指纹浏览器是否可以放置国内代理？"
              })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.answerOptions, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: quizAnswers[3] === true ? TASK_GUIDE_MODAL_STYLES.answerButtonSelected : TASK_GUIDE_MODAL_STYLES.answerButton,
                  onClick: () => handleAnswerSelect(3, true),
                  disabled: quizSubmitted,
                  children: t("common:taskGuide.yes", { defaultValue: "是" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: quizAnswers[3] === false ? TASK_GUIDE_MODAL_STYLES.answerButtonSelected : TASK_GUIDE_MODAL_STYLES.answerButton,
                  onClick: () => handleAnswerSelect(3, false),
                  disabled: quizSubmitted,
                  children: t("common:taskGuide.no", { defaultValue: "否" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.quizActions, children: !quizSubmitted ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleSubmitQuiz,
              style: TASK_GUIDE_MODAL_STYLES.submitButton,
              disabled: Object.values(quizAnswers).some((answer) => answer === null),
              loading,
              children: t("common:taskGuide.submit", { defaultValue: "提交答案" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            !checkAnswers() && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: handleRetryQuiz, style: TASK_GUIDE_MODAL_STYLES.retryButton, disabled: loading, children: t("common:taskGuide.retry", { defaultValue: "重新作答" }) }),
            checkAnswers() && !isCompleted && !quizStatus?.rewardClaimed && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleClaimReward,
                style: TASK_GUIDE_MODAL_STYLES.claimRewardButton,
                loading,
                type: "primary",
                children: t("common:taskGuide.claimReward", { defaultValue: "领取奖励" })
              }
            ),
            (quizStatus?.rewardClaimed || isCompleted) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TASK_GUIDE_MODAL_STYLES.rewardClaimedText, children: [
              "✅",
              " ",
              isCompleted ? t("common:taskGuide.completed", { defaultValue: "已完成" }) : t("common:taskGuide.rewardClaimed", { defaultValue: "奖励已领取" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onClose, style: TASK_GUIDE_MODAL_STYLES.finishButton, disabled: loading, children: t("common:taskGuide.finish", { defaultValue: "完成" }) })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Modal,
          {
            title: currentVideoTitle,
            open: videoModalOpen,
            onCancel: handleCloseVideo,
            footer: null,
            width: 900,
            centered: true,
            destroyOnClose: true,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TASK_GUIDE_MODAL_STYLES.videoContainer, children: currentVideoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "video",
              {
                controls: true,
                autoPlay: true,
                style: TASK_GUIDE_MODAL_STYLES.video,
                src: currentVideoUrl,
                onError: (e) => {
                  console.error("视频加载失败:", e);
                },
                children: t("common:taskGuide.videoNotSupported", {
                  defaultValue: "您的浏览器不支持视频播放"
                })
              }
            ) })
          }
        )
      ]
    }
  );
};
export {
  TaskGuideModal as T,
  checkGuideCompleted as c
};
