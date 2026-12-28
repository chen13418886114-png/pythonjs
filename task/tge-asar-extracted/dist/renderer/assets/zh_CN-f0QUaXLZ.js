import { g as getDefaultExportFromCjs } from "./react-dnd-vendor-BCI56p8z.js";
import { r as requireInteropRequireDefault, a as requireObjectSpread2 } from "./objectSpread2-6CgTJEm6.js";
import { r as requireCommon } from "./common-CqM5Sf0_.js";
function _mergeNamespaces(n, m) {
  for (var i = 0; i < m.length; i++) {
    const e = m[i];
    if (typeof e !== "string" && !Array.isArray(e)) {
      for (const k in e) {
        if (k !== "default" && !(k in n)) {
          const d = Object.getOwnPropertyDescriptor(e, k);
          if (d) {
            Object.defineProperty(n, k, d.get ? d : {
              enumerable: true,
              get: () => e[k]
            });
          }
        }
      }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
var zh_CN$8 = {};
var zh_CN$7 = {};
var hasRequiredZh_CN$6;
function requireZh_CN$6() {
  if (hasRequiredZh_CN$6) return zh_CN$7;
  hasRequiredZh_CN$6 = 1;
  Object.defineProperty(zh_CN$7, "__esModule", {
    value: true
  });
  zh_CN$7.default = void 0;
  var locale = {
    // Options
    items_per_page: "条/页",
    jump_to: "跳至",
    jump_to_confirm: "确定",
    page: "页",
    // Pagination
    prev_page: "上一页",
    next_page: "下一页",
    prev_5: "向前 5 页",
    next_5: "向后 5 页",
    prev_3: "向前 3 页",
    next_3: "向后 3 页",
    page_size: "页码"
  };
  zh_CN$7.default = locale;
  return zh_CN$7;
}
var zh_CN$6 = {};
var zh_CN$5 = {};
var zh_CN$4 = {};
var hasRequiredZh_CN$5;
function requireZh_CN$5() {
  if (hasRequiredZh_CN$5) return zh_CN$4;
  hasRequiredZh_CN$5 = 1;
  var _interopRequireDefault = requireInteropRequireDefault().default;
  Object.defineProperty(zh_CN$4, "__esModule", {
    value: true
  });
  zh_CN$4.default = void 0;
  var _objectSpread2 = _interopRequireDefault(requireObjectSpread2());
  var _common = requireCommon();
  var locale = (0, _objectSpread2.default)((0, _objectSpread2.default)({}, _common.commonLocale), {}, {
    locale: "zh_CN",
    today: "今天",
    now: "此刻",
    backToToday: "返回今天",
    ok: "确定",
    timeSelect: "选择时间",
    dateSelect: "选择日期",
    weekSelect: "选择周",
    clear: "清除",
    week: "周",
    month: "月",
    year: "年",
    previousMonth: "上个月 (翻页上键)",
    nextMonth: "下个月 (翻页下键)",
    monthSelect: "选择月份",
    yearSelect: "选择年份",
    decadeSelect: "选择年代",
    previousYear: "上一年 (Control键加左方向键)",
    nextYear: "下一年 (Control键加右方向键)",
    previousDecade: "上一年代",
    nextDecade: "下一年代",
    previousCentury: "上一世纪",
    nextCentury: "下一世纪",
    yearFormat: "YYYY年",
    cellDateFormat: "D",
    monthBeforeYear: false
  });
  zh_CN$4.default = locale;
  return zh_CN$4;
}
var zh_CN$3 = {};
var hasRequiredZh_CN$4;
function requireZh_CN$4() {
  if (hasRequiredZh_CN$4) return zh_CN$3;
  hasRequiredZh_CN$4 = 1;
  Object.defineProperty(zh_CN$3, "__esModule", {
    value: true
  });
  zh_CN$3.default = void 0;
  const locale = {
    placeholder: "请选择时间",
    rangePlaceholder: ["开始时间", "结束时间"]
  };
  zh_CN$3.default = locale;
  return zh_CN$3;
}
var hasRequiredZh_CN$3;
function requireZh_CN$3() {
  if (hasRequiredZh_CN$3) return zh_CN$5;
  hasRequiredZh_CN$3 = 1;
  var _interopRequireDefault = requireInteropRequireDefault().default;
  Object.defineProperty(zh_CN$5, "__esModule", {
    value: true
  });
  zh_CN$5.default = void 0;
  var _zh_CN = _interopRequireDefault(requireZh_CN$5());
  var _zh_CN2 = _interopRequireDefault(/* @__PURE__ */ requireZh_CN$4());
  const locale = {
    lang: Object.assign({
      placeholder: "请选择日期",
      yearPlaceholder: "请选择年份",
      quarterPlaceholder: "请选择季度",
      monthPlaceholder: "请选择月份",
      weekPlaceholder: "请选择周",
      rangePlaceholder: ["开始日期", "结束日期"],
      rangeYearPlaceholder: ["开始年份", "结束年份"],
      rangeMonthPlaceholder: ["开始月份", "结束月份"],
      rangeQuarterPlaceholder: ["开始季度", "结束季度"],
      rangeWeekPlaceholder: ["开始周", "结束周"]
    }, _zh_CN.default),
    timePickerLocale: Object.assign({}, _zh_CN2.default)
  };
  locale.lang.ok = "确定";
  zh_CN$5.default = locale;
  return zh_CN$5;
}
var hasRequiredZh_CN$2;
function requireZh_CN$2() {
  if (hasRequiredZh_CN$2) return zh_CN$6;
  hasRequiredZh_CN$2 = 1;
  var _interopRequireDefault = requireInteropRequireDefault().default;
  Object.defineProperty(zh_CN$6, "__esModule", {
    value: true
  });
  zh_CN$6.default = void 0;
  var _zh_CN = _interopRequireDefault(/* @__PURE__ */ requireZh_CN$3());
  zh_CN$6.default = _zh_CN.default;
  return zh_CN$6;
}
var hasRequiredZh_CN$1;
function requireZh_CN$1() {
  if (hasRequiredZh_CN$1) return zh_CN$8;
  hasRequiredZh_CN$1 = 1;
  var _interopRequireDefault = requireInteropRequireDefault().default;
  Object.defineProperty(zh_CN$8, "__esModule", {
    value: true
  });
  zh_CN$8.default = void 0;
  var _zh_CN = _interopRequireDefault(requireZh_CN$6());
  var _zh_CN2 = _interopRequireDefault(/* @__PURE__ */ requireZh_CN$2());
  var _zh_CN3 = _interopRequireDefault(/* @__PURE__ */ requireZh_CN$3());
  var _zh_CN4 = _interopRequireDefault(/* @__PURE__ */ requireZh_CN$4());
  const typeTemplate = "${label}不是一个有效的${type}";
  const localeValues = {
    locale: "zh-cn",
    Pagination: _zh_CN.default,
    DatePicker: _zh_CN3.default,
    TimePicker: _zh_CN4.default,
    Calendar: _zh_CN2.default,
    // locales for all components
    global: {
      placeholder: "请选择",
      close: "关闭"
    },
    Table: {
      filterTitle: "筛选",
      filterConfirm: "确定",
      filterReset: "重置",
      filterEmptyText: "无筛选项",
      filterCheckAll: "全选",
      filterSearchPlaceholder: "在筛选项中搜索",
      emptyText: "暂无数据",
      selectAll: "全选当页",
      selectInvert: "反选当页",
      selectNone: "清空所有",
      selectionAll: "全选所有",
      sortTitle: "排序",
      expand: "展开行",
      collapse: "关闭行",
      triggerDesc: "点击降序",
      triggerAsc: "点击升序",
      cancelSort: "取消排序"
    },
    Modal: {
      okText: "确定",
      cancelText: "取消",
      justOkText: "知道了"
    },
    Tour: {
      Next: "下一步",
      Previous: "上一步",
      Finish: "结束导览"
    },
    Popconfirm: {
      cancelText: "取消",
      okText: "确定"
    },
    Transfer: {
      titles: ["", ""],
      searchPlaceholder: "请输入搜索内容",
      itemUnit: "项",
      itemsUnit: "项",
      remove: "删除",
      selectCurrent: "全选当页",
      removeCurrent: "删除当页",
      selectAll: "全选所有",
      deselectAll: "取消全选",
      removeAll: "删除全部",
      selectInvert: "反选当页"
    },
    Upload: {
      uploading: "文件上传中",
      removeFile: "删除文件",
      uploadError: "上传错误",
      previewFile: "预览文件",
      downloadFile: "下载文件"
    },
    Empty: {
      description: "暂无数据"
    },
    Icon: {
      icon: "图标"
    },
    Text: {
      edit: "编辑",
      copy: "复制",
      copied: "复制成功",
      expand: "展开",
      collapse: "收起"
    },
    Form: {
      optional: "（可选）",
      defaultValidateMessages: {
        default: "字段验证错误${label}",
        required: "请输入${label}",
        enum: "${label}必须是其中一个[${enum}]",
        whitespace: "${label}不能为空字符",
        date: {
          format: "${label}日期格式无效",
          parse: "${label}不能转换为日期",
          invalid: "${label}是一个无效日期"
        },
        types: {
          string: typeTemplate,
          method: typeTemplate,
          array: typeTemplate,
          object: typeTemplate,
          number: typeTemplate,
          date: typeTemplate,
          boolean: typeTemplate,
          integer: typeTemplate,
          float: typeTemplate,
          regexp: typeTemplate,
          email: typeTemplate,
          url: typeTemplate,
          hex: typeTemplate
        },
        string: {
          len: "${label}须为${len}个字符",
          min: "${label}最少${min}个字符",
          max: "${label}最多${max}个字符",
          range: "${label}须在${min}-${max}字符之间"
        },
        number: {
          len: "${label}必须等于${len}",
          min: "${label}最小值为${min}",
          max: "${label}最大值为${max}",
          range: "${label}须在${min}-${max}之间"
        },
        array: {
          len: "须为${len}个${label}",
          min: "最少${min}个${label}",
          max: "最多${max}个${label}",
          range: "${label}数量须在${min}-${max}之间"
        },
        pattern: {
          mismatch: "${label}与模式不匹配${pattern}"
        }
      }
    },
    Image: {
      preview: "预览"
    },
    QRCode: {
      expired: "二维码过期",
      refresh: "点击刷新",
      scanned: "已扫描"
    },
    ColorPicker: {
      presetEmpty: "暂无",
      transparent: "无色",
      singleColor: "单色",
      gradientColor: "渐变色"
    }
  };
  zh_CN$8.default = localeValues;
  return zh_CN$8;
}
var zh_CN$2;
var hasRequiredZh_CN;
function requireZh_CN() {
  if (hasRequiredZh_CN) return zh_CN$2;
  hasRequiredZh_CN = 1;
  zh_CN$2 = /* @__PURE__ */ requireZh_CN$1();
  return zh_CN$2;
}
var zh_CNExports = /* @__PURE__ */ requireZh_CN();
const zh_CN = /* @__PURE__ */ getDefaultExportFromCjs(zh_CNExports);
const zh_CN$1 = /* @__PURE__ */ _mergeNamespaces({
  __proto__: null,
  default: zh_CN
}, [zh_CNExports]);
export {
  zh_CN$1 as z
};
