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
var ru_RU$8 = {};
var ru_RU$7 = {};
var hasRequiredRu_RU$6;
function requireRu_RU$6() {
  if (hasRequiredRu_RU$6) return ru_RU$7;
  hasRequiredRu_RU$6 = 1;
  Object.defineProperty(ru_RU$7, "__esModule", {
    value: true
  });
  ru_RU$7.default = void 0;
  var locale = {
    // Options
    items_per_page: "/ стр.",
    jump_to: "Перейти",
    jump_to_confirm: "подтвердить",
    page: "Страница",
    // Pagination
    prev_page: "Назад",
    next_page: "Вперед",
    prev_5: "Предыдущие 5",
    next_5: "Следующие 5",
    prev_3: "Предыдущие 3",
    next_3: "Следующие 3",
    page_size: "размер страницы"
  };
  ru_RU$7.default = locale;
  return ru_RU$7;
}
var ru_RU$6 = {};
var ru_RU$5 = {};
var ru_RU$4 = {};
var hasRequiredRu_RU$5;
function requireRu_RU$5() {
  if (hasRequiredRu_RU$5) return ru_RU$4;
  hasRequiredRu_RU$5 = 1;
  var _interopRequireDefault = requireInteropRequireDefault().default;
  Object.defineProperty(ru_RU$4, "__esModule", {
    value: true
  });
  ru_RU$4.default = void 0;
  var _objectSpread2 = _interopRequireDefault(requireObjectSpread2());
  var _common = requireCommon();
  var locale = (0, _objectSpread2.default)((0, _objectSpread2.default)({}, _common.commonLocale), {}, {
    locale: "ru_RU",
    today: "Сегодня",
    now: "Сейчас",
    backToToday: "Текущая дата",
    ok: "ОК",
    clear: "Очистить",
    week: "Неделя",
    month: "Месяц",
    year: "Год",
    timeSelect: "Выбрать время",
    dateSelect: "Выбрать дату",
    monthSelect: "Выбрать месяц",
    yearSelect: "Выбрать год",
    decadeSelect: "Выбрать десятилетие",
    dateFormat: "D-M-YYYY",
    dateTimeFormat: "D-M-YYYY HH:mm:ss",
    previousMonth: "Предыдущий месяц (PageUp)",
    nextMonth: "Следующий месяц (PageDown)",
    previousYear: "Предыдущий год (Control + left)",
    nextYear: "Следующий год (Control + right)",
    previousDecade: "Предыдущее десятилетие",
    nextDecade: "Следущее десятилетие",
    previousCentury: "Предыдущий век",
    nextCentury: "Следующий век"
  });
  ru_RU$4.default = locale;
  return ru_RU$4;
}
var ru_RU$3 = {};
var hasRequiredRu_RU$4;
function requireRu_RU$4() {
  if (hasRequiredRu_RU$4) return ru_RU$3;
  hasRequiredRu_RU$4 = 1;
  Object.defineProperty(ru_RU$3, "__esModule", {
    value: true
  });
  ru_RU$3.default = void 0;
  const locale = {
    placeholder: "Выберите время",
    rangePlaceholder: ["Время начала", "Время окончания"]
  };
  ru_RU$3.default = locale;
  return ru_RU$3;
}
var hasRequiredRu_RU$3;
function requireRu_RU$3() {
  if (hasRequiredRu_RU$3) return ru_RU$5;
  hasRequiredRu_RU$3 = 1;
  var _interopRequireDefault = requireInteropRequireDefault().default;
  Object.defineProperty(ru_RU$5, "__esModule", {
    value: true
  });
  ru_RU$5.default = void 0;
  var _ru_RU = _interopRequireDefault(requireRu_RU$5());
  var _ru_RU2 = _interopRequireDefault(/* @__PURE__ */ requireRu_RU$4());
  const locale = {
    lang: Object.assign({
      placeholder: "Выберите дату",
      yearPlaceholder: "Выберите год",
      quarterPlaceholder: "Выберите квартал",
      monthPlaceholder: "Выберите месяц",
      weekPlaceholder: "Выберите неделю",
      rangePlaceholder: ["Начальная дата", "Конечная дата"],
      rangeYearPlaceholder: ["Начальный год", "Год окончания"],
      rangeMonthPlaceholder: ["Начальный месяц", "Конечный месяц"],
      rangeWeekPlaceholder: ["Начальная неделя", "Конечная неделя"],
      shortWeekDays: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
      shortMonths: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"]
    }, _ru_RU.default),
    timePickerLocale: Object.assign({}, _ru_RU2.default)
  };
  ru_RU$5.default = locale;
  return ru_RU$5;
}
var hasRequiredRu_RU$2;
function requireRu_RU$2() {
  if (hasRequiredRu_RU$2) return ru_RU$6;
  hasRequiredRu_RU$2 = 1;
  var _interopRequireDefault = requireInteropRequireDefault().default;
  Object.defineProperty(ru_RU$6, "__esModule", {
    value: true
  });
  ru_RU$6.default = void 0;
  var _ru_RU = _interopRequireDefault(/* @__PURE__ */ requireRu_RU$3());
  ru_RU$6.default = _ru_RU.default;
  return ru_RU$6;
}
var hasRequiredRu_RU$1;
function requireRu_RU$1() {
  if (hasRequiredRu_RU$1) return ru_RU$8;
  hasRequiredRu_RU$1 = 1;
  var _interopRequireDefault = requireInteropRequireDefault().default;
  Object.defineProperty(ru_RU$8, "__esModule", {
    value: true
  });
  ru_RU$8.default = void 0;
  var _ru_RU = _interopRequireDefault(requireRu_RU$6());
  var _ru_RU2 = _interopRequireDefault(/* @__PURE__ */ requireRu_RU$2());
  var _ru_RU3 = _interopRequireDefault(/* @__PURE__ */ requireRu_RU$3());
  var _ru_RU4 = _interopRequireDefault(/* @__PURE__ */ requireRu_RU$4());
  const typeTemplate = "${label} не является типом ${type}";
  const localeValues = {
    locale: "ru",
    Pagination: _ru_RU.default,
    DatePicker: _ru_RU3.default,
    TimePicker: _ru_RU4.default,
    Calendar: _ru_RU2.default,
    global: {
      placeholder: "Пожалуйста выберите",
      close: "Закрыть"
    },
    Table: {
      filterTitle: "Фильтр",
      filterConfirm: "OK",
      filterReset: "Сбросить",
      filterEmptyText: "Без фильтров",
      filterCheckAll: "Выбрать все элементы",
      filterSearchPlaceholder: "Поиск в фильтрах",
      emptyText: "Нет данных",
      selectAll: "Выбрать всё",
      selectInvert: "Инвертировать выбор",
      selectNone: "Очистить все данные",
      selectionAll: "Выбрать все данные",
      sortTitle: "Сортировка",
      expand: "Развернуть строку",
      collapse: "Свернуть строку",
      triggerDesc: "Нажмите для сортировки по убыванию",
      triggerAsc: "Нажмите для сортировки по возрастанию",
      cancelSort: "Нажмите, чтобы отменить сортировку"
    },
    Tour: {
      Next: "Далее",
      Previous: "Назад",
      Finish: "Завершить"
    },
    Modal: {
      okText: "OK",
      cancelText: "Отмена",
      justOkText: "OK"
    },
    Popconfirm: {
      okText: "OK",
      cancelText: "Отмена"
    },
    Transfer: {
      titles: ["", ""],
      searchPlaceholder: "Поиск",
      itemUnit: "элем.",
      itemsUnit: "элем.",
      remove: "Удалить",
      selectAll: "Выбрать все данные",
      deselectAll: "Очистить все данные",
      selectCurrent: "Выбрать текущую страницу",
      selectInvert: "Инвертировать выбор",
      removeAll: "Удалить все данные",
      removeCurrent: "Удалить текущую страницу"
    },
    Upload: {
      uploading: "Загрузка...",
      removeFile: "Удалить файл",
      uploadError: "При загрузке произошла ошибка",
      previewFile: "Предпросмотр файла",
      downloadFile: "Загрузить файл"
    },
    Empty: {
      description: "Нет данных"
    },
    Icon: {
      icon: "иконка"
    },
    Text: {
      edit: "Редактировать",
      copy: "Копировать",
      copied: "Скопировано",
      expand: "Раскрыть",
      collapse: "Свернуть"
    },
    Form: {
      optional: "(необязательно)",
      defaultValidateMessages: {
        default: "Ошибка проверки поля ${label}",
        required: "Пожалуйста, введите ${label}",
        enum: "${label} должен быть одним из [${enum}]",
        whitespace: "${label} не может быть пустым",
        date: {
          format: "${label} не правильный формат даты",
          parse: "${label} не может быть преобразовано в дату",
          invalid: "${label} не является корректной датой"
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
          len: "${label} должна быть ${len} символов",
          min: "${label} должна быть больше или равна ${min} символов",
          max: "${label} должна быть меньше или равна ${max} символов",
          range: "Длина ${label} должна быть между ${min}-${max} символами"
        },
        number: {
          len: "${label} должна быть равна ${len}",
          min: "${label} должна быть больше или равна ${min}",
          max: "${label} должна быть меньше или равна ${max}",
          range: "${label} должна быть между ${min}-${max}"
        },
        array: {
          len: "Количество элементов ${label} должно быть равно ${len}",
          min: "Количество элементов ${label} должно быть больше или равно ${min}",
          max: "Количество элементов ${label} должно быть меньше или равно ${max}",
          range: "Количество элементов ${label} должно быть между ${min} и ${max}"
        },
        pattern: {
          mismatch: "${label} не соответствует шаблону ${pattern}"
        }
      }
    },
    Image: {
      preview: "Предпросмотр"
    },
    QRCode: {
      expired: "QR-код устарел",
      refresh: "Обновить"
    },
    ColorPicker: {
      presetEmpty: "Пустой",
      transparent: "Прозрачный",
      singleColor: "Один цвет",
      gradientColor: "Градиент"
    }
  };
  ru_RU$8.default = localeValues;
  return ru_RU$8;
}
var ru_RU$2;
var hasRequiredRu_RU;
function requireRu_RU() {
  if (hasRequiredRu_RU) return ru_RU$2;
  hasRequiredRu_RU = 1;
  ru_RU$2 = /* @__PURE__ */ requireRu_RU$1();
  return ru_RU$2;
}
var ru_RUExports = /* @__PURE__ */ requireRu_RU();
const ru_RU = /* @__PURE__ */ getDefaultExportFromCjs(ru_RUExports);
const ru_RU$1 = /* @__PURE__ */ _mergeNamespaces({
  __proto__: null,
  default: ru_RU
}, [ru_RUExports]);
export {
  ru_RU$1 as r
};
