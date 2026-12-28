;(function () {
  const u = document.createElement('link').relList
  if (u && u.supports && u.supports('modulepreload')) return
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) o(s)
  new MutationObserver((s) => {
    for (const d of s)
      if (d.type === 'childList')
        for (const h of d.addedNodes) h.tagName === 'LINK' && h.rel === 'modulepreload' && o(h)
  }).observe(document, { childList: !0, subtree: !0 })
  function c(s) {
    const d = {}
    return (
      s.integrity && (d.integrity = s.integrity),
      s.referrerPolicy && (d.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === 'use-credentials'
        ? (d.credentials = 'include')
        : s.crossOrigin === 'anonymous'
          ? (d.credentials = 'omit')
          : (d.credentials = 'same-origin'),
      d
    )
  }
  function o(s) {
    if (s.ep) return
    s.ep = !0
    const d = c(s)
    fetch(s.href, d)
  }
})()
function Gy(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, 'default') ? l.default : l
}
var uc = { exports: {} },
  $l = {}
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Cd
function Ry() {
  if (Cd) return $l
  Cd = 1
  var l = Symbol.for('react.transitional.element'),
    u = Symbol.for('react.fragment')
  function c(o, s, d) {
    var h = null
    if ((d !== void 0 && (h = '' + d), s.key !== void 0 && (h = '' + s.key), 'key' in s)) {
      d = {}
      for (var p in s) p !== 'key' && (d[p] = s[p])
    } else d = s
    return ((s = d.ref), { $$typeof: l, type: o, key: h, ref: s !== void 0 ? s : null, props: d })
  }
  return (($l.Fragment = u), ($l.jsx = c), ($l.jsxs = c), $l)
}
var Nd
function xy() {
  return (Nd || ((Nd = 1), (uc.exports = Ry())), uc.exports)
}
var J = xy(),
  rc = { exports: {} },
  st = {}
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var wd
function Oy() {
  if (wd) return st
  wd = 1
  var l = Symbol.for('react.transitional.element'),
    u = Symbol.for('react.portal'),
    c = Symbol.for('react.fragment'),
    o = Symbol.for('react.strict_mode'),
    s = Symbol.for('react.profiler'),
    d = Symbol.for('react.consumer'),
    h = Symbol.for('react.context'),
    p = Symbol.for('react.forward_ref'),
    y = Symbol.for('react.suspense'),
    g = Symbol.for('react.memo'),
    T = Symbol.for('react.lazy'),
    _ = Symbol.iterator
  function R(v) {
    return v === null || typeof v != 'object'
      ? null
      : ((v = (_ && v[_]) || v['@@iterator']), typeof v == 'function' ? v : null)
  }
  var k = {
      isMounted: function () {
        return !1
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {}
    },
    S = Object.assign,
    D = {}
  function N(v, U, V) {
    ;((this.props = v), (this.context = U), (this.refs = D), (this.updater = V || k))
  }
  ;((N.prototype.isReactComponent = {}),
    (N.prototype.setState = function (v, U) {
      if (typeof v != 'object' && typeof v != 'function' && v != null)
        throw Error(
          'takes an object of state variables to update or a function which returns an object of state variables.'
        )
      this.updater.enqueueSetState(this, v, U, 'setState')
    }),
    (N.prototype.forceUpdate = function (v) {
      this.updater.enqueueForceUpdate(this, v, 'forceUpdate')
    }))
  function C() {}
  C.prototype = N.prototype
  function j(v, U, V) {
    ;((this.props = v), (this.context = U), (this.refs = D), (this.updater = V || k))
  }
  var q = (j.prototype = new C())
  ;((q.constructor = j), S(q, N.prototype), (q.isPureReactComponent = !0))
  var K = Array.isArray,
    Q = { H: null, A: null, T: null, S: null, V: null },
    ut = Object.prototype.hasOwnProperty
  function P(v, U, V, X, F, ct) {
    return ((V = ct.ref), { $$typeof: l, type: v, key: U, ref: V !== void 0 ? V : null, props: ct })
  }
  function I(v, U) {
    return P(v.type, U, void 0, void 0, void 0, v.props)
  }
  function ot(v) {
    return typeof v == 'object' && v !== null && v.$$typeof === l
  }
  function Gt(v) {
    var U = { '=': '=0', ':': '=2' }
    return (
      '$' +
      v.replace(/[=:]/g, function (V) {
        return U[V]
      })
    )
  }
  var Ct = /\/+/g
  function Rt(v, U) {
    return typeof v == 'object' && v !== null && v.key != null ? Gt('' + v.key) : U.toString(36)
  }
  function ie() {}
  function Ee(v) {
    switch (v.status) {
      case 'fulfilled':
        return v.value
      case 'rejected':
        throw v.reason
      default:
        switch (
          (typeof v.status == 'string'
            ? v.then(ie, ie)
            : ((v.status = 'pending'),
              v.then(
                function (U) {
                  v.status === 'pending' && ((v.status = 'fulfilled'), (v.value = U))
                },
                function (U) {
                  v.status === 'pending' && ((v.status = 'rejected'), (v.reason = U))
                }
              )),
          v.status)
        ) {
          case 'fulfilled':
            return v.value
          case 'rejected':
            throw v.reason
        }
    }
    throw v
  }
  function Dt(v, U, V, X, F) {
    var ct = typeof v
    ;(ct === 'undefined' || ct === 'boolean') && (v = null)
    var at = !1
    if (v === null) at = !0
    else
      switch (ct) {
        case 'bigint':
        case 'string':
        case 'number':
          at = !0
          break
        case 'object':
          switch (v.$$typeof) {
            case l:
            case u:
              at = !0
              break
            case T:
              return ((at = v._init), Dt(at(v._payload), U, V, X, F))
          }
      }
    if (at)
      return (
        (F = F(v)),
        (at = X === '' ? '.' + Rt(v, 0) : X),
        K(F)
          ? ((V = ''),
            at != null && (V = at.replace(Ct, '$&/') + '/'),
            Dt(F, U, V, '', function (he) {
              return he
            }))
          : F != null &&
            (ot(F) &&
              (F = I(
                F,
                V +
                  (F.key == null || (v && v.key === F.key)
                    ? ''
                    : ('' + F.key).replace(Ct, '$&/') + '/') +
                  at
              )),
            U.push(F)),
        1
      )
    at = 0
    var wt = X === '' ? '.' : X + ':'
    if (K(v))
      for (var Tt = 0; Tt < v.length; Tt++)
        ((X = v[Tt]), (ct = wt + Rt(X, Tt)), (at += Dt(X, U, V, ct, F)))
    else if (((Tt = R(v)), typeof Tt == 'function'))
      for (v = Tt.call(v), Tt = 0; !(X = v.next()).done; )
        ((X = X.value), (ct = wt + Rt(X, Tt++)), (at += Dt(X, U, V, ct, F)))
    else if (ct === 'object') {
      if (typeof v.then == 'function') return Dt(Ee(v), U, V, X, F)
      throw (
        (U = String(v)),
        Error(
          'Objects are not valid as a React child (found: ' +
            (U === '[object Object]' ? 'object with keys {' + Object.keys(v).join(', ') + '}' : U) +
            '). If you meant to render a collection of children, use an array instead.'
        )
      )
    }
    return at
  }
  function B(v, U, V) {
    if (v == null) return v
    var X = [],
      F = 0
    return (
      Dt(v, X, '', '', function (ct) {
        return U.call(V, ct, F++)
      }),
      X
    )
  }
  function Z(v) {
    if (v._status === -1) {
      var U = v._result
      ;((U = U()),
        U.then(
          function (V) {
            ;(v._status === 0 || v._status === -1) && ((v._status = 1), (v._result = V))
          },
          function (V) {
            ;(v._status === 0 || v._status === -1) && ((v._status = 2), (v._result = V))
          }
        ),
        v._status === -1 && ((v._status = 0), (v._result = U)))
    }
    if (v._status === 1) return v._result.default
    throw v._result
  }
  var tt =
    typeof reportError == 'function'
      ? reportError
      : function (v) {
          if (typeof window == 'object' && typeof window.ErrorEvent == 'function') {
            var U = new window.ErrorEvent('error', {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof v == 'object' && v !== null && typeof v.message == 'string'
                  ? String(v.message)
                  : String(v),
              error: v
            })
            if (!window.dispatchEvent(U)) return
          } else if (typeof process == 'object' && typeof process.emit == 'function') {
            process.emit('uncaughtException', v)
            return
          }
          console.error(v)
        }
  function $() {}
  return (
    (st.Children = {
      map: B,
      forEach: function (v, U, V) {
        B(
          v,
          function () {
            U.apply(this, arguments)
          },
          V
        )
      },
      count: function (v) {
        var U = 0
        return (
          B(v, function () {
            U++
          }),
          U
        )
      },
      toArray: function (v) {
        return (
          B(v, function (U) {
            return U
          }) || []
        )
      },
      only: function (v) {
        if (!ot(v))
          throw Error('React.Children.only expected to receive a single React element child.')
        return v
      }
    }),
    (st.Component = N),
    (st.Fragment = c),
    (st.Profiler = s),
    (st.PureComponent = j),
    (st.StrictMode = o),
    (st.Suspense = y),
    (st.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Q),
    (st.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (v) {
        return Q.H.useMemoCache(v)
      }
    }),
    (st.cache = function (v) {
      return function () {
        return v.apply(null, arguments)
      }
    }),
    (st.cloneElement = function (v, U, V) {
      if (v == null) throw Error('The argument must be a React element, but you passed ' + v + '.')
      var X = S({}, v.props),
        F = v.key,
        ct = void 0
      if (U != null)
        for (at in (U.ref !== void 0 && (ct = void 0), U.key !== void 0 && (F = '' + U.key), U))
          !ut.call(U, at) ||
            at === 'key' ||
            at === '__self' ||
            at === '__source' ||
            (at === 'ref' && U.ref === void 0) ||
            (X[at] = U[at])
      var at = arguments.length - 2
      if (at === 1) X.children = V
      else if (1 < at) {
        for (var wt = Array(at), Tt = 0; Tt < at; Tt++) wt[Tt] = arguments[Tt + 2]
        X.children = wt
      }
      return P(v.type, F, void 0, void 0, ct, X)
    }),
    (st.createContext = function (v) {
      return (
        (v = {
          $$typeof: h,
          _currentValue: v,
          _currentValue2: v,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        }),
        (v.Provider = v),
        (v.Consumer = { $$typeof: d, _context: v }),
        v
      )
    }),
    (st.createElement = function (v, U, V) {
      var X,
        F = {},
        ct = null
      if (U != null)
        for (X in (U.key !== void 0 && (ct = '' + U.key), U))
          ut.call(U, X) && X !== 'key' && X !== '__self' && X !== '__source' && (F[X] = U[X])
      var at = arguments.length - 2
      if (at === 1) F.children = V
      else if (1 < at) {
        for (var wt = Array(at), Tt = 0; Tt < at; Tt++) wt[Tt] = arguments[Tt + 2]
        F.children = wt
      }
      if (v && v.defaultProps)
        for (X in ((at = v.defaultProps), at)) F[X] === void 0 && (F[X] = at[X])
      return P(v, ct, void 0, void 0, null, F)
    }),
    (st.createRef = function () {
      return { current: null }
    }),
    (st.forwardRef = function (v) {
      return { $$typeof: p, render: v }
    }),
    (st.isValidElement = ot),
    (st.lazy = function (v) {
      return { $$typeof: T, _payload: { _status: -1, _result: v }, _init: Z }
    }),
    (st.memo = function (v, U) {
      return { $$typeof: g, type: v, compare: U === void 0 ? null : U }
    }),
    (st.startTransition = function (v) {
      var U = Q.T,
        V = {}
      Q.T = V
      try {
        var X = v(),
          F = Q.S
        ;(F !== null && F(V, X),
          typeof X == 'object' && X !== null && typeof X.then == 'function' && X.then($, tt))
      } catch (ct) {
        tt(ct)
      } finally {
        Q.T = U
      }
    }),
    (st.unstable_useCacheRefresh = function () {
      return Q.H.useCacheRefresh()
    }),
    (st.use = function (v) {
      return Q.H.use(v)
    }),
    (st.useActionState = function (v, U, V) {
      return Q.H.useActionState(v, U, V)
    }),
    (st.useCallback = function (v, U) {
      return Q.H.useCallback(v, U)
    }),
    (st.useContext = function (v) {
      return Q.H.useContext(v)
    }),
    (st.useDebugValue = function () {}),
    (st.useDeferredValue = function (v, U) {
      return Q.H.useDeferredValue(v, U)
    }),
    (st.useEffect = function (v, U, V) {
      var X = Q.H
      if (typeof V == 'function')
        throw Error('useEffect CRUD overload is not enabled in this build of React.')
      return X.useEffect(v, U)
    }),
    (st.useId = function () {
      return Q.H.useId()
    }),
    (st.useImperativeHandle = function (v, U, V) {
      return Q.H.useImperativeHandle(v, U, V)
    }),
    (st.useInsertionEffect = function (v, U) {
      return Q.H.useInsertionEffect(v, U)
    }),
    (st.useLayoutEffect = function (v, U) {
      return Q.H.useLayoutEffect(v, U)
    }),
    (st.useMemo = function (v, U) {
      return Q.H.useMemo(v, U)
    }),
    (st.useOptimistic = function (v, U) {
      return Q.H.useOptimistic(v, U)
    }),
    (st.useReducer = function (v, U, V) {
      return Q.H.useReducer(v, U, V)
    }),
    (st.useRef = function (v) {
      return Q.H.useRef(v)
    }),
    (st.useState = function (v) {
      return Q.H.useState(v)
    }),
    (st.useSyncExternalStore = function (v, U, V) {
      return Q.H.useSyncExternalStore(v, U, V)
    }),
    (st.useTransition = function () {
      return Q.H.useTransition()
    }),
    (st.version = '19.1.0'),
    st
  )
}
var zd
function xc() {
  return (zd || ((zd = 1), (rc.exports = Oy())), rc.exports)
}
var w = xc()
const Ot = Gy(w)
var oc = { exports: {} },
  Fl = {},
  cc = { exports: {} },
  sc = {}
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Dd
function Cy() {
  return (
    Dd ||
      ((Dd = 1),
      (function (l) {
        function u(B, Z) {
          var tt = B.length
          B.push(Z)
          t: for (; 0 < tt; ) {
            var $ = (tt - 1) >>> 1,
              v = B[$]
            if (0 < s(v, Z)) ((B[$] = Z), (B[tt] = v), (tt = $))
            else break t
          }
        }
        function c(B) {
          return B.length === 0 ? null : B[0]
        }
        function o(B) {
          if (B.length === 0) return null
          var Z = B[0],
            tt = B.pop()
          if (tt !== Z) {
            B[0] = tt
            t: for (var $ = 0, v = B.length, U = v >>> 1; $ < U; ) {
              var V = 2 * ($ + 1) - 1,
                X = B[V],
                F = V + 1,
                ct = B[F]
              if (0 > s(X, tt))
                F < v && 0 > s(ct, X)
                  ? ((B[$] = ct), (B[F] = tt), ($ = F))
                  : ((B[$] = X), (B[V] = tt), ($ = V))
              else if (F < v && 0 > s(ct, tt)) ((B[$] = ct), (B[F] = tt), ($ = F))
              else break t
            }
          }
          return Z
        }
        function s(B, Z) {
          var tt = B.sortIndex - Z.sortIndex
          return tt !== 0 ? tt : B.id - Z.id
        }
        if (
          ((l.unstable_now = void 0),
          typeof performance == 'object' && typeof performance.now == 'function')
        ) {
          var d = performance
          l.unstable_now = function () {
            return d.now()
          }
        } else {
          var h = Date,
            p = h.now()
          l.unstable_now = function () {
            return h.now() - p
          }
        }
        var y = [],
          g = [],
          T = 1,
          _ = null,
          R = 3,
          k = !1,
          S = !1,
          D = !1,
          N = !1,
          C = typeof setTimeout == 'function' ? setTimeout : null,
          j = typeof clearTimeout == 'function' ? clearTimeout : null,
          q = typeof setImmediate < 'u' ? setImmediate : null
        function K(B) {
          for (var Z = c(g); Z !== null; ) {
            if (Z.callback === null) o(g)
            else if (Z.startTime <= B) (o(g), (Z.sortIndex = Z.expirationTime), u(y, Z))
            else break
            Z = c(g)
          }
        }
        function Q(B) {
          if (((D = !1), K(B), !S))
            if (c(y) !== null) ((S = !0), ut || ((ut = !0), Rt()))
            else {
              var Z = c(g)
              Z !== null && Dt(Q, Z.startTime - B)
            }
        }
        var ut = !1,
          P = -1,
          I = 5,
          ot = -1
        function Gt() {
          return N ? !0 : !(l.unstable_now() - ot < I)
        }
        function Ct() {
          if (((N = !1), ut)) {
            var B = l.unstable_now()
            ot = B
            var Z = !0
            try {
              t: {
                ;((S = !1), D && ((D = !1), j(P), (P = -1)), (k = !0))
                var tt = R
                try {
                  e: {
                    for (K(B), _ = c(y); _ !== null && !(_.expirationTime > B && Gt()); ) {
                      var $ = _.callback
                      if (typeof $ == 'function') {
                        ;((_.callback = null), (R = _.priorityLevel))
                        var v = $(_.expirationTime <= B)
                        if (((B = l.unstable_now()), typeof v == 'function')) {
                          ;((_.callback = v), K(B), (Z = !0))
                          break e
                        }
                        ;(_ === c(y) && o(y), K(B))
                      } else o(y)
                      _ = c(y)
                    }
                    if (_ !== null) Z = !0
                    else {
                      var U = c(g)
                      ;(U !== null && Dt(Q, U.startTime - B), (Z = !1))
                    }
                  }
                  break t
                } finally {
                  ;((_ = null), (R = tt), (k = !1))
                }
                Z = void 0
              }
            } finally {
              Z ? Rt() : (ut = !1)
            }
          }
        }
        var Rt
        if (typeof q == 'function')
          Rt = function () {
            q(Ct)
          }
        else if (typeof MessageChannel < 'u') {
          var ie = new MessageChannel(),
            Ee = ie.port2
          ;((ie.port1.onmessage = Ct),
            (Rt = function () {
              Ee.postMessage(null)
            }))
        } else
          Rt = function () {
            C(Ct, 0)
          }
        function Dt(B, Z) {
          P = C(function () {
            B(l.unstable_now())
          }, Z)
        }
        ;((l.unstable_IdlePriority = 5),
          (l.unstable_ImmediatePriority = 1),
          (l.unstable_LowPriority = 4),
          (l.unstable_NormalPriority = 3),
          (l.unstable_Profiling = null),
          (l.unstable_UserBlockingPriority = 2),
          (l.unstable_cancelCallback = function (B) {
            B.callback = null
          }),
          (l.unstable_forceFrameRate = function (B) {
            0 > B || 125 < B
              ? console.error(
                  'forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported'
                )
              : (I = 0 < B ? Math.floor(1e3 / B) : 5)
          }),
          (l.unstable_getCurrentPriorityLevel = function () {
            return R
          }),
          (l.unstable_next = function (B) {
            switch (R) {
              case 1:
              case 2:
              case 3:
                var Z = 3
                break
              default:
                Z = R
            }
            var tt = R
            R = Z
            try {
              return B()
            } finally {
              R = tt
            }
          }),
          (l.unstable_requestPaint = function () {
            N = !0
          }),
          (l.unstable_runWithPriority = function (B, Z) {
            switch (B) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break
              default:
                B = 3
            }
            var tt = R
            R = B
            try {
              return Z()
            } finally {
              R = tt
            }
          }),
          (l.unstable_scheduleCallback = function (B, Z, tt) {
            var $ = l.unstable_now()
            switch (
              (typeof tt == 'object' && tt !== null
                ? ((tt = tt.delay), (tt = typeof tt == 'number' && 0 < tt ? $ + tt : $))
                : (tt = $),
              B)
            ) {
              case 1:
                var v = -1
                break
              case 2:
                v = 250
                break
              case 5:
                v = 1073741823
                break
              case 4:
                v = 1e4
                break
              default:
                v = 5e3
            }
            return (
              (v = tt + v),
              (B = {
                id: T++,
                callback: Z,
                priorityLevel: B,
                startTime: tt,
                expirationTime: v,
                sortIndex: -1
              }),
              tt > $
                ? ((B.sortIndex = tt),
                  u(g, B),
                  c(y) === null && B === c(g) && (D ? (j(P), (P = -1)) : (D = !0), Dt(Q, tt - $)))
                : ((B.sortIndex = v), u(y, B), S || k || ((S = !0), ut || ((ut = !0), Rt()))),
              B
            )
          }),
          (l.unstable_shouldYield = Gt),
          (l.unstable_wrapCallback = function (B) {
            var Z = R
            return function () {
              var tt = R
              R = Z
              try {
                return B.apply(this, arguments)
              } finally {
                R = tt
              }
            }
          }))
      })(sc)),
    sc
  )
}
var Ud
function Ny() {
  return (Ud || ((Ud = 1), (cc.exports = Cy())), cc.exports)
}
var fc = { exports: {} },
  te = {}
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Bd
function wy() {
  if (Bd) return te
  Bd = 1
  var l = xc()
  function u(y) {
    var g = 'https://react.dev/errors/' + y
    if (1 < arguments.length) {
      g += '?args[]=' + encodeURIComponent(arguments[1])
      for (var T = 2; T < arguments.length; T++) g += '&args[]=' + encodeURIComponent(arguments[T])
    }
    return (
      'Minified React error #' +
      y +
      '; visit ' +
      g +
      ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
    )
  }
  function c() {}
  var o = {
      d: {
        f: c,
        r: function () {
          throw Error(u(522))
        },
        D: c,
        C: c,
        L: c,
        m: c,
        X: c,
        S: c,
        M: c
      },
      p: 0,
      findDOMNode: null
    },
    s = Symbol.for('react.portal')
  function d(y, g, T) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null
    return {
      $$typeof: s,
      key: _ == null ? null : '' + _,
      children: y,
      containerInfo: g,
      implementation: T
    }
  }
  var h = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
  function p(y, g) {
    if (y === 'font') return ''
    if (typeof g == 'string') return g === 'use-credentials' ? g : ''
  }
  return (
    (te.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (te.createPortal = function (y, g) {
      var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null
      if (!g || (g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)) throw Error(u(299))
      return d(y, g, null, T)
    }),
    (te.flushSync = function (y) {
      var g = h.T,
        T = o.p
      try {
        if (((h.T = null), (o.p = 2), y)) return y()
      } finally {
        ;((h.T = g), (o.p = T), o.d.f())
      }
    }),
    (te.preconnect = function (y, g) {
      typeof y == 'string' &&
        (g
          ? ((g = g.crossOrigin),
            (g = typeof g == 'string' ? (g === 'use-credentials' ? g : '') : void 0))
          : (g = null),
        o.d.C(y, g))
    }),
    (te.prefetchDNS = function (y) {
      typeof y == 'string' && o.d.D(y)
    }),
    (te.preinit = function (y, g) {
      if (typeof y == 'string' && g && typeof g.as == 'string') {
        var T = g.as,
          _ = p(T, g.crossOrigin),
          R = typeof g.integrity == 'string' ? g.integrity : void 0,
          k = typeof g.fetchPriority == 'string' ? g.fetchPriority : void 0
        T === 'style'
          ? o.d.S(y, typeof g.precedence == 'string' ? g.precedence : void 0, {
              crossOrigin: _,
              integrity: R,
              fetchPriority: k
            })
          : T === 'script' &&
            o.d.X(y, {
              crossOrigin: _,
              integrity: R,
              fetchPriority: k,
              nonce: typeof g.nonce == 'string' ? g.nonce : void 0
            })
      }
    }),
    (te.preinitModule = function (y, g) {
      if (typeof y == 'string')
        if (typeof g == 'object' && g !== null) {
          if (g.as == null || g.as === 'script') {
            var T = p(g.as, g.crossOrigin)
            o.d.M(y, {
              crossOrigin: T,
              integrity: typeof g.integrity == 'string' ? g.integrity : void 0,
              nonce: typeof g.nonce == 'string' ? g.nonce : void 0
            })
          }
        } else g == null && o.d.M(y)
    }),
    (te.preload = function (y, g) {
      if (typeof y == 'string' && typeof g == 'object' && g !== null && typeof g.as == 'string') {
        var T = g.as,
          _ = p(T, g.crossOrigin)
        o.d.L(y, T, {
          crossOrigin: _,
          integrity: typeof g.integrity == 'string' ? g.integrity : void 0,
          nonce: typeof g.nonce == 'string' ? g.nonce : void 0,
          type: typeof g.type == 'string' ? g.type : void 0,
          fetchPriority: typeof g.fetchPriority == 'string' ? g.fetchPriority : void 0,
          referrerPolicy: typeof g.referrerPolicy == 'string' ? g.referrerPolicy : void 0,
          imageSrcSet: typeof g.imageSrcSet == 'string' ? g.imageSrcSet : void 0,
          imageSizes: typeof g.imageSizes == 'string' ? g.imageSizes : void 0,
          media: typeof g.media == 'string' ? g.media : void 0
        })
      }
    }),
    (te.preloadModule = function (y, g) {
      if (typeof y == 'string')
        if (g) {
          var T = p(g.as, g.crossOrigin)
          o.d.m(y, {
            as: typeof g.as == 'string' && g.as !== 'script' ? g.as : void 0,
            crossOrigin: T,
            integrity: typeof g.integrity == 'string' ? g.integrity : void 0
          })
        } else o.d.m(y)
    }),
    (te.requestFormReset = function (y) {
      o.d.r(y)
    }),
    (te.unstable_batchedUpdates = function (y, g) {
      return y(g)
    }),
    (te.useFormState = function (y, g, T) {
      return h.H.useFormState(y, g, T)
    }),
    (te.useFormStatus = function () {
      return h.H.useHostTransitionStatus()
    }),
    (te.version = '19.1.0'),
    te
  )
}
var Ld
function zy() {
  if (Ld) return fc.exports
  Ld = 1
  function l() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)
      } catch (u) {
        console.error(u)
      }
  }
  return (l(), (fc.exports = wy()), fc.exports)
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Hd
function Dy() {
  if (Hd) return Fl
  Hd = 1
  var l = Ny(),
    u = xc(),
    c = zy()
  function o(t) {
    var e = 'https://react.dev/errors/' + t
    if (1 < arguments.length) {
      e += '?args[]=' + encodeURIComponent(arguments[1])
      for (var a = 2; a < arguments.length; a++) e += '&args[]=' + encodeURIComponent(arguments[a])
    }
    return (
      'Minified React error #' +
      t +
      '; visit ' +
      e +
      ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
    )
  }
  function s(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
  }
  function d(t) {
    var e = t,
      a = t
    if (t.alternate) for (; e.return; ) e = e.return
    else {
      t = e
      do ((e = t), (e.flags & 4098) !== 0 && (a = e.return), (t = e.return))
      while (t)
    }
    return e.tag === 3 ? a : null
  }
  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState
      if ((e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)), e !== null))
        return e.dehydrated
    }
    return null
  }
  function p(t) {
    if (d(t) !== t) throw Error(o(188))
  }
  function y(t) {
    var e = t.alternate
    if (!e) {
      if (((e = d(t)), e === null)) throw Error(o(188))
      return e !== t ? null : t
    }
    for (var a = t, n = e; ; ) {
      var i = a.return
      if (i === null) break
      var r = i.alternate
      if (r === null) {
        if (((n = i.return), n !== null)) {
          a = n
          continue
        }
        break
      }
      if (i.child === r.child) {
        for (r = i.child; r; ) {
          if (r === a) return (p(i), t)
          if (r === n) return (p(i), e)
          r = r.sibling
        }
        throw Error(o(188))
      }
      if (a.return !== n.return) ((a = i), (n = r))
      else {
        for (var f = !1, m = i.child; m; ) {
          if (m === a) {
            ;((f = !0), (a = i), (n = r))
            break
          }
          if (m === n) {
            ;((f = !0), (n = i), (a = r))
            break
          }
          m = m.sibling
        }
        if (!f) {
          for (m = r.child; m; ) {
            if (m === a) {
              ;((f = !0), (a = r), (n = i))
              break
            }
            if (m === n) {
              ;((f = !0), (n = r), (a = i))
              break
            }
            m = m.sibling
          }
          if (!f) throw Error(o(189))
        }
      }
      if (a.alternate !== n) throw Error(o(190))
    }
    if (a.tag !== 3) throw Error(o(188))
    return a.stateNode.current === a ? t : e
  }
  function g(t) {
    var e = t.tag
    if (e === 5 || e === 26 || e === 27 || e === 6) return t
    for (t = t.child; t !== null; ) {
      if (((e = g(t)), e !== null)) return e
      t = t.sibling
    }
    return null
  }
  var T = Object.assign,
    _ = Symbol.for('react.element'),
    R = Symbol.for('react.transitional.element'),
    k = Symbol.for('react.portal'),
    S = Symbol.for('react.fragment'),
    D = Symbol.for('react.strict_mode'),
    N = Symbol.for('react.profiler'),
    C = Symbol.for('react.provider'),
    j = Symbol.for('react.consumer'),
    q = Symbol.for('react.context'),
    K = Symbol.for('react.forward_ref'),
    Q = Symbol.for('react.suspense'),
    ut = Symbol.for('react.suspense_list'),
    P = Symbol.for('react.memo'),
    I = Symbol.for('react.lazy'),
    ot = Symbol.for('react.activity'),
    Gt = Symbol.for('react.memo_cache_sentinel'),
    Ct = Symbol.iterator
  function Rt(t) {
    return t === null || typeof t != 'object'
      ? null
      : ((t = (Ct && t[Ct]) || t['@@iterator']), typeof t == 'function' ? t : null)
  }
  var ie = Symbol.for('react.client.reference')
  function Ee(t) {
    if (t == null) return null
    if (typeof t == 'function') return t.$$typeof === ie ? null : t.displayName || t.name || null
    if (typeof t == 'string') return t
    switch (t) {
      case S:
        return 'Fragment'
      case N:
        return 'Profiler'
      case D:
        return 'StrictMode'
      case Q:
        return 'Suspense'
      case ut:
        return 'SuspenseList'
      case ot:
        return 'Activity'
    }
    if (typeof t == 'object')
      switch (t.$$typeof) {
        case k:
          return 'Portal'
        case q:
          return (t.displayName || 'Context') + '.Provider'
        case j:
          return (t._context.displayName || 'Context') + '.Consumer'
        case K:
          var e = t.render
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ''),
              (t = t !== '' ? 'ForwardRef(' + t + ')' : 'ForwardRef')),
            t
          )
        case P:
          return ((e = t.displayName || null), e !== null ? e : Ee(t.type) || 'Memo')
        case I:
          ;((e = t._payload), (t = t._init))
          try {
            return Ee(t(e))
          } catch {}
      }
    return null
  }
  var Dt = Array.isArray,
    B = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Z = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    tt = { pending: !1, data: null, method: null, action: null },
    $ = [],
    v = -1
  function U(t) {
    return { current: t }
  }
  function V(t) {
    0 > v || ((t.current = $[v]), ($[v] = null), v--)
  }
  function X(t, e) {
    ;(v++, ($[v] = t.current), (t.current = e))
  }
  var F = U(null),
    ct = U(null),
    at = U(null),
    wt = U(null)
  function Tt(t, e) {
    switch ((X(at, e), X(ct, t), X(F, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? ld(t) : 0
        break
      default:
        if (((t = e.tagName), (e = e.namespaceURI))) ((e = ld(e)), (t = id(e, t)))
        else
          switch (t) {
            case 'svg':
              t = 1
              break
            case 'math':
              t = 2
              break
            default:
              t = 0
          }
    }
    ;(V(F), X(F, t))
  }
  function he() {
    ;(V(F), V(ct), V(at))
  }
  function da(t) {
    t.memoizedState !== null && X(wt, t)
    var e = F.current,
      a = id(e, t.type)
    e !== a && (X(ct, t), X(F, a))
  }
  function ue(t) {
    ;(ct.current === t && (V(F), V(ct)), wt.current === t && (V(wt), (Vl._currentValue = tt)))
  }
  var La = Object.prototype.hasOwnProperty,
    Wn = l.unstable_scheduleCallback,
    ae = l.unstable_cancelCallback,
    lh = l.unstable_shouldYield,
    ih = l.unstable_requestPaint,
    He = l.unstable_now,
    uh = l.unstable_getCurrentPriorityLevel,
    Lc = l.unstable_ImmediatePriority,
    Hc = l.unstable_UserBlockingPriority,
    fi = l.unstable_NormalPriority,
    rh = l.unstable_LowPriority,
    jc = l.unstable_IdlePriority,
    oh = l.log,
    ch = l.unstable_setDisableYieldValue,
    Pn = null,
    ge = null
  function ma(t) {
    if ((typeof oh == 'function' && ch(t), ge && typeof ge.setStrictMode == 'function'))
      try {
        ge.setStrictMode(Pn, t)
      } catch {}
  }
  var ye = Math.clz32 ? Math.clz32 : dh,
    sh = Math.log,
    fh = Math.LN2
  function dh(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((sh(t) / fh) | 0)) | 0)
  }
  var di = 256,
    mi = 4194304
  function Ha(t) {
    var e = t & 42
    if (e !== 0) return e
    switch (t & -t) {
      case 1:
        return 1
      case 2:
        return 2
      case 4:
        return 4
      case 8:
        return 8
      case 16:
        return 16
      case 32:
        return 32
      case 64:
        return 64
      case 128:
        return 128
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194048
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560
      case 67108864:
        return 67108864
      case 134217728:
        return 134217728
      case 268435456:
        return 268435456
      case 536870912:
        return 536870912
      case 1073741824:
        return 0
      default:
        return t
    }
  }
  function hi(t, e, a) {
    var n = t.pendingLanes
    if (n === 0) return 0
    var i = 0,
      r = t.suspendedLanes,
      f = t.pingedLanes
    t = t.warmLanes
    var m = n & 134217727
    return (
      m !== 0
        ? ((n = m & ~r),
          n !== 0
            ? (i = Ha(n))
            : ((f &= m), f !== 0 ? (i = Ha(f)) : a || ((a = m & ~t), a !== 0 && (i = Ha(a)))))
        : ((m = n & ~r),
          m !== 0
            ? (i = Ha(m))
            : f !== 0
              ? (i = Ha(f))
              : a || ((a = n & ~t), a !== 0 && (i = Ha(a)))),
      i === 0
        ? 0
        : e !== 0 &&
            e !== i &&
            (e & r) === 0 &&
            ((r = i & -i), (a = e & -e), r >= a || (r === 32 && (a & 4194048) !== 0))
          ? e
          : i
    )
  }
  function In(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
  }
  function mh(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1
      default:
        return -1
    }
  }
  function qc() {
    var t = di
    return ((di <<= 1), (di & 4194048) === 0 && (di = 256), t)
  }
  function Yc() {
    var t = mi
    return ((mi <<= 1), (mi & 62914560) === 0 && (mi = 4194304), t)
  }
  function Ju(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t)
    return e
  }
  function tl(t, e) {
    ;((t.pendingLanes |= e),
      e !== 268435456 && ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)))
  }
  function hh(t, e, a, n, i, r) {
    var f = t.pendingLanes
    ;((t.pendingLanes = a),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= a),
      (t.entangledLanes &= a),
      (t.errorRecoveryDisabledLanes &= a),
      (t.shellSuspendCounter = 0))
    var m = t.entanglements,
      b = t.expirationTimes,
      G = t.hiddenUpdates
    for (a = f & ~a; 0 < a; ) {
      var L = 31 - ye(a),
        Y = 1 << L
      ;((m[L] = 0), (b[L] = -1))
      var x = G[L]
      if (x !== null)
        for (G[L] = null, L = 0; L < x.length; L++) {
          var O = x[L]
          O !== null && (O.lane &= -536870913)
        }
      a &= ~Y
    }
    ;(n !== 0 && kc(t, n, 0),
      r !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= r & ~(f & ~e)))
  }
  function kc(t, e, a) {
    ;((t.pendingLanes |= e), (t.suspendedLanes &= ~e))
    var n = 31 - ye(e)
    ;((t.entangledLanes |= e),
      (t.entanglements[n] = t.entanglements[n] | 1073741824 | (a & 4194090)))
  }
  function Xc(t, e) {
    var a = (t.entangledLanes |= e)
    for (t = t.entanglements; a; ) {
      var n = 31 - ye(a),
        i = 1 << n
      ;((i & e) | (t[n] & e) && (t[n] |= e), (a &= ~i))
    }
  }
  function $u(t) {
    switch (t) {
      case 2:
        t = 1
        break
      case 8:
        t = 4
        break
      case 32:
        t = 16
        break
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128
        break
      case 268435456:
        t = 134217728
        break
      default:
        t = 0
    }
    return t
  }
  function Fu(t) {
    return ((t &= -t), 2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2)
  }
  function Vc() {
    var t = Z.p
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Ed(t.type))
  }
  function gh(t, e) {
    var a = Z.p
    try {
      return ((Z.p = t), e())
    } finally {
      Z.p = a
    }
  }
  var ha = Math.random().toString(36).slice(2),
    Pt = '__reactFiber$' + ha,
    re = '__reactProps$' + ha,
    cn = '__reactContainer$' + ha,
    Wu = '__reactEvents$' + ha,
    yh = '__reactListeners$' + ha,
    ph = '__reactHandles$' + ha,
    Qc = '__reactResources$' + ha,
    el = '__reactMarker$' + ha
  function Pu(t) {
    ;(delete t[Pt], delete t[re], delete t[Wu], delete t[yh], delete t[ph])
  }
  function sn(t) {
    var e = t[Pt]
    if (e) return e
    for (var a = t.parentNode; a; ) {
      if ((e = a[cn] || a[Pt])) {
        if (((a = e.alternate), e.child !== null || (a !== null && a.child !== null)))
          for (t = cd(t); t !== null; ) {
            if ((a = t[Pt])) return a
            t = cd(t)
          }
        return e
      }
      ;((t = a), (a = t.parentNode))
    }
    return null
  }
  function fn(t) {
    if ((t = t[Pt] || t[cn])) {
      var e = t.tag
      if (e === 5 || e === 6 || e === 13 || e === 26 || e === 27 || e === 3) return t
    }
    return null
  }
  function al(t) {
    var e = t.tag
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode
    throw Error(o(33))
  }
  function dn(t) {
    var e = t[Qc]
    return (e || (e = t[Qc] = { hoistableStyles: new Map(), hoistableScripts: new Map() }), e)
  }
  function Qt(t) {
    t[el] = !0
  }
  var Kc = new Set(),
    Zc = {}
  function ja(t, e) {
    ;(mn(t, e), mn(t + 'Capture', e))
  }
  function mn(t, e) {
    for (Zc[t] = e, t = 0; t < e.length; t++) Kc.add(e[t])
  }
  var vh = RegExp(
      '^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$'
    ),
    Jc = {},
    $c = {}
  function Th(t) {
    return La.call($c, t)
      ? !0
      : La.call(Jc, t)
        ? !1
        : vh.test(t)
          ? ($c[t] = !0)
          : ((Jc[t] = !0), !1)
  }
  function gi(t, e, a) {
    if (Th(e))
      if (a === null) t.removeAttribute(e)
      else {
        switch (typeof a) {
          case 'undefined':
          case 'function':
          case 'symbol':
            t.removeAttribute(e)
            return
          case 'boolean':
            var n = e.toLowerCase().slice(0, 5)
            if (n !== 'data-' && n !== 'aria-') {
              t.removeAttribute(e)
              return
            }
        }
        t.setAttribute(e, '' + a)
      }
  }
  function yi(t, e, a) {
    if (a === null) t.removeAttribute(e)
    else {
      switch (typeof a) {
        case 'undefined':
        case 'function':
        case 'symbol':
        case 'boolean':
          t.removeAttribute(e)
          return
      }
      t.setAttribute(e, '' + a)
    }
  }
  function Ze(t, e, a, n) {
    if (n === null) t.removeAttribute(a)
    else {
      switch (typeof n) {
        case 'undefined':
        case 'function':
        case 'symbol':
        case 'boolean':
          t.removeAttribute(a)
          return
      }
      t.setAttributeNS(e, a, '' + n)
    }
  }
  var Iu, Fc
  function hn(t) {
    if (Iu === void 0)
      try {
        throw Error()
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/)
        ;((Iu = (e && e[1]) || ''),
          (Fc =
            -1 <
            a.stack.indexOf(`
    at`)
              ? ' (<anonymous>)'
              : -1 < a.stack.indexOf('@')
                ? '@unknown:0:0'
                : ''))
      }
    return (
      `
` +
      Iu +
      t +
      Fc
    )
  }
  var tr = !1
  function er(t, e) {
    if (!t || tr) return ''
    tr = !0
    var a = Error.prepareStackTrace
    Error.prepareStackTrace = void 0
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var Y = function () {
                throw Error()
              }
              if (
                (Object.defineProperty(Y.prototype, 'props', {
                  set: function () {
                    throw Error()
                  }
                }),
                typeof Reflect == 'object' && Reflect.construct)
              ) {
                try {
                  Reflect.construct(Y, [])
                } catch (O) {
                  var x = O
                }
                Reflect.construct(t, [], Y)
              } else {
                try {
                  Y.call()
                } catch (O) {
                  x = O
                }
                t.call(Y.prototype)
              }
            } else {
              try {
                throw Error()
              } catch (O) {
                x = O
              }
              ;(Y = t()) && typeof Y.catch == 'function' && Y.catch(function () {})
            }
          } catch (O) {
            if (O && x && typeof O.stack == 'string') return [O.stack, x.stack]
          }
          return [null, null]
        }
      }
      n.DetermineComponentFrameRoot.displayName = 'DetermineComponentFrameRoot'
      var i = Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot, 'name')
      i &&
        i.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, 'name', {
          value: 'DetermineComponentFrameRoot'
        })
      var r = n.DetermineComponentFrameRoot(),
        f = r[0],
        m = r[1]
      if (f && m) {
        var b = f.split(`
`),
          G = m.split(`
`)
        for (i = n = 0; n < b.length && !b[n].includes('DetermineComponentFrameRoot'); ) n++
        for (; i < G.length && !G[i].includes('DetermineComponentFrameRoot'); ) i++
        if (n === b.length || i === G.length)
          for (n = b.length - 1, i = G.length - 1; 1 <= n && 0 <= i && b[n] !== G[i]; ) i--
        for (; 1 <= n && 0 <= i; n--, i--)
          if (b[n] !== G[i]) {
            if (n !== 1 || i !== 1)
              do
                if ((n--, i--, 0 > i || b[n] !== G[i])) {
                  var L =
                    `
` + b[n].replace(' at new ', ' at ')
                  return (
                    t.displayName &&
                      L.includes('<anonymous>') &&
                      (L = L.replace('<anonymous>', t.displayName)),
                    L
                  )
                }
              while (1 <= n && 0 <= i)
            break
          }
      }
    } finally {
      ;((tr = !1), (Error.prepareStackTrace = a))
    }
    return (a = t ? t.displayName || t.name : '') ? hn(a) : ''
  }
  function bh(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return hn(t.type)
      case 16:
        return hn('Lazy')
      case 13:
        return hn('Suspense')
      case 19:
        return hn('SuspenseList')
      case 0:
      case 15:
        return er(t.type, !1)
      case 11:
        return er(t.type.render, !1)
      case 1:
        return er(t.type, !0)
      case 31:
        return hn('Activity')
      default:
        return ''
    }
  }
  function Wc(t) {
    try {
      var e = ''
      do ((e += bh(t)), (t = t.return))
      while (t)
      return e
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      )
    }
  }
  function _e(t) {
    switch (typeof t) {
      case 'bigint':
      case 'boolean':
      case 'number':
      case 'string':
      case 'undefined':
        return t
      case 'object':
        return t
      default:
        return ''
    }
  }
  function Pc(t) {
    var e = t.type
    return (t = t.nodeName) && t.toLowerCase() === 'input' && (e === 'checkbox' || e === 'radio')
  }
  function Mh(t) {
    var e = Pc(t) ? 'checked' : 'value',
      a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
      n = '' + t[e]
    if (
      !t.hasOwnProperty(e) &&
      typeof a < 'u' &&
      typeof a.get == 'function' &&
      typeof a.set == 'function'
    ) {
      var i = a.get,
        r = a.set
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return i.call(this)
          },
          set: function (f) {
            ;((n = '' + f), r.call(this, f))
          }
        }),
        Object.defineProperty(t, e, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return n
          },
          setValue: function (f) {
            n = '' + f
          },
          stopTracking: function () {
            ;((t._valueTracker = null), delete t[e])
          }
        }
      )
    }
  }
  function pi(t) {
    t._valueTracker || (t._valueTracker = Mh(t))
  }
  function Ic(t) {
    if (!t) return !1
    var e = t._valueTracker
    if (!e) return !0
    var a = e.getValue(),
      n = ''
    return (
      t && (n = Pc(t) ? (t.checked ? 'true' : 'false') : t.value),
      (t = n),
      t !== a ? (e.setValue(t), !0) : !1
    )
  }
  function vi(t) {
    if (((t = t || (typeof document < 'u' ? document : void 0)), typeof t > 'u')) return null
    try {
      return t.activeElement || t.body
    } catch {
      return t.body
    }
  }
  var Ah = /[\n"\\]/g
  function Ge(t) {
    return t.replace(Ah, function (e) {
      return '\\' + e.charCodeAt(0).toString(16) + ' '
    })
  }
  function ar(t, e, a, n, i, r, f, m) {
    ;((t.name = ''),
      f != null && typeof f != 'function' && typeof f != 'symbol' && typeof f != 'boolean'
        ? (t.type = f)
        : t.removeAttribute('type'),
      e != null
        ? f === 'number'
          ? ((e === 0 && t.value === '') || t.value != e) && (t.value = '' + _e(e))
          : t.value !== '' + _e(e) && (t.value = '' + _e(e))
        : (f !== 'submit' && f !== 'reset') || t.removeAttribute('value'),
      e != null
        ? nr(t, f, _e(e))
        : a != null
          ? nr(t, f, _e(a))
          : n != null && t.removeAttribute('value'),
      i == null && r != null && (t.defaultChecked = !!r),
      i != null && (t.checked = i && typeof i != 'function' && typeof i != 'symbol'),
      m != null && typeof m != 'function' && typeof m != 'symbol' && typeof m != 'boolean'
        ? (t.name = '' + _e(m))
        : t.removeAttribute('name'))
  }
  function ts(t, e, a, n, i, r, f, m) {
    if (
      (r != null &&
        typeof r != 'function' &&
        typeof r != 'symbol' &&
        typeof r != 'boolean' &&
        (t.type = r),
      e != null || a != null)
    ) {
      if (!((r !== 'submit' && r !== 'reset') || e != null)) return
      ;((a = a != null ? '' + _e(a) : ''),
        (e = e != null ? '' + _e(e) : a),
        m || e === t.value || (t.value = e),
        (t.defaultValue = e))
    }
    ;((n = n ?? i),
      (n = typeof n != 'function' && typeof n != 'symbol' && !!n),
      (t.checked = m ? t.checked : !!n),
      (t.defaultChecked = !!n),
      f != null &&
        typeof f != 'function' &&
        typeof f != 'symbol' &&
        typeof f != 'boolean' &&
        (t.name = f))
  }
  function nr(t, e, a) {
    ;(e === 'number' && vi(t.ownerDocument) === t) ||
      t.defaultValue === '' + a ||
      (t.defaultValue = '' + a)
  }
  function gn(t, e, a, n) {
    if (((t = t.options), e)) {
      e = {}
      for (var i = 0; i < a.length; i++) e['$' + a[i]] = !0
      for (a = 0; a < t.length; a++)
        ((i = e.hasOwnProperty('$' + t[a].value)),
          t[a].selected !== i && (t[a].selected = i),
          i && n && (t[a].defaultSelected = !0))
    } else {
      for (a = '' + _e(a), e = null, i = 0; i < t.length; i++) {
        if (t[i].value === a) {
          ;((t[i].selected = !0), n && (t[i].defaultSelected = !0))
          return
        }
        e !== null || t[i].disabled || (e = t[i])
      }
      e !== null && (e.selected = !0)
    }
  }
  function es(t, e, a) {
    if (e != null && ((e = '' + _e(e)), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e)
      return
    }
    t.defaultValue = a != null ? '' + _e(a) : ''
  }
  function as(t, e, a, n) {
    if (e == null) {
      if (n != null) {
        if (a != null) throw Error(o(92))
        if (Dt(n)) {
          if (1 < n.length) throw Error(o(93))
          n = n[0]
        }
        a = n
      }
      ;(a == null && (a = ''), (e = a))
    }
    ;((a = _e(e)),
      (t.defaultValue = a),
      (n = t.textContent),
      n === a && n !== '' && n !== null && (t.value = n))
  }
  function yn(t, e) {
    if (e) {
      var a = t.firstChild
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e
        return
      }
    }
    t.textContent = e
  }
  var Sh = new Set(
    'animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp'.split(
      ' '
    )
  )
  function ns(t, e, a) {
    var n = e.indexOf('--') === 0
    a == null || typeof a == 'boolean' || a === ''
      ? n
        ? t.setProperty(e, '')
        : e === 'float'
          ? (t.cssFloat = '')
          : (t[e] = '')
      : n
        ? t.setProperty(e, a)
        : typeof a != 'number' || a === 0 || Sh.has(e)
          ? e === 'float'
            ? (t.cssFloat = a)
            : (t[e] = ('' + a).trim())
          : (t[e] = a + 'px')
  }
  function ls(t, e, a) {
    if (e != null && typeof e != 'object') throw Error(o(62))
    if (((t = t.style), a != null)) {
      for (var n in a)
        !a.hasOwnProperty(n) ||
          (e != null && e.hasOwnProperty(n)) ||
          (n.indexOf('--') === 0
            ? t.setProperty(n, '')
            : n === 'float'
              ? (t.cssFloat = '')
              : (t[n] = ''))
      for (var i in e) ((n = e[i]), e.hasOwnProperty(i) && a[i] !== n && ns(t, i, n))
    } else for (var r in e) e.hasOwnProperty(r) && ns(t, r, e[r])
  }
  function lr(t) {
    if (t.indexOf('-') === -1) return !1
    switch (t) {
      case 'annotation-xml':
      case 'color-profile':
      case 'font-face':
      case 'font-face-src':
      case 'font-face-uri':
      case 'font-face-format':
      case 'font-face-name':
      case 'missing-glyph':
        return !1
      default:
        return !0
    }
  }
  var Eh = new Map([
      ['acceptCharset', 'accept-charset'],
      ['htmlFor', 'for'],
      ['httpEquiv', 'http-equiv'],
      ['crossOrigin', 'crossorigin'],
      ['accentHeight', 'accent-height'],
      ['alignmentBaseline', 'alignment-baseline'],
      ['arabicForm', 'arabic-form'],
      ['baselineShift', 'baseline-shift'],
      ['capHeight', 'cap-height'],
      ['clipPath', 'clip-path'],
      ['clipRule', 'clip-rule'],
      ['colorInterpolation', 'color-interpolation'],
      ['colorInterpolationFilters', 'color-interpolation-filters'],
      ['colorProfile', 'color-profile'],
      ['colorRendering', 'color-rendering'],
      ['dominantBaseline', 'dominant-baseline'],
      ['enableBackground', 'enable-background'],
      ['fillOpacity', 'fill-opacity'],
      ['fillRule', 'fill-rule'],
      ['floodColor', 'flood-color'],
      ['floodOpacity', 'flood-opacity'],
      ['fontFamily', 'font-family'],
      ['fontSize', 'font-size'],
      ['fontSizeAdjust', 'font-size-adjust'],
      ['fontStretch', 'font-stretch'],
      ['fontStyle', 'font-style'],
      ['fontVariant', 'font-variant'],
      ['fontWeight', 'font-weight'],
      ['glyphName', 'glyph-name'],
      ['glyphOrientationHorizontal', 'glyph-orientation-horizontal'],
      ['glyphOrientationVertical', 'glyph-orientation-vertical'],
      ['horizAdvX', 'horiz-adv-x'],
      ['horizOriginX', 'horiz-origin-x'],
      ['imageRendering', 'image-rendering'],
      ['letterSpacing', 'letter-spacing'],
      ['lightingColor', 'lighting-color'],
      ['markerEnd', 'marker-end'],
      ['markerMid', 'marker-mid'],
      ['markerStart', 'marker-start'],
      ['overlinePosition', 'overline-position'],
      ['overlineThickness', 'overline-thickness'],
      ['paintOrder', 'paint-order'],
      ['panose-1', 'panose-1'],
      ['pointerEvents', 'pointer-events'],
      ['renderingIntent', 'rendering-intent'],
      ['shapeRendering', 'shape-rendering'],
      ['stopColor', 'stop-color'],
      ['stopOpacity', 'stop-opacity'],
      ['strikethroughPosition', 'strikethrough-position'],
      ['strikethroughThickness', 'strikethrough-thickness'],
      ['strokeDasharray', 'stroke-dasharray'],
      ['strokeDashoffset', 'stroke-dashoffset'],
      ['strokeLinecap', 'stroke-linecap'],
      ['strokeLinejoin', 'stroke-linejoin'],
      ['strokeMiterlimit', 'stroke-miterlimit'],
      ['strokeOpacity', 'stroke-opacity'],
      ['strokeWidth', 'stroke-width'],
      ['textAnchor', 'text-anchor'],
      ['textDecoration', 'text-decoration'],
      ['textRendering', 'text-rendering'],
      ['transformOrigin', 'transform-origin'],
      ['underlinePosition', 'underline-position'],
      ['underlineThickness', 'underline-thickness'],
      ['unicodeBidi', 'unicode-bidi'],
      ['unicodeRange', 'unicode-range'],
      ['unitsPerEm', 'units-per-em'],
      ['vAlphabetic', 'v-alphabetic'],
      ['vHanging', 'v-hanging'],
      ['vIdeographic', 'v-ideographic'],
      ['vMathematical', 'v-mathematical'],
      ['vectorEffect', 'vector-effect'],
      ['vertAdvY', 'vert-adv-y'],
      ['vertOriginX', 'vert-origin-x'],
      ['vertOriginY', 'vert-origin-y'],
      ['wordSpacing', 'word-spacing'],
      ['writingMode', 'writing-mode'],
      ['xmlnsXlink', 'xmlns:xlink'],
      ['xHeight', 'x-height']
    ]),
    _h =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i
  function Ti(t) {
    return _h.test('' + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t
  }
  var ir = null
  function ur(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    )
  }
  var pn = null,
    vn = null
  function is(t) {
    var e = fn(t)
    if (e && (t = e.stateNode)) {
      var a = t[re] || null
      t: switch (((t = e.stateNode), e.type)) {
        case 'input':
          if (
            (ar(
              t,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name
            ),
            (e = a.name),
            a.type === 'radio' && e != null)
          ) {
            for (a = t; a.parentNode; ) a = a.parentNode
            for (
              a = a.querySelectorAll('input[name="' + Ge('' + e) + '"][type="radio"]'), e = 0;
              e < a.length;
              e++
            ) {
              var n = a[e]
              if (n !== t && n.form === t.form) {
                var i = n[re] || null
                if (!i) throw Error(o(90))
                ar(
                  n,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                )
              }
            }
            for (e = 0; e < a.length; e++) ((n = a[e]), n.form === t.form && Ic(n))
          }
          break t
        case 'textarea':
          es(t, a.value, a.defaultValue)
          break t
        case 'select':
          ;((e = a.value), e != null && gn(t, !!a.multiple, e, !1))
      }
    }
  }
  var rr = !1
  function us(t, e, a) {
    if (rr) return t(e, a)
    rr = !0
    try {
      var n = t(e)
      return n
    } finally {
      if (
        ((rr = !1),
        (pn !== null || vn !== null) &&
          (lu(), pn && ((e = pn), (t = vn), (vn = pn = null), is(e), t)))
      )
        for (e = 0; e < t.length; e++) is(t[e])
    }
  }
  function nl(t, e) {
    var a = t.stateNode
    if (a === null) return null
    var n = a[re] || null
    if (n === null) return null
    a = n[e]
    t: switch (e) {
      case 'onClick':
      case 'onClickCapture':
      case 'onDoubleClick':
      case 'onDoubleClickCapture':
      case 'onMouseDown':
      case 'onMouseDownCapture':
      case 'onMouseMove':
      case 'onMouseMoveCapture':
      case 'onMouseUp':
      case 'onMouseUpCapture':
      case 'onMouseEnter':
        ;((n = !n.disabled) ||
          ((t = t.type),
          (n = !(t === 'button' || t === 'input' || t === 'select' || t === 'textarea'))),
          (t = !n))
        break t
      default:
        t = !1
    }
    if (t) return null
    if (a && typeof a != 'function') throw Error(o(231, e, typeof a))
    return a
  }
  var Je = !(
      typeof window > 'u' ||
      typeof window.document > 'u' ||
      typeof window.document.createElement > 'u'
    ),
    or = !1
  if (Je)
    try {
      var ll = {}
      ;(Object.defineProperty(ll, 'passive', {
        get: function () {
          or = !0
        }
      }),
        window.addEventListener('test', ll, ll),
        window.removeEventListener('test', ll, ll))
    } catch {
      or = !1
    }
  var ga = null,
    cr = null,
    bi = null
  function rs() {
    if (bi) return bi
    var t,
      e = cr,
      a = e.length,
      n,
      i = 'value' in ga ? ga.value : ga.textContent,
      r = i.length
    for (t = 0; t < a && e[t] === i[t]; t++);
    var f = a - t
    for (n = 1; n <= f && e[a - n] === i[r - n]; n++);
    return (bi = i.slice(t, 1 < n ? 1 - n : void 0))
  }
  function Mi(t) {
    var e = t.keyCode
    return (
      'charCode' in t ? ((t = t.charCode), t === 0 && e === 13 && (t = 13)) : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    )
  }
  function Ai() {
    return !0
  }
  function os() {
    return !1
  }
  function oe(t) {
    function e(a, n, i, r, f) {
      ;((this._reactName = a),
        (this._targetInst = i),
        (this.type = n),
        (this.nativeEvent = r),
        (this.target = f),
        (this.currentTarget = null))
      for (var m in t) t.hasOwnProperty(m) && ((a = t[m]), (this[m] = a ? a(r) : r[m]))
      return (
        (this.isDefaultPrevented = (
          r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1
        )
          ? Ai
          : os),
        (this.isPropagationStopped = os),
        this
      )
    }
    return (
      T(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0
          var a = this.nativeEvent
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != 'unknown' && (a.returnValue = !1),
            (this.isDefaultPrevented = Ai))
        },
        stopPropagation: function () {
          var a = this.nativeEvent
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != 'unknown' && (a.cancelBubble = !0),
            (this.isPropagationStopped = Ai))
        },
        persist: function () {},
        isPersistent: Ai
      }),
      e
    )
  }
  var qa = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now()
      },
      defaultPrevented: 0,
      isTrusted: 0
    },
    Si = oe(qa),
    il = T({}, qa, { view: 0, detail: 0 }),
    Gh = oe(il),
    sr,
    fr,
    ul,
    Ei = T({}, il, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: mr,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget
      },
      movementX: function (t) {
        return 'movementX' in t
          ? t.movementX
          : (t !== ul &&
              (ul && t.type === 'mousemove'
                ? ((sr = t.screenX - ul.screenX), (fr = t.screenY - ul.screenY))
                : (fr = sr = 0),
              (ul = t)),
            sr)
      },
      movementY: function (t) {
        return 'movementY' in t ? t.movementY : fr
      }
    }),
    cs = oe(Ei),
    Rh = T({}, Ei, { dataTransfer: 0 }),
    xh = oe(Rh),
    Oh = T({}, il, { relatedTarget: 0 }),
    dr = oe(Oh),
    Ch = T({}, qa, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Nh = oe(Ch),
    wh = T({}, qa, {
      clipboardData: function (t) {
        return 'clipboardData' in t ? t.clipboardData : window.clipboardData
      }
    }),
    zh = oe(wh),
    Dh = T({}, qa, { data: 0 }),
    ss = oe(Dh),
    Uh = {
      Esc: 'Escape',
      Spacebar: ' ',
      Left: 'ArrowLeft',
      Up: 'ArrowUp',
      Right: 'ArrowRight',
      Down: 'ArrowDown',
      Del: 'Delete',
      Win: 'OS',
      Menu: 'ContextMenu',
      Apps: 'ContextMenu',
      Scroll: 'ScrollLock',
      MozPrintableKey: 'Unidentified'
    },
    Bh = {
      8: 'Backspace',
      9: 'Tab',
      12: 'Clear',
      13: 'Enter',
      16: 'Shift',
      17: 'Control',
      18: 'Alt',
      19: 'Pause',
      20: 'CapsLock',
      27: 'Escape',
      32: ' ',
      33: 'PageUp',
      34: 'PageDown',
      35: 'End',
      36: 'Home',
      37: 'ArrowLeft',
      38: 'ArrowUp',
      39: 'ArrowRight',
      40: 'ArrowDown',
      45: 'Insert',
      46: 'Delete',
      112: 'F1',
      113: 'F2',
      114: 'F3',
      115: 'F4',
      116: 'F5',
      117: 'F6',
      118: 'F7',
      119: 'F8',
      120: 'F9',
      121: 'F10',
      122: 'F11',
      123: 'F12',
      144: 'NumLock',
      145: 'ScrollLock',
      224: 'Meta'
    },
    Lh = { Alt: 'altKey', Control: 'ctrlKey', Meta: 'metaKey', Shift: 'shiftKey' }
  function Hh(t) {
    var e = this.nativeEvent
    return e.getModifierState ? e.getModifierState(t) : (t = Lh[t]) ? !!e[t] : !1
  }
  function mr() {
    return Hh
  }
  var jh = T({}, il, {
      key: function (t) {
        if (t.key) {
          var e = Uh[t.key] || t.key
          if (e !== 'Unidentified') return e
        }
        return t.type === 'keypress'
          ? ((t = Mi(t)), t === 13 ? 'Enter' : String.fromCharCode(t))
          : t.type === 'keydown' || t.type === 'keyup'
            ? Bh[t.keyCode] || 'Unidentified'
            : ''
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: mr,
      charCode: function (t) {
        return t.type === 'keypress' ? Mi(t) : 0
      },
      keyCode: function (t) {
        return t.type === 'keydown' || t.type === 'keyup' ? t.keyCode : 0
      },
      which: function (t) {
        return t.type === 'keypress'
          ? Mi(t)
          : t.type === 'keydown' || t.type === 'keyup'
            ? t.keyCode
            : 0
      }
    }),
    qh = oe(jh),
    Yh = T({}, Ei, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }),
    fs = oe(Yh),
    kh = T({}, il, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: mr
    }),
    Xh = oe(kh),
    Vh = T({}, qa, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Qh = oe(Vh),
    Kh = T({}, Ei, {
      deltaX: function (t) {
        return 'deltaX' in t ? t.deltaX : 'wheelDeltaX' in t ? -t.wheelDeltaX : 0
      },
      deltaY: function (t) {
        return 'deltaY' in t
          ? t.deltaY
          : 'wheelDeltaY' in t
            ? -t.wheelDeltaY
            : 'wheelDelta' in t
              ? -t.wheelDelta
              : 0
      },
      deltaZ: 0,
      deltaMode: 0
    }),
    Zh = oe(Kh),
    Jh = T({}, qa, { newState: 0, oldState: 0 }),
    $h = oe(Jh),
    Fh = [9, 13, 27, 32],
    hr = Je && 'CompositionEvent' in window,
    rl = null
  Je && 'documentMode' in document && (rl = document.documentMode)
  var Wh = Je && 'TextEvent' in window && !rl,
    ds = Je && (!hr || (rl && 8 < rl && 11 >= rl)),
    ms = ' ',
    hs = !1
  function gs(t, e) {
    switch (t) {
      case 'keyup':
        return Fh.indexOf(e.keyCode) !== -1
      case 'keydown':
        return e.keyCode !== 229
      case 'keypress':
      case 'mousedown':
      case 'focusout':
        return !0
      default:
        return !1
    }
  }
  function ys(t) {
    return ((t = t.detail), typeof t == 'object' && 'data' in t ? t.data : null)
  }
  var Tn = !1
  function Ph(t, e) {
    switch (t) {
      case 'compositionend':
        return ys(e)
      case 'keypress':
        return e.which !== 32 ? null : ((hs = !0), ms)
      case 'textInput':
        return ((t = e.data), t === ms && hs ? null : t)
      default:
        return null
    }
  }
  function Ih(t, e) {
    if (Tn)
      return t === 'compositionend' || (!hr && gs(t, e))
        ? ((t = rs()), (bi = cr = ga = null), (Tn = !1), t)
        : null
    switch (t) {
      case 'paste':
        return null
      case 'keypress':
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char
          if (e.which) return String.fromCharCode(e.which)
        }
        return null
      case 'compositionend':
        return ds && e.locale !== 'ko' ? null : e.data
      default:
        return null
    }
  }
  var tg = {
    color: !0,
    date: !0,
    datetime: !0,
    'datetime-local': !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  }
  function ps(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase()
    return e === 'input' ? !!tg[t.type] : e === 'textarea'
  }
  function vs(t, e, a, n) {
    ;(pn ? (vn ? vn.push(n) : (vn = [n])) : (pn = n),
      (e = su(e, 'onChange')),
      0 < e.length &&
        ((a = new Si('onChange', 'change', null, a, n)), t.push({ event: a, listeners: e })))
  }
  var ol = null,
    cl = null
  function eg(t) {
    I0(t, 0)
  }
  function _i(t) {
    var e = al(t)
    if (Ic(e)) return t
  }
  function Ts(t, e) {
    if (t === 'change') return e
  }
  var bs = !1
  if (Je) {
    var gr
    if (Je) {
      var yr = 'oninput' in document
      if (!yr) {
        var Ms = document.createElement('div')
        ;(Ms.setAttribute('oninput', 'return;'), (yr = typeof Ms.oninput == 'function'))
      }
      gr = yr
    } else gr = !1
    bs = gr && (!document.documentMode || 9 < document.documentMode)
  }
  function As() {
    ol && (ol.detachEvent('onpropertychange', Ss), (cl = ol = null))
  }
  function Ss(t) {
    if (t.propertyName === 'value' && _i(cl)) {
      var e = []
      ;(vs(e, cl, t, ur(t)), us(eg, e))
    }
  }
  function ag(t, e, a) {
    t === 'focusin'
      ? (As(), (ol = e), (cl = a), ol.attachEvent('onpropertychange', Ss))
      : t === 'focusout' && As()
  }
  function ng(t) {
    if (t === 'selectionchange' || t === 'keyup' || t === 'keydown') return _i(cl)
  }
  function lg(t, e) {
    if (t === 'click') return _i(e)
  }
  function ig(t, e) {
    if (t === 'input' || t === 'change') return _i(e)
  }
  function ug(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e)
  }
  var pe = typeof Object.is == 'function' ? Object.is : ug
  function sl(t, e) {
    if (pe(t, e)) return !0
    if (typeof t != 'object' || t === null || typeof e != 'object' || e === null) return !1
    var a = Object.keys(t),
      n = Object.keys(e)
    if (a.length !== n.length) return !1
    for (n = 0; n < a.length; n++) {
      var i = a[n]
      if (!La.call(e, i) || !pe(t[i], e[i])) return !1
    }
    return !0
  }
  function Es(t) {
    for (; t && t.firstChild; ) t = t.firstChild
    return t
  }
  function _s(t, e) {
    var a = Es(t)
    t = 0
    for (var n; a; ) {
      if (a.nodeType === 3) {
        if (((n = t + a.textContent.length), t <= e && n >= e)) return { node: a, offset: e - t }
        t = n
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling
            break t
          }
          a = a.parentNode
        }
        a = void 0
      }
      a = Es(a)
    }
  }
  function Gs(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? Gs(t, e.parentNode)
            : 'contains' in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1
  }
  function Rs(t) {
    t =
      t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window
    for (var e = vi(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == 'string'
      } catch {
        a = !1
      }
      if (a) t = e.contentWindow
      else break
      e = vi(t.document)
    }
    return e
  }
  function pr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase()
    return (
      e &&
      ((e === 'input' &&
        (t.type === 'text' ||
          t.type === 'search' ||
          t.type === 'tel' ||
          t.type === 'url' ||
          t.type === 'password')) ||
        e === 'textarea' ||
        t.contentEditable === 'true')
    )
  }
  var rg = Je && 'documentMode' in document && 11 >= document.documentMode,
    bn = null,
    vr = null,
    fl = null,
    Tr = !1
  function xs(t, e, a) {
    var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument
    Tr ||
      bn == null ||
      bn !== vi(n) ||
      ((n = bn),
      'selectionStart' in n && pr(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = ((n.ownerDocument && n.ownerDocument.defaultView) || window).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset
          })),
      (fl && sl(fl, n)) ||
        ((fl = n),
        (n = su(vr, 'onSelect')),
        0 < n.length &&
          ((e = new Si('onSelect', 'select', null, e, a)),
          t.push({ event: e, listeners: n }),
          (e.target = bn))))
  }
  function Ya(t, e) {
    var a = {}
    return (
      (a[t.toLowerCase()] = e.toLowerCase()),
      (a['Webkit' + t] = 'webkit' + e),
      (a['Moz' + t] = 'moz' + e),
      a
    )
  }
  var Mn = {
      animationend: Ya('Animation', 'AnimationEnd'),
      animationiteration: Ya('Animation', 'AnimationIteration'),
      animationstart: Ya('Animation', 'AnimationStart'),
      transitionrun: Ya('Transition', 'TransitionRun'),
      transitionstart: Ya('Transition', 'TransitionStart'),
      transitioncancel: Ya('Transition', 'TransitionCancel'),
      transitionend: Ya('Transition', 'TransitionEnd')
    },
    br = {},
    Os = {}
  Je &&
    ((Os = document.createElement('div').style),
    'AnimationEvent' in window ||
      (delete Mn.animationend.animation,
      delete Mn.animationiteration.animation,
      delete Mn.animationstart.animation),
    'TransitionEvent' in window || delete Mn.transitionend.transition)
  function ka(t) {
    if (br[t]) return br[t]
    if (!Mn[t]) return t
    var e = Mn[t],
      a
    for (a in e) if (e.hasOwnProperty(a) && a in Os) return (br[t] = e[a])
    return t
  }
  var Cs = ka('animationend'),
    Ns = ka('animationiteration'),
    ws = ka('animationstart'),
    og = ka('transitionrun'),
    cg = ka('transitionstart'),
    sg = ka('transitioncancel'),
    zs = ka('transitionend'),
    Ds = new Map(),
    Mr =
      'abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel'.split(
        ' '
      )
  Mr.push('scrollEnd')
  function De(t, e) {
    ;(Ds.set(t, e), ja(e, [t]))
  }
  var Us = new WeakMap()
  function Re(t, e) {
    if (typeof t == 'object' && t !== null) {
      var a = Us.get(t)
      return a !== void 0 ? a : ((e = { value: t, source: e, stack: Wc(e) }), Us.set(t, e), e)
    }
    return { value: t, source: e, stack: Wc(e) }
  }
  var xe = [],
    An = 0,
    Ar = 0
  function Gi() {
    for (var t = An, e = (Ar = An = 0); e < t; ) {
      var a = xe[e]
      xe[e++] = null
      var n = xe[e]
      xe[e++] = null
      var i = xe[e]
      xe[e++] = null
      var r = xe[e]
      if (((xe[e++] = null), n !== null && i !== null)) {
        var f = n.pending
        ;(f === null ? (i.next = i) : ((i.next = f.next), (f.next = i)), (n.pending = i))
      }
      r !== 0 && Bs(a, i, r)
    }
  }
  function Ri(t, e, a, n) {
    ;((xe[An++] = t),
      (xe[An++] = e),
      (xe[An++] = a),
      (xe[An++] = n),
      (Ar |= n),
      (t.lanes |= n),
      (t = t.alternate),
      t !== null && (t.lanes |= n))
  }
  function Sr(t, e, a, n) {
    return (Ri(t, e, a, n), xi(t))
  }
  function Sn(t, e) {
    return (Ri(t, null, null, e), xi(t))
  }
  function Bs(t, e, a) {
    t.lanes |= a
    var n = t.alternate
    n !== null && (n.lanes |= a)
    for (var i = !1, r = t.return; r !== null; )
      ((r.childLanes |= a),
        (n = r.alternate),
        n !== null && (n.childLanes |= a),
        r.tag === 22 && ((t = r.stateNode), t === null || t._visibility & 1 || (i = !0)),
        (t = r),
        (r = r.return))
    return t.tag === 3
      ? ((r = t.stateNode),
        i &&
          e !== null &&
          ((i = 31 - ye(a)),
          (t = r.hiddenUpdates),
          (n = t[i]),
          n === null ? (t[i] = [e]) : n.push(e),
          (e.lane = a | 536870912)),
        r)
      : null
  }
  function xi(t) {
    if (50 < Bl) throw ((Bl = 0), (Co = null), Error(o(185)))
    for (var e = t.return; e !== null; ) ((t = e), (e = t.return))
    return t.tag === 3 ? t.stateNode : null
  }
  var En = {}
  function fg(t, e, a, n) {
    ;((this.tag = t),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null))
  }
  function ve(t, e, a, n) {
    return new fg(t, e, a, n)
  }
  function Er(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent))
  }
  function $e(t, e) {
    var a = t.alternate
    return (
      a === null
        ? ((a = ve(t.tag, e, t.key, t.mode)),
          (a.elementType = t.elementType),
          (a.type = t.type),
          (a.stateNode = t.stateNode),
          (a.alternate = t),
          (t.alternate = a))
        : ((a.pendingProps = e),
          (a.type = t.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = t.flags & 65011712),
      (a.childLanes = t.childLanes),
      (a.lanes = t.lanes),
      (a.child = t.child),
      (a.memoizedProps = t.memoizedProps),
      (a.memoizedState = t.memoizedState),
      (a.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (a.sibling = t.sibling),
      (a.index = t.index),
      (a.ref = t.ref),
      (a.refCleanup = t.refCleanup),
      a
    )
  }
  function Ls(t, e) {
    t.flags &= 65011714
    var a = t.alternate
    return (
      a === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = a.childLanes),
          (t.lanes = a.lanes),
          (t.child = a.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = a.memoizedProps),
          (t.memoizedState = a.memoizedState),
          (t.updateQueue = a.updateQueue),
          (t.type = a.type),
          (e = a.dependencies),
          (t.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    )
  }
  function Oi(t, e, a, n, i, r) {
    var f = 0
    if (((n = t), typeof t == 'function')) Er(t) && (f = 1)
    else if (typeof t == 'string')
      f = my(t, a, F.current) ? 26 : t === 'html' || t === 'head' || t === 'body' ? 27 : 5
    else
      t: switch (t) {
        case ot:
          return ((t = ve(31, a, e, i)), (t.elementType = ot), (t.lanes = r), t)
        case S:
          return Xa(a.children, i, r, e)
        case D:
          ;((f = 8), (i |= 24))
          break
        case N:
          return ((t = ve(12, a, e, i | 2)), (t.elementType = N), (t.lanes = r), t)
        case Q:
          return ((t = ve(13, a, e, i)), (t.elementType = Q), (t.lanes = r), t)
        case ut:
          return ((t = ve(19, a, e, i)), (t.elementType = ut), (t.lanes = r), t)
        default:
          if (typeof t == 'object' && t !== null)
            switch (t.$$typeof) {
              case C:
              case q:
                f = 10
                break t
              case j:
                f = 9
                break t
              case K:
                f = 11
                break t
              case P:
                f = 14
                break t
              case I:
                ;((f = 16), (n = null))
                break t
            }
          ;((f = 29), (a = Error(o(130, t === null ? 'null' : typeof t, ''))), (n = null))
      }
    return ((e = ve(f, a, e, i)), (e.elementType = t), (e.type = n), (e.lanes = r), e)
  }
  function Xa(t, e, a, n) {
    return ((t = ve(7, t, n, e)), (t.lanes = a), t)
  }
  function _r(t, e, a) {
    return ((t = ve(6, t, null, e)), (t.lanes = a), t)
  }
  function Gr(t, e, a) {
    return (
      (e = ve(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = a),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation
      }),
      e
    )
  }
  var _n = [],
    Gn = 0,
    Ci = null,
    Ni = 0,
    Oe = [],
    Ce = 0,
    Va = null,
    Fe = 1,
    We = ''
  function Qa(t, e) {
    ;((_n[Gn++] = Ni), (_n[Gn++] = Ci), (Ci = t), (Ni = e))
  }
  function Hs(t, e, a) {
    ;((Oe[Ce++] = Fe), (Oe[Ce++] = We), (Oe[Ce++] = Va), (Va = t))
    var n = Fe
    t = We
    var i = 32 - ye(n) - 1
    ;((n &= ~(1 << i)), (a += 1))
    var r = 32 - ye(e) + i
    if (30 < r) {
      var f = i - (i % 5)
      ;((r = (n & ((1 << f) - 1)).toString(32)),
        (n >>= f),
        (i -= f),
        (Fe = (1 << (32 - ye(e) + i)) | (a << i) | n),
        (We = r + t))
    } else ((Fe = (1 << r) | (a << i) | n), (We = t))
  }
  function Rr(t) {
    t.return !== null && (Qa(t, 1), Hs(t, 1, 0))
  }
  function xr(t) {
    for (; t === Ci; ) ((Ci = _n[--Gn]), (_n[Gn] = null), (Ni = _n[--Gn]), (_n[Gn] = null))
    for (; t === Va; )
      ((Va = Oe[--Ce]),
        (Oe[Ce] = null),
        (We = Oe[--Ce]),
        (Oe[Ce] = null),
        (Fe = Oe[--Ce]),
        (Oe[Ce] = null))
  }
  var ne = null,
    Ut = null,
    vt = !1,
    Ka = null,
    je = !1,
    Or = Error(o(519))
  function Za(t) {
    var e = Error(o(418, ''))
    throw (hl(Re(e, t)), Or)
  }
  function js(t) {
    var e = t.stateNode,
      a = t.type,
      n = t.memoizedProps
    switch (((e[Pt] = t), (e[re] = n), a)) {
      case 'dialog':
        ;(ht('cancel', e), ht('close', e))
        break
      case 'iframe':
      case 'object':
      case 'embed':
        ht('load', e)
        break
      case 'video':
      case 'audio':
        for (a = 0; a < Hl.length; a++) ht(Hl[a], e)
        break
      case 'source':
        ht('error', e)
        break
      case 'img':
      case 'image':
      case 'link':
        ;(ht('error', e), ht('load', e))
        break
      case 'details':
        ht('toggle', e)
        break
      case 'input':
        ;(ht('invalid', e),
          ts(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0),
          pi(e))
        break
      case 'select':
        ht('invalid', e)
        break
      case 'textarea':
        ;(ht('invalid', e), as(e, n.value, n.defaultValue, n.children), pi(e))
    }
    ;((a = n.children),
      (typeof a != 'string' && typeof a != 'number' && typeof a != 'bigint') ||
      e.textContent === '' + a ||
      n.suppressHydrationWarning === !0 ||
      nd(e.textContent, a)
        ? (n.popover != null && (ht('beforetoggle', e), ht('toggle', e)),
          n.onScroll != null && ht('scroll', e),
          n.onScrollEnd != null && ht('scrollend', e),
          n.onClick != null && (e.onclick = fu),
          (e = !0))
        : (e = !1),
      e || Za(t))
  }
  function qs(t) {
    for (ne = t.return; ne; )
      switch (ne.tag) {
        case 5:
        case 13:
          je = !1
          return
        case 27:
        case 3:
          je = !0
          return
        default:
          ne = ne.return
      }
  }
  function dl(t) {
    if (t !== ne) return !1
    if (!vt) return (qs(t), (vt = !0), !1)
    var e = t.tag,
      a
    if (
      ((a = e !== 3 && e !== 27) &&
        ((a = e === 5) &&
          ((a = t.type), (a = !(a !== 'form' && a !== 'button') || Ko(t.type, t.memoizedProps))),
        (a = !a)),
      a && Ut && Za(t),
      qs(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t)) throw Error(o(317))
      t: {
        for (t = t.nextSibling, e = 0; t; ) {
          if (t.nodeType === 8)
            if (((a = t.data), a === '/$')) {
              if (e === 0) {
                Ut = Be(t.nextSibling)
                break t
              }
              e--
            } else (a !== '$' && a !== '$!' && a !== '$?') || e++
          t = t.nextSibling
        }
        Ut = null
      }
    } else
      e === 27
        ? ((e = Ut), Na(t.type) ? ((t = Fo), (Fo = null), (Ut = t)) : (Ut = e))
        : (Ut = ne ? Be(t.stateNode.nextSibling) : null)
    return !0
  }
  function ml() {
    ;((Ut = ne = null), (vt = !1))
  }
  function Ys() {
    var t = Ka
    return (t !== null && (fe === null ? (fe = t) : fe.push.apply(fe, t), (Ka = null)), t)
  }
  function hl(t) {
    Ka === null ? (Ka = [t]) : Ka.push(t)
  }
  var Cr = U(null),
    Ja = null,
    Pe = null
  function ya(t, e, a) {
    ;(X(Cr, e._currentValue), (e._currentValue = a))
  }
  function Ie(t) {
    ;((t._currentValue = Cr.current), V(Cr))
  }
  function Nr(t, e, a) {
    for (; t !== null; ) {
      var n = t.alternate
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), n !== null && (n.childLanes |= e))
          : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e),
        t === a)
      )
        break
      t = t.return
    }
  }
  function wr(t, e, a, n) {
    var i = t.child
    for (i !== null && (i.return = t); i !== null; ) {
      var r = i.dependencies
      if (r !== null) {
        var f = i.child
        r = r.firstContext
        t: for (; r !== null; ) {
          var m = r
          r = i
          for (var b = 0; b < e.length; b++)
            if (m.context === e[b]) {
              ;((r.lanes |= a),
                (m = r.alternate),
                m !== null && (m.lanes |= a),
                Nr(r.return, a, t),
                n || (f = null))
              break t
            }
          r = m.next
        }
      } else if (i.tag === 18) {
        if (((f = i.return), f === null)) throw Error(o(341))
        ;((f.lanes |= a), (r = f.alternate), r !== null && (r.lanes |= a), Nr(f, a, t), (f = null))
      } else f = i.child
      if (f !== null) f.return = i
      else
        for (f = i; f !== null; ) {
          if (f === t) {
            f = null
            break
          }
          if (((i = f.sibling), i !== null)) {
            ;((i.return = f.return), (f = i))
            break
          }
          f = f.return
        }
      i = f
    }
  }
  function gl(t, e, a, n) {
    t = null
    for (var i = e, r = !1; i !== null; ) {
      if (!r) {
        if ((i.flags & 524288) !== 0) r = !0
        else if ((i.flags & 262144) !== 0) break
      }
      if (i.tag === 10) {
        var f = i.alternate
        if (f === null) throw Error(o(387))
        if (((f = f.memoizedProps), f !== null)) {
          var m = i.type
          pe(i.pendingProps.value, f.value) || (t !== null ? t.push(m) : (t = [m]))
        }
      } else if (i === wt.current) {
        if (((f = i.alternate), f === null)) throw Error(o(387))
        f.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
          (t !== null ? t.push(Vl) : (t = [Vl]))
      }
      i = i.return
    }
    ;(t !== null && wr(e, t, a, n), (e.flags |= 262144))
  }
  function wi(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!pe(t.context._currentValue, t.memoizedValue)) return !0
      t = t.next
    }
    return !1
  }
  function $a(t) {
    ;((Ja = t), (Pe = null), (t = t.dependencies), t !== null && (t.firstContext = null))
  }
  function It(t) {
    return ks(Ja, t)
  }
  function zi(t, e) {
    return (Ja === null && $a(t), ks(t, e))
  }
  function ks(t, e) {
    var a = e._currentValue
    if (((e = { context: e, memoizedValue: a, next: null }), Pe === null)) {
      if (t === null) throw Error(o(308))
      ;((Pe = e), (t.dependencies = { lanes: 0, firstContext: e }), (t.flags |= 524288))
    } else Pe = Pe.next = e
    return a
  }
  var dg =
      typeof AbortController < 'u'
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (a, n) {
                  t.push(n)
                }
              })
            this.abort = function () {
              ;((e.aborted = !0),
                t.forEach(function (a) {
                  return a()
                }))
            }
          },
    mg = l.unstable_scheduleCallback,
    hg = l.unstable_NormalPriority,
    kt = {
      $$typeof: q,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    }
  function zr() {
    return { controller: new dg(), data: new Map(), refCount: 0 }
  }
  function yl(t) {
    ;(t.refCount--,
      t.refCount === 0 &&
        mg(hg, function () {
          t.controller.abort()
        }))
  }
  var pl = null,
    Dr = 0,
    Rn = 0,
    xn = null
  function gg(t, e) {
    if (pl === null) {
      var a = (pl = [])
      ;((Dr = 0),
        (Rn = Lo()),
        (xn = {
          status: 'pending',
          value: void 0,
          then: function (n) {
            a.push(n)
          }
        }))
    }
    return (Dr++, e.then(Xs, Xs), e)
  }
  function Xs() {
    if (--Dr === 0 && pl !== null) {
      xn !== null && (xn.status = 'fulfilled')
      var t = pl
      ;((pl = null), (Rn = 0), (xn = null))
      for (var e = 0; e < t.length; e++) (0, t[e])()
    }
  }
  function yg(t, e) {
    var a = [],
      n = {
        status: 'pending',
        value: null,
        reason: null,
        then: function (i) {
          a.push(i)
        }
      }
    return (
      t.then(
        function () {
          ;((n.status = 'fulfilled'), (n.value = e))
          for (var i = 0; i < a.length; i++) (0, a[i])(e)
        },
        function (i) {
          for (n.status = 'rejected', n.reason = i, i = 0; i < a.length; i++) (0, a[i])(void 0)
        }
      ),
      n
    )
  }
  var Vs = B.S
  B.S = function (t, e) {
    ;(typeof e == 'object' && e !== null && typeof e.then == 'function' && gg(t, e),
      Vs !== null && Vs(t, e))
  }
  var Fa = U(null)
  function Ur() {
    var t = Fa.current
    return t !== null ? t : xt.pooledCache
  }
  function Di(t, e) {
    e === null ? X(Fa, Fa.current) : X(Fa, e.pool)
  }
  function Qs() {
    var t = Ur()
    return t === null ? null : { parent: kt._currentValue, pool: t }
  }
  var vl = Error(o(460)),
    Ks = Error(o(474)),
    Ui = Error(o(542)),
    Br = { then: function () {} }
  function Zs(t) {
    return ((t = t.status), t === 'fulfilled' || t === 'rejected')
  }
  function Bi() {}
  function Js(t, e, a) {
    switch (
      ((a = t[a]), a === void 0 ? t.push(e) : a !== e && (e.then(Bi, Bi), (e = a)), e.status)
    ) {
      case 'fulfilled':
        return e.value
      case 'rejected':
        throw ((t = e.reason), Fs(t), t)
      default:
        if (typeof e.status == 'string') e.then(Bi, Bi)
        else {
          if (((t = xt), t !== null && 100 < t.shellSuspendCounter)) throw Error(o(482))
          ;((t = e),
            (t.status = 'pending'),
            t.then(
              function (n) {
                if (e.status === 'pending') {
                  var i = e
                  ;((i.status = 'fulfilled'), (i.value = n))
                }
              },
              function (n) {
                if (e.status === 'pending') {
                  var i = e
                  ;((i.status = 'rejected'), (i.reason = n))
                }
              }
            ))
        }
        switch (e.status) {
          case 'fulfilled':
            return e.value
          case 'rejected':
            throw ((t = e.reason), Fs(t), t)
        }
        throw ((Tl = e), vl)
    }
  }
  var Tl = null
  function $s() {
    if (Tl === null) throw Error(o(459))
    var t = Tl
    return ((Tl = null), t)
  }
  function Fs(t) {
    if (t === vl || t === Ui) throw Error(o(483))
  }
  var pa = !1
  function Lr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    }
  }
  function Hr(t, e) {
    ;((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null
        }))
  }
  function va(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null }
  }
  function Ta(t, e, a) {
    var n = t.updateQueue
    if (n === null) return null
    if (((n = n.shared), (bt & 2) !== 0)) {
      var i = n.pending
      return (
        i === null ? (e.next = e) : ((e.next = i.next), (i.next = e)),
        (n.pending = e),
        (e = xi(t)),
        Bs(t, null, a),
        e
      )
    }
    return (Ri(t, n, e, a), xi(t))
  }
  function bl(t, e, a) {
    if (((e = e.updateQueue), e !== null && ((e = e.shared), (a & 4194048) !== 0))) {
      var n = e.lanes
      ;((n &= t.pendingLanes), (a |= n), (e.lanes = a), Xc(t, a))
    }
  }
  function jr(t, e) {
    var a = t.updateQueue,
      n = t.alternate
    if (n !== null && ((n = n.updateQueue), a === n)) {
      var i = null,
        r = null
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var f = { lane: a.lane, tag: a.tag, payload: a.payload, callback: null, next: null }
          ;(r === null ? (i = r = f) : (r = r.next = f), (a = a.next))
        } while (a !== null)
        r === null ? (i = r = e) : (r = r.next = e)
      } else i = r = e
      ;((a = {
        baseState: n.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: r,
        shared: n.shared,
        callbacks: n.callbacks
      }),
        (t.updateQueue = a))
      return
    }
    ;((t = a.lastBaseUpdate),
      t === null ? (a.firstBaseUpdate = e) : (t.next = e),
      (a.lastBaseUpdate = e))
  }
  var qr = !1
  function Ml() {
    if (qr) {
      var t = xn
      if (t !== null) throw t
    }
  }
  function Al(t, e, a, n) {
    qr = !1
    var i = t.updateQueue
    pa = !1
    var r = i.firstBaseUpdate,
      f = i.lastBaseUpdate,
      m = i.shared.pending
    if (m !== null) {
      i.shared.pending = null
      var b = m,
        G = b.next
      ;((b.next = null), f === null ? (r = G) : (f.next = G), (f = b))
      var L = t.alternate
      L !== null &&
        ((L = L.updateQueue),
        (m = L.lastBaseUpdate),
        m !== f && (m === null ? (L.firstBaseUpdate = G) : (m.next = G), (L.lastBaseUpdate = b)))
    }
    if (r !== null) {
      var Y = i.baseState
      ;((f = 0), (L = G = b = null), (m = r))
      do {
        var x = m.lane & -536870913,
          O = x !== m.lane
        if (O ? (gt & x) === x : (n & x) === x) {
          ;(x !== 0 && x === Rn && (qr = !0),
            L !== null &&
              (L = L.next =
                { lane: 0, tag: m.tag, payload: m.payload, callback: null, next: null }))
          t: {
            var it = t,
              nt = m
            x = e
            var Et = a
            switch (nt.tag) {
              case 1:
                if (((it = nt.payload), typeof it == 'function')) {
                  Y = it.call(Et, Y, x)
                  break t
                }
                Y = it
                break t
              case 3:
                it.flags = (it.flags & -65537) | 128
              case 0:
                if (
                  ((it = nt.payload),
                  (x = typeof it == 'function' ? it.call(Et, Y, x) : it),
                  x == null)
                )
                  break t
                Y = T({}, Y, x)
                break t
              case 2:
                pa = !0
            }
          }
          ;((x = m.callback),
            x !== null &&
              ((t.flags |= 64),
              O && (t.flags |= 8192),
              (O = i.callbacks),
              O === null ? (i.callbacks = [x]) : O.push(x)))
        } else
          ((O = { lane: x, tag: m.tag, payload: m.payload, callback: m.callback, next: null }),
            L === null ? ((G = L = O), (b = Y)) : (L = L.next = O),
            (f |= x))
        if (((m = m.next), m === null)) {
          if (((m = i.shared.pending), m === null)) break
          ;((O = m),
            (m = O.next),
            (O.next = null),
            (i.lastBaseUpdate = O),
            (i.shared.pending = null))
        }
      } while (!0)
      ;(L === null && (b = Y),
        (i.baseState = b),
        (i.firstBaseUpdate = G),
        (i.lastBaseUpdate = L),
        r === null && (i.shared.lanes = 0),
        (Ra |= f),
        (t.lanes = f),
        (t.memoizedState = Y))
    }
  }
  function Ws(t, e) {
    if (typeof t != 'function') throw Error(o(191, t))
    t.call(e)
  }
  function Ps(t, e) {
    var a = t.callbacks
    if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) Ws(a[t], e)
  }
  var On = U(null),
    Li = U(0)
  function Is(t, e) {
    ;((t = ua), X(Li, t), X(On, e), (ua = t | e.baseLanes))
  }
  function Yr() {
    ;(X(Li, ua), X(On, On.current))
  }
  function kr() {
    ;((ua = Li.current), V(On), V(Li))
  }
  var ba = 0,
    ft = null,
    At = null,
    qt = null,
    Hi = !1,
    Cn = !1,
    Wa = !1,
    ji = 0,
    Sl = 0,
    Nn = null,
    pg = 0
  function Lt() {
    throw Error(o(321))
  }
  function Xr(t, e) {
    if (e === null) return !1
    for (var a = 0; a < e.length && a < t.length; a++) if (!pe(t[a], e[a])) return !1
    return !0
  }
  function Vr(t, e, a, n, i, r) {
    return (
      (ba = r),
      (ft = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (B.H = t === null || t.memoizedState === null ? Lf : Hf),
      (Wa = !1),
      (r = a(n, i)),
      (Wa = !1),
      Cn && (r = ef(e, a, n, i)),
      tf(t),
      r
    )
  }
  function tf(t) {
    B.H = Qi
    var e = At !== null && At.next !== null
    if (((ba = 0), (qt = At = ft = null), (Hi = !1), (Sl = 0), (Nn = null), e)) throw Error(o(300))
    t === null || Kt || ((t = t.dependencies), t !== null && wi(t) && (Kt = !0))
  }
  function ef(t, e, a, n) {
    ft = t
    var i = 0
    do {
      if ((Cn && (Nn = null), (Sl = 0), (Cn = !1), 25 <= i)) throw Error(o(301))
      if (((i += 1), (qt = At = null), t.updateQueue != null)) {
        var r = t.updateQueue
        ;((r.lastEffect = null),
          (r.events = null),
          (r.stores = null),
          r.memoCache != null && (r.memoCache.index = 0))
      }
      ;((B.H = Eg), (r = e(a, n)))
    } while (Cn)
    return r
  }
  function vg() {
    var t = B.H,
      e = t.useState()[0]
    return (
      (e = typeof e.then == 'function' ? El(e) : e),
      (t = t.useState()[0]),
      (At !== null ? At.memoizedState : null) !== t && (ft.flags |= 1024),
      e
    )
  }
  function Qr() {
    var t = ji !== 0
    return ((ji = 0), t)
  }
  function Kr(t, e, a) {
    ;((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~a))
  }
  function Zr(t) {
    if (Hi) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue
        ;(e !== null && (e.pending = null), (t = t.next))
      }
      Hi = !1
    }
    ;((ba = 0), (qt = At = ft = null), (Cn = !1), (Sl = ji = 0), (Nn = null))
  }
  function ce() {
    var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null }
    return (qt === null ? (ft.memoizedState = qt = t) : (qt = qt.next = t), qt)
  }
  function Yt() {
    if (At === null) {
      var t = ft.alternate
      t = t !== null ? t.memoizedState : null
    } else t = At.next
    var e = qt === null ? ft.memoizedState : qt.next
    if (e !== null) ((qt = e), (At = t))
    else {
      if (t === null) throw ft.alternate === null ? Error(o(467)) : Error(o(310))
      ;((At = t),
        (t = {
          memoizedState: At.memoizedState,
          baseState: At.baseState,
          baseQueue: At.baseQueue,
          queue: At.queue,
          next: null
        }),
        qt === null ? (ft.memoizedState = qt = t) : (qt = qt.next = t))
    }
    return qt
  }
  function Jr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null }
  }
  function El(t) {
    var e = Sl
    return (
      (Sl += 1),
      Nn === null && (Nn = []),
      (t = Js(Nn, t, e)),
      (e = ft),
      (qt === null ? e.memoizedState : qt.next) === null &&
        ((e = e.alternate), (B.H = e === null || e.memoizedState === null ? Lf : Hf)),
      t
    )
  }
  function qi(t) {
    if (t !== null && typeof t == 'object') {
      if (typeof t.then == 'function') return El(t)
      if (t.$$typeof === q) return It(t)
    }
    throw Error(o(438, String(t)))
  }
  function $r(t) {
    var e = null,
      a = ft.updateQueue
    if ((a !== null && (e = a.memoCache), e == null)) {
      var n = ft.alternate
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (e = {
              data: n.data.map(function (i) {
                return i.slice()
              }),
              index: 0
            })))
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      a === null && ((a = Jr()), (ft.updateQueue = a)),
      (a.memoCache = e),
      (a = e.data[e.index]),
      a === void 0)
    )
      for (a = e.data[e.index] = Array(t), n = 0; n < t; n++) a[n] = Gt
    return (e.index++, a)
  }
  function ta(t, e) {
    return typeof e == 'function' ? e(t) : e
  }
  function Yi(t) {
    var e = Yt()
    return Fr(e, At, t)
  }
  function Fr(t, e, a) {
    var n = t.queue
    if (n === null) throw Error(o(311))
    n.lastRenderedReducer = a
    var i = t.baseQueue,
      r = n.pending
    if (r !== null) {
      if (i !== null) {
        var f = i.next
        ;((i.next = r.next), (r.next = f))
      }
      ;((e.baseQueue = i = r), (n.pending = null))
    }
    if (((r = t.baseState), i === null)) t.memoizedState = r
    else {
      e = i.next
      var m = (f = null),
        b = null,
        G = e,
        L = !1
      do {
        var Y = G.lane & -536870913
        if (Y !== G.lane ? (gt & Y) === Y : (ba & Y) === Y) {
          var x = G.revertLane
          if (x === 0)
            (b !== null &&
              (b = b.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: G.action,
                  hasEagerState: G.hasEagerState,
                  eagerState: G.eagerState,
                  next: null
                }),
              Y === Rn && (L = !0))
          else if ((ba & x) === x) {
            ;((G = G.next), x === Rn && (L = !0))
            continue
          } else
            ((Y = {
              lane: 0,
              revertLane: G.revertLane,
              action: G.action,
              hasEagerState: G.hasEagerState,
              eagerState: G.eagerState,
              next: null
            }),
              b === null ? ((m = b = Y), (f = r)) : (b = b.next = Y),
              (ft.lanes |= x),
              (Ra |= x))
          ;((Y = G.action), Wa && a(r, Y), (r = G.hasEagerState ? G.eagerState : a(r, Y)))
        } else
          ((x = {
            lane: Y,
            revertLane: G.revertLane,
            action: G.action,
            hasEagerState: G.hasEagerState,
            eagerState: G.eagerState,
            next: null
          }),
            b === null ? ((m = b = x), (f = r)) : (b = b.next = x),
            (ft.lanes |= Y),
            (Ra |= Y))
        G = G.next
      } while (G !== null && G !== e)
      if (
        (b === null ? (f = r) : (b.next = m),
        !pe(r, t.memoizedState) && ((Kt = !0), L && ((a = xn), a !== null)))
      )
        throw a
      ;((t.memoizedState = r), (t.baseState = f), (t.baseQueue = b), (n.lastRenderedState = r))
    }
    return (i === null && (n.lanes = 0), [t.memoizedState, n.dispatch])
  }
  function Wr(t) {
    var e = Yt(),
      a = e.queue
    if (a === null) throw Error(o(311))
    a.lastRenderedReducer = t
    var n = a.dispatch,
      i = a.pending,
      r = e.memoizedState
    if (i !== null) {
      a.pending = null
      var f = (i = i.next)
      do ((r = t(r, f.action)), (f = f.next))
      while (f !== i)
      ;(pe(r, e.memoizedState) || (Kt = !0),
        (e.memoizedState = r),
        e.baseQueue === null && (e.baseState = r),
        (a.lastRenderedState = r))
    }
    return [r, n]
  }
  function af(t, e, a) {
    var n = ft,
      i = Yt(),
      r = vt
    if (r) {
      if (a === void 0) throw Error(o(407))
      a = a()
    } else a = e()
    var f = !pe((At || i).memoizedState, a)
    ;(f && ((i.memoizedState = a), (Kt = !0)), (i = i.queue))
    var m = uf.bind(null, n, i, t)
    if (
      (_l(2048, 8, m, [t]), i.getSnapshot !== e || f || (qt !== null && qt.memoizedState.tag & 1))
    ) {
      if (((n.flags |= 2048), wn(9, ki(), lf.bind(null, n, i, a, e), null), xt === null))
        throw Error(o(349))
      r || (ba & 124) !== 0 || nf(n, e, a)
    }
    return a
  }
  function nf(t, e, a) {
    ;((t.flags |= 16384),
      (t = { getSnapshot: e, value: a }),
      (e = ft.updateQueue),
      e === null
        ? ((e = Jr()), (ft.updateQueue = e), (e.stores = [t]))
        : ((a = e.stores), a === null ? (e.stores = [t]) : a.push(t)))
  }
  function lf(t, e, a, n) {
    ;((e.value = a), (e.getSnapshot = n), rf(e) && of(t))
  }
  function uf(t, e, a) {
    return a(function () {
      rf(e) && of(t)
    })
  }
  function rf(t) {
    var e = t.getSnapshot
    t = t.value
    try {
      var a = e()
      return !pe(t, a)
    } catch {
      return !0
    }
  }
  function of(t) {
    var e = Sn(t, 2)
    e !== null && Se(e, t, 2)
  }
  function Pr(t) {
    var e = ce()
    if (typeof t == 'function') {
      var a = t
      if (((t = a()), Wa)) {
        ma(!0)
        try {
          a()
        } finally {
          ma(!1)
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ta,
        lastRenderedState: t
      }),
      e
    )
  }
  function cf(t, e, a, n) {
    return ((t.baseState = a), Fr(t, At, typeof n == 'function' ? n : ta))
  }
  function Tg(t, e, a, n, i) {
    if (Vi(t)) throw Error(o(485))
    if (((t = e.action), t !== null)) {
      var r = {
        payload: i,
        action: t,
        next: null,
        isTransition: !0,
        status: 'pending',
        value: null,
        reason: null,
        listeners: [],
        then: function (f) {
          r.listeners.push(f)
        }
      }
      ;(B.T !== null ? a(!0) : (r.isTransition = !1),
        n(r),
        (a = e.pending),
        a === null
          ? ((r.next = e.pending = r), sf(e, r))
          : ((r.next = a.next), (e.pending = a.next = r)))
    }
  }
  function sf(t, e) {
    var a = e.action,
      n = e.payload,
      i = t.state
    if (e.isTransition) {
      var r = B.T,
        f = {}
      B.T = f
      try {
        var m = a(i, n),
          b = B.S
        ;(b !== null && b(f, m), ff(t, e, m))
      } catch (G) {
        Ir(t, e, G)
      } finally {
        B.T = r
      }
    } else
      try {
        ;((r = a(i, n)), ff(t, e, r))
      } catch (G) {
        Ir(t, e, G)
      }
  }
  function ff(t, e, a) {
    a !== null && typeof a == 'object' && typeof a.then == 'function'
      ? a.then(
          function (n) {
            df(t, e, n)
          },
          function (n) {
            return Ir(t, e, n)
          }
        )
      : df(t, e, a)
  }
  function df(t, e, a) {
    ;((e.status = 'fulfilled'),
      (e.value = a),
      mf(e),
      (t.state = a),
      (e = t.pending),
      e !== null &&
        ((a = e.next), a === e ? (t.pending = null) : ((a = a.next), (e.next = a), sf(t, a))))
  }
  function Ir(t, e, a) {
    var n = t.pending
    if (((t.pending = null), n !== null)) {
      n = n.next
      do ((e.status = 'rejected'), (e.reason = a), mf(e), (e = e.next))
      while (e !== n)
    }
    t.action = null
  }
  function mf(t) {
    t = t.listeners
    for (var e = 0; e < t.length; e++) (0, t[e])()
  }
  function hf(t, e) {
    return e
  }
  function gf(t, e) {
    if (vt) {
      var a = xt.formState
      if (a !== null) {
        t: {
          var n = ft
          if (vt) {
            if (Ut) {
              e: {
                for (var i = Ut, r = je; i.nodeType !== 8; ) {
                  if (!r) {
                    i = null
                    break e
                  }
                  if (((i = Be(i.nextSibling)), i === null)) {
                    i = null
                    break e
                  }
                }
                ;((r = i.data), (i = r === 'F!' || r === 'F' ? i : null))
              }
              if (i) {
                ;((Ut = Be(i.nextSibling)), (n = i.data === 'F!'))
                break t
              }
            }
            Za(n)
          }
          n = !1
        }
        n && (e = a[0])
      }
    }
    return (
      (a = ce()),
      (a.memoizedState = a.baseState = e),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: hf,
        lastRenderedState: e
      }),
      (a.queue = n),
      (a = Df.bind(null, ft, n)),
      (n.dispatch = a),
      (n = Pr(!1)),
      (r = lo.bind(null, ft, !1, n.queue)),
      (n = ce()),
      (i = { state: e, dispatch: null, action: t, pending: null }),
      (n.queue = i),
      (a = Tg.bind(null, ft, i, r, a)),
      (i.dispatch = a),
      (n.memoizedState = t),
      [e, a, !1]
    )
  }
  function yf(t) {
    var e = Yt()
    return pf(e, At, t)
  }
  function pf(t, e, a) {
    if (
      ((e = Fr(t, e, hf)[0]),
      (t = Yi(ta)[0]),
      typeof e == 'object' && e !== null && typeof e.then == 'function')
    )
      try {
        var n = El(e)
      } catch (f) {
        throw f === vl ? Ui : f
      }
    else n = e
    e = Yt()
    var i = e.queue,
      r = i.dispatch
    return (
      a !== e.memoizedState && ((ft.flags |= 2048), wn(9, ki(), bg.bind(null, i, a), null)),
      [n, r, t]
    )
  }
  function bg(t, e) {
    t.action = e
  }
  function vf(t) {
    var e = Yt(),
      a = At
    if (a !== null) return pf(e, a, t)
    ;(Yt(), (e = e.memoizedState), (a = Yt()))
    var n = a.queue.dispatch
    return ((a.memoizedState = t), [e, n, !1])
  }
  function wn(t, e, a, n) {
    return (
      (t = { tag: t, create: a, deps: n, inst: e, next: null }),
      (e = ft.updateQueue),
      e === null && ((e = Jr()), (ft.updateQueue = e)),
      (a = e.lastEffect),
      a === null
        ? (e.lastEffect = t.next = t)
        : ((n = a.next), (a.next = t), (t.next = n), (e.lastEffect = t)),
      t
    )
  }
  function ki() {
    return { destroy: void 0, resource: void 0 }
  }
  function Tf() {
    return Yt().memoizedState
  }
  function Xi(t, e, a, n) {
    var i = ce()
    ;((n = n === void 0 ? null : n), (ft.flags |= t), (i.memoizedState = wn(1 | e, ki(), a, n)))
  }
  function _l(t, e, a, n) {
    var i = Yt()
    n = n === void 0 ? null : n
    var r = i.memoizedState.inst
    At !== null && n !== null && Xr(n, At.memoizedState.deps)
      ? (i.memoizedState = wn(e, r, a, n))
      : ((ft.flags |= t), (i.memoizedState = wn(1 | e, r, a, n)))
  }
  function bf(t, e) {
    Xi(8390656, 8, t, e)
  }
  function Mf(t, e) {
    _l(2048, 8, t, e)
  }
  function Af(t, e) {
    return _l(4, 2, t, e)
  }
  function Sf(t, e) {
    return _l(4, 4, t, e)
  }
  function Ef(t, e) {
    if (typeof e == 'function') {
      t = t()
      var a = e(t)
      return function () {
        typeof a == 'function' ? a() : e(null)
      }
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null
        }
      )
  }
  function _f(t, e, a) {
    ;((a = a != null ? a.concat([t]) : null), _l(4, 4, Ef.bind(null, e, t), a))
  }
  function to() {}
  function Gf(t, e) {
    var a = Yt()
    e = e === void 0 ? null : e
    var n = a.memoizedState
    return e !== null && Xr(e, n[1]) ? n[0] : ((a.memoizedState = [t, e]), t)
  }
  function Rf(t, e) {
    var a = Yt()
    e = e === void 0 ? null : e
    var n = a.memoizedState
    if (e !== null && Xr(e, n[1])) return n[0]
    if (((n = t()), Wa)) {
      ma(!0)
      try {
        t()
      } finally {
        ma(!1)
      }
    }
    return ((a.memoizedState = [n, e]), n)
  }
  function eo(t, e, a) {
    return a === void 0 || (ba & 1073741824) !== 0
      ? (t.memoizedState = e)
      : ((t.memoizedState = a), (t = C0()), (ft.lanes |= t), (Ra |= t), a)
  }
  function xf(t, e, a, n) {
    return pe(a, e)
      ? a
      : On.current !== null
        ? ((t = eo(t, a, n)), pe(t, e) || (Kt = !0), t)
        : (ba & 42) === 0
          ? ((Kt = !0), (t.memoizedState = a))
          : ((t = C0()), (ft.lanes |= t), (Ra |= t), e)
  }
  function Of(t, e, a, n, i) {
    var r = Z.p
    Z.p = r !== 0 && 8 > r ? r : 8
    var f = B.T,
      m = {}
    ;((B.T = m), lo(t, !1, e, a))
    try {
      var b = i(),
        G = B.S
      if (
        (G !== null && G(m, b), b !== null && typeof b == 'object' && typeof b.then == 'function')
      ) {
        var L = yg(b, n)
        Gl(t, e, L, Ae(t))
      } else Gl(t, e, n, Ae(t))
    } catch (Y) {
      Gl(t, e, { then: function () {}, status: 'rejected', reason: Y }, Ae())
    } finally {
      ;((Z.p = r), (B.T = f))
    }
  }
  function Mg() {}
  function ao(t, e, a, n) {
    if (t.tag !== 5) throw Error(o(476))
    var i = Cf(t).queue
    Of(
      t,
      i,
      e,
      tt,
      a === null
        ? Mg
        : function () {
            return (Nf(t), a(n))
          }
    )
  }
  function Cf(t) {
    var e = t.memoizedState
    if (e !== null) return e
    e = {
      memoizedState: tt,
      baseState: tt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ta,
        lastRenderedState: tt
      },
      next: null
    }
    var a = {}
    return (
      (e.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ta,
          lastRenderedState: a
        },
        next: null
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    )
  }
  function Nf(t) {
    var e = Cf(t).next.queue
    Gl(t, e, {}, Ae())
  }
  function no() {
    return It(Vl)
  }
  function wf() {
    return Yt().memoizedState
  }
  function zf() {
    return Yt().memoizedState
  }
  function Ag(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = Ae()
          t = va(a)
          var n = Ta(e, t, a)
          ;(n !== null && (Se(n, e, a), bl(n, e, a)), (e = { cache: zr() }), (t.payload = e))
          return
      }
      e = e.return
    }
  }
  function Sg(t, e, a) {
    var n = Ae()
    ;((a = { lane: n, revertLane: 0, action: a, hasEagerState: !1, eagerState: null, next: null }),
      Vi(t) ? Uf(e, a) : ((a = Sr(t, e, a, n)), a !== null && (Se(a, t, n), Bf(a, e, n))))
  }
  function Df(t, e, a) {
    var n = Ae()
    Gl(t, e, a, n)
  }
  function Gl(t, e, a, n) {
    var i = { lane: n, revertLane: 0, action: a, hasEagerState: !1, eagerState: null, next: null }
    if (Vi(t)) Uf(e, i)
    else {
      var r = t.alternate
      if (
        t.lanes === 0 &&
        (r === null || r.lanes === 0) &&
        ((r = e.lastRenderedReducer), r !== null)
      )
        try {
          var f = e.lastRenderedState,
            m = r(f, a)
          if (((i.hasEagerState = !0), (i.eagerState = m), pe(m, f)))
            return (Ri(t, e, i, 0), xt === null && Gi(), !1)
        } catch {
        } finally {
        }
      if (((a = Sr(t, e, i, n)), a !== null)) return (Se(a, t, n), Bf(a, e, n), !0)
    }
    return !1
  }
  function lo(t, e, a, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: Lo(),
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }),
      Vi(t))
    ) {
      if (e) throw Error(o(479))
    } else ((e = Sr(t, a, n, 2)), e !== null && Se(e, t, 2))
  }
  function Vi(t) {
    var e = t.alternate
    return t === ft || (e !== null && e === ft)
  }
  function Uf(t, e) {
    Cn = Hi = !0
    var a = t.pending
    ;(a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)), (t.pending = e))
  }
  function Bf(t, e, a) {
    if ((a & 4194048) !== 0) {
      var n = e.lanes
      ;((n &= t.pendingLanes), (a |= n), (e.lanes = a), Xc(t, a))
    }
  }
  var Qi = {
      readContext: It,
      use: qi,
      useCallback: Lt,
      useContext: Lt,
      useEffect: Lt,
      useImperativeHandle: Lt,
      useLayoutEffect: Lt,
      useInsertionEffect: Lt,
      useMemo: Lt,
      useReducer: Lt,
      useRef: Lt,
      useState: Lt,
      useDebugValue: Lt,
      useDeferredValue: Lt,
      useTransition: Lt,
      useSyncExternalStore: Lt,
      useId: Lt,
      useHostTransitionStatus: Lt,
      useFormState: Lt,
      useActionState: Lt,
      useOptimistic: Lt,
      useMemoCache: Lt,
      useCacheRefresh: Lt
    },
    Lf = {
      readContext: It,
      use: qi,
      useCallback: function (t, e) {
        return ((ce().memoizedState = [t, e === void 0 ? null : e]), t)
      },
      useContext: It,
      useEffect: bf,
      useImperativeHandle: function (t, e, a) {
        ;((a = a != null ? a.concat([t]) : null), Xi(4194308, 4, Ef.bind(null, e, t), a))
      },
      useLayoutEffect: function (t, e) {
        return Xi(4194308, 4, t, e)
      },
      useInsertionEffect: function (t, e) {
        Xi(4, 2, t, e)
      },
      useMemo: function (t, e) {
        var a = ce()
        e = e === void 0 ? null : e
        var n = t()
        if (Wa) {
          ma(!0)
          try {
            t()
          } finally {
            ma(!1)
          }
        }
        return ((a.memoizedState = [n, e]), n)
      },
      useReducer: function (t, e, a) {
        var n = ce()
        if (a !== void 0) {
          var i = a(e)
          if (Wa) {
            ma(!0)
            try {
              a(e)
            } finally {
              ma(!1)
            }
          }
        } else i = e
        return (
          (n.memoizedState = n.baseState = i),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: i
          }),
          (n.queue = t),
          (t = t.dispatch = Sg.bind(null, ft, t)),
          [n.memoizedState, t]
        )
      },
      useRef: function (t) {
        var e = ce()
        return ((t = { current: t }), (e.memoizedState = t))
      },
      useState: function (t) {
        t = Pr(t)
        var e = t.queue,
          a = Df.bind(null, ft, e)
        return ((e.dispatch = a), [t.memoizedState, a])
      },
      useDebugValue: to,
      useDeferredValue: function (t, e) {
        var a = ce()
        return eo(a, t, e)
      },
      useTransition: function () {
        var t = Pr(!1)
        return ((t = Of.bind(null, ft, t.queue, !0, !1)), (ce().memoizedState = t), [!1, t])
      },
      useSyncExternalStore: function (t, e, a) {
        var n = ft,
          i = ce()
        if (vt) {
          if (a === void 0) throw Error(o(407))
          a = a()
        } else {
          if (((a = e()), xt === null)) throw Error(o(349))
          ;(gt & 124) !== 0 || nf(n, e, a)
        }
        i.memoizedState = a
        var r = { value: a, getSnapshot: e }
        return (
          (i.queue = r),
          bf(uf.bind(null, n, r, t), [t]),
          (n.flags |= 2048),
          wn(9, ki(), lf.bind(null, n, r, a, e), null),
          a
        )
      },
      useId: function () {
        var t = ce(),
          e = xt.identifierPrefix
        if (vt) {
          var a = We,
            n = Fe
          ;((a = (n & ~(1 << (32 - ye(n) - 1))).toString(32) + a),
            (e = '«' + e + 'R' + a),
            (a = ji++),
            0 < a && (e += 'H' + a.toString(32)),
            (e += '»'))
        } else ((a = pg++), (e = '«' + e + 'r' + a.toString(32) + '»'))
        return (t.memoizedState = e)
      },
      useHostTransitionStatus: no,
      useFormState: gf,
      useActionState: gf,
      useOptimistic: function (t) {
        var e = ce()
        e.memoizedState = e.baseState = t
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        }
        return ((e.queue = a), (e = lo.bind(null, ft, !0, a)), (a.dispatch = e), [t, e])
      },
      useMemoCache: $r,
      useCacheRefresh: function () {
        return (ce().memoizedState = Ag.bind(null, ft))
      }
    },
    Hf = {
      readContext: It,
      use: qi,
      useCallback: Gf,
      useContext: It,
      useEffect: Mf,
      useImperativeHandle: _f,
      useInsertionEffect: Af,
      useLayoutEffect: Sf,
      useMemo: Rf,
      useReducer: Yi,
      useRef: Tf,
      useState: function () {
        return Yi(ta)
      },
      useDebugValue: to,
      useDeferredValue: function (t, e) {
        var a = Yt()
        return xf(a, At.memoizedState, t, e)
      },
      useTransition: function () {
        var t = Yi(ta)[0],
          e = Yt().memoizedState
        return [typeof t == 'boolean' ? t : El(t), e]
      },
      useSyncExternalStore: af,
      useId: wf,
      useHostTransitionStatus: no,
      useFormState: yf,
      useActionState: yf,
      useOptimistic: function (t, e) {
        var a = Yt()
        return cf(a, At, t, e)
      },
      useMemoCache: $r,
      useCacheRefresh: zf
    },
    Eg = {
      readContext: It,
      use: qi,
      useCallback: Gf,
      useContext: It,
      useEffect: Mf,
      useImperativeHandle: _f,
      useInsertionEffect: Af,
      useLayoutEffect: Sf,
      useMemo: Rf,
      useReducer: Wr,
      useRef: Tf,
      useState: function () {
        return Wr(ta)
      },
      useDebugValue: to,
      useDeferredValue: function (t, e) {
        var a = Yt()
        return At === null ? eo(a, t, e) : xf(a, At.memoizedState, t, e)
      },
      useTransition: function () {
        var t = Wr(ta)[0],
          e = Yt().memoizedState
        return [typeof t == 'boolean' ? t : El(t), e]
      },
      useSyncExternalStore: af,
      useId: wf,
      useHostTransitionStatus: no,
      useFormState: vf,
      useActionState: vf,
      useOptimistic: function (t, e) {
        var a = Yt()
        return At !== null ? cf(a, At, t, e) : ((a.baseState = t), [t, a.queue.dispatch])
      },
      useMemoCache: $r,
      useCacheRefresh: zf
    },
    zn = null,
    Rl = 0
  function Ki(t) {
    var e = Rl
    return ((Rl += 1), zn === null && (zn = []), Js(zn, t, e))
  }
  function xl(t, e) {
    ;((e = e.props.ref), (t.ref = e !== void 0 ? e : null))
  }
  function Zi(t, e) {
    throw e.$$typeof === _
      ? Error(o(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          o(
            31,
            t === '[object Object]' ? 'object with keys {' + Object.keys(e).join(', ') + '}' : t
          )
        ))
  }
  function jf(t) {
    var e = t._init
    return e(t._payload)
  }
  function qf(t) {
    function e(A, M) {
      if (t) {
        var E = A.deletions
        E === null ? ((A.deletions = [M]), (A.flags |= 16)) : E.push(M)
      }
    }
    function a(A, M) {
      if (!t) return null
      for (; M !== null; ) (e(A, M), (M = M.sibling))
      return null
    }
    function n(A) {
      for (var M = new Map(); A !== null; )
        (A.key !== null ? M.set(A.key, A) : M.set(A.index, A), (A = A.sibling))
      return M
    }
    function i(A, M) {
      return ((A = $e(A, M)), (A.index = 0), (A.sibling = null), A)
    }
    function r(A, M, E) {
      return (
        (A.index = E),
        t
          ? ((E = A.alternate),
            E !== null
              ? ((E = E.index), E < M ? ((A.flags |= 67108866), M) : E)
              : ((A.flags |= 67108866), M))
          : ((A.flags |= 1048576), M)
      )
    }
    function f(A) {
      return (t && A.alternate === null && (A.flags |= 67108866), A)
    }
    function m(A, M, E, H) {
      return M === null || M.tag !== 6
        ? ((M = _r(E, A.mode, H)), (M.return = A), M)
        : ((M = i(M, E)), (M.return = A), M)
    }
    function b(A, M, E, H) {
      var W = E.type
      return W === S
        ? L(A, M, E.props.children, H, E.key)
        : M !== null &&
            (M.elementType === W ||
              (typeof W == 'object' && W !== null && W.$$typeof === I && jf(W) === M.type))
          ? ((M = i(M, E.props)), xl(M, E), (M.return = A), M)
          : ((M = Oi(E.type, E.key, E.props, null, A.mode, H)), xl(M, E), (M.return = A), M)
    }
    function G(A, M, E, H) {
      return M === null ||
        M.tag !== 4 ||
        M.stateNode.containerInfo !== E.containerInfo ||
        M.stateNode.implementation !== E.implementation
        ? ((M = Gr(E, A.mode, H)), (M.return = A), M)
        : ((M = i(M, E.children || [])), (M.return = A), M)
    }
    function L(A, M, E, H, W) {
      return M === null || M.tag !== 7
        ? ((M = Xa(E, A.mode, H, W)), (M.return = A), M)
        : ((M = i(M, E)), (M.return = A), M)
    }
    function Y(A, M, E) {
      if ((typeof M == 'string' && M !== '') || typeof M == 'number' || typeof M == 'bigint')
        return ((M = _r('' + M, A.mode, E)), (M.return = A), M)
      if (typeof M == 'object' && M !== null) {
        switch (M.$$typeof) {
          case R:
            return ((E = Oi(M.type, M.key, M.props, null, A.mode, E)), xl(E, M), (E.return = A), E)
          case k:
            return ((M = Gr(M, A.mode, E)), (M.return = A), M)
          case I:
            var H = M._init
            return ((M = H(M._payload)), Y(A, M, E))
        }
        if (Dt(M) || Rt(M)) return ((M = Xa(M, A.mode, E, null)), (M.return = A), M)
        if (typeof M.then == 'function') return Y(A, Ki(M), E)
        if (M.$$typeof === q) return Y(A, zi(A, M), E)
        Zi(A, M)
      }
      return null
    }
    function x(A, M, E, H) {
      var W = M !== null ? M.key : null
      if ((typeof E == 'string' && E !== '') || typeof E == 'number' || typeof E == 'bigint')
        return W !== null ? null : m(A, M, '' + E, H)
      if (typeof E == 'object' && E !== null) {
        switch (E.$$typeof) {
          case R:
            return E.key === W ? b(A, M, E, H) : null
          case k:
            return E.key === W ? G(A, M, E, H) : null
          case I:
            return ((W = E._init), (E = W(E._payload)), x(A, M, E, H))
        }
        if (Dt(E) || Rt(E)) return W !== null ? null : L(A, M, E, H, null)
        if (typeof E.then == 'function') return x(A, M, Ki(E), H)
        if (E.$$typeof === q) return x(A, M, zi(A, E), H)
        Zi(A, E)
      }
      return null
    }
    function O(A, M, E, H, W) {
      if ((typeof H == 'string' && H !== '') || typeof H == 'number' || typeof H == 'bigint')
        return ((A = A.get(E) || null), m(M, A, '' + H, W))
      if (typeof H == 'object' && H !== null) {
        switch (H.$$typeof) {
          case R:
            return ((A = A.get(H.key === null ? E : H.key) || null), b(M, A, H, W))
          case k:
            return ((A = A.get(H.key === null ? E : H.key) || null), G(M, A, H, W))
          case I:
            var dt = H._init
            return ((H = dt(H._payload)), O(A, M, E, H, W))
        }
        if (Dt(H) || Rt(H)) return ((A = A.get(E) || null), L(M, A, H, W, null))
        if (typeof H.then == 'function') return O(A, M, E, Ki(H), W)
        if (H.$$typeof === q) return O(A, M, E, zi(M, H), W)
        Zi(M, H)
      }
      return null
    }
    function it(A, M, E, H) {
      for (
        var W = null, dt = null, et = M, lt = (M = 0), Jt = null;
        et !== null && lt < E.length;
        lt++
      ) {
        et.index > lt ? ((Jt = et), (et = null)) : (Jt = et.sibling)
        var yt = x(A, et, E[lt], H)
        if (yt === null) {
          et === null && (et = Jt)
          break
        }
        ;(t && et && yt.alternate === null && e(A, et),
          (M = r(yt, M, lt)),
          dt === null ? (W = yt) : (dt.sibling = yt),
          (dt = yt),
          (et = Jt))
      }
      if (lt === E.length) return (a(A, et), vt && Qa(A, lt), W)
      if (et === null) {
        for (; lt < E.length; lt++)
          ((et = Y(A, E[lt], H)),
            et !== null &&
              ((M = r(et, M, lt)), dt === null ? (W = et) : (dt.sibling = et), (dt = et)))
        return (vt && Qa(A, lt), W)
      }
      for (et = n(et); lt < E.length; lt++)
        ((Jt = O(et, A, lt, E[lt], H)),
          Jt !== null &&
            (t && Jt.alternate !== null && et.delete(Jt.key === null ? lt : Jt.key),
            (M = r(Jt, M, lt)),
            dt === null ? (W = Jt) : (dt.sibling = Jt),
            (dt = Jt)))
      return (
        t &&
          et.forEach(function (Ba) {
            return e(A, Ba)
          }),
        vt && Qa(A, lt),
        W
      )
    }
    function nt(A, M, E, H) {
      if (E == null) throw Error(o(151))
      for (
        var W = null, dt = null, et = M, lt = (M = 0), Jt = null, yt = E.next();
        et !== null && !yt.done;
        lt++, yt = E.next()
      ) {
        et.index > lt ? ((Jt = et), (et = null)) : (Jt = et.sibling)
        var Ba = x(A, et, yt.value, H)
        if (Ba === null) {
          et === null && (et = Jt)
          break
        }
        ;(t && et && Ba.alternate === null && e(A, et),
          (M = r(Ba, M, lt)),
          dt === null ? (W = Ba) : (dt.sibling = Ba),
          (dt = Ba),
          (et = Jt))
      }
      if (yt.done) return (a(A, et), vt && Qa(A, lt), W)
      if (et === null) {
        for (; !yt.done; lt++, yt = E.next())
          ((yt = Y(A, yt.value, H)),
            yt !== null &&
              ((M = r(yt, M, lt)), dt === null ? (W = yt) : (dt.sibling = yt), (dt = yt)))
        return (vt && Qa(A, lt), W)
      }
      for (et = n(et); !yt.done; lt++, yt = E.next())
        ((yt = O(et, A, lt, yt.value, H)),
          yt !== null &&
            (t && yt.alternate !== null && et.delete(yt.key === null ? lt : yt.key),
            (M = r(yt, M, lt)),
            dt === null ? (W = yt) : (dt.sibling = yt),
            (dt = yt)))
      return (
        t &&
          et.forEach(function (_y) {
            return e(A, _y)
          }),
        vt && Qa(A, lt),
        W
      )
    }
    function Et(A, M, E, H) {
      if (
        (typeof E == 'object' &&
          E !== null &&
          E.type === S &&
          E.key === null &&
          (E = E.props.children),
        typeof E == 'object' && E !== null)
      ) {
        switch (E.$$typeof) {
          case R:
            t: {
              for (var W = E.key; M !== null; ) {
                if (M.key === W) {
                  if (((W = E.type), W === S)) {
                    if (M.tag === 7) {
                      ;(a(A, M.sibling), (H = i(M, E.props.children)), (H.return = A), (A = H))
                      break t
                    }
                  } else if (
                    M.elementType === W ||
                    (typeof W == 'object' && W !== null && W.$$typeof === I && jf(W) === M.type)
                  ) {
                    ;(a(A, M.sibling), (H = i(M, E.props)), xl(H, E), (H.return = A), (A = H))
                    break t
                  }
                  a(A, M)
                  break
                } else e(A, M)
                M = M.sibling
              }
              E.type === S
                ? ((H = Xa(E.props.children, A.mode, H, E.key)), (H.return = A), (A = H))
                : ((H = Oi(E.type, E.key, E.props, null, A.mode, H)),
                  xl(H, E),
                  (H.return = A),
                  (A = H))
            }
            return f(A)
          case k:
            t: {
              for (W = E.key; M !== null; ) {
                if (M.key === W)
                  if (
                    M.tag === 4 &&
                    M.stateNode.containerInfo === E.containerInfo &&
                    M.stateNode.implementation === E.implementation
                  ) {
                    ;(a(A, M.sibling), (H = i(M, E.children || [])), (H.return = A), (A = H))
                    break t
                  } else {
                    a(A, M)
                    break
                  }
                else e(A, M)
                M = M.sibling
              }
              ;((H = Gr(E, A.mode, H)), (H.return = A), (A = H))
            }
            return f(A)
          case I:
            return ((W = E._init), (E = W(E._payload)), Et(A, M, E, H))
        }
        if (Dt(E)) return it(A, M, E, H)
        if (Rt(E)) {
          if (((W = Rt(E)), typeof W != 'function')) throw Error(o(150))
          return ((E = W.call(E)), nt(A, M, E, H))
        }
        if (typeof E.then == 'function') return Et(A, M, Ki(E), H)
        if (E.$$typeof === q) return Et(A, M, zi(A, E), H)
        Zi(A, E)
      }
      return (typeof E == 'string' && E !== '') || typeof E == 'number' || typeof E == 'bigint'
        ? ((E = '' + E),
          M !== null && M.tag === 6
            ? (a(A, M.sibling), (H = i(M, E)), (H.return = A), (A = H))
            : (a(A, M), (H = _r(E, A.mode, H)), (H.return = A), (A = H)),
          f(A))
        : a(A, M)
    }
    return function (A, M, E, H) {
      try {
        Rl = 0
        var W = Et(A, M, E, H)
        return ((zn = null), W)
      } catch (et) {
        if (et === vl || et === Ui) throw et
        var dt = ve(29, et, null, A.mode)
        return ((dt.lanes = H), (dt.return = A), dt)
      } finally {
      }
    }
  }
  var Dn = qf(!0),
    Yf = qf(!1),
    Ne = U(null),
    qe = null
  function Ma(t) {
    var e = t.alternate
    ;(X(Xt, Xt.current & 1),
      X(Ne, t),
      qe === null && (e === null || On.current !== null || e.memoizedState !== null) && (qe = t))
  }
  function kf(t) {
    if (t.tag === 22) {
      if ((X(Xt, Xt.current), X(Ne, t), qe === null)) {
        var e = t.alternate
        e !== null && e.memoizedState !== null && (qe = t)
      }
    } else Aa()
  }
  function Aa() {
    ;(X(Xt, Xt.current), X(Ne, Ne.current))
  }
  function ea(t) {
    ;(V(Ne), qe === t && (qe = null), V(Xt))
  }
  var Xt = U(0)
  function Ji(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState
        if (a !== null && ((a = a.dehydrated), a === null || a.data === '$?' || $o(a))) return e
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
        if ((e.flags & 128) !== 0) return e
      } else if (e.child !== null) {
        ;((e.child.return = e), (e = e.child))
        continue
      }
      if (e === t) break
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null
        e = e.return
      }
      ;((e.sibling.return = e.return), (e = e.sibling))
    }
    return null
  }
  function io(t, e, a, n) {
    ;((e = t.memoizedState),
      (a = a(n, e)),
      (a = a == null ? e : T({}, e, a)),
      (t.memoizedState = a),
      t.lanes === 0 && (t.updateQueue.baseState = a))
  }
  var uo = {
    enqueueSetState: function (t, e, a) {
      t = t._reactInternals
      var n = Ae(),
        i = va(n)
      ;((i.payload = e),
        a != null && (i.callback = a),
        (e = Ta(t, i, n)),
        e !== null && (Se(e, t, n), bl(e, t, n)))
    },
    enqueueReplaceState: function (t, e, a) {
      t = t._reactInternals
      var n = Ae(),
        i = va(n)
      ;((i.tag = 1),
        (i.payload = e),
        a != null && (i.callback = a),
        (e = Ta(t, i, n)),
        e !== null && (Se(e, t, n), bl(e, t, n)))
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals
      var a = Ae(),
        n = va(a)
      ;((n.tag = 2),
        e != null && (n.callback = e),
        (e = Ta(t, n, a)),
        e !== null && (Se(e, t, a), bl(e, t, a)))
    }
  }
  function Xf(t, e, a, n, i, r, f) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == 'function'
        ? t.shouldComponentUpdate(n, r, f)
        : e.prototype && e.prototype.isPureReactComponent
          ? !sl(a, n) || !sl(i, r)
          : !0
    )
  }
  function Vf(t, e, a, n) {
    ;((t = e.state),
      typeof e.componentWillReceiveProps == 'function' && e.componentWillReceiveProps(a, n),
      typeof e.UNSAFE_componentWillReceiveProps == 'function' &&
        e.UNSAFE_componentWillReceiveProps(a, n),
      e.state !== t && uo.enqueueReplaceState(e, e.state, null))
  }
  function Pa(t, e) {
    var a = e
    if ('ref' in e) {
      a = {}
      for (var n in e) n !== 'ref' && (a[n] = e[n])
    }
    if ((t = t.defaultProps)) {
      a === e && (a = T({}, a))
      for (var i in t) a[i] === void 0 && (a[i] = t[i])
    }
    return a
  }
  var $i =
    typeof reportError == 'function'
      ? reportError
      : function (t) {
          if (typeof window == 'object' && typeof window.ErrorEvent == 'function') {
            var e = new window.ErrorEvent('error', {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof t == 'object' && t !== null && typeof t.message == 'string'
                  ? String(t.message)
                  : String(t),
              error: t
            })
            if (!window.dispatchEvent(e)) return
          } else if (typeof process == 'object' && typeof process.emit == 'function') {
            process.emit('uncaughtException', t)
            return
          }
          console.error(t)
        }
  function Qf(t) {
    $i(t)
  }
  function Kf(t) {
    console.error(t)
  }
  function Zf(t) {
    $i(t)
  }
  function Fi(t, e) {
    try {
      var a = t.onUncaughtError
      a(e.value, { componentStack: e.stack })
    } catch (n) {
      setTimeout(function () {
        throw n
      })
    }
  }
  function Jf(t, e, a) {
    try {
      var n = t.onCaughtError
      n(a.value, { componentStack: a.stack, errorBoundary: e.tag === 1 ? e.stateNode : null })
    } catch (i) {
      setTimeout(function () {
        throw i
      })
    }
  }
  function ro(t, e, a) {
    return (
      (a = va(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        Fi(t, e)
      }),
      a
    )
  }
  function $f(t) {
    return ((t = va(t)), (t.tag = 3), t)
  }
  function Ff(t, e, a, n) {
    var i = a.type.getDerivedStateFromError
    if (typeof i == 'function') {
      var r = n.value
      ;((t.payload = function () {
        return i(r)
      }),
        (t.callback = function () {
          Jf(e, a, n)
        }))
    }
    var f = a.stateNode
    f !== null &&
      typeof f.componentDidCatch == 'function' &&
      (t.callback = function () {
        ;(Jf(e, a, n),
          typeof i != 'function' && (xa === null ? (xa = new Set([this])) : xa.add(this)))
        var m = n.stack
        this.componentDidCatch(n.value, { componentStack: m !== null ? m : '' })
      })
  }
  function _g(t, e, a, n, i) {
    if (((a.flags |= 32768), n !== null && typeof n == 'object' && typeof n.then == 'function')) {
      if (((e = a.alternate), e !== null && gl(e, a, i, !0), (a = Ne.current), a !== null)) {
        switch (a.tag) {
          case 13:
            return (
              qe === null ? wo() : a.alternate === null && Bt === 0 && (Bt = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = i),
              n === Br
                ? (a.flags |= 16384)
                : ((e = a.updateQueue),
                  e === null ? (a.updateQueue = new Set([n])) : e.add(n),
                  Do(t, n, i)),
              !1
            )
          case 22:
            return (
              (a.flags |= 65536),
              n === Br
                ? (a.flags |= 16384)
                : ((e = a.updateQueue),
                  e === null
                    ? ((e = { transitions: null, markerInstances: null, retryQueue: new Set([n]) }),
                      (a.updateQueue = e))
                    : ((a = e.retryQueue), a === null ? (e.retryQueue = new Set([n])) : a.add(n)),
                  Do(t, n, i)),
              !1
            )
        }
        throw Error(o(435, a.tag))
      }
      return (Do(t, n, i), wo(), !1)
    }
    if (vt)
      return (
        (e = Ne.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = i),
            n !== Or && ((t = Error(o(422), { cause: n })), hl(Re(t, a))))
          : (n !== Or && ((e = Error(o(423), { cause: n })), hl(Re(e, a))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (i &= -i),
            (t.lanes |= i),
            (n = Re(n, a)),
            (i = ro(t.stateNode, n, i)),
            jr(t, i),
            Bt !== 4 && (Bt = 2)),
        !1
      )
    var r = Error(o(520), { cause: n })
    if (((r = Re(r, a)), Ul === null ? (Ul = [r]) : Ul.push(r), Bt !== 4 && (Bt = 2), e === null))
      return !0
    ;((n = Re(n, a)), (a = e))
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (t = i & -i),
            (a.lanes |= t),
            (t = ro(a.stateNode, n, t)),
            jr(a, t),
            !1
          )
        case 1:
          if (
            ((e = a.type),
            (r = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == 'function' ||
                (r !== null &&
                  typeof r.componentDidCatch == 'function' &&
                  (xa === null || !xa.has(r)))))
          )
            return (
              (a.flags |= 65536),
              (i &= -i),
              (a.lanes |= i),
              (i = $f(i)),
              Ff(i, t, a, n),
              jr(a, i),
              !1
            )
      }
      a = a.return
    } while (a !== null)
    return !1
  }
  var Wf = Error(o(461)),
    Kt = !1
  function $t(t, e, a, n) {
    e.child = t === null ? Yf(e, null, a, n) : Dn(e, t.child, a, n)
  }
  function Pf(t, e, a, n, i) {
    a = a.render
    var r = e.ref
    if ('ref' in n) {
      var f = {}
      for (var m in n) m !== 'ref' && (f[m] = n[m])
    } else f = n
    return (
      $a(e),
      (n = Vr(t, e, a, f, r, i)),
      (m = Qr()),
      t !== null && !Kt
        ? (Kr(t, e, i), aa(t, e, i))
        : (vt && m && Rr(e), (e.flags |= 1), $t(t, e, n, i), e.child)
    )
  }
  function If(t, e, a, n, i) {
    if (t === null) {
      var r = a.type
      return typeof r == 'function' && !Er(r) && r.defaultProps === void 0 && a.compare === null
        ? ((e.tag = 15), (e.type = r), t0(t, e, r, n, i))
        : ((t = Oi(a.type, null, n, e, e.mode, i)), (t.ref = e.ref), (t.return = e), (e.child = t))
    }
    if (((r = t.child), !yo(t, i))) {
      var f = r.memoizedProps
      if (((a = a.compare), (a = a !== null ? a : sl), a(f, n) && t.ref === e.ref))
        return aa(t, e, i)
    }
    return ((e.flags |= 1), (t = $e(r, n)), (t.ref = e.ref), (t.return = e), (e.child = t))
  }
  function t0(t, e, a, n, i) {
    if (t !== null) {
      var r = t.memoizedProps
      if (sl(r, n) && t.ref === e.ref)
        if (((Kt = !1), (e.pendingProps = n = r), yo(t, i))) (t.flags & 131072) !== 0 && (Kt = !0)
        else return ((e.lanes = t.lanes), aa(t, e, i))
    }
    return oo(t, e, a, n, i)
  }
  function e0(t, e, a) {
    var n = e.pendingProps,
      i = n.children,
      r = t !== null ? t.memoizedState : null
    if (n.mode === 'hidden') {
      if ((e.flags & 128) !== 0) {
        if (((n = r !== null ? r.baseLanes | a : a), t !== null)) {
          for (i = e.child = t.child, r = 0; i !== null; )
            ((r = r | i.lanes | i.childLanes), (i = i.sibling))
          e.childLanes = r & ~n
        } else ((e.childLanes = 0), (e.child = null))
        return a0(t, e, n, a)
      }
      if ((a & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && Di(e, r !== null ? r.cachePool : null),
          r !== null ? Is(e, r) : Yr(),
          kf(e))
      else
        return ((e.lanes = e.childLanes = 536870912), a0(t, e, r !== null ? r.baseLanes | a : a, a))
    } else
      r !== null
        ? (Di(e, r.cachePool), Is(e, r), Aa(), (e.memoizedState = null))
        : (t !== null && Di(e, null), Yr(), Aa())
    return ($t(t, e, i, a), e.child)
  }
  function a0(t, e, a, n) {
    var i = Ur()
    return (
      (i = i === null ? null : { parent: kt._currentValue, pool: i }),
      (e.memoizedState = { baseLanes: a, cachePool: i }),
      t !== null && Di(e, null),
      Yr(),
      kf(e),
      t !== null && gl(t, e, n, !0),
      null
    )
  }
  function Wi(t, e) {
    var a = e.ref
    if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816)
    else {
      if (typeof a != 'function' && typeof a != 'object') throw Error(o(284))
      ;(t === null || t.ref !== a) && (e.flags |= 4194816)
    }
  }
  function oo(t, e, a, n, i) {
    return (
      $a(e),
      (a = Vr(t, e, a, n, void 0, i)),
      (n = Qr()),
      t !== null && !Kt
        ? (Kr(t, e, i), aa(t, e, i))
        : (vt && n && Rr(e), (e.flags |= 1), $t(t, e, a, i), e.child)
    )
  }
  function n0(t, e, a, n, i, r) {
    return (
      $a(e),
      (e.updateQueue = null),
      (a = ef(e, n, a, i)),
      tf(t),
      (n = Qr()),
      t !== null && !Kt
        ? (Kr(t, e, r), aa(t, e, r))
        : (vt && n && Rr(e), (e.flags |= 1), $t(t, e, a, r), e.child)
    )
  }
  function l0(t, e, a, n, i) {
    if (($a(e), e.stateNode === null)) {
      var r = En,
        f = a.contextType
      ;(typeof f == 'object' && f !== null && (r = It(f)),
        (r = new a(n, r)),
        (e.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null),
        (r.updater = uo),
        (e.stateNode = r),
        (r._reactInternals = e),
        (r = e.stateNode),
        (r.props = n),
        (r.state = e.memoizedState),
        (r.refs = {}),
        Lr(e),
        (f = a.contextType),
        (r.context = typeof f == 'object' && f !== null ? It(f) : En),
        (r.state = e.memoizedState),
        (f = a.getDerivedStateFromProps),
        typeof f == 'function' && (io(e, a, f, n), (r.state = e.memoizedState)),
        typeof a.getDerivedStateFromProps == 'function' ||
          typeof r.getSnapshotBeforeUpdate == 'function' ||
          (typeof r.UNSAFE_componentWillMount != 'function' &&
            typeof r.componentWillMount != 'function') ||
          ((f = r.state),
          typeof r.componentWillMount == 'function' && r.componentWillMount(),
          typeof r.UNSAFE_componentWillMount == 'function' && r.UNSAFE_componentWillMount(),
          f !== r.state && uo.enqueueReplaceState(r, r.state, null),
          Al(e, n, r, i),
          Ml(),
          (r.state = e.memoizedState)),
        typeof r.componentDidMount == 'function' && (e.flags |= 4194308),
        (n = !0))
    } else if (t === null) {
      r = e.stateNode
      var m = e.memoizedProps,
        b = Pa(a, m)
      r.props = b
      var G = r.context,
        L = a.contextType
      ;((f = En), typeof L == 'object' && L !== null && (f = It(L)))
      var Y = a.getDerivedStateFromProps
      ;((L = typeof Y == 'function' || typeof r.getSnapshotBeforeUpdate == 'function'),
        (m = e.pendingProps !== m),
        L ||
          (typeof r.UNSAFE_componentWillReceiveProps != 'function' &&
            typeof r.componentWillReceiveProps != 'function') ||
          ((m || G !== f) && Vf(e, r, n, f)),
        (pa = !1))
      var x = e.memoizedState
      ;((r.state = x),
        Al(e, n, r, i),
        Ml(),
        (G = e.memoizedState),
        m || x !== G || pa
          ? (typeof Y == 'function' && (io(e, a, Y, n), (G = e.memoizedState)),
            (b = pa || Xf(e, a, b, n, x, G, f))
              ? (L ||
                  (typeof r.UNSAFE_componentWillMount != 'function' &&
                    typeof r.componentWillMount != 'function') ||
                  (typeof r.componentWillMount == 'function' && r.componentWillMount(),
                  typeof r.UNSAFE_componentWillMount == 'function' &&
                    r.UNSAFE_componentWillMount()),
                typeof r.componentDidMount == 'function' && (e.flags |= 4194308))
              : (typeof r.componentDidMount == 'function' && (e.flags |= 4194308),
                (e.memoizedProps = n),
                (e.memoizedState = G)),
            (r.props = n),
            (r.state = G),
            (r.context = f),
            (n = b))
          : (typeof r.componentDidMount == 'function' && (e.flags |= 4194308), (n = !1)))
    } else {
      ;((r = e.stateNode),
        Hr(t, e),
        (f = e.memoizedProps),
        (L = Pa(a, f)),
        (r.props = L),
        (Y = e.pendingProps),
        (x = r.context),
        (G = a.contextType),
        (b = En),
        typeof G == 'object' && G !== null && (b = It(G)),
        (m = a.getDerivedStateFromProps),
        (G = typeof m == 'function' || typeof r.getSnapshotBeforeUpdate == 'function') ||
          (typeof r.UNSAFE_componentWillReceiveProps != 'function' &&
            typeof r.componentWillReceiveProps != 'function') ||
          ((f !== Y || x !== b) && Vf(e, r, n, b)),
        (pa = !1),
        (x = e.memoizedState),
        (r.state = x),
        Al(e, n, r, i),
        Ml())
      var O = e.memoizedState
      f !== Y || x !== O || pa || (t !== null && t.dependencies !== null && wi(t.dependencies))
        ? (typeof m == 'function' && (io(e, a, m, n), (O = e.memoizedState)),
          (L =
            pa ||
            Xf(e, a, L, n, x, O, b) ||
            (t !== null && t.dependencies !== null && wi(t.dependencies)))
            ? (G ||
                (typeof r.UNSAFE_componentWillUpdate != 'function' &&
                  typeof r.componentWillUpdate != 'function') ||
                (typeof r.componentWillUpdate == 'function' && r.componentWillUpdate(n, O, b),
                typeof r.UNSAFE_componentWillUpdate == 'function' &&
                  r.UNSAFE_componentWillUpdate(n, O, b)),
              typeof r.componentDidUpdate == 'function' && (e.flags |= 4),
              typeof r.getSnapshotBeforeUpdate == 'function' && (e.flags |= 1024))
            : (typeof r.componentDidUpdate != 'function' ||
                (f === t.memoizedProps && x === t.memoizedState) ||
                (e.flags |= 4),
              typeof r.getSnapshotBeforeUpdate != 'function' ||
                (f === t.memoizedProps && x === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = n),
              (e.memoizedState = O)),
          (r.props = n),
          (r.state = O),
          (r.context = b),
          (n = L))
        : (typeof r.componentDidUpdate != 'function' ||
            (f === t.memoizedProps && x === t.memoizedState) ||
            (e.flags |= 4),
          typeof r.getSnapshotBeforeUpdate != 'function' ||
            (f === t.memoizedProps && x === t.memoizedState) ||
            (e.flags |= 1024),
          (n = !1))
    }
    return (
      (r = n),
      Wi(t, e),
      (n = (e.flags & 128) !== 0),
      r || n
        ? ((r = e.stateNode),
          (a = n && typeof a.getDerivedStateFromError != 'function' ? null : r.render()),
          (e.flags |= 1),
          t !== null && n
            ? ((e.child = Dn(e, t.child, null, i)), (e.child = Dn(e, null, a, i)))
            : $t(t, e, a, i),
          (e.memoizedState = r.state),
          (t = e.child))
        : (t = aa(t, e, i)),
      t
    )
  }
  function i0(t, e, a, n) {
    return (ml(), (e.flags |= 256), $t(t, e, a, n), e.child)
  }
  var co = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null }
  function so(t) {
    return { baseLanes: t, cachePool: Qs() }
  }
  function fo(t, e, a) {
    return ((t = t !== null ? t.childLanes & ~a : 0), e && (t |= we), t)
  }
  function u0(t, e, a) {
    var n = e.pendingProps,
      i = !1,
      r = (e.flags & 128) !== 0,
      f
    if (
      ((f = r) || (f = t !== null && t.memoizedState === null ? !1 : (Xt.current & 2) !== 0),
      f && ((i = !0), (e.flags &= -129)),
      (f = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (vt) {
        if ((i ? Ma(e) : Aa(), vt)) {
          var m = Ut,
            b
          if ((b = m)) {
            t: {
              for (b = m, m = je; b.nodeType !== 8; ) {
                if (!m) {
                  m = null
                  break t
                }
                if (((b = Be(b.nextSibling)), b === null)) {
                  m = null
                  break t
                }
              }
              m = b
            }
            m !== null
              ? ((e.memoizedState = {
                  dehydrated: m,
                  treeContext: Va !== null ? { id: Fe, overflow: We } : null,
                  retryLane: 536870912,
                  hydrationErrors: null
                }),
                (b = ve(18, null, null, 0)),
                (b.stateNode = m),
                (b.return = e),
                (e.child = b),
                (ne = e),
                (Ut = null),
                (b = !0))
              : (b = !1)
          }
          b || Za(e)
        }
        if (((m = e.memoizedState), m !== null && ((m = m.dehydrated), m !== null)))
          return ($o(m) ? (e.lanes = 32) : (e.lanes = 536870912), null)
        ea(e)
      }
      return (
        (m = n.children),
        (n = n.fallback),
        i
          ? (Aa(),
            (i = e.mode),
            (m = Pi({ mode: 'hidden', children: m }, i)),
            (n = Xa(n, i, a, null)),
            (m.return = e),
            (n.return = e),
            (m.sibling = n),
            (e.child = m),
            (i = e.child),
            (i.memoizedState = so(a)),
            (i.childLanes = fo(t, f, a)),
            (e.memoizedState = co),
            n)
          : (Ma(e), mo(e, m))
      )
    }
    if (((b = t.memoizedState), b !== null && ((m = b.dehydrated), m !== null))) {
      if (r)
        e.flags & 256
          ? (Ma(e), (e.flags &= -257), (e = ho(t, e, a)))
          : e.memoizedState !== null
            ? (Aa(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (Aa(),
              (i = n.fallback),
              (m = e.mode),
              (n = Pi({ mode: 'visible', children: n.children }, m)),
              (i = Xa(i, m, a, null)),
              (i.flags |= 2),
              (n.return = e),
              (i.return = e),
              (n.sibling = i),
              (e.child = n),
              Dn(e, t.child, null, a),
              (n = e.child),
              (n.memoizedState = so(a)),
              (n.childLanes = fo(t, f, a)),
              (e.memoizedState = co),
              (e = i))
      else if ((Ma(e), $o(m))) {
        if (((f = m.nextSibling && m.nextSibling.dataset), f)) var G = f.dgst
        ;((f = G),
          (n = Error(o(419))),
          (n.stack = ''),
          (n.digest = f),
          hl({ value: n, source: null, stack: null }),
          (e = ho(t, e, a)))
      } else if ((Kt || gl(t, e, a, !1), (f = (a & t.childLanes) !== 0), Kt || f)) {
        if (
          ((f = xt),
          f !== null &&
            ((n = a & -a),
            (n = (n & 42) !== 0 ? 1 : $u(n)),
            (n = (n & (f.suspendedLanes | a)) !== 0 ? 0 : n),
            n !== 0 && n !== b.retryLane))
        )
          throw ((b.retryLane = n), Sn(t, n), Se(f, t, n), Wf)
        ;(m.data === '$?' || wo(), (e = ho(t, e, a)))
      } else
        m.data === '$?'
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = b.treeContext),
            (Ut = Be(m.nextSibling)),
            (ne = e),
            (vt = !0),
            (Ka = null),
            (je = !1),
            t !== null &&
              ((Oe[Ce++] = Fe),
              (Oe[Ce++] = We),
              (Oe[Ce++] = Va),
              (Fe = t.id),
              (We = t.overflow),
              (Va = e)),
            (e = mo(e, n.children)),
            (e.flags |= 4096))
      return e
    }
    return i
      ? (Aa(),
        (i = n.fallback),
        (m = e.mode),
        (b = t.child),
        (G = b.sibling),
        (n = $e(b, { mode: 'hidden', children: n.children })),
        (n.subtreeFlags = b.subtreeFlags & 65011712),
        G !== null ? (i = $e(G, i)) : ((i = Xa(i, m, a, null)), (i.flags |= 2)),
        (i.return = e),
        (n.return = e),
        (n.sibling = i),
        (e.child = n),
        (n = i),
        (i = e.child),
        (m = t.child.memoizedState),
        m === null
          ? (m = so(a))
          : ((b = m.cachePool),
            b !== null
              ? ((G = kt._currentValue), (b = b.parent !== G ? { parent: G, pool: G } : b))
              : (b = Qs()),
            (m = { baseLanes: m.baseLanes | a, cachePool: b })),
        (i.memoizedState = m),
        (i.childLanes = fo(t, f, a)),
        (e.memoizedState = co),
        n)
      : (Ma(e),
        (a = t.child),
        (t = a.sibling),
        (a = $e(a, { mode: 'visible', children: n.children })),
        (a.return = e),
        (a.sibling = null),
        t !== null &&
          ((f = e.deletions), f === null ? ((e.deletions = [t]), (e.flags |= 16)) : f.push(t)),
        (e.child = a),
        (e.memoizedState = null),
        a)
  }
  function mo(t, e) {
    return ((e = Pi({ mode: 'visible', children: e }, t.mode)), (e.return = t), (t.child = e))
  }
  function Pi(t, e) {
    return (
      (t = ve(22, t, null, e)),
      (t.lanes = 0),
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }),
      t
    )
  }
  function ho(t, e, a) {
    return (
      Dn(e, t.child, null, a),
      (t = mo(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    )
  }
  function r0(t, e, a) {
    t.lanes |= e
    var n = t.alternate
    ;(n !== null && (n.lanes |= e), Nr(t.return, e, a))
  }
  function go(t, e, a, n, i) {
    var r = t.memoizedState
    r === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: a,
          tailMode: i
        })
      : ((r.isBackwards = e),
        (r.rendering = null),
        (r.renderingStartTime = 0),
        (r.last = n),
        (r.tail = a),
        (r.tailMode = i))
  }
  function o0(t, e, a) {
    var n = e.pendingProps,
      i = n.revealOrder,
      r = n.tail
    if (($t(t, e, n.children, a), (n = Xt.current), (n & 2) !== 0))
      ((n = (n & 1) | 2), (e.flags |= 128))
    else {
      if (t !== null && (t.flags & 128) !== 0)
        t: for (t = e.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && r0(t, a, e)
          else if (t.tag === 19) r0(t, a, e)
          else if (t.child !== null) {
            ;((t.child.return = t), (t = t.child))
            continue
          }
          if (t === e) break t
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break t
            t = t.return
          }
          ;((t.sibling.return = t.return), (t = t.sibling))
        }
      n &= 1
    }
    switch ((X(Xt, n), i)) {
      case 'forwards':
        for (a = e.child, i = null; a !== null; )
          ((t = a.alternate), t !== null && Ji(t) === null && (i = a), (a = a.sibling))
        ;((a = i),
          a === null ? ((i = e.child), (e.child = null)) : ((i = a.sibling), (a.sibling = null)),
          go(e, !1, i, a, r))
        break
      case 'backwards':
        for (a = null, i = e.child, e.child = null; i !== null; ) {
          if (((t = i.alternate), t !== null && Ji(t) === null)) {
            e.child = i
            break
          }
          ;((t = i.sibling), (i.sibling = a), (a = i), (i = t))
        }
        go(e, !0, a, null, r)
        break
      case 'together':
        go(e, !1, null, null, void 0)
        break
      default:
        e.memoizedState = null
    }
    return e.child
  }
  function aa(t, e, a) {
    if (
      (t !== null && (e.dependencies = t.dependencies), (Ra |= e.lanes), (a & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((gl(t, e, a, !1), (a & e.childLanes) === 0)) return null
      } else return null
    if (t !== null && e.child !== t.child) throw Error(o(153))
    if (e.child !== null) {
      for (t = e.child, a = $e(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null; )
        ((t = t.sibling), (a = a.sibling = $e(t, t.pendingProps)), (a.return = e))
      a.sibling = null
    }
    return e.child
  }
  function yo(t, e) {
    return (t.lanes & e) !== 0 ? !0 : ((t = t.dependencies), !!(t !== null && wi(t)))
  }
  function Gg(t, e, a) {
    switch (e.tag) {
      case 3:
        ;(Tt(e, e.stateNode.containerInfo), ya(e, kt, t.memoizedState.cache), ml())
        break
      case 27:
      case 5:
        da(e)
        break
      case 4:
        Tt(e, e.stateNode.containerInfo)
        break
      case 10:
        ya(e, e.type, e.memoizedProps.value)
        break
      case 13:
        var n = e.memoizedState
        if (n !== null)
          return n.dehydrated !== null
            ? (Ma(e), (e.flags |= 128), null)
            : (a & e.child.childLanes) !== 0
              ? u0(t, e, a)
              : (Ma(e), (t = aa(t, e, a)), t !== null ? t.sibling : null)
        Ma(e)
        break
      case 19:
        var i = (t.flags & 128) !== 0
        if (
          ((n = (a & e.childLanes) !== 0),
          n || (gl(t, e, a, !1), (n = (a & e.childLanes) !== 0)),
          i)
        ) {
          if (n) return o0(t, e, a)
          e.flags |= 128
        }
        if (
          ((i = e.memoizedState),
          i !== null && ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
          X(Xt, Xt.current),
          n)
        )
          break
        return null
      case 22:
      case 23:
        return ((e.lanes = 0), e0(t, e, a))
      case 24:
        ya(e, kt, t.memoizedState.cache)
    }
    return aa(t, e, a)
  }
  function c0(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Kt = !0
      else {
        if (!yo(t, a) && (e.flags & 128) === 0) return ((Kt = !1), Gg(t, e, a))
        Kt = (t.flags & 131072) !== 0
      }
    else ((Kt = !1), vt && (e.flags & 1048576) !== 0 && Hs(e, Ni, e.index))
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          t = e.pendingProps
          var n = e.elementType,
            i = n._init
          if (((n = i(n._payload)), (e.type = n), typeof n == 'function'))
            Er(n)
              ? ((t = Pa(n, t)), (e.tag = 1), (e = l0(null, e, n, t, a)))
              : ((e.tag = 0), (e = oo(null, e, n, t, a)))
          else {
            if (n != null) {
              if (((i = n.$$typeof), i === K)) {
                ;((e.tag = 11), (e = Pf(null, e, n, t, a)))
                break t
              } else if (i === P) {
                ;((e.tag = 14), (e = If(null, e, n, t, a)))
                break t
              }
            }
            throw ((e = Ee(n) || n), Error(o(306, e, '')))
          }
        }
        return e
      case 0:
        return oo(t, e, e.type, e.pendingProps, a)
      case 1:
        return ((n = e.type), (i = Pa(n, e.pendingProps)), l0(t, e, n, i, a))
      case 3:
        t: {
          if ((Tt(e, e.stateNode.containerInfo), t === null)) throw Error(o(387))
          n = e.pendingProps
          var r = e.memoizedState
          ;((i = r.element), Hr(t, e), Al(e, n, null, a))
          var f = e.memoizedState
          if (
            ((n = f.cache),
            ya(e, kt, n),
            n !== r.cache && wr(e, [kt], a, !0),
            Ml(),
            (n = f.element),
            r.isDehydrated)
          )
            if (
              ((r = { element: n, isDehydrated: !1, cache: f.cache }),
              (e.updateQueue.baseState = r),
              (e.memoizedState = r),
              e.flags & 256)
            ) {
              e = i0(t, e, n, a)
              break t
            } else if (n !== i) {
              ;((i = Re(Error(o(424)), e)), hl(i), (e = i0(t, e, n, a)))
              break t
            } else {
              switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body
                  break
                default:
                  t = t.nodeName === 'HTML' ? t.ownerDocument.body : t
              }
              for (
                Ut = Be(t.firstChild),
                  ne = e,
                  vt = !0,
                  Ka = null,
                  je = !0,
                  a = Yf(e, null, n, a),
                  e.child = a;
                a;

              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling))
            }
          else {
            if ((ml(), n === i)) {
              e = aa(t, e, a)
              break t
            }
            $t(t, e, n, a)
          }
          e = e.child
        }
        return e
      case 26:
        return (
          Wi(t, e),
          t === null
            ? (a = md(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = a)
              : vt ||
                ((a = e.type),
                (t = e.pendingProps),
                (n = du(at.current).createElement(a)),
                (n[Pt] = e),
                (n[re] = t),
                Wt(n, a, t),
                Qt(n),
                (e.stateNode = n))
            : (e.memoizedState = md(e.type, t.memoizedProps, e.pendingProps, t.memoizedState)),
          null
        )
      case 27:
        return (
          da(e),
          t === null &&
            vt &&
            ((n = e.stateNode = sd(e.type, e.pendingProps, at.current)),
            (ne = e),
            (je = !0),
            (i = Ut),
            Na(e.type) ? ((Fo = i), (Ut = Be(n.firstChild))) : (Ut = i)),
          $t(t, e, e.pendingProps.children, a),
          Wi(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        )
      case 5:
        return (
          t === null &&
            vt &&
            ((i = n = Ut) &&
              ((n = ty(n, e.type, e.pendingProps, je)),
              n !== null
                ? ((e.stateNode = n), (ne = e), (Ut = Be(n.firstChild)), (je = !1), (i = !0))
                : (i = !1)),
            i || Za(e)),
          da(e),
          (i = e.type),
          (r = e.pendingProps),
          (f = t !== null ? t.memoizedProps : null),
          (n = r.children),
          Ko(i, r) ? (n = null) : f !== null && Ko(i, f) && (e.flags |= 32),
          e.memoizedState !== null && ((i = Vr(t, e, vg, null, null, a)), (Vl._currentValue = i)),
          Wi(t, e),
          $t(t, e, n, a),
          e.child
        )
      case 6:
        return (
          t === null &&
            vt &&
            ((t = a = Ut) &&
              ((a = ey(a, e.pendingProps, je)),
              a !== null ? ((e.stateNode = a), (ne = e), (Ut = null), (t = !0)) : (t = !1)),
            t || Za(e)),
          null
        )
      case 13:
        return u0(t, e, a)
      case 4:
        return (
          Tt(e, e.stateNode.containerInfo),
          (n = e.pendingProps),
          t === null ? (e.child = Dn(e, null, n, a)) : $t(t, e, n, a),
          e.child
        )
      case 11:
        return Pf(t, e, e.type, e.pendingProps, a)
      case 7:
        return ($t(t, e, e.pendingProps, a), e.child)
      case 8:
        return ($t(t, e, e.pendingProps.children, a), e.child)
      case 12:
        return ($t(t, e, e.pendingProps.children, a), e.child)
      case 10:
        return ((n = e.pendingProps), ya(e, e.type, n.value), $t(t, e, n.children, a), e.child)
      case 9:
        return (
          (i = e.type._context),
          (n = e.pendingProps.children),
          $a(e),
          (i = It(i)),
          (n = n(i)),
          (e.flags |= 1),
          $t(t, e, n, a),
          e.child
        )
      case 14:
        return If(t, e, e.type, e.pendingProps, a)
      case 15:
        return t0(t, e, e.type, e.pendingProps, a)
      case 19:
        return o0(t, e, a)
      case 31:
        return (
          (n = e.pendingProps),
          (a = e.mode),
          (n = { mode: n.mode, children: n.children }),
          t === null
            ? ((a = Pi(n, a)), (a.ref = e.ref), (e.child = a), (a.return = e), (e = a))
            : ((a = $e(t.child, n)), (a.ref = e.ref), (e.child = a), (a.return = e), (e = a)),
          e
        )
      case 22:
        return e0(t, e, a)
      case 24:
        return (
          $a(e),
          (n = It(kt)),
          t === null
            ? ((i = Ur()),
              i === null &&
                ((i = xt),
                (r = zr()),
                (i.pooledCache = r),
                r.refCount++,
                r !== null && (i.pooledCacheLanes |= a),
                (i = r)),
              (e.memoizedState = { parent: n, cache: i }),
              Lr(e),
              ya(e, kt, i))
            : ((t.lanes & a) !== 0 && (Hr(t, e), Al(e, null, null, a), Ml()),
              (i = t.memoizedState),
              (r = e.memoizedState),
              i.parent !== n
                ? ((i = { parent: n, cache: n }),
                  (e.memoizedState = i),
                  e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i),
                  ya(e, kt, n))
                : ((n = r.cache), ya(e, kt, n), n !== i.cache && wr(e, [kt], a, !0))),
          $t(t, e, e.pendingProps.children, a),
          e.child
        )
      case 29:
        throw e.pendingProps
    }
    throw Error(o(156, e.tag))
  }
  function na(t) {
    t.flags |= 4
  }
  function s0(t, e) {
    if (e.type !== 'stylesheet' || (e.state.loading & 4) !== 0) t.flags &= -16777217
    else if (((t.flags |= 16777216), !vd(e))) {
      if (
        ((e = Ne.current),
        e !== null &&
          ((gt & 4194048) === gt
            ? qe !== null
            : ((gt & 62914560) !== gt && (gt & 536870912) === 0) || e !== qe))
      )
        throw ((Tl = Br), Ks)
      t.flags |= 8192
    }
  }
  function Ii(t, e) {
    ;(e !== null && (t.flags |= 4),
      t.flags & 16384 && ((e = t.tag !== 22 ? Yc() : 536870912), (t.lanes |= e), (Hn |= e)))
  }
  function Ol(t, e) {
    if (!vt)
      switch (t.tailMode) {
        case 'hidden':
          e = t.tail
          for (var a = null; e !== null; ) (e.alternate !== null && (a = e), (e = e.sibling))
          a === null ? (t.tail = null) : (a.sibling = null)
          break
        case 'collapsed':
          a = t.tail
          for (var n = null; a !== null; ) (a.alternate !== null && (n = a), (a = a.sibling))
          n === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (n.sibling = null)
      }
  }
  function zt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      a = 0,
      n = 0
    if (e)
      for (var i = t.child; i !== null; )
        ((a |= i.lanes | i.childLanes),
          (n |= i.subtreeFlags & 65011712),
          (n |= i.flags & 65011712),
          (i.return = t),
          (i = i.sibling))
    else
      for (i = t.child; i !== null; )
        ((a |= i.lanes | i.childLanes),
          (n |= i.subtreeFlags),
          (n |= i.flags),
          (i.return = t),
          (i = i.sibling))
    return ((t.subtreeFlags |= n), (t.childLanes = a), e)
  }
  function Rg(t, e, a) {
    var n = e.pendingProps
    switch ((xr(e), e.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (zt(e), null)
      case 1:
        return (zt(e), null)
      case 3:
        return (
          (a = e.stateNode),
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          Ie(kt),
          he(),
          a.pendingContext && ((a.context = a.pendingContext), (a.pendingContext = null)),
          (t === null || t.child === null) &&
            (dl(e)
              ? na(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Ys())),
          zt(e),
          null
        )
      case 26:
        return (
          (a = e.memoizedState),
          t === null
            ? (na(e), a !== null ? (zt(e), s0(e, a)) : (zt(e), (e.flags &= -16777217)))
            : a
              ? a !== t.memoizedState
                ? (na(e), zt(e), s0(e, a))
                : (zt(e), (e.flags &= -16777217))
              : (t.memoizedProps !== n && na(e), zt(e), (e.flags &= -16777217)),
          null
        )
      case 27:
        ;(ue(e), (a = at.current))
        var i = e.type
        if (t !== null && e.stateNode != null) t.memoizedProps !== n && na(e)
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(o(166))
            return (zt(e), null)
          }
          ;((t = F.current), dl(e) ? js(e) : ((t = sd(i, n, a)), (e.stateNode = t), na(e)))
        }
        return (zt(e), null)
      case 5:
        if ((ue(e), (a = e.type), t !== null && e.stateNode != null)) t.memoizedProps !== n && na(e)
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(o(166))
            return (zt(e), null)
          }
          if (((t = F.current), dl(e))) js(e)
          else {
            switch (((i = du(at.current)), t)) {
              case 1:
                t = i.createElementNS('http://www.w3.org/2000/svg', a)
                break
              case 2:
                t = i.createElementNS('http://www.w3.org/1998/Math/MathML', a)
                break
              default:
                switch (a) {
                  case 'svg':
                    t = i.createElementNS('http://www.w3.org/2000/svg', a)
                    break
                  case 'math':
                    t = i.createElementNS('http://www.w3.org/1998/Math/MathML', a)
                    break
                  case 'script':
                    ;((t = i.createElement('div')),
                      (t.innerHTML = '<script><\/script>'),
                      (t = t.removeChild(t.firstChild)))
                    break
                  case 'select':
                    ;((t =
                      typeof n.is == 'string'
                        ? i.createElement('select', { is: n.is })
                        : i.createElement('select')),
                      n.multiple ? (t.multiple = !0) : n.size && (t.size = n.size))
                    break
                  default:
                    t =
                      typeof n.is == 'string'
                        ? i.createElement(a, { is: n.is })
                        : i.createElement(a)
                }
            }
            ;((t[Pt] = e), (t[re] = n))
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6) t.appendChild(i.stateNode)
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                ;((i.child.return = i), (i = i.child))
                continue
              }
              if (i === e) break t
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e) break t
                i = i.return
              }
              ;((i.sibling.return = i.return), (i = i.sibling))
            }
            e.stateNode = t
            t: switch ((Wt(t, a, n), a)) {
              case 'button':
              case 'input':
              case 'select':
              case 'textarea':
                t = !!n.autoFocus
                break t
              case 'img':
                t = !0
                break t
              default:
                t = !1
            }
            t && na(e)
          }
        }
        return (zt(e), (e.flags &= -16777217), null)
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && na(e)
        else {
          if (typeof n != 'string' && e.stateNode === null) throw Error(o(166))
          if (((t = at.current), dl(e))) {
            if (((t = e.stateNode), (a = e.memoizedProps), (n = null), (i = ne), i !== null))
              switch (i.tag) {
                case 27:
                case 5:
                  n = i.memoizedProps
              }
            ;((t[Pt] = e),
              (t = !!(
                t.nodeValue === a ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                nd(t.nodeValue, a)
              )),
              t || Za(e))
          } else ((t = du(t).createTextNode(n)), (t[Pt] = e), (e.stateNode = t))
        }
        return (zt(e), null)
      case 13:
        if (
          ((n = e.memoizedState),
          t === null || (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((i = dl(e)), n !== null && n.dehydrated !== null)) {
            if (t === null) {
              if (!i) throw Error(o(318))
              if (((i = e.memoizedState), (i = i !== null ? i.dehydrated : null), !i))
                throw Error(o(317))
              i[Pt] = e
            } else (ml(), (e.flags & 128) === 0 && (e.memoizedState = null), (e.flags |= 4))
            ;(zt(e), (i = !1))
          } else
            ((i = Ys()),
              t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i),
              (i = !0))
          if (!i) return e.flags & 256 ? (ea(e), e) : (ea(e), null)
        }
        if ((ea(e), (e.flags & 128) !== 0)) return ((e.lanes = a), e)
        if (((a = n !== null), (t = t !== null && t.memoizedState !== null), a)) {
          ;((n = e.child),
            (i = null),
            n.alternate !== null &&
              n.alternate.memoizedState !== null &&
              n.alternate.memoizedState.cachePool !== null &&
              (i = n.alternate.memoizedState.cachePool.pool))
          var r = null
          ;(n.memoizedState !== null &&
            n.memoizedState.cachePool !== null &&
            (r = n.memoizedState.cachePool.pool),
            r !== i && (n.flags |= 2048))
        }
        return (a !== t && a && (e.child.flags |= 8192), Ii(e, e.updateQueue), zt(e), null)
      case 4:
        return (he(), t === null && Yo(e.stateNode.containerInfo), zt(e), null)
      case 10:
        return (Ie(e.type), zt(e), null)
      case 19:
        if ((V(Xt), (i = e.memoizedState), i === null)) return (zt(e), null)
        if (((n = (e.flags & 128) !== 0), (r = i.rendering), r === null))
          if (n) Ol(i, !1)
          else {
            if (Bt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null; ) {
                if (((r = Ji(t)), r !== null)) {
                  for (
                    e.flags |= 128,
                      Ol(i, !1),
                      t = r.updateQueue,
                      e.updateQueue = t,
                      Ii(e, t),
                      e.subtreeFlags = 0,
                      t = a,
                      a = e.child;
                    a !== null;

                  )
                    (Ls(a, t), (a = a.sibling))
                  return (X(Xt, (Xt.current & 1) | 2), e.child)
                }
                t = t.sibling
              }
            i.tail !== null &&
              He() > au &&
              ((e.flags |= 128), (n = !0), Ol(i, !1), (e.lanes = 4194304))
          }
        else {
          if (!n)
            if (((t = Ji(r)), t !== null)) {
              if (
                ((e.flags |= 128),
                (n = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Ii(e, t),
                Ol(i, !0),
                i.tail === null && i.tailMode === 'hidden' && !r.alternate && !vt)
              )
                return (zt(e), null)
            } else
              2 * He() - i.renderingStartTime > au &&
                a !== 536870912 &&
                ((e.flags |= 128), (n = !0), Ol(i, !1), (e.lanes = 4194304))
          i.isBackwards
            ? ((r.sibling = e.child), (e.child = r))
            : ((t = i.last), t !== null ? (t.sibling = r) : (e.child = r), (i.last = r))
        }
        return i.tail !== null
          ? ((e = i.tail),
            (i.rendering = e),
            (i.tail = e.sibling),
            (i.renderingStartTime = He()),
            (e.sibling = null),
            (t = Xt.current),
            X(Xt, n ? (t & 1) | 2 : t & 1),
            e)
          : (zt(e), null)
      case 22:
      case 23:
        return (
          ea(e),
          kr(),
          (n = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== n && (e.flags |= 8192)
            : n && (e.flags |= 8192),
          n
            ? (a & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (zt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : zt(e),
          (a = e.updateQueue),
          a !== null && Ii(e, a.retryQueue),
          (a = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          (n = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (n = e.memoizedState.cachePool.pool),
          n !== a && (e.flags |= 2048),
          t !== null && V(Fa),
          null
        )
      case 24:
        return (
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          e.memoizedState.cache !== a && (e.flags |= 2048),
          Ie(kt),
          zt(e),
          null
        )
      case 25:
        return null
      case 30:
        return null
    }
    throw Error(o(156, e.tag))
  }
  function xg(t, e) {
    switch ((xr(e), e.tag)) {
      case 1:
        return ((t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null)
      case 3:
        return (
          Ie(kt),
          he(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0 ? ((e.flags = (t & -65537) | 128), e) : null
        )
      case 26:
      case 27:
      case 5:
        return (ue(e), null)
      case 13:
        if ((ea(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)) {
          if (e.alternate === null) throw Error(o(340))
          ml()
        }
        return ((t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null)
      case 19:
        return (V(Xt), null)
      case 4:
        return (he(), null)
      case 10:
        return (Ie(e.type), null)
      case 22:
      case 23:
        return (
          ea(e),
          kr(),
          t !== null && V(Fa),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        )
      case 24:
        return (Ie(kt), null)
      case 25:
        return null
      default:
        return null
    }
  }
  function f0(t, e) {
    switch ((xr(e), e.tag)) {
      case 3:
        ;(Ie(kt), he())
        break
      case 26:
      case 27:
      case 5:
        ue(e)
        break
      case 4:
        he()
        break
      case 13:
        ea(e)
        break
      case 19:
        V(Xt)
        break
      case 10:
        Ie(e.type)
        break
      case 22:
      case 23:
        ;(ea(e), kr(), t !== null && V(Fa))
        break
      case 24:
        Ie(kt)
    }
  }
  function Cl(t, e) {
    try {
      var a = e.updateQueue,
        n = a !== null ? a.lastEffect : null
      if (n !== null) {
        var i = n.next
        a = i
        do {
          if ((a.tag & t) === t) {
            n = void 0
            var r = a.create,
              f = a.inst
            ;((n = r()), (f.destroy = n))
          }
          a = a.next
        } while (a !== i)
      }
    } catch (m) {
      _t(e, e.return, m)
    }
  }
  function Sa(t, e, a) {
    try {
      var n = e.updateQueue,
        i = n !== null ? n.lastEffect : null
      if (i !== null) {
        var r = i.next
        n = r
        do {
          if ((n.tag & t) === t) {
            var f = n.inst,
              m = f.destroy
            if (m !== void 0) {
              ;((f.destroy = void 0), (i = e))
              var b = a,
                G = m
              try {
                G()
              } catch (L) {
                _t(i, b, L)
              }
            }
          }
          n = n.next
        } while (n !== r)
      }
    } catch (L) {
      _t(e, e.return, L)
    }
  }
  function d0(t) {
    var e = t.updateQueue
    if (e !== null) {
      var a = t.stateNode
      try {
        Ps(e, a)
      } catch (n) {
        _t(t, t.return, n)
      }
    }
  }
  function m0(t, e, a) {
    ;((a.props = Pa(t.type, t.memoizedProps)), (a.state = t.memoizedState))
    try {
      a.componentWillUnmount()
    } catch (n) {
      _t(t, e, n)
    }
  }
  function Nl(t, e) {
    try {
      var a = t.ref
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode
            break
          case 30:
            n = t.stateNode
            break
          default:
            n = t.stateNode
        }
        typeof a == 'function' ? (t.refCleanup = a(n)) : (a.current = n)
      }
    } catch (i) {
      _t(t, e, i)
    }
  }
  function Ye(t, e) {
    var a = t.ref,
      n = t.refCleanup
    if (a !== null)
      if (typeof n == 'function')
        try {
          n()
        } catch (i) {
          _t(t, e, i)
        } finally {
          ;((t.refCleanup = null), (t = t.alternate), t != null && (t.refCleanup = null))
        }
      else if (typeof a == 'function')
        try {
          a(null)
        } catch (i) {
          _t(t, e, i)
        }
      else a.current = null
  }
  function h0(t) {
    var e = t.type,
      a = t.memoizedProps,
      n = t.stateNode
    try {
      t: switch (e) {
        case 'button':
        case 'input':
        case 'select':
        case 'textarea':
          a.autoFocus && n.focus()
          break t
        case 'img':
          a.src ? (n.src = a.src) : a.srcSet && (n.srcset = a.srcSet)
      }
    } catch (i) {
      _t(t, t.return, i)
    }
  }
  function po(t, e, a) {
    try {
      var n = t.stateNode
      ;($g(n, t.type, a, e), (n[re] = e))
    } catch (i) {
      _t(t, t.return, i)
    }
  }
  function g0(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || (t.tag === 27 && Na(t.type)) || t.tag === 4
  }
  function vo(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || g0(t.return)) return null
        t = t.return
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if ((t.tag === 27 && Na(t.type)) || t.flags & 2 || t.child === null || t.tag === 4)
          continue t
        ;((t.child.return = t), (t = t.child))
      }
      if (!(t.flags & 2)) return t.stateNode
    }
  }
  function To(t, e, a) {
    var n = t.tag
    if (n === 5 || n === 6)
      ((t = t.stateNode),
        e
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === 'HTML'
                ? a.ownerDocument.body
                : a
            ).insertBefore(t, e)
          : ((e = a.nodeType === 9 ? a.body : a.nodeName === 'HTML' ? a.ownerDocument.body : a),
            e.appendChild(t),
            (a = a._reactRootContainer),
            a != null || e.onclick !== null || (e.onclick = fu)))
    else if (
      n !== 4 &&
      (n === 27 && Na(t.type) && ((a = t.stateNode), (e = null)), (t = t.child), t !== null)
    )
      for (To(t, e, a), t = t.sibling; t !== null; ) (To(t, e, a), (t = t.sibling))
  }
  function tu(t, e, a) {
    var n = t.tag
    if (n === 5 || n === 6) ((t = t.stateNode), e ? a.insertBefore(t, e) : a.appendChild(t))
    else if (n !== 4 && (n === 27 && Na(t.type) && (a = t.stateNode), (t = t.child), t !== null))
      for (tu(t, e, a), t = t.sibling; t !== null; ) (tu(t, e, a), (t = t.sibling))
  }
  function y0(t) {
    var e = t.stateNode,
      a = t.memoizedProps
    try {
      for (var n = t.type, i = e.attributes; i.length; ) e.removeAttributeNode(i[0])
      ;(Wt(e, n, a), (e[Pt] = t), (e[re] = a))
    } catch (r) {
      _t(t, t.return, r)
    }
  }
  var la = !1,
    Ht = !1,
    bo = !1,
    p0 = typeof WeakSet == 'function' ? WeakSet : Set,
    Zt = null
  function Og(t, e) {
    if (((t = t.containerInfo), (Vo = vu), (t = Rs(t)), pr(t))) {
      if ('selectionStart' in t) var a = { start: t.selectionStart, end: t.selectionEnd }
      else
        t: {
          a = ((a = t.ownerDocument) && a.defaultView) || window
          var n = a.getSelection && a.getSelection()
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode
            var i = n.anchorOffset,
              r = n.focusNode
            n = n.focusOffset
            try {
              ;(a.nodeType, r.nodeType)
            } catch {
              a = null
              break t
            }
            var f = 0,
              m = -1,
              b = -1,
              G = 0,
              L = 0,
              Y = t,
              x = null
            e: for (;;) {
              for (
                var O;
                Y !== a || (i !== 0 && Y.nodeType !== 3) || (m = f + i),
                  Y !== r || (n !== 0 && Y.nodeType !== 3) || (b = f + n),
                  Y.nodeType === 3 && (f += Y.nodeValue.length),
                  (O = Y.firstChild) !== null;

              )
                ((x = Y), (Y = O))
              for (;;) {
                if (Y === t) break e
                if (
                  (x === a && ++G === i && (m = f),
                  x === r && ++L === n && (b = f),
                  (O = Y.nextSibling) !== null)
                )
                  break
                ;((Y = x), (x = Y.parentNode))
              }
              Y = O
            }
            a = m === -1 || b === -1 ? null : { start: m, end: b }
          } else a = null
        }
      a = a || { start: 0, end: 0 }
    } else a = null
    for (Qo = { focusedElem: t, selectionRange: a }, vu = !1, Zt = e; Zt !== null; )
      if (((e = Zt), (t = e.child), (e.subtreeFlags & 1024) !== 0 && t !== null))
        ((t.return = e), (Zt = t))
      else
        for (; Zt !== null; ) {
          switch (((e = Zt), (r = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              break
            case 11:
            case 15:
              break
            case 1:
              if ((t & 1024) !== 0 && r !== null) {
                ;((t = void 0),
                  (a = e),
                  (i = r.memoizedProps),
                  (r = r.memoizedState),
                  (n = a.stateNode))
                try {
                  var it = Pa(a.type, i, a.elementType === a.type)
                  ;((t = n.getSnapshotBeforeUpdate(it, r)),
                    (n.__reactInternalSnapshotBeforeUpdate = t))
                } catch (nt) {
                  _t(a, a.return, nt)
                }
              }
              break
            case 3:
              if ((t & 1024) !== 0) {
                if (((t = e.stateNode.containerInfo), (a = t.nodeType), a === 9)) Jo(t)
                else if (a === 1)
                  switch (t.nodeName) {
                    case 'HEAD':
                    case 'HTML':
                    case 'BODY':
                      Jo(t)
                      break
                    default:
                      t.textContent = ''
                  }
              }
              break
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break
            default:
              if ((t & 1024) !== 0) throw Error(o(163))
          }
          if (((t = e.sibling), t !== null)) {
            ;((t.return = e.return), (Zt = t))
            break
          }
          Zt = e.return
        }
  }
  function v0(t, e, a) {
    var n = a.flags
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ;(Ea(t, a), n & 4 && Cl(5, a))
        break
      case 1:
        if ((Ea(t, a), n & 4))
          if (((t = a.stateNode), e === null))
            try {
              t.componentDidMount()
            } catch (f) {
              _t(a, a.return, f)
            }
          else {
            var i = Pa(a.type, e.memoizedProps)
            e = e.memoizedState
            try {
              t.componentDidUpdate(i, e, t.__reactInternalSnapshotBeforeUpdate)
            } catch (f) {
              _t(a, a.return, f)
            }
          }
        ;(n & 64 && d0(a), n & 512 && Nl(a, a.return))
        break
      case 3:
        if ((Ea(t, a), n & 64 && ((t = a.updateQueue), t !== null))) {
          if (((e = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                e = a.child.stateNode
                break
              case 1:
                e = a.child.stateNode
            }
          try {
            Ps(t, e)
          } catch (f) {
            _t(a, a.return, f)
          }
        }
        break
      case 27:
        e === null && n & 4 && y0(a)
      case 26:
      case 5:
        ;(Ea(t, a), e === null && n & 4 && h0(a), n & 512 && Nl(a, a.return))
        break
      case 12:
        Ea(t, a)
        break
      case 13:
        ;(Ea(t, a),
          n & 4 && M0(t, a),
          n & 64 &&
            ((t = a.memoizedState),
            t !== null && ((t = t.dehydrated), t !== null && ((a = Hg.bind(null, a)), ay(t, a)))))
        break
      case 22:
        if (((n = a.memoizedState !== null || la), !n)) {
          ;((e = (e !== null && e.memoizedState !== null) || Ht), (i = la))
          var r = Ht
          ;((la = n),
            (Ht = e) && !r ? _a(t, a, (a.subtreeFlags & 8772) !== 0) : Ea(t, a),
            (la = i),
            (Ht = r))
        }
        break
      case 30:
        break
      default:
        Ea(t, a)
    }
  }
  function T0(t) {
    var e = t.alternate
    ;(e !== null && ((t.alternate = null), T0(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Pu(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null))
  }
  var Nt = null,
    se = !1
  function ia(t, e, a) {
    for (a = a.child; a !== null; ) (b0(t, e, a), (a = a.sibling))
  }
  function b0(t, e, a) {
    if (ge && typeof ge.onCommitFiberUnmount == 'function')
      try {
        ge.onCommitFiberUnmount(Pn, a)
      } catch {}
    switch (a.tag) {
      case 26:
        ;(Ht || Ye(a, e),
          ia(t, e, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)))
        break
      case 27:
        Ht || Ye(a, e)
        var n = Nt,
          i = se
        ;(Na(a.type) && ((Nt = a.stateNode), (se = !1)),
          ia(t, e, a),
          ql(a.stateNode),
          (Nt = n),
          (se = i))
        break
      case 5:
        Ht || Ye(a, e)
      case 6:
        if (((n = Nt), (i = se), (Nt = null), ia(t, e, a), (Nt = n), (se = i), Nt !== null))
          if (se)
            try {
              ;(Nt.nodeType === 9
                ? Nt.body
                : Nt.nodeName === 'HTML'
                  ? Nt.ownerDocument.body
                  : Nt
              ).removeChild(a.stateNode)
            } catch (r) {
              _t(a, e, r)
            }
          else
            try {
              Nt.removeChild(a.stateNode)
            } catch (r) {
              _t(a, e, r)
            }
        break
      case 18:
        Nt !== null &&
          (se
            ? ((t = Nt),
              od(
                t.nodeType === 9 ? t.body : t.nodeName === 'HTML' ? t.ownerDocument.body : t,
                a.stateNode
              ),
              Jl(t))
            : od(Nt, a.stateNode))
        break
      case 4:
        ;((n = Nt),
          (i = se),
          (Nt = a.stateNode.containerInfo),
          (se = !0),
          ia(t, e, a),
          (Nt = n),
          (se = i))
        break
      case 0:
      case 11:
      case 14:
      case 15:
        ;(Ht || Sa(2, a, e), Ht || Sa(4, a, e), ia(t, e, a))
        break
      case 1:
        ;(Ht ||
          (Ye(a, e), (n = a.stateNode), typeof n.componentWillUnmount == 'function' && m0(a, e, n)),
          ia(t, e, a))
        break
      case 21:
        ia(t, e, a)
        break
      case 22:
        ;((Ht = (n = Ht) || a.memoizedState !== null), ia(t, e, a), (Ht = n))
        break
      default:
        ia(t, e, a)
    }
  }
  function M0(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null && ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Jl(t)
      } catch (a) {
        _t(e, e.return, a)
      }
  }
  function Cg(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var e = t.stateNode
        return (e === null && (e = t.stateNode = new p0()), e)
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new p0()),
          e
        )
      default:
        throw Error(o(435, t.tag))
    }
  }
  function Mo(t, e) {
    var a = Cg(t)
    e.forEach(function (n) {
      var i = jg.bind(null, t, n)
      a.has(n) || (a.add(n), n.then(i, i))
    })
  }
  function Te(t, e) {
    var a = e.deletions
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n],
          r = t,
          f = e,
          m = f
        t: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (Na(m.type)) {
                ;((Nt = m.stateNode), (se = !1))
                break t
              }
              break
            case 5:
              ;((Nt = m.stateNode), (se = !1))
              break t
            case 3:
            case 4:
              ;((Nt = m.stateNode.containerInfo), (se = !0))
              break t
          }
          m = m.return
        }
        if (Nt === null) throw Error(o(160))
        ;(b0(r, f, i),
          (Nt = null),
          (se = !1),
          (r = i.alternate),
          r !== null && (r.return = null),
          (i.return = null))
      }
    if (e.subtreeFlags & 13878) for (e = e.child; e !== null; ) (A0(e, t), (e = e.sibling))
  }
  var Ue = null
  function A0(t, e) {
    var a = t.alternate,
      n = t.flags
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ;(Te(e, t), be(t), n & 4 && (Sa(3, t, t.return), Cl(3, t), Sa(5, t, t.return)))
        break
      case 1:
        ;(Te(e, t),
          be(t),
          n & 512 && (Ht || a === null || Ye(a, a.return)),
          n & 64 &&
            la &&
            ((t = t.updateQueue),
            t !== null &&
              ((n = t.callbacks),
              n !== null &&
                ((a = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = a === null ? n : a.concat(n))))))
        break
      case 26:
        var i = Ue
        if ((Te(e, t), be(t), n & 512 && (Ht || a === null || Ye(a, a.return)), n & 4)) {
          var r = a !== null ? a.memoizedState : null
          if (((n = t.memoizedState), a === null))
            if (n === null)
              if (t.stateNode === null) {
                t: {
                  ;((n = t.type), (a = t.memoizedProps), (i = i.ownerDocument || i))
                  e: switch (n) {
                    case 'title':
                      ;((r = i.getElementsByTagName('title')[0]),
                        (!r ||
                          r[el] ||
                          r[Pt] ||
                          r.namespaceURI === 'http://www.w3.org/2000/svg' ||
                          r.hasAttribute('itemprop')) &&
                          ((r = i.createElement(n)),
                          i.head.insertBefore(r, i.querySelector('head > title'))),
                        Wt(r, n, a),
                        (r[Pt] = t),
                        Qt(r),
                        (n = r))
                      break t
                    case 'link':
                      var f = yd('link', 'href', i).get(n + (a.href || ''))
                      if (f) {
                        for (var m = 0; m < f.length; m++)
                          if (
                            ((r = f[m]),
                            r.getAttribute('href') ===
                              (a.href == null || a.href === '' ? null : a.href) &&
                              r.getAttribute('rel') === (a.rel == null ? null : a.rel) &&
                              r.getAttribute('title') === (a.title == null ? null : a.title) &&
                              r.getAttribute('crossorigin') ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            f.splice(m, 1)
                            break e
                          }
                      }
                      ;((r = i.createElement(n)), Wt(r, n, a), i.head.appendChild(r))
                      break
                    case 'meta':
                      if ((f = yd('meta', 'content', i).get(n + (a.content || '')))) {
                        for (m = 0; m < f.length; m++)
                          if (
                            ((r = f[m]),
                            r.getAttribute('content') ===
                              (a.content == null ? null : '' + a.content) &&
                              r.getAttribute('name') === (a.name == null ? null : a.name) &&
                              r.getAttribute('property') ===
                                (a.property == null ? null : a.property) &&
                              r.getAttribute('http-equiv') ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              r.getAttribute('charset') === (a.charSet == null ? null : a.charSet))
                          ) {
                            f.splice(m, 1)
                            break e
                          }
                      }
                      ;((r = i.createElement(n)), Wt(r, n, a), i.head.appendChild(r))
                      break
                    default:
                      throw Error(o(468, n))
                  }
                  ;((r[Pt] = t), Qt(r), (n = r))
                }
                t.stateNode = n
              } else pd(i, t.type, t.stateNode)
            else t.stateNode = gd(i, n, t.memoizedProps)
          else
            r !== n
              ? (r === null
                  ? a.stateNode !== null && ((a = a.stateNode), a.parentNode.removeChild(a))
                  : r.count--,
                n === null ? pd(i, t.type, t.stateNode) : gd(i, n, t.memoizedProps))
              : n === null && t.stateNode !== null && po(t, t.memoizedProps, a.memoizedProps)
        }
        break
      case 27:
        ;(Te(e, t),
          be(t),
          n & 512 && (Ht || a === null || Ye(a, a.return)),
          a !== null && n & 4 && po(t, t.memoizedProps, a.memoizedProps))
        break
      case 5:
        if ((Te(e, t), be(t), n & 512 && (Ht || a === null || Ye(a, a.return)), t.flags & 32)) {
          i = t.stateNode
          try {
            yn(i, '')
          } catch (O) {
            _t(t, t.return, O)
          }
        }
        ;(n & 4 &&
          t.stateNode != null &&
          ((i = t.memoizedProps), po(t, i, a !== null ? a.memoizedProps : i)),
          n & 1024 && (bo = !0))
        break
      case 6:
        if ((Te(e, t), be(t), n & 4)) {
          if (t.stateNode === null) throw Error(o(162))
          ;((n = t.memoizedProps), (a = t.stateNode))
          try {
            a.nodeValue = n
          } catch (O) {
            _t(t, t.return, O)
          }
        }
        break
      case 3:
        if (
          ((gu = null),
          (i = Ue),
          (Ue = mu(e.containerInfo)),
          Te(e, t),
          (Ue = i),
          be(t),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Jl(e.containerInfo)
          } catch (O) {
            _t(t, t.return, O)
          }
        bo && ((bo = !1), S0(t))
        break
      case 4:
        ;((n = Ue), (Ue = mu(t.stateNode.containerInfo)), Te(e, t), be(t), (Ue = n))
        break
      case 12:
        ;(Te(e, t), be(t))
        break
      case 13:
        ;(Te(e, t),
          be(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) != (a !== null && a.memoizedState !== null) &&
            (Ro = He()),
          n & 4 && ((n = t.updateQueue), n !== null && ((t.updateQueue = null), Mo(t, n))))
        break
      case 22:
        i = t.memoizedState !== null
        var b = a !== null && a.memoizedState !== null,
          G = la,
          L = Ht
        if (((la = G || i), (Ht = L || b), Te(e, t), (Ht = L), (la = G), be(t), n & 8192))
          t: for (
            e = t.stateNode,
              e._visibility = i ? e._visibility & -2 : e._visibility | 1,
              i && (a === null || b || la || Ht || Ia(t)),
              a = null,
              e = t;
            ;

          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (a === null) {
                b = a = e
                try {
                  if (((r = b.stateNode), i))
                    ((f = r.style),
                      typeof f.setProperty == 'function'
                        ? f.setProperty('display', 'none', 'important')
                        : (f.display = 'none'))
                  else {
                    m = b.stateNode
                    var Y = b.memoizedProps.style,
                      x = Y != null && Y.hasOwnProperty('display') ? Y.display : null
                    m.style.display = x == null || typeof x == 'boolean' ? '' : ('' + x).trim()
                  }
                } catch (O) {
                  _t(b, b.return, O)
                }
              }
            } else if (e.tag === 6) {
              if (a === null) {
                b = e
                try {
                  b.stateNode.nodeValue = i ? '' : b.memoizedProps
                } catch (O) {
                  _t(b, b.return, O)
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) || e.memoizedState === null || e === t) &&
              e.child !== null
            ) {
              ;((e.child.return = e), (e = e.child))
              continue
            }
            if (e === t) break t
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t
              ;(a === e && (a = null), (e = e.return))
            }
            ;(a === e && (a = null), (e.sibling.return = e.return), (e = e.sibling))
          }
        n & 4 &&
          ((n = t.updateQueue),
          n !== null && ((a = n.retryQueue), a !== null && ((n.retryQueue = null), Mo(t, a))))
        break
      case 19:
        ;(Te(e, t),
          be(t),
          n & 4 && ((n = t.updateQueue), n !== null && ((t.updateQueue = null), Mo(t, n))))
        break
      case 30:
        break
      case 21:
        break
      default:
        ;(Te(e, t), be(t))
    }
  }
  function be(t) {
    var e = t.flags
    if (e & 2) {
      try {
        for (var a, n = t.return; n !== null; ) {
          if (g0(n)) {
            a = n
            break
          }
          n = n.return
        }
        if (a == null) throw Error(o(160))
        switch (a.tag) {
          case 27:
            var i = a.stateNode,
              r = vo(t)
            tu(t, r, i)
            break
          case 5:
            var f = a.stateNode
            a.flags & 32 && (yn(f, ''), (a.flags &= -33))
            var m = vo(t)
            tu(t, m, f)
            break
          case 3:
          case 4:
            var b = a.stateNode.containerInfo,
              G = vo(t)
            To(t, G, b)
            break
          default:
            throw Error(o(161))
        }
      } catch (L) {
        _t(t, t.return, L)
      }
      t.flags &= -3
    }
    e & 4096 && (t.flags &= -4097)
  }
  function S0(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t
        ;(S0(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), (t = t.sibling))
      }
  }
  function Ea(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; ) (v0(t, e.alternate, e), (e = e.sibling))
  }
  function Ia(t) {
    for (t = t.child; t !== null; ) {
      var e = t
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ;(Sa(4, e, e.return), Ia(e))
          break
        case 1:
          Ye(e, e.return)
          var a = e.stateNode
          ;(typeof a.componentWillUnmount == 'function' && m0(e, e.return, a), Ia(e))
          break
        case 27:
          ql(e.stateNode)
        case 26:
        case 5:
          ;(Ye(e, e.return), Ia(e))
          break
        case 22:
          e.memoizedState === null && Ia(e)
          break
        case 30:
          Ia(e)
          break
        default:
          Ia(e)
      }
      t = t.sibling
    }
  }
  function _a(t, e, a) {
    for (a = a && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var n = e.alternate,
        i = t,
        r = e,
        f = r.flags
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          ;(_a(i, r, a), Cl(4, r))
          break
        case 1:
          if ((_a(i, r, a), (n = r), (i = n.stateNode), typeof i.componentDidMount == 'function'))
            try {
              i.componentDidMount()
            } catch (G) {
              _t(n, n.return, G)
            }
          if (((n = r), (i = n.updateQueue), i !== null)) {
            var m = n.stateNode
            try {
              var b = i.shared.hiddenCallbacks
              if (b !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < b.length; i++) Ws(b[i], m)
            } catch (G) {
              _t(n, n.return, G)
            }
          }
          ;(a && f & 64 && d0(r), Nl(r, r.return))
          break
        case 27:
          y0(r)
        case 26:
        case 5:
          ;(_a(i, r, a), a && n === null && f & 4 && h0(r), Nl(r, r.return))
          break
        case 12:
          _a(i, r, a)
          break
        case 13:
          ;(_a(i, r, a), a && f & 4 && M0(i, r))
          break
        case 22:
          ;(r.memoizedState === null && _a(i, r, a), Nl(r, r.return))
          break
        case 30:
          break
        default:
          _a(i, r, a)
      }
      e = e.sibling
    }
  }
  function Ao(t, e) {
    var a = null
    ;(t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (a = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== a && (t != null && t.refCount++, a != null && yl(a)))
  }
  function So(t, e) {
    ;((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && yl(t)))
  }
  function ke(t, e, a, n) {
    if (e.subtreeFlags & 10256) for (e = e.child; e !== null; ) (E0(t, e, a, n), (e = e.sibling))
  }
  function E0(t, e, a, n) {
    var i = e.flags
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ;(ke(t, e, a, n), i & 2048 && Cl(9, e))
        break
      case 1:
        ke(t, e, a, n)
        break
      case 3:
        ;(ke(t, e, a, n),
          i & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && yl(t))))
        break
      case 12:
        if (i & 2048) {
          ;(ke(t, e, a, n), (t = e.stateNode))
          try {
            var r = e.memoizedProps,
              f = r.id,
              m = r.onPostCommit
            typeof m == 'function' &&
              m(f, e.alternate === null ? 'mount' : 'update', t.passiveEffectDuration, -0)
          } catch (b) {
            _t(e, e.return, b)
          }
        } else ke(t, e, a, n)
        break
      case 13:
        ke(t, e, a, n)
        break
      case 23:
        break
      case 22:
        ;((r = e.stateNode),
          (f = e.alternate),
          e.memoizedState !== null
            ? r._visibility & 2
              ? ke(t, e, a, n)
              : wl(t, e)
            : r._visibility & 2
              ? ke(t, e, a, n)
              : ((r._visibility |= 2), Un(t, e, a, n, (e.subtreeFlags & 10256) !== 0)),
          i & 2048 && Ao(f, e))
        break
      case 24:
        ;(ke(t, e, a, n), i & 2048 && So(e.alternate, e))
        break
      default:
        ke(t, e, a, n)
    }
  }
  function Un(t, e, a, n, i) {
    for (i = i && (e.subtreeFlags & 10256) !== 0, e = e.child; e !== null; ) {
      var r = t,
        f = e,
        m = a,
        b = n,
        G = f.flags
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          ;(Un(r, f, m, b, i), Cl(8, f))
          break
        case 23:
          break
        case 22:
          var L = f.stateNode
          ;(f.memoizedState !== null
            ? L._visibility & 2
              ? Un(r, f, m, b, i)
              : wl(r, f)
            : ((L._visibility |= 2), Un(r, f, m, b, i)),
            i && G & 2048 && Ao(f.alternate, f))
          break
        case 24:
          ;(Un(r, f, m, b, i), i && G & 2048 && So(f.alternate, f))
          break
        default:
          Un(r, f, m, b, i)
      }
      e = e.sibling
    }
  }
  function wl(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var a = t,
          n = e,
          i = n.flags
        switch (n.tag) {
          case 22:
            ;(wl(a, n), i & 2048 && Ao(n.alternate, n))
            break
          case 24:
            ;(wl(a, n), i & 2048 && So(n.alternate, n))
            break
          default:
            wl(a, n)
        }
        e = e.sibling
      }
  }
  var zl = 8192
  function Bn(t) {
    if (t.subtreeFlags & zl) for (t = t.child; t !== null; ) (_0(t), (t = t.sibling))
  }
  function _0(t) {
    switch (t.tag) {
      case 26:
        ;(Bn(t),
          t.flags & zl && t.memoizedState !== null && gy(Ue, t.memoizedState, t.memoizedProps))
        break
      case 5:
        Bn(t)
        break
      case 3:
      case 4:
        var e = Ue
        ;((Ue = mu(t.stateNode.containerInfo)), Bn(t), (Ue = e))
        break
      case 22:
        t.memoizedState === null &&
          ((e = t.alternate),
          e !== null && e.memoizedState !== null
            ? ((e = zl), (zl = 16777216), Bn(t), (zl = e))
            : Bn(t))
        break
      default:
        Bn(t)
    }
  }
  function G0(t) {
    var e = t.alternate
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null
      do ((e = t.sibling), (t.sibling = null), (t = e))
      while (t !== null)
    }
  }
  function Dl(t) {
    var e = t.deletions
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var n = e[a]
          ;((Zt = n), x0(n, t))
        }
      G0(t)
    }
    if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) (R0(t), (t = t.sibling))
  }
  function R0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ;(Dl(t), t.flags & 2048 && Sa(9, t, t.return))
        break
      case 3:
        Dl(t)
        break
      case 12:
        Dl(t)
        break
      case 22:
        var e = t.stateNode
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), eu(t))
          : Dl(t)
        break
      default:
        Dl(t)
    }
  }
  function eu(t) {
    var e = t.deletions
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var n = e[a]
          ;((Zt = n), x0(n, t))
        }
      G0(t)
    }
    for (t = t.child; t !== null; ) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          ;(Sa(8, e, e.return), eu(e))
          break
        case 22:
          ;((a = e.stateNode), a._visibility & 2 && ((a._visibility &= -3), eu(e)))
          break
        default:
          eu(e)
      }
      t = t.sibling
    }
  }
  function x0(t, e) {
    for (; Zt !== null; ) {
      var a = Zt
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Sa(8, a, e)
          break
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var n = a.memoizedState.cachePool.pool
            n != null && n.refCount++
          }
          break
        case 24:
          yl(a.memoizedState.cache)
      }
      if (((n = a.child), n !== null)) ((n.return = a), (Zt = n))
      else
        t: for (a = t; Zt !== null; ) {
          n = Zt
          var i = n.sibling,
            r = n.return
          if ((T0(n), n === a)) {
            Zt = null
            break t
          }
          if (i !== null) {
            ;((i.return = r), (Zt = i))
            break t
          }
          Zt = r
        }
    }
  }
  var Ng = {
      getCacheForType: function (t) {
        var e = It(kt),
          a = e.data.get(t)
        return (a === void 0 && ((a = t()), e.data.set(t, a)), a)
      }
    },
    wg = typeof WeakMap == 'function' ? WeakMap : Map,
    bt = 0,
    xt = null,
    mt = null,
    gt = 0,
    Mt = 0,
    Me = null,
    Ga = !1,
    Ln = !1,
    Eo = !1,
    ua = 0,
    Bt = 0,
    Ra = 0,
    tn = 0,
    _o = 0,
    we = 0,
    Hn = 0,
    Ul = null,
    fe = null,
    Go = !1,
    Ro = 0,
    au = 1 / 0,
    nu = null,
    xa = null,
    Ft = 0,
    Oa = null,
    jn = null,
    qn = 0,
    xo = 0,
    Oo = null,
    O0 = null,
    Bl = 0,
    Co = null
  function Ae() {
    if ((bt & 2) !== 0 && gt !== 0) return gt & -gt
    if (B.T !== null) {
      var t = Rn
      return t !== 0 ? t : Lo()
    }
    return Vc()
  }
  function C0() {
    we === 0 && (we = (gt & 536870912) === 0 || vt ? qc() : 536870912)
    var t = Ne.current
    return (t !== null && (t.flags |= 32), we)
  }
  function Se(t, e, a) {
    ;(((t === xt && (Mt === 2 || Mt === 9)) || t.cancelPendingCommit !== null) &&
      (Yn(t, 0), Ca(t, gt, we, !1)),
      tl(t, a),
      ((bt & 2) === 0 || t !== xt) &&
        (t === xt && ((bt & 2) === 0 && (tn |= a), Bt === 4 && Ca(t, gt, we, !1)), Xe(t)))
  }
  function N0(t, e, a) {
    if ((bt & 6) !== 0) throw Error(o(327))
    var n = (!a && (e & 124) === 0 && (e & t.expiredLanes) === 0) || In(t, e),
      i = n ? Ug(t, e) : zo(t, e, !0),
      r = n
    do {
      if (i === 0) {
        Ln && !n && Ca(t, e, 0, !1)
        break
      } else {
        if (((a = t.current.alternate), r && !zg(a))) {
          ;((i = zo(t, e, !1)), (r = !1))
          continue
        }
        if (i === 2) {
          if (((r = e), t.errorRecoveryDisabledLanes & r)) var f = 0
          else
            ((f = t.pendingLanes & -536870913), (f = f !== 0 ? f : f & 536870912 ? 536870912 : 0))
          if (f !== 0) {
            e = f
            t: {
              var m = t
              i = Ul
              var b = m.current.memoizedState.isDehydrated
              if ((b && (Yn(m, f).flags |= 256), (f = zo(m, f, !1)), f !== 2)) {
                if (Eo && !b) {
                  ;((m.errorRecoveryDisabledLanes |= r), (tn |= r), (i = 4))
                  break t
                }
                ;((r = fe), (fe = i), r !== null && (fe === null ? (fe = r) : fe.push.apply(fe, r)))
              }
              i = f
            }
            if (((r = !1), i !== 2)) continue
          }
        }
        if (i === 1) {
          ;(Yn(t, 0), Ca(t, e, 0, !0))
          break
        }
        t: {
          switch (((n = t), (r = i), r)) {
            case 0:
            case 1:
              throw Error(o(345))
            case 4:
              if ((e & 4194048) !== e) break
            case 6:
              Ca(n, e, we, !Ga)
              break t
            case 2:
              fe = null
              break
            case 3:
            case 5:
              break
            default:
              throw Error(o(329))
          }
          if ((e & 62914560) === e && ((i = Ro + 300 - He()), 10 < i)) {
            if ((Ca(n, e, we, !Ga), hi(n, 0, !0) !== 0)) break t
            n.timeoutHandle = ud(w0.bind(null, n, a, fe, nu, Go, e, we, tn, Hn, Ga, r, 2, -0, 0), i)
            break t
          }
          w0(n, a, fe, nu, Go, e, we, tn, Hn, Ga, r, 0, -0, 0)
        }
      }
      break
    } while (!0)
    Xe(t)
  }
  function w0(t, e, a, n, i, r, f, m, b, G, L, Y, x, O) {
    if (
      ((t.timeoutHandle = -1),
      (Y = e.subtreeFlags),
      (Y & 8192 || (Y & 16785408) === 16785408) &&
        ((Xl = { stylesheets: null, count: 0, unsuspend: hy }), _0(e), (Y = yy()), Y !== null))
    ) {
      ;((t.cancelPendingCommit = Y(j0.bind(null, t, e, r, a, n, i, f, m, b, L, 1, x, O))),
        Ca(t, r, f, !G))
      return
    }
    j0(t, e, r, a, n, i, f, m, b)
  }
  function zg(t) {
    for (var e = t; ; ) {
      var a = e.tag
      if (
        (a === 0 || a === 11 || a === 15) &&
        e.flags & 16384 &&
        ((a = e.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var n = 0; n < a.length; n++) {
          var i = a[n],
            r = i.getSnapshot
          i = i.value
          try {
            if (!pe(r(), i)) return !1
          } catch {
            return !1
          }
        }
      if (((a = e.child), e.subtreeFlags & 16384 && a !== null)) ((a.return = e), (e = a))
      else {
        if (e === t) break
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0
          e = e.return
        }
        ;((e.sibling.return = e.return), (e = e.sibling))
      }
    }
    return !0
  }
  function Ca(t, e, a, n) {
    ;((e &= ~_o),
      (e &= ~tn),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      n && (t.warmLanes |= e),
      (n = t.expirationTimes))
    for (var i = e; 0 < i; ) {
      var r = 31 - ye(i),
        f = 1 << r
      ;((n[r] = -1), (i &= ~f))
    }
    a !== 0 && kc(t, a, e)
  }
  function lu() {
    return (bt & 6) === 0 ? (Ll(0), !1) : !0
  }
  function No() {
    if (mt !== null) {
      if (Mt === 0) var t = mt.return
      else ((t = mt), (Pe = Ja = null), Zr(t), (zn = null), (Rl = 0), (t = mt))
      for (; t !== null; ) (f0(t.alternate, t), (t = t.return))
      mt = null
    }
  }
  function Yn(t, e) {
    var a = t.timeoutHandle
    ;(a !== -1 && ((t.timeoutHandle = -1), Wg(a)),
      (a = t.cancelPendingCommit),
      a !== null && ((t.cancelPendingCommit = null), a()),
      No(),
      (xt = t),
      (mt = a = $e(t.current, null)),
      (gt = e),
      (Mt = 0),
      (Me = null),
      (Ga = !1),
      (Ln = In(t, e)),
      (Eo = !1),
      (Hn = we = _o = tn = Ra = Bt = 0),
      (fe = Ul = null),
      (Go = !1),
      (e & 8) !== 0 && (e |= e & 32))
    var n = t.entangledLanes
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var i = 31 - ye(n),
          r = 1 << i
        ;((e |= t[i]), (n &= ~r))
      }
    return ((ua = e), Gi(), a)
  }
  function z0(t, e) {
    ;((ft = null),
      (B.H = Qi),
      e === vl || e === Ui
        ? ((e = $s()), (Mt = 3))
        : e === Ks
          ? ((e = $s()), (Mt = 4))
          : (Mt =
              e === Wf
                ? 8
                : e !== null && typeof e == 'object' && typeof e.then == 'function'
                  ? 6
                  : 1),
      (Me = e),
      mt === null && ((Bt = 1), Fi(t, Re(e, t.current))))
  }
  function D0() {
    var t = B.H
    return ((B.H = Qi), t === null ? Qi : t)
  }
  function U0() {
    var t = B.A
    return ((B.A = Ng), t)
  }
  function wo() {
    ;((Bt = 4),
      Ga || ((gt & 4194048) !== gt && Ne.current !== null) || (Ln = !0),
      ((Ra & 134217727) === 0 && (tn & 134217727) === 0) || xt === null || Ca(xt, gt, we, !1))
  }
  function zo(t, e, a) {
    var n = bt
    bt |= 2
    var i = D0(),
      r = U0()
    ;((xt !== t || gt !== e) && ((nu = null), Yn(t, e)), (e = !1))
    var f = Bt
    t: do
      try {
        if (Mt !== 0 && mt !== null) {
          var m = mt,
            b = Me
          switch (Mt) {
            case 8:
              ;(No(), (f = 6))
              break t
            case 3:
            case 2:
            case 9:
            case 6:
              Ne.current === null && (e = !0)
              var G = Mt
              if (((Mt = 0), (Me = null), kn(t, m, b, G), a && Ln)) {
                f = 0
                break t
              }
              break
            default:
              ;((G = Mt), (Mt = 0), (Me = null), kn(t, m, b, G))
          }
        }
        ;(Dg(), (f = Bt))
        break
      } catch (L) {
        z0(t, L)
      }
    while (!0)
    return (
      e && t.shellSuspendCounter++,
      (Pe = Ja = null),
      (bt = n),
      (B.H = i),
      (B.A = r),
      mt === null && ((xt = null), (gt = 0), Gi()),
      f
    )
  }
  function Dg() {
    for (; mt !== null; ) B0(mt)
  }
  function Ug(t, e) {
    var a = bt
    bt |= 2
    var n = D0(),
      i = U0()
    xt !== t || gt !== e ? ((nu = null), (au = He() + 500), Yn(t, e)) : (Ln = In(t, e))
    t: do
      try {
        if (Mt !== 0 && mt !== null) {
          e = mt
          var r = Me
          e: switch (Mt) {
            case 1:
              ;((Mt = 0), (Me = null), kn(t, e, r, 1))
              break
            case 2:
            case 9:
              if (Zs(r)) {
                ;((Mt = 0), (Me = null), L0(e))
                break
              }
              ;((e = function () {
                ;((Mt !== 2 && Mt !== 9) || xt !== t || (Mt = 7), Xe(t))
              }),
                r.then(e, e))
              break t
            case 3:
              Mt = 7
              break t
            case 4:
              Mt = 5
              break t
            case 7:
              Zs(r) ? ((Mt = 0), (Me = null), L0(e)) : ((Mt = 0), (Me = null), kn(t, e, r, 7))
              break
            case 5:
              var f = null
              switch (mt.tag) {
                case 26:
                  f = mt.memoizedState
                case 5:
                case 27:
                  var m = mt
                  if (!f || vd(f)) {
                    ;((Mt = 0), (Me = null))
                    var b = m.sibling
                    if (b !== null) mt = b
                    else {
                      var G = m.return
                      G !== null ? ((mt = G), iu(G)) : (mt = null)
                    }
                    break e
                  }
              }
              ;((Mt = 0), (Me = null), kn(t, e, r, 5))
              break
            case 6:
              ;((Mt = 0), (Me = null), kn(t, e, r, 6))
              break
            case 8:
              ;(No(), (Bt = 6))
              break t
            default:
              throw Error(o(462))
          }
        }
        Bg()
        break
      } catch (L) {
        z0(t, L)
      }
    while (!0)
    return (
      (Pe = Ja = null),
      (B.H = n),
      (B.A = i),
      (bt = a),
      mt !== null ? 0 : ((xt = null), (gt = 0), Gi(), Bt)
    )
  }
  function Bg() {
    for (; mt !== null && !lh(); ) B0(mt)
  }
  function B0(t) {
    var e = c0(t.alternate, t, ua)
    ;((t.memoizedProps = t.pendingProps), e === null ? iu(t) : (mt = e))
  }
  function L0(t) {
    var e = t,
      a = e.alternate
    switch (e.tag) {
      case 15:
      case 0:
        e = n0(a, e, e.pendingProps, e.type, void 0, gt)
        break
      case 11:
        e = n0(a, e, e.pendingProps, e.type.render, e.ref, gt)
        break
      case 5:
        Zr(e)
      default:
        ;(f0(a, e), (e = mt = Ls(e, ua)), (e = c0(a, e, ua)))
    }
    ;((t.memoizedProps = t.pendingProps), e === null ? iu(t) : (mt = e))
  }
  function kn(t, e, a, n) {
    ;((Pe = Ja = null), Zr(e), (zn = null), (Rl = 0))
    var i = e.return
    try {
      if (_g(t, i, e, a, gt)) {
        ;((Bt = 1), Fi(t, Re(a, t.current)), (mt = null))
        return
      }
    } catch (r) {
      if (i !== null) throw ((mt = i), r)
      ;((Bt = 1), Fi(t, Re(a, t.current)), (mt = null))
      return
    }
    e.flags & 32768
      ? (vt || n === 1
          ? (t = !0)
          : Ln || (gt & 536870912) !== 0
            ? (t = !1)
            : ((Ga = t = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = Ne.current), n !== null && n.tag === 13 && (n.flags |= 16384))),
        H0(e, t))
      : iu(e)
  }
  function iu(t) {
    var e = t
    do {
      if ((e.flags & 32768) !== 0) {
        H0(e, Ga)
        return
      }
      t = e.return
      var a = Rg(e.alternate, e, ua)
      if (a !== null) {
        mt = a
        return
      }
      if (((e = e.sibling), e !== null)) {
        mt = e
        return
      }
      mt = e = t
    } while (e !== null)
    Bt === 0 && (Bt = 5)
  }
  function H0(t, e) {
    do {
      var a = xg(t.alternate, t)
      if (a !== null) {
        ;((a.flags &= 32767), (mt = a))
        return
      }
      if (
        ((a = t.return),
        a !== null && ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        mt = t
        return
      }
      mt = t = a
    } while (t !== null)
    ;((Bt = 6), (mt = null))
  }
  function j0(t, e, a, n, i, r, f, m, b) {
    t.cancelPendingCommit = null
    do uu()
    while (Ft !== 0)
    if ((bt & 6) !== 0) throw Error(o(327))
    if (e !== null) {
      if (e === t.current) throw Error(o(177))
      if (
        ((r = e.lanes | e.childLanes),
        (r |= Ar),
        hh(t, a, r, f, m, b),
        t === xt && ((mt = xt = null), (gt = 0)),
        (jn = e),
        (Oa = t),
        (qn = a),
        (xo = r),
        (Oo = i),
        (O0 = n),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            qg(fi, function () {
              return (V0(), null)
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (n = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || n)
      ) {
        ;((n = B.T), (B.T = null), (i = Z.p), (Z.p = 2), (f = bt), (bt |= 4))
        try {
          Og(t, e, a)
        } finally {
          ;((bt = f), (Z.p = i), (B.T = n))
        }
      }
      ;((Ft = 1), q0(), Y0(), k0())
    }
  }
  function q0() {
    if (Ft === 1) {
      Ft = 0
      var t = Oa,
        e = jn,
        a = (e.flags & 13878) !== 0
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        ;((a = B.T), (B.T = null))
        var n = Z.p
        Z.p = 2
        var i = bt
        bt |= 4
        try {
          A0(e, t)
          var r = Qo,
            f = Rs(t.containerInfo),
            m = r.focusedElem,
            b = r.selectionRange
          if (f !== m && m && m.ownerDocument && Gs(m.ownerDocument.documentElement, m)) {
            if (b !== null && pr(m)) {
              var G = b.start,
                L = b.end
              if ((L === void 0 && (L = G), 'selectionStart' in m))
                ((m.selectionStart = G), (m.selectionEnd = Math.min(L, m.value.length)))
              else {
                var Y = m.ownerDocument || document,
                  x = (Y && Y.defaultView) || window
                if (x.getSelection) {
                  var O = x.getSelection(),
                    it = m.textContent.length,
                    nt = Math.min(b.start, it),
                    Et = b.end === void 0 ? nt : Math.min(b.end, it)
                  !O.extend && nt > Et && ((f = Et), (Et = nt), (nt = f))
                  var A = _s(m, nt),
                    M = _s(m, Et)
                  if (
                    A &&
                    M &&
                    (O.rangeCount !== 1 ||
                      O.anchorNode !== A.node ||
                      O.anchorOffset !== A.offset ||
                      O.focusNode !== M.node ||
                      O.focusOffset !== M.offset)
                  ) {
                    var E = Y.createRange()
                    ;(E.setStart(A.node, A.offset),
                      O.removeAllRanges(),
                      nt > Et
                        ? (O.addRange(E), O.extend(M.node, M.offset))
                        : (E.setEnd(M.node, M.offset), O.addRange(E)))
                  }
                }
              }
            }
            for (Y = [], O = m; (O = O.parentNode); )
              O.nodeType === 1 && Y.push({ element: O, left: O.scrollLeft, top: O.scrollTop })
            for (typeof m.focus == 'function' && m.focus(), m = 0; m < Y.length; m++) {
              var H = Y[m]
              ;((H.element.scrollLeft = H.left), (H.element.scrollTop = H.top))
            }
          }
          ;((vu = !!Vo), (Qo = Vo = null))
        } finally {
          ;((bt = i), (Z.p = n), (B.T = a))
        }
      }
      ;((t.current = e), (Ft = 2))
    }
  }
  function Y0() {
    if (Ft === 2) {
      Ft = 0
      var t = Oa,
        e = jn,
        a = (e.flags & 8772) !== 0
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        ;((a = B.T), (B.T = null))
        var n = Z.p
        Z.p = 2
        var i = bt
        bt |= 4
        try {
          v0(t, e.alternate, e)
        } finally {
          ;((bt = i), (Z.p = n), (B.T = a))
        }
      }
      Ft = 3
    }
  }
  function k0() {
    if (Ft === 4 || Ft === 3) {
      ;((Ft = 0), ih())
      var t = Oa,
        e = jn,
        a = qn,
        n = O0
      ;(e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Ft = 5)
        : ((Ft = 0), (jn = Oa = null), X0(t, t.pendingLanes))
      var i = t.pendingLanes
      if (
        (i === 0 && (xa = null),
        Fu(a),
        (e = e.stateNode),
        ge && typeof ge.onCommitFiberRoot == 'function')
      )
        try {
          ge.onCommitFiberRoot(Pn, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
      if (n !== null) {
        ;((e = B.T), (i = Z.p), (Z.p = 2), (B.T = null))
        try {
          for (var r = t.onRecoverableError, f = 0; f < n.length; f++) {
            var m = n[f]
            r(m.value, { componentStack: m.stack })
          }
        } finally {
          ;((B.T = e), (Z.p = i))
        }
      }
      ;((qn & 3) !== 0 && uu(),
        Xe(t),
        (i = t.pendingLanes),
        (a & 4194090) !== 0 && (i & 42) !== 0 ? (t === Co ? Bl++ : ((Bl = 0), (Co = t))) : (Bl = 0),
        Ll(0))
    }
  }
  function X0(t, e) {
    ;(t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), yl(e)))
  }
  function uu(t) {
    return (q0(), Y0(), k0(), V0())
  }
  function V0() {
    if (Ft !== 5) return !1
    var t = Oa,
      e = xo
    xo = 0
    var a = Fu(qn),
      n = B.T,
      i = Z.p
    try {
      ;((Z.p = 32 > a ? 32 : a), (B.T = null), (a = Oo), (Oo = null))
      var r = Oa,
        f = qn
      if (((Ft = 0), (jn = Oa = null), (qn = 0), (bt & 6) !== 0)) throw Error(o(331))
      var m = bt
      if (
        ((bt |= 4),
        R0(r.current),
        E0(r, r.current, f, a),
        (bt = m),
        Ll(0, !1),
        ge && typeof ge.onPostCommitFiberRoot == 'function')
      )
        try {
          ge.onPostCommitFiberRoot(Pn, r)
        } catch {}
      return !0
    } finally {
      ;((Z.p = i), (B.T = n), X0(t, e))
    }
  }
  function Q0(t, e, a) {
    ;((e = Re(a, e)),
      (e = ro(t.stateNode, e, 2)),
      (t = Ta(t, e, 2)),
      t !== null && (tl(t, 2), Xe(t)))
  }
  function _t(t, e, a) {
    if (t.tag === 3) Q0(t, t, a)
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Q0(e, t, a)
          break
        } else if (e.tag === 1) {
          var n = e.stateNode
          if (
            typeof e.type.getDerivedStateFromError == 'function' ||
            (typeof n.componentDidCatch == 'function' && (xa === null || !xa.has(n)))
          ) {
            ;((t = Re(a, t)),
              (a = $f(2)),
              (n = Ta(e, a, 2)),
              n !== null && (Ff(a, n, e, t), tl(n, 2), Xe(n)))
            break
          }
        }
        e = e.return
      }
  }
  function Do(t, e, a) {
    var n = t.pingCache
    if (n === null) {
      n = t.pingCache = new wg()
      var i = new Set()
      n.set(e, i)
    } else ((i = n.get(e)), i === void 0 && ((i = new Set()), n.set(e, i)))
    i.has(a) || ((Eo = !0), i.add(a), (t = Lg.bind(null, t, e, a)), e.then(t, t))
  }
  function Lg(t, e, a) {
    var n = t.pingCache
    ;(n !== null && n.delete(e),
      (t.pingedLanes |= t.suspendedLanes & a),
      (t.warmLanes &= ~a),
      xt === t &&
        (gt & a) === a &&
        (Bt === 4 || (Bt === 3 && (gt & 62914560) === gt && 300 > He() - Ro)
          ? (bt & 2) === 0 && Yn(t, 0)
          : (_o |= a),
        Hn === gt && (Hn = 0)),
      Xe(t))
  }
  function K0(t, e) {
    ;(e === 0 && (e = Yc()), (t = Sn(t, e)), t !== null && (tl(t, e), Xe(t)))
  }
  function Hg(t) {
    var e = t.memoizedState,
      a = 0
    ;(e !== null && (a = e.retryLane), K0(t, a))
  }
  function jg(t, e) {
    var a = 0
    switch (t.tag) {
      case 13:
        var n = t.stateNode,
          i = t.memoizedState
        i !== null && (a = i.retryLane)
        break
      case 19:
        n = t.stateNode
        break
      case 22:
        n = t.stateNode._retryCache
        break
      default:
        throw Error(o(314))
    }
    ;(n !== null && n.delete(e), K0(t, a))
  }
  function qg(t, e) {
    return Wn(t, e)
  }
  var ru = null,
    Xn = null,
    Uo = !1,
    ou = !1,
    Bo = !1,
    en = 0
  function Xe(t) {
    ;(t !== Xn && t.next === null && (Xn === null ? (ru = Xn = t) : (Xn = Xn.next = t)),
      (ou = !0),
      Uo || ((Uo = !0), kg()))
  }
  function Ll(t, e) {
    if (!Bo && ou) {
      Bo = !0
      do
        for (var a = !1, n = ru; n !== null; ) {
          if (t !== 0) {
            var i = n.pendingLanes
            if (i === 0) var r = 0
            else {
              var f = n.suspendedLanes,
                m = n.pingedLanes
              ;((r = (1 << (31 - ye(42 | t) + 1)) - 1),
                (r &= i & ~(f & ~m)),
                (r = r & 201326741 ? (r & 201326741) | 1 : r ? r | 2 : 0))
            }
            r !== 0 && ((a = !0), F0(n, r))
          } else
            ((r = gt),
              (r = hi(
                n,
                n === xt ? r : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1
              )),
              (r & 3) === 0 || In(n, r) || ((a = !0), F0(n, r)))
          n = n.next
        }
      while (a)
      Bo = !1
    }
  }
  function Yg() {
    Z0()
  }
  function Z0() {
    ou = Uo = !1
    var t = 0
    en !== 0 && (Fg() && (t = en), (en = 0))
    for (var e = He(), a = null, n = ru; n !== null; ) {
      var i = n.next,
        r = J0(n, e)
      ;(r === 0
        ? ((n.next = null), a === null ? (ru = i) : (a.next = i), i === null && (Xn = a))
        : ((a = n), (t !== 0 || (r & 3) !== 0) && (ou = !0)),
        (n = i))
    }
    Ll(t)
  }
  function J0(t, e) {
    for (
      var a = t.suspendedLanes,
        n = t.pingedLanes,
        i = t.expirationTimes,
        r = t.pendingLanes & -62914561;
      0 < r;

    ) {
      var f = 31 - ye(r),
        m = 1 << f,
        b = i[f]
      ;(b === -1
        ? ((m & a) === 0 || (m & n) !== 0) && (i[f] = mh(m, e))
        : b <= e && (t.expiredLanes |= m),
        (r &= ~m))
    }
    if (
      ((e = xt),
      (a = gt),
      (a = hi(t, t === e ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1)),
      (n = t.callbackNode),
      a === 0 || (t === e && (Mt === 2 || Mt === 9)) || t.cancelPendingCommit !== null)
    )
      return (n !== null && n !== null && ae(n), (t.callbackNode = null), (t.callbackPriority = 0))
    if ((a & 3) === 0 || In(t, a)) {
      if (((e = a & -a), e === t.callbackPriority)) return e
      switch ((n !== null && ae(n), Fu(a))) {
        case 2:
        case 8:
          a = Hc
          break
        case 32:
          a = fi
          break
        case 268435456:
          a = jc
          break
        default:
          a = fi
      }
      return (
        (n = $0.bind(null, t)),
        (a = Wn(a, n)),
        (t.callbackPriority = e),
        (t.callbackNode = a),
        e
      )
    }
    return (n !== null && n !== null && ae(n), (t.callbackPriority = 2), (t.callbackNode = null), 2)
  }
  function $0(t, e) {
    if (Ft !== 0 && Ft !== 5) return ((t.callbackNode = null), (t.callbackPriority = 0), null)
    var a = t.callbackNode
    if (uu() && t.callbackNode !== a) return null
    var n = gt
    return (
      (n = hi(t, t === xt ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1)),
      n === 0
        ? null
        : (N0(t, n, e),
          J0(t, He()),
          t.callbackNode != null && t.callbackNode === a ? $0.bind(null, t) : null)
    )
  }
  function F0(t, e) {
    if (uu()) return null
    N0(t, e, !0)
  }
  function kg() {
    Pg(function () {
      ;(bt & 6) !== 0 ? Wn(Lc, Yg) : Z0()
    })
  }
  function Lo() {
    return (en === 0 && (en = qc()), en)
  }
  function W0(t) {
    return t == null || typeof t == 'symbol' || typeof t == 'boolean'
      ? null
      : typeof t == 'function'
        ? t
        : Ti('' + t)
  }
  function P0(t, e) {
    var a = e.ownerDocument.createElement('input')
    return (
      (a.name = e.name),
      (a.value = e.value),
      t.id && a.setAttribute('form', t.id),
      e.parentNode.insertBefore(a, e),
      (t = new FormData(t)),
      a.parentNode.removeChild(a),
      t
    )
  }
  function Xg(t, e, a, n, i) {
    if (e === 'submit' && a && a.stateNode === i) {
      var r = W0((i[re] || null).action),
        f = n.submitter
      f &&
        ((e = (e = f[re] || null) ? W0(e.formAction) : f.getAttribute('formAction')),
        e !== null && ((r = e), (f = null)))
      var m = new Si('action', 'action', null, n, i)
      t.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (en !== 0) {
                  var b = f ? P0(i, f) : new FormData(i)
                  ao(a, { pending: !0, data: b, method: i.method, action: r }, null, b)
                }
              } else
                typeof r == 'function' &&
                  (m.preventDefault(),
                  (b = f ? P0(i, f) : new FormData(i)),
                  ao(a, { pending: !0, data: b, method: i.method, action: r }, r, b))
            },
            currentTarget: i
          }
        ]
      })
    }
  }
  for (var Ho = 0; Ho < Mr.length; Ho++) {
    var jo = Mr[Ho],
      Vg = jo.toLowerCase(),
      Qg = jo[0].toUpperCase() + jo.slice(1)
    De(Vg, 'on' + Qg)
  }
  ;(De(Cs, 'onAnimationEnd'),
    De(Ns, 'onAnimationIteration'),
    De(ws, 'onAnimationStart'),
    De('dblclick', 'onDoubleClick'),
    De('focusin', 'onFocus'),
    De('focusout', 'onBlur'),
    De(og, 'onTransitionRun'),
    De(cg, 'onTransitionStart'),
    De(sg, 'onTransitionCancel'),
    De(zs, 'onTransitionEnd'),
    mn('onMouseEnter', ['mouseout', 'mouseover']),
    mn('onMouseLeave', ['mouseout', 'mouseover']),
    mn('onPointerEnter', ['pointerout', 'pointerover']),
    mn('onPointerLeave', ['pointerout', 'pointerover']),
    ja('onChange', 'change click focusin focusout input keydown keyup selectionchange'.split(' ')),
    ja(
      'onSelect',
      'focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange'.split(
        ' '
      )
    ),
    ja('onBeforeInput', ['compositionend', 'keypress', 'textInput', 'paste']),
    ja('onCompositionEnd', 'compositionend focusout keydown keypress keyup mousedown'.split(' ')),
    ja(
      'onCompositionStart',
      'compositionstart focusout keydown keypress keyup mousedown'.split(' ')
    ),
    ja(
      'onCompositionUpdate',
      'compositionupdate focusout keydown keypress keyup mousedown'.split(' ')
    ))
  var Hl =
      'abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting'.split(
        ' '
      ),
    Kg = new Set(
      'beforetoggle cancel close invalid load scroll scrollend toggle'.split(' ').concat(Hl)
    )
  function I0(t, e) {
    e = (e & 4) !== 0
    for (var a = 0; a < t.length; a++) {
      var n = t[a],
        i = n.event
      n = n.listeners
      t: {
        var r = void 0
        if (e)
          for (var f = n.length - 1; 0 <= f; f--) {
            var m = n[f],
              b = m.instance,
              G = m.currentTarget
            if (((m = m.listener), b !== r && i.isPropagationStopped())) break t
            ;((r = m), (i.currentTarget = G))
            try {
              r(i)
            } catch (L) {
              $i(L)
            }
            ;((i.currentTarget = null), (r = b))
          }
        else
          for (f = 0; f < n.length; f++) {
            if (
              ((m = n[f]),
              (b = m.instance),
              (G = m.currentTarget),
              (m = m.listener),
              b !== r && i.isPropagationStopped())
            )
              break t
            ;((r = m), (i.currentTarget = G))
            try {
              r(i)
            } catch (L) {
              $i(L)
            }
            ;((i.currentTarget = null), (r = b))
          }
      }
    }
  }
  function ht(t, e) {
    var a = e[Wu]
    a === void 0 && (a = e[Wu] = new Set())
    var n = t + '__bubble'
    a.has(n) || (td(e, t, 2, !1), a.add(n))
  }
  function qo(t, e, a) {
    var n = 0
    ;(e && (n |= 4), td(a, t, n, e))
  }
  var cu = '_reactListening' + Math.random().toString(36).slice(2)
  function Yo(t) {
    if (!t[cu]) {
      ;((t[cu] = !0),
        Kc.forEach(function (a) {
          a !== 'selectionchange' && (Kg.has(a) || qo(a, !1, t), qo(a, !0, t))
        }))
      var e = t.nodeType === 9 ? t : t.ownerDocument
      e === null || e[cu] || ((e[cu] = !0), qo('selectionchange', !1, e))
    }
  }
  function td(t, e, a, n) {
    switch (Ed(e)) {
      case 2:
        var i = Ty
        break
      case 8:
        i = by
        break
      default:
        i = ec
    }
    ;((a = i.bind(null, e, a, t)),
      (i = void 0),
      !or || (e !== 'touchstart' && e !== 'touchmove' && e !== 'wheel') || (i = !0),
      n
        ? i !== void 0
          ? t.addEventListener(e, a, { capture: !0, passive: i })
          : t.addEventListener(e, a, !0)
        : i !== void 0
          ? t.addEventListener(e, a, { passive: i })
          : t.addEventListener(e, a, !1))
  }
  function ko(t, e, a, n, i) {
    var r = n
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (;;) {
        if (n === null) return
        var f = n.tag
        if (f === 3 || f === 4) {
          var m = n.stateNode.containerInfo
          if (m === i) break
          if (f === 4)
            for (f = n.return; f !== null; ) {
              var b = f.tag
              if ((b === 3 || b === 4) && f.stateNode.containerInfo === i) return
              f = f.return
            }
          for (; m !== null; ) {
            if (((f = sn(m)), f === null)) return
            if (((b = f.tag), b === 5 || b === 6 || b === 26 || b === 27)) {
              n = r = f
              continue t
            }
            m = m.parentNode
          }
        }
        n = n.return
      }
    us(function () {
      var G = r,
        L = ur(a),
        Y = []
      t: {
        var x = Ds.get(t)
        if (x !== void 0) {
          var O = Si,
            it = t
          switch (t) {
            case 'keypress':
              if (Mi(a) === 0) break t
            case 'keydown':
            case 'keyup':
              O = qh
              break
            case 'focusin':
              ;((it = 'focus'), (O = dr))
              break
            case 'focusout':
              ;((it = 'blur'), (O = dr))
              break
            case 'beforeblur':
            case 'afterblur':
              O = dr
              break
            case 'click':
              if (a.button === 2) break t
            case 'auxclick':
            case 'dblclick':
            case 'mousedown':
            case 'mousemove':
            case 'mouseup':
            case 'mouseout':
            case 'mouseover':
            case 'contextmenu':
              O = cs
              break
            case 'drag':
            case 'dragend':
            case 'dragenter':
            case 'dragexit':
            case 'dragleave':
            case 'dragover':
            case 'dragstart':
            case 'drop':
              O = xh
              break
            case 'touchcancel':
            case 'touchend':
            case 'touchmove':
            case 'touchstart':
              O = Xh
              break
            case Cs:
            case Ns:
            case ws:
              O = Nh
              break
            case zs:
              O = Qh
              break
            case 'scroll':
            case 'scrollend':
              O = Gh
              break
            case 'wheel':
              O = Zh
              break
            case 'copy':
            case 'cut':
            case 'paste':
              O = zh
              break
            case 'gotpointercapture':
            case 'lostpointercapture':
            case 'pointercancel':
            case 'pointerdown':
            case 'pointermove':
            case 'pointerout':
            case 'pointerover':
            case 'pointerup':
              O = fs
              break
            case 'toggle':
            case 'beforetoggle':
              O = $h
          }
          var nt = (e & 4) !== 0,
            Et = !nt && (t === 'scroll' || t === 'scrollend'),
            A = nt ? (x !== null ? x + 'Capture' : null) : x
          nt = []
          for (var M = G, E; M !== null; ) {
            var H = M
            if (
              ((E = H.stateNode),
              (H = H.tag),
              (H !== 5 && H !== 26 && H !== 27) ||
                E === null ||
                A === null ||
                ((H = nl(M, A)), H != null && nt.push(jl(M, H, E))),
              Et)
            )
              break
            M = M.return
          }
          0 < nt.length && ((x = new O(x, it, null, a, L)), Y.push({ event: x, listeners: nt }))
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((x = t === 'mouseover' || t === 'pointerover'),
            (O = t === 'mouseout' || t === 'pointerout'),
            x && a !== ir && (it = a.relatedTarget || a.fromElement) && (sn(it) || it[cn]))
          )
            break t
          if (
            (O || x) &&
            ((x =
              L.window === L
                ? L
                : (x = L.ownerDocument)
                  ? x.defaultView || x.parentWindow
                  : window),
            O
              ? ((it = a.relatedTarget || a.toElement),
                (O = G),
                (it = it ? sn(it) : null),
                it !== null &&
                  ((Et = d(it)), (nt = it.tag), it !== Et || (nt !== 5 && nt !== 27 && nt !== 6)) &&
                  (it = null))
              : ((O = null), (it = G)),
            O !== it)
          ) {
            if (
              ((nt = cs),
              (H = 'onMouseLeave'),
              (A = 'onMouseEnter'),
              (M = 'mouse'),
              (t === 'pointerout' || t === 'pointerover') &&
                ((nt = fs), (H = 'onPointerLeave'), (A = 'onPointerEnter'), (M = 'pointer')),
              (Et = O == null ? x : al(O)),
              (E = it == null ? x : al(it)),
              (x = new nt(H, M + 'leave', O, a, L)),
              (x.target = Et),
              (x.relatedTarget = E),
              (H = null),
              sn(L) === G &&
                ((nt = new nt(A, M + 'enter', it, a, L)),
                (nt.target = E),
                (nt.relatedTarget = Et),
                (H = nt)),
              (Et = H),
              O && it)
            )
              e: {
                for (nt = O, A = it, M = 0, E = nt; E; E = Vn(E)) M++
                for (E = 0, H = A; H; H = Vn(H)) E++
                for (; 0 < M - E; ) ((nt = Vn(nt)), M--)
                for (; 0 < E - M; ) ((A = Vn(A)), E--)
                for (; M--; ) {
                  if (nt === A || (A !== null && nt === A.alternate)) break e
                  ;((nt = Vn(nt)), (A = Vn(A)))
                }
                nt = null
              }
            else nt = null
            ;(O !== null && ed(Y, x, O, nt, !1),
              it !== null && Et !== null && ed(Y, Et, it, nt, !0))
          }
        }
        t: {
          if (
            ((x = G ? al(G) : window),
            (O = x.nodeName && x.nodeName.toLowerCase()),
            O === 'select' || (O === 'input' && x.type === 'file'))
          )
            var W = Ts
          else if (ps(x))
            if (bs) W = ig
            else {
              W = ng
              var dt = ag
            }
          else
            ((O = x.nodeName),
              !O || O.toLowerCase() !== 'input' || (x.type !== 'checkbox' && x.type !== 'radio')
                ? G && lr(G.elementType) && (W = Ts)
                : (W = lg))
          if (W && (W = W(t, G))) {
            vs(Y, W, a, L)
            break t
          }
          ;(dt && dt(t, x, G),
            t === 'focusout' &&
              G &&
              x.type === 'number' &&
              G.memoizedProps.value != null &&
              nr(x, 'number', x.value))
        }
        switch (((dt = G ? al(G) : window), t)) {
          case 'focusin':
            ;(ps(dt) || dt.contentEditable === 'true') && ((bn = dt), (vr = G), (fl = null))
            break
          case 'focusout':
            fl = vr = bn = null
            break
          case 'mousedown':
            Tr = !0
            break
          case 'contextmenu':
          case 'mouseup':
          case 'dragend':
            ;((Tr = !1), xs(Y, a, L))
            break
          case 'selectionchange':
            if (rg) break
          case 'keydown':
          case 'keyup':
            xs(Y, a, L)
        }
        var et
        if (hr)
          t: {
            switch (t) {
              case 'compositionstart':
                var lt = 'onCompositionStart'
                break t
              case 'compositionend':
                lt = 'onCompositionEnd'
                break t
              case 'compositionupdate':
                lt = 'onCompositionUpdate'
                break t
            }
            lt = void 0
          }
        else
          Tn
            ? gs(t, a) && (lt = 'onCompositionEnd')
            : t === 'keydown' && a.keyCode === 229 && (lt = 'onCompositionStart')
        ;(lt &&
          (ds &&
            a.locale !== 'ko' &&
            (Tn || lt !== 'onCompositionStart'
              ? lt === 'onCompositionEnd' && Tn && (et = rs())
              : ((ga = L), (cr = 'value' in ga ? ga.value : ga.textContent), (Tn = !0))),
          (dt = su(G, lt)),
          0 < dt.length &&
            ((lt = new ss(lt, t, null, a, L)),
            Y.push({ event: lt, listeners: dt }),
            et ? (lt.data = et) : ((et = ys(a)), et !== null && (lt.data = et)))),
          (et = Wh ? Ph(t, a) : Ih(t, a)) &&
            ((lt = su(G, 'onBeforeInput')),
            0 < lt.length &&
              ((dt = new ss('onBeforeInput', 'beforeinput', null, a, L)),
              Y.push({ event: dt, listeners: lt }),
              (dt.data = et))),
          Xg(Y, t, G, a, L))
      }
      I0(Y, e)
    })
  }
  function jl(t, e, a) {
    return { instance: t, listener: e, currentTarget: a }
  }
  function su(t, e) {
    for (var a = e + 'Capture', n = []; t !== null; ) {
      var i = t,
        r = i.stateNode
      if (
        ((i = i.tag),
        (i !== 5 && i !== 26 && i !== 27) ||
          r === null ||
          ((i = nl(t, a)),
          i != null && n.unshift(jl(t, i, r)),
          (i = nl(t, e)),
          i != null && n.push(jl(t, i, r))),
        t.tag === 3)
      )
        return n
      t = t.return
    }
    return []
  }
  function Vn(t) {
    if (t === null) return null
    do t = t.return
    while (t && t.tag !== 5 && t.tag !== 27)
    return t || null
  }
  function ed(t, e, a, n, i) {
    for (var r = e._reactName, f = []; a !== null && a !== n; ) {
      var m = a,
        b = m.alternate,
        G = m.stateNode
      if (((m = m.tag), b !== null && b === n)) break
      ;((m !== 5 && m !== 26 && m !== 27) ||
        G === null ||
        ((b = G),
        i
          ? ((G = nl(a, r)), G != null && f.unshift(jl(a, G, b)))
          : i || ((G = nl(a, r)), G != null && f.push(jl(a, G, b)))),
        (a = a.return))
    }
    f.length !== 0 && t.push({ event: e, listeners: f })
  }
  var Zg = /\r\n?/g,
    Jg = /\u0000|\uFFFD/g
  function ad(t) {
    return (typeof t == 'string' ? t : '' + t)
      .replace(
        Zg,
        `
`
      )
      .replace(Jg, '')
  }
  function nd(t, e) {
    return ((e = ad(e)), ad(t) === e)
  }
  function fu() {}
  function St(t, e, a, n, i, r) {
    switch (a) {
      case 'children':
        typeof n == 'string'
          ? e === 'body' || (e === 'textarea' && n === '') || yn(t, n)
          : (typeof n == 'number' || typeof n == 'bigint') && e !== 'body' && yn(t, '' + n)
        break
      case 'className':
        yi(t, 'class', n)
        break
      case 'tabIndex':
        yi(t, 'tabindex', n)
        break
      case 'dir':
      case 'role':
      case 'viewBox':
      case 'width':
      case 'height':
        yi(t, a, n)
        break
      case 'style':
        ls(t, n, r)
        break
      case 'data':
        if (e !== 'object') {
          yi(t, 'data', n)
          break
        }
      case 'src':
      case 'href':
        if (n === '' && (e !== 'a' || a !== 'href')) {
          t.removeAttribute(a)
          break
        }
        if (n == null || typeof n == 'function' || typeof n == 'symbol' || typeof n == 'boolean') {
          t.removeAttribute(a)
          break
        }
        ;((n = Ti('' + n)), t.setAttribute(a, n))
        break
      case 'action':
      case 'formAction':
        if (typeof n == 'function') {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          )
          break
        } else
          typeof r == 'function' &&
            (a === 'formAction'
              ? (e !== 'input' && St(t, e, 'name', i.name, i, null),
                St(t, e, 'formEncType', i.formEncType, i, null),
                St(t, e, 'formMethod', i.formMethod, i, null),
                St(t, e, 'formTarget', i.formTarget, i, null))
              : (St(t, e, 'encType', i.encType, i, null),
                St(t, e, 'method', i.method, i, null),
                St(t, e, 'target', i.target, i, null)))
        if (n == null || typeof n == 'symbol' || typeof n == 'boolean') {
          t.removeAttribute(a)
          break
        }
        ;((n = Ti('' + n)), t.setAttribute(a, n))
        break
      case 'onClick':
        n != null && (t.onclick = fu)
        break
      case 'onScroll':
        n != null && ht('scroll', t)
        break
      case 'onScrollEnd':
        n != null && ht('scrollend', t)
        break
      case 'dangerouslySetInnerHTML':
        if (n != null) {
          if (typeof n != 'object' || !('__html' in n)) throw Error(o(61))
          if (((a = n.__html), a != null)) {
            if (i.children != null) throw Error(o(60))
            t.innerHTML = a
          }
        }
        break
      case 'multiple':
        t.multiple = n && typeof n != 'function' && typeof n != 'symbol'
        break
      case 'muted':
        t.muted = n && typeof n != 'function' && typeof n != 'symbol'
        break
      case 'suppressContentEditableWarning':
      case 'suppressHydrationWarning':
      case 'defaultValue':
      case 'defaultChecked':
      case 'innerHTML':
      case 'ref':
        break
      case 'autoFocus':
        break
      case 'xlinkHref':
        if (n == null || typeof n == 'function' || typeof n == 'boolean' || typeof n == 'symbol') {
          t.removeAttribute('xlink:href')
          break
        }
        ;((a = Ti('' + n)), t.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', a))
        break
      case 'contentEditable':
      case 'spellCheck':
      case 'draggable':
      case 'value':
      case 'autoReverse':
      case 'externalResourcesRequired':
      case 'focusable':
      case 'preserveAlpha':
        n != null && typeof n != 'function' && typeof n != 'symbol'
          ? t.setAttribute(a, '' + n)
          : t.removeAttribute(a)
        break
      case 'inert':
      case 'allowFullScreen':
      case 'async':
      case 'autoPlay':
      case 'controls':
      case 'default':
      case 'defer':
      case 'disabled':
      case 'disablePictureInPicture':
      case 'disableRemotePlayback':
      case 'formNoValidate':
      case 'hidden':
      case 'loop':
      case 'noModule':
      case 'noValidate':
      case 'open':
      case 'playsInline':
      case 'readOnly':
      case 'required':
      case 'reversed':
      case 'scoped':
      case 'seamless':
      case 'itemScope':
        n && typeof n != 'function' && typeof n != 'symbol'
          ? t.setAttribute(a, '')
          : t.removeAttribute(a)
        break
      case 'capture':
      case 'download':
        n === !0
          ? t.setAttribute(a, '')
          : n !== !1 && n != null && typeof n != 'function' && typeof n != 'symbol'
            ? t.setAttribute(a, n)
            : t.removeAttribute(a)
        break
      case 'cols':
      case 'rows':
      case 'size':
      case 'span':
        n != null && typeof n != 'function' && typeof n != 'symbol' && !isNaN(n) && 1 <= n
          ? t.setAttribute(a, n)
          : t.removeAttribute(a)
        break
      case 'rowSpan':
      case 'start':
        n == null || typeof n == 'function' || typeof n == 'symbol' || isNaN(n)
          ? t.removeAttribute(a)
          : t.setAttribute(a, n)
        break
      case 'popover':
        ;(ht('beforetoggle', t), ht('toggle', t), gi(t, 'popover', n))
        break
      case 'xlinkActuate':
        Ze(t, 'http://www.w3.org/1999/xlink', 'xlink:actuate', n)
        break
      case 'xlinkArcrole':
        Ze(t, 'http://www.w3.org/1999/xlink', 'xlink:arcrole', n)
        break
      case 'xlinkRole':
        Ze(t, 'http://www.w3.org/1999/xlink', 'xlink:role', n)
        break
      case 'xlinkShow':
        Ze(t, 'http://www.w3.org/1999/xlink', 'xlink:show', n)
        break
      case 'xlinkTitle':
        Ze(t, 'http://www.w3.org/1999/xlink', 'xlink:title', n)
        break
      case 'xlinkType':
        Ze(t, 'http://www.w3.org/1999/xlink', 'xlink:type', n)
        break
      case 'xmlBase':
        Ze(t, 'http://www.w3.org/XML/1998/namespace', 'xml:base', n)
        break
      case 'xmlLang':
        Ze(t, 'http://www.w3.org/XML/1998/namespace', 'xml:lang', n)
        break
      case 'xmlSpace':
        Ze(t, 'http://www.w3.org/XML/1998/namespace', 'xml:space', n)
        break
      case 'is':
        gi(t, 'is', n)
        break
      case 'innerText':
      case 'textContent':
        break
      default:
        ;(!(2 < a.length) || (a[0] !== 'o' && a[0] !== 'O') || (a[1] !== 'n' && a[1] !== 'N')) &&
          ((a = Eh.get(a) || a), gi(t, a, n))
    }
  }
  function Xo(t, e, a, n, i, r) {
    switch (a) {
      case 'style':
        ls(t, n, r)
        break
      case 'dangerouslySetInnerHTML':
        if (n != null) {
          if (typeof n != 'object' || !('__html' in n)) throw Error(o(61))
          if (((a = n.__html), a != null)) {
            if (i.children != null) throw Error(o(60))
            t.innerHTML = a
          }
        }
        break
      case 'children':
        typeof n == 'string'
          ? yn(t, n)
          : (typeof n == 'number' || typeof n == 'bigint') && yn(t, '' + n)
        break
      case 'onScroll':
        n != null && ht('scroll', t)
        break
      case 'onScrollEnd':
        n != null && ht('scrollend', t)
        break
      case 'onClick':
        n != null && (t.onclick = fu)
        break
      case 'suppressContentEditableWarning':
      case 'suppressHydrationWarning':
      case 'innerHTML':
      case 'ref':
        break
      case 'innerText':
      case 'textContent':
        break
      default:
        if (!Zc.hasOwnProperty(a))
          t: {
            if (
              a[0] === 'o' &&
              a[1] === 'n' &&
              ((i = a.endsWith('Capture')),
              (e = a.slice(2, i ? a.length - 7 : void 0)),
              (r = t[re] || null),
              (r = r != null ? r[a] : null),
              typeof r == 'function' && t.removeEventListener(e, r, i),
              typeof n == 'function')
            ) {
              ;(typeof r != 'function' &&
                r !== null &&
                (a in t ? (t[a] = null) : t.hasAttribute(a) && t.removeAttribute(a)),
                t.addEventListener(e, n, i))
              break t
            }
            a in t ? (t[a] = n) : n === !0 ? t.setAttribute(a, '') : gi(t, a, n)
          }
    }
  }
  function Wt(t, e, a) {
    switch (e) {
      case 'div':
      case 'span':
      case 'svg':
      case 'path':
      case 'a':
      case 'g':
      case 'p':
      case 'li':
        break
      case 'img':
        ;(ht('error', t), ht('load', t))
        var n = !1,
          i = !1,
          r
        for (r in a)
          if (a.hasOwnProperty(r)) {
            var f = a[r]
            if (f != null)
              switch (r) {
                case 'src':
                  n = !0
                  break
                case 'srcSet':
                  i = !0
                  break
                case 'children':
                case 'dangerouslySetInnerHTML':
                  throw Error(o(137, e))
                default:
                  St(t, e, r, f, a, null)
              }
          }
        ;(i && St(t, e, 'srcSet', a.srcSet, a, null), n && St(t, e, 'src', a.src, a, null))
        return
      case 'input':
        ht('invalid', t)
        var m = (r = f = i = null),
          b = null,
          G = null
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var L = a[n]
            if (L != null)
              switch (n) {
                case 'name':
                  i = L
                  break
                case 'type':
                  f = L
                  break
                case 'checked':
                  b = L
                  break
                case 'defaultChecked':
                  G = L
                  break
                case 'value':
                  r = L
                  break
                case 'defaultValue':
                  m = L
                  break
                case 'children':
                case 'dangerouslySetInnerHTML':
                  if (L != null) throw Error(o(137, e))
                  break
                default:
                  St(t, e, n, L, a, null)
              }
          }
        ;(ts(t, r, m, b, G, f, i, !1), pi(t))
        return
      case 'select':
        ;(ht('invalid', t), (n = f = r = null))
        for (i in a)
          if (a.hasOwnProperty(i) && ((m = a[i]), m != null))
            switch (i) {
              case 'value':
                r = m
                break
              case 'defaultValue':
                f = m
                break
              case 'multiple':
                n = m
              default:
                St(t, e, i, m, a, null)
            }
        ;((e = r),
          (a = f),
          (t.multiple = !!n),
          e != null ? gn(t, !!n, e, !1) : a != null && gn(t, !!n, a, !0))
        return
      case 'textarea':
        ;(ht('invalid', t), (r = i = n = null))
        for (f in a)
          if (a.hasOwnProperty(f) && ((m = a[f]), m != null))
            switch (f) {
              case 'value':
                n = m
                break
              case 'defaultValue':
                i = m
                break
              case 'children':
                r = m
                break
              case 'dangerouslySetInnerHTML':
                if (m != null) throw Error(o(91))
                break
              default:
                St(t, e, f, m, a, null)
            }
        ;(as(t, n, i, r), pi(t))
        return
      case 'option':
        for (b in a)
          if (a.hasOwnProperty(b) && ((n = a[b]), n != null))
            switch (b) {
              case 'selected':
                t.selected = n && typeof n != 'function' && typeof n != 'symbol'
                break
              default:
                St(t, e, b, n, a, null)
            }
        return
      case 'dialog':
        ;(ht('beforetoggle', t), ht('toggle', t), ht('cancel', t), ht('close', t))
        break
      case 'iframe':
      case 'object':
        ht('load', t)
        break
      case 'video':
      case 'audio':
        for (n = 0; n < Hl.length; n++) ht(Hl[n], t)
        break
      case 'image':
        ;(ht('error', t), ht('load', t))
        break
      case 'details':
        ht('toggle', t)
        break
      case 'embed':
      case 'source':
      case 'link':
        ;(ht('error', t), ht('load', t))
      case 'area':
      case 'base':
      case 'br':
      case 'col':
      case 'hr':
      case 'keygen':
      case 'meta':
      case 'param':
      case 'track':
      case 'wbr':
      case 'menuitem':
        for (G in a)
          if (a.hasOwnProperty(G) && ((n = a[G]), n != null))
            switch (G) {
              case 'children':
              case 'dangerouslySetInnerHTML':
                throw Error(o(137, e))
              default:
                St(t, e, G, n, a, null)
            }
        return
      default:
        if (lr(e)) {
          for (L in a)
            a.hasOwnProperty(L) && ((n = a[L]), n !== void 0 && Xo(t, e, L, n, a, void 0))
          return
        }
    }
    for (m in a) a.hasOwnProperty(m) && ((n = a[m]), n != null && St(t, e, m, n, a, null))
  }
  function $g(t, e, a, n) {
    switch (e) {
      case 'div':
      case 'span':
      case 'svg':
      case 'path':
      case 'a':
      case 'g':
      case 'p':
      case 'li':
        break
      case 'input':
        var i = null,
          r = null,
          f = null,
          m = null,
          b = null,
          G = null,
          L = null
        for (O in a) {
          var Y = a[O]
          if (a.hasOwnProperty(O) && Y != null)
            switch (O) {
              case 'checked':
                break
              case 'value':
                break
              case 'defaultValue':
                b = Y
              default:
                n.hasOwnProperty(O) || St(t, e, O, null, n, Y)
            }
        }
        for (var x in n) {
          var O = n[x]
          if (((Y = a[x]), n.hasOwnProperty(x) && (O != null || Y != null)))
            switch (x) {
              case 'type':
                r = O
                break
              case 'name':
                i = O
                break
              case 'checked':
                G = O
                break
              case 'defaultChecked':
                L = O
                break
              case 'value':
                f = O
                break
              case 'defaultValue':
                m = O
                break
              case 'children':
              case 'dangerouslySetInnerHTML':
                if (O != null) throw Error(o(137, e))
                break
              default:
                O !== Y && St(t, e, x, O, n, Y)
            }
        }
        ar(t, f, m, b, G, L, r, i)
        return
      case 'select':
        O = f = m = x = null
        for (r in a)
          if (((b = a[r]), a.hasOwnProperty(r) && b != null))
            switch (r) {
              case 'value':
                break
              case 'multiple':
                O = b
              default:
                n.hasOwnProperty(r) || St(t, e, r, null, n, b)
            }
        for (i in n)
          if (((r = n[i]), (b = a[i]), n.hasOwnProperty(i) && (r != null || b != null)))
            switch (i) {
              case 'value':
                x = r
                break
              case 'defaultValue':
                m = r
                break
              case 'multiple':
                f = r
              default:
                r !== b && St(t, e, i, r, n, b)
            }
        ;((e = m),
          (a = f),
          (n = O),
          x != null
            ? gn(t, !!a, x, !1)
            : !!n != !!a && (e != null ? gn(t, !!a, e, !0) : gn(t, !!a, a ? [] : '', !1)))
        return
      case 'textarea':
        O = x = null
        for (m in a)
          if (((i = a[m]), a.hasOwnProperty(m) && i != null && !n.hasOwnProperty(m)))
            switch (m) {
              case 'value':
                break
              case 'children':
                break
              default:
                St(t, e, m, null, n, i)
            }
        for (f in n)
          if (((i = n[f]), (r = a[f]), n.hasOwnProperty(f) && (i != null || r != null)))
            switch (f) {
              case 'value':
                x = i
                break
              case 'defaultValue':
                O = i
                break
              case 'children':
                break
              case 'dangerouslySetInnerHTML':
                if (i != null) throw Error(o(91))
                break
              default:
                i !== r && St(t, e, f, i, n, r)
            }
        es(t, x, O)
        return
      case 'option':
        for (var it in a)
          if (((x = a[it]), a.hasOwnProperty(it) && x != null && !n.hasOwnProperty(it)))
            switch (it) {
              case 'selected':
                t.selected = !1
                break
              default:
                St(t, e, it, null, n, x)
            }
        for (b in n)
          if (((x = n[b]), (O = a[b]), n.hasOwnProperty(b) && x !== O && (x != null || O != null)))
            switch (b) {
              case 'selected':
                t.selected = x && typeof x != 'function' && typeof x != 'symbol'
                break
              default:
                St(t, e, b, x, n, O)
            }
        return
      case 'img':
      case 'link':
      case 'area':
      case 'base':
      case 'br':
      case 'col':
      case 'embed':
      case 'hr':
      case 'keygen':
      case 'meta':
      case 'param':
      case 'source':
      case 'track':
      case 'wbr':
      case 'menuitem':
        for (var nt in a)
          ((x = a[nt]),
            a.hasOwnProperty(nt) && x != null && !n.hasOwnProperty(nt) && St(t, e, nt, null, n, x))
        for (G in n)
          if (((x = n[G]), (O = a[G]), n.hasOwnProperty(G) && x !== O && (x != null || O != null)))
            switch (G) {
              case 'children':
              case 'dangerouslySetInnerHTML':
                if (x != null) throw Error(o(137, e))
                break
              default:
                St(t, e, G, x, n, O)
            }
        return
      default:
        if (lr(e)) {
          for (var Et in a)
            ((x = a[Et]),
              a.hasOwnProperty(Et) &&
                x !== void 0 &&
                !n.hasOwnProperty(Et) &&
                Xo(t, e, Et, void 0, n, x))
          for (L in n)
            ((x = n[L]),
              (O = a[L]),
              !n.hasOwnProperty(L) ||
                x === O ||
                (x === void 0 && O === void 0) ||
                Xo(t, e, L, x, n, O))
          return
        }
    }
    for (var A in a)
      ((x = a[A]),
        a.hasOwnProperty(A) && x != null && !n.hasOwnProperty(A) && St(t, e, A, null, n, x))
    for (Y in n)
      ((x = n[Y]),
        (O = a[Y]),
        !n.hasOwnProperty(Y) || x === O || (x == null && O == null) || St(t, e, Y, x, n, O))
  }
  var Vo = null,
    Qo = null
  function du(t) {
    return t.nodeType === 9 ? t : t.ownerDocument
  }
  function ld(t) {
    switch (t) {
      case 'http://www.w3.org/2000/svg':
        return 1
      case 'http://www.w3.org/1998/Math/MathML':
        return 2
      default:
        return 0
    }
  }
  function id(t, e) {
    if (t === 0)
      switch (e) {
        case 'svg':
          return 1
        case 'math':
          return 2
        default:
          return 0
      }
    return t === 1 && e === 'foreignObject' ? 0 : t
  }
  function Ko(t, e) {
    return (
      t === 'textarea' ||
      t === 'noscript' ||
      typeof e.children == 'string' ||
      typeof e.children == 'number' ||
      typeof e.children == 'bigint' ||
      (typeof e.dangerouslySetInnerHTML == 'object' &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    )
  }
  var Zo = null
  function Fg() {
    var t = window.event
    return t && t.type === 'popstate' ? (t === Zo ? !1 : ((Zo = t), !0)) : ((Zo = null), !1)
  }
  var ud = typeof setTimeout == 'function' ? setTimeout : void 0,
    Wg = typeof clearTimeout == 'function' ? clearTimeout : void 0,
    rd = typeof Promise == 'function' ? Promise : void 0,
    Pg =
      typeof queueMicrotask == 'function'
        ? queueMicrotask
        : typeof rd < 'u'
          ? function (t) {
              return rd.resolve(null).then(t).catch(Ig)
            }
          : ud
  function Ig(t) {
    setTimeout(function () {
      throw t
    })
  }
  function Na(t) {
    return t === 'head'
  }
  function od(t, e) {
    var a = e,
      n = 0,
      i = 0
    do {
      var r = a.nextSibling
      if ((t.removeChild(a), r && r.nodeType === 8))
        if (((a = r.data), a === '/$')) {
          if (0 < n && 8 > n) {
            a = n
            var f = t.ownerDocument
            if ((a & 1 && ql(f.documentElement), a & 2 && ql(f.body), a & 4))
              for (a = f.head, ql(a), f = a.firstChild; f; ) {
                var m = f.nextSibling,
                  b = f.nodeName
                ;(f[el] ||
                  b === 'SCRIPT' ||
                  b === 'STYLE' ||
                  (b === 'LINK' && f.rel.toLowerCase() === 'stylesheet') ||
                  a.removeChild(f),
                  (f = m))
              }
          }
          if (i === 0) {
            ;(t.removeChild(r), Jl(e))
            return
          }
          i--
        } else a === '$' || a === '$?' || a === '$!' ? i++ : (n = a.charCodeAt(0) - 48)
      else n = 0
      a = r
    } while (a)
    Jl(e)
  }
  function Jo(t) {
    var e = t.firstChild
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e
      switch (((e = e.nextSibling), a.nodeName)) {
        case 'HTML':
        case 'HEAD':
        case 'BODY':
          ;(Jo(a), Pu(a))
          continue
        case 'SCRIPT':
        case 'STYLE':
          continue
        case 'LINK':
          if (a.rel.toLowerCase() === 'stylesheet') continue
      }
      t.removeChild(a)
    }
  }
  function ty(t, e, a, n) {
    for (; t.nodeType === 1; ) {
      var i = a
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== 'INPUT' || t.type !== 'hidden')) break
      } else if (n) {
        if (!t[el])
          switch (e) {
            case 'meta':
              if (!t.hasAttribute('itemprop')) break
              return t
            case 'link':
              if (
                ((r = t.getAttribute('rel')),
                r === 'stylesheet' && t.hasAttribute('data-precedence'))
              )
                break
              if (
                r !== i.rel ||
                t.getAttribute('href') !== (i.href == null || i.href === '' ? null : i.href) ||
                t.getAttribute('crossorigin') !== (i.crossOrigin == null ? null : i.crossOrigin) ||
                t.getAttribute('title') !== (i.title == null ? null : i.title)
              )
                break
              return t
            case 'style':
              if (t.hasAttribute('data-precedence')) break
              return t
            case 'script':
              if (
                ((r = t.getAttribute('src')),
                (r !== (i.src == null ? null : i.src) ||
                  t.getAttribute('type') !== (i.type == null ? null : i.type) ||
                  t.getAttribute('crossorigin') !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  r &&
                  t.hasAttribute('async') &&
                  !t.hasAttribute('itemprop'))
              )
                break
              return t
            default:
              return t
          }
      } else if (e === 'input' && t.type === 'hidden') {
        var r = i.name == null ? null : '' + i.name
        if (i.type === 'hidden' && t.getAttribute('name') === r) return t
      } else return t
      if (((t = Be(t.nextSibling)), t === null)) break
    }
    return null
  }
  function ey(t, e, a) {
    if (e === '') return null
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== 'INPUT' || t.type !== 'hidden') && !a) ||
        ((t = Be(t.nextSibling)), t === null)
      )
        return null
    return t
  }
  function $o(t) {
    return t.data === '$!' || (t.data === '$?' && t.ownerDocument.readyState === 'complete')
  }
  function ay(t, e) {
    var a = t.ownerDocument
    if (t.data !== '$?' || a.readyState === 'complete') e()
    else {
      var n = function () {
        ;(e(), a.removeEventListener('DOMContentLoaded', n))
      }
      ;(a.addEventListener('DOMContentLoaded', n), (t._reactRetry = n))
    }
  }
  function Be(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType
      if (e === 1 || e === 3) break
      if (e === 8) {
        if (((e = t.data), e === '$' || e === '$!' || e === '$?' || e === 'F!' || e === 'F')) break
        if (e === '/$') return null
      }
    }
    return t
  }
  var Fo = null
  function cd(t) {
    t = t.previousSibling
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data
        if (a === '$' || a === '$!' || a === '$?') {
          if (e === 0) return t
          e--
        } else a === '/$' && e++
      }
      t = t.previousSibling
    }
    return null
  }
  function sd(t, e, a) {
    switch (((e = du(a)), t)) {
      case 'html':
        if (((t = e.documentElement), !t)) throw Error(o(452))
        return t
      case 'head':
        if (((t = e.head), !t)) throw Error(o(453))
        return t
      case 'body':
        if (((t = e.body), !t)) throw Error(o(454))
        return t
      default:
        throw Error(o(451))
    }
  }
  function ql(t) {
    for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0])
    Pu(t)
  }
  var ze = new Map(),
    fd = new Set()
  function mu(t) {
    return typeof t.getRootNode == 'function'
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument
  }
  var ra = Z.d
  Z.d = { f: ny, r: ly, D: iy, C: uy, L: ry, m: oy, X: sy, S: cy, M: fy }
  function ny() {
    var t = ra.f(),
      e = lu()
    return t || e
  }
  function ly(t) {
    var e = fn(t)
    e !== null && e.tag === 5 && e.type === 'form' ? Nf(e) : ra.r(t)
  }
  var Qn = typeof document > 'u' ? null : document
  function dd(t, e, a) {
    var n = Qn
    if (n && typeof e == 'string' && e) {
      var i = Ge(e)
      ;((i = 'link[rel="' + t + '"][href="' + i + '"]'),
        typeof a == 'string' && (i += '[crossorigin="' + a + '"]'),
        fd.has(i) ||
          (fd.add(i),
          (t = { rel: t, crossOrigin: a, href: e }),
          n.querySelector(i) === null &&
            ((e = n.createElement('link')), Wt(e, 'link', t), Qt(e), n.head.appendChild(e))))
    }
  }
  function iy(t) {
    ;(ra.D(t), dd('dns-prefetch', t, null))
  }
  function uy(t, e) {
    ;(ra.C(t, e), dd('preconnect', t, e))
  }
  function ry(t, e, a) {
    ra.L(t, e, a)
    var n = Qn
    if (n && t && e) {
      var i = 'link[rel="preload"][as="' + Ge(e) + '"]'
      e === 'image' && a && a.imageSrcSet
        ? ((i += '[imagesrcset="' + Ge(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == 'string' && (i += '[imagesizes="' + Ge(a.imageSizes) + '"]'))
        : (i += '[href="' + Ge(t) + '"]')
      var r = i
      switch (e) {
        case 'style':
          r = Kn(t)
          break
        case 'script':
          r = Zn(t)
      }
      ze.has(r) ||
        ((t = T(
          { rel: 'preload', href: e === 'image' && a && a.imageSrcSet ? void 0 : t, as: e },
          a
        )),
        ze.set(r, t),
        n.querySelector(i) !== null ||
          (e === 'style' && n.querySelector(Yl(r))) ||
          (e === 'script' && n.querySelector(kl(r))) ||
          ((e = n.createElement('link')), Wt(e, 'link', t), Qt(e), n.head.appendChild(e)))
    }
  }
  function oy(t, e) {
    ra.m(t, e)
    var a = Qn
    if (a && t) {
      var n = e && typeof e.as == 'string' ? e.as : 'script',
        i = 'link[rel="modulepreload"][as="' + Ge(n) + '"][href="' + Ge(t) + '"]',
        r = i
      switch (n) {
        case 'audioworklet':
        case 'paintworklet':
        case 'serviceworker':
        case 'sharedworker':
        case 'worker':
        case 'script':
          r = Zn(t)
      }
      if (
        !ze.has(r) &&
        ((t = T({ rel: 'modulepreload', href: t }, e)), ze.set(r, t), a.querySelector(i) === null)
      ) {
        switch (n) {
          case 'audioworklet':
          case 'paintworklet':
          case 'serviceworker':
          case 'sharedworker':
          case 'worker':
          case 'script':
            if (a.querySelector(kl(r))) return
        }
        ;((n = a.createElement('link')), Wt(n, 'link', t), Qt(n), a.head.appendChild(n))
      }
    }
  }
  function cy(t, e, a) {
    ra.S(t, e, a)
    var n = Qn
    if (n && t) {
      var i = dn(n).hoistableStyles,
        r = Kn(t)
      e = e || 'default'
      var f = i.get(r)
      if (!f) {
        var m = { loading: 0, preload: null }
        if ((f = n.querySelector(Yl(r)))) m.loading = 5
        else {
          ;((t = T({ rel: 'stylesheet', href: t, 'data-precedence': e }, a)),
            (a = ze.get(r)) && Wo(t, a))
          var b = (f = n.createElement('link'))
          ;(Qt(b),
            Wt(b, 'link', t),
            (b._p = new Promise(function (G, L) {
              ;((b.onload = G), (b.onerror = L))
            })),
            b.addEventListener('load', function () {
              m.loading |= 1
            }),
            b.addEventListener('error', function () {
              m.loading |= 2
            }),
            (m.loading |= 4),
            hu(f, e, n))
        }
        ;((f = { type: 'stylesheet', instance: f, count: 1, state: m }), i.set(r, f))
      }
    }
  }
  function sy(t, e) {
    ra.X(t, e)
    var a = Qn
    if (a && t) {
      var n = dn(a).hoistableScripts,
        i = Zn(t),
        r = n.get(i)
      r ||
        ((r = a.querySelector(kl(i))),
        r ||
          ((t = T({ src: t, async: !0 }, e)),
          (e = ze.get(i)) && Po(t, e),
          (r = a.createElement('script')),
          Qt(r),
          Wt(r, 'link', t),
          a.head.appendChild(r)),
        (r = { type: 'script', instance: r, count: 1, state: null }),
        n.set(i, r))
    }
  }
  function fy(t, e) {
    ra.M(t, e)
    var a = Qn
    if (a && t) {
      var n = dn(a).hoistableScripts,
        i = Zn(t),
        r = n.get(i)
      r ||
        ((r = a.querySelector(kl(i))),
        r ||
          ((t = T({ src: t, async: !0, type: 'module' }, e)),
          (e = ze.get(i)) && Po(t, e),
          (r = a.createElement('script')),
          Qt(r),
          Wt(r, 'link', t),
          a.head.appendChild(r)),
        (r = { type: 'script', instance: r, count: 1, state: null }),
        n.set(i, r))
    }
  }
  function md(t, e, a, n) {
    var i = (i = at.current) ? mu(i) : null
    if (!i) throw Error(o(446))
    switch (t) {
      case 'meta':
      case 'title':
        return null
      case 'style':
        return typeof a.precedence == 'string' && typeof a.href == 'string'
          ? ((e = Kn(a.href)),
            (a = dn(i).hoistableStyles),
            (n = a.get(e)),
            n || ((n = { type: 'style', instance: null, count: 0, state: null }), a.set(e, n)),
            n)
          : { type: 'void', instance: null, count: 0, state: null }
      case 'link':
        if (
          a.rel === 'stylesheet' &&
          typeof a.href == 'string' &&
          typeof a.precedence == 'string'
        ) {
          t = Kn(a.href)
          var r = dn(i).hoistableStyles,
            f = r.get(t)
          if (
            (f ||
              ((i = i.ownerDocument || i),
              (f = {
                type: 'stylesheet',
                instance: null,
                count: 0,
                state: { loading: 0, preload: null }
              }),
              r.set(t, f),
              (r = i.querySelector(Yl(t))) && !r._p && ((f.instance = r), (f.state.loading = 5)),
              ze.has(t) ||
                ((a = {
                  rel: 'preload',
                  as: 'style',
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy
                }),
                ze.set(t, a),
                r || dy(i, t, a, f.state))),
            e && n === null)
          )
            throw Error(o(528, ''))
          return f
        }
        if (e && n !== null) throw Error(o(529, ''))
        return null
      case 'script':
        return (
          (e = a.async),
          (a = a.src),
          typeof a == 'string' && e && typeof e != 'function' && typeof e != 'symbol'
            ? ((e = Zn(a)),
              (a = dn(i).hoistableScripts),
              (n = a.get(e)),
              n || ((n = { type: 'script', instance: null, count: 0, state: null }), a.set(e, n)),
              n)
            : { type: 'void', instance: null, count: 0, state: null }
        )
      default:
        throw Error(o(444, t))
    }
  }
  function Kn(t) {
    return 'href="' + Ge(t) + '"'
  }
  function Yl(t) {
    return 'link[rel="stylesheet"][' + t + ']'
  }
  function hd(t) {
    return T({}, t, { 'data-precedence': t.precedence, precedence: null })
  }
  function dy(t, e, a, n) {
    t.querySelector('link[rel="preload"][as="style"][' + e + ']')
      ? (n.loading = 1)
      : ((e = t.createElement('link')),
        (n.preload = e),
        e.addEventListener('load', function () {
          return (n.loading |= 1)
        }),
        e.addEventListener('error', function () {
          return (n.loading |= 2)
        }),
        Wt(e, 'link', a),
        Qt(e),
        t.head.appendChild(e))
  }
  function Zn(t) {
    return '[src="' + Ge(t) + '"]'
  }
  function kl(t) {
    return 'script[async]' + t
  }
  function gd(t, e, a) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case 'style':
          var n = t.querySelector('style[data-href~="' + Ge(a.href) + '"]')
          if (n) return ((e.instance = n), Qt(n), n)
          var i = T({}, a, {
            'data-href': a.href,
            'data-precedence': a.precedence,
            href: null,
            precedence: null
          })
          return (
            (n = (t.ownerDocument || t).createElement('style')),
            Qt(n),
            Wt(n, 'style', i),
            hu(n, a.precedence, t),
            (e.instance = n)
          )
        case 'stylesheet':
          i = Kn(a.href)
          var r = t.querySelector(Yl(i))
          if (r) return ((e.state.loading |= 4), (e.instance = r), Qt(r), r)
          ;((n = hd(a)),
            (i = ze.get(i)) && Wo(n, i),
            (r = (t.ownerDocument || t).createElement('link')),
            Qt(r))
          var f = r
          return (
            (f._p = new Promise(function (m, b) {
              ;((f.onload = m), (f.onerror = b))
            })),
            Wt(r, 'link', n),
            (e.state.loading |= 4),
            hu(r, a.precedence, t),
            (e.instance = r)
          )
        case 'script':
          return (
            (r = Zn(a.src)),
            (i = t.querySelector(kl(r)))
              ? ((e.instance = i), Qt(i), i)
              : ((n = a),
                (i = ze.get(r)) && ((n = T({}, a)), Po(n, i)),
                (t = t.ownerDocument || t),
                (i = t.createElement('script')),
                Qt(i),
                Wt(i, 'link', n),
                t.head.appendChild(i),
                (e.instance = i))
          )
        case 'void':
          return null
        default:
          throw Error(o(443, e.type))
      }
    else
      e.type === 'stylesheet' &&
        (e.state.loading & 4) === 0 &&
        ((n = e.instance), (e.state.loading |= 4), hu(n, a.precedence, t))
    return e.instance
  }
  function hu(t, e, a) {
    for (
      var n = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),
        i = n.length ? n[n.length - 1] : null,
        r = i,
        f = 0;
      f < n.length;
      f++
    ) {
      var m = n[f]
      if (m.dataset.precedence === e) r = m
      else if (r !== i) break
    }
    r
      ? r.parentNode.insertBefore(t, r.nextSibling)
      : ((e = a.nodeType === 9 ? a.head : a), e.insertBefore(t, e.firstChild))
  }
  function Wo(t, e) {
    ;(t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title))
  }
  function Po(t, e) {
    ;(t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity))
  }
  var gu = null
  function yd(t, e, a) {
    if (gu === null) {
      var n = new Map(),
        i = (gu = new Map())
      i.set(a, n)
    } else ((i = gu), (n = i.get(a)), n || ((n = new Map()), i.set(a, n)))
    if (n.has(t)) return n
    for (n.set(t, null), a = a.getElementsByTagName(t), i = 0; i < a.length; i++) {
      var r = a[i]
      if (
        !(r[el] || r[Pt] || (t === 'link' && r.getAttribute('rel') === 'stylesheet')) &&
        r.namespaceURI !== 'http://www.w3.org/2000/svg'
      ) {
        var f = r.getAttribute(e) || ''
        f = t + f
        var m = n.get(f)
        m ? m.push(r) : n.set(f, [r])
      }
    }
    return n
  }
  function pd(t, e, a) {
    ;((t = t.ownerDocument || t),
      t.head.insertBefore(a, e === 'title' ? t.querySelector('head > title') : null))
  }
  function my(t, e, a) {
    if (a === 1 || e.itemProp != null) return !1
    switch (t) {
      case 'meta':
      case 'title':
        return !0
      case 'style':
        if (typeof e.precedence != 'string' || typeof e.href != 'string' || e.href === '') break
        return !0
      case 'link':
        if (
          typeof e.rel != 'string' ||
          typeof e.href != 'string' ||
          e.href === '' ||
          e.onLoad ||
          e.onError
        )
          break
        switch (e.rel) {
          case 'stylesheet':
            return ((t = e.disabled), typeof e.precedence == 'string' && t == null)
          default:
            return !0
        }
      case 'script':
        if (
          e.async &&
          typeof e.async != 'function' &&
          typeof e.async != 'symbol' &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == 'string'
        )
          return !0
    }
    return !1
  }
  function vd(t) {
    return !(t.type === 'stylesheet' && (t.state.loading & 3) === 0)
  }
  var Xl = null
  function hy() {}
  function gy(t, e, a) {
    if (Xl === null) throw Error(o(475))
    var n = Xl
    if (
      e.type === 'stylesheet' &&
      (typeof a.media != 'string' || matchMedia(a.media).matches !== !1) &&
      (e.state.loading & 4) === 0
    ) {
      if (e.instance === null) {
        var i = Kn(a.href),
          r = t.querySelector(Yl(i))
        if (r) {
          ;((t = r._p),
            t !== null &&
              typeof t == 'object' &&
              typeof t.then == 'function' &&
              (n.count++, (n = yu.bind(n)), t.then(n, n)),
            (e.state.loading |= 4),
            (e.instance = r),
            Qt(r))
          return
        }
        ;((r = t.ownerDocument || t),
          (a = hd(a)),
          (i = ze.get(i)) && Wo(a, i),
          (r = r.createElement('link')),
          Qt(r))
        var f = r
        ;((f._p = new Promise(function (m, b) {
          ;((f.onload = m), (f.onerror = b))
        })),
          Wt(r, 'link', a),
          (e.instance = r))
      }
      ;(n.stylesheets === null && (n.stylesheets = new Map()),
        n.stylesheets.set(e, t),
        (t = e.state.preload) &&
          (e.state.loading & 3) === 0 &&
          (n.count++,
          (e = yu.bind(n)),
          t.addEventListener('load', e),
          t.addEventListener('error', e)))
    }
  }
  function yy() {
    if (Xl === null) throw Error(o(475))
    var t = Xl
    return (
      t.stylesheets && t.count === 0 && Io(t, t.stylesheets),
      0 < t.count
        ? function (e) {
            var a = setTimeout(function () {
              if ((t.stylesheets && Io(t, t.stylesheets), t.unsuspend)) {
                var n = t.unsuspend
                ;((t.unsuspend = null), n())
              }
            }, 6e4)
            return (
              (t.unsuspend = e),
              function () {
                ;((t.unsuspend = null), clearTimeout(a))
              }
            )
          }
        : null
    )
  }
  function yu() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) Io(this, this.stylesheets)
      else if (this.unsuspend) {
        var t = this.unsuspend
        ;((this.unsuspend = null), t())
      }
    }
  }
  var pu = null
  function Io(t, e) {
    ;((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++, (pu = new Map()), e.forEach(py, t), (pu = null), yu.call(t)))
  }
  function py(t, e) {
    if (!(e.state.loading & 4)) {
      var a = pu.get(t)
      if (a) var n = a.get(null)
      else {
        ;((a = new Map()), pu.set(t, a))
        for (
          var i = t.querySelectorAll('link[data-precedence],style[data-precedence]'), r = 0;
          r < i.length;
          r++
        ) {
          var f = i[r]
          ;(f.nodeName === 'LINK' || f.getAttribute('media') !== 'not all') &&
            (a.set(f.dataset.precedence, f), (n = f))
        }
        n && a.set(null, n)
      }
      ;((i = e.instance),
        (f = i.getAttribute('data-precedence')),
        (r = a.get(f) || n),
        r === n && a.set(null, i),
        a.set(f, i),
        this.count++,
        (n = yu.bind(this)),
        i.addEventListener('load', n),
        i.addEventListener('error', n),
        r
          ? r.parentNode.insertBefore(i, r.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t), t.insertBefore(i, t.firstChild)),
        (e.state.loading |= 4))
    }
  }
  var Vl = {
    $$typeof: q,
    Provider: null,
    Consumer: null,
    _currentValue: tt,
    _currentValue2: tt,
    _threadCount: 0
  }
  function vy(t, e, a, n, i, r, f, m) {
    ;((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Ju(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Ju(0)),
      (this.hiddenUpdates = Ju(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = i),
      (this.onCaughtError = r),
      (this.onRecoverableError = f),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = m),
      (this.incompleteTransitions = new Map()))
  }
  function Td(t, e, a, n, i, r, f, m, b, G, L, Y) {
    return (
      (t = new vy(t, e, a, f, m, b, G, Y)),
      (e = 1),
      r === !0 && (e |= 24),
      (r = ve(3, null, null, e)),
      (t.current = r),
      (r.stateNode = t),
      (e = zr()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (r.memoizedState = { element: n, isDehydrated: a, cache: e }),
      Lr(r),
      t
    )
  }
  function bd(t) {
    return t ? ((t = En), t) : En
  }
  function Md(t, e, a, n, i, r) {
    ;((i = bd(i)),
      n.context === null ? (n.context = i) : (n.pendingContext = i),
      (n = va(e)),
      (n.payload = { element: a }),
      (r = r === void 0 ? null : r),
      r !== null && (n.callback = r),
      (a = Ta(t, n, e)),
      a !== null && (Se(a, t, e), bl(a, t, e)))
  }
  function Ad(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var a = t.retryLane
      t.retryLane = a !== 0 && a < e ? a : e
    }
  }
  function tc(t, e) {
    ;(Ad(t, e), (t = t.alternate) && Ad(t, e))
  }
  function Sd(t) {
    if (t.tag === 13) {
      var e = Sn(t, 67108864)
      ;(e !== null && Se(e, t, 67108864), tc(t, 67108864))
    }
  }
  var vu = !0
  function Ty(t, e, a, n) {
    var i = B.T
    B.T = null
    var r = Z.p
    try {
      ;((Z.p = 2), ec(t, e, a, n))
    } finally {
      ;((Z.p = r), (B.T = i))
    }
  }
  function by(t, e, a, n) {
    var i = B.T
    B.T = null
    var r = Z.p
    try {
      ;((Z.p = 8), ec(t, e, a, n))
    } finally {
      ;((Z.p = r), (B.T = i))
    }
  }
  function ec(t, e, a, n) {
    if (vu) {
      var i = ac(n)
      if (i === null) (ko(t, e, n, Tu, a), _d(t, n))
      else if (Ay(i, t, e, a, n)) n.stopPropagation()
      else if ((_d(t, n), e & 4 && -1 < My.indexOf(t))) {
        for (; i !== null; ) {
          var r = fn(i)
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (((r = r.stateNode), r.current.memoizedState.isDehydrated)) {
                  var f = Ha(r.pendingLanes)
                  if (f !== 0) {
                    var m = r
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; f; ) {
                      var b = 1 << (31 - ye(f))
                      ;((m.entanglements[1] |= b), (f &= ~b))
                    }
                    ;(Xe(r), (bt & 6) === 0 && ((au = He() + 500), Ll(0)))
                  }
                }
                break
              case 13:
                ;((m = Sn(r, 2)), m !== null && Se(m, r, 2), lu(), tc(r, 2))
            }
          if (((r = ac(n)), r === null && ko(t, e, n, Tu, a), r === i)) break
          i = r
        }
        i !== null && n.stopPropagation()
      } else ko(t, e, n, null, a)
    }
  }
  function ac(t) {
    return ((t = ur(t)), nc(t))
  }
  var Tu = null
  function nc(t) {
    if (((Tu = null), (t = sn(t)), t !== null)) {
      var e = d(t)
      if (e === null) t = null
      else {
        var a = e.tag
        if (a === 13) {
          if (((t = h(e)), t !== null)) return t
          t = null
        } else if (a === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null
          t = null
        } else e !== t && (t = null)
      }
    }
    return ((Tu = t), null)
  }
  function Ed(t) {
    switch (t) {
      case 'beforetoggle':
      case 'cancel':
      case 'click':
      case 'close':
      case 'contextmenu':
      case 'copy':
      case 'cut':
      case 'auxclick':
      case 'dblclick':
      case 'dragend':
      case 'dragstart':
      case 'drop':
      case 'focusin':
      case 'focusout':
      case 'input':
      case 'invalid':
      case 'keydown':
      case 'keypress':
      case 'keyup':
      case 'mousedown':
      case 'mouseup':
      case 'paste':
      case 'pause':
      case 'play':
      case 'pointercancel':
      case 'pointerdown':
      case 'pointerup':
      case 'ratechange':
      case 'reset':
      case 'resize':
      case 'seeked':
      case 'submit':
      case 'toggle':
      case 'touchcancel':
      case 'touchend':
      case 'touchstart':
      case 'volumechange':
      case 'change':
      case 'selectionchange':
      case 'textInput':
      case 'compositionstart':
      case 'compositionend':
      case 'compositionupdate':
      case 'beforeblur':
      case 'afterblur':
      case 'beforeinput':
      case 'blur':
      case 'fullscreenchange':
      case 'focus':
      case 'hashchange':
      case 'popstate':
      case 'select':
      case 'selectstart':
        return 2
      case 'drag':
      case 'dragenter':
      case 'dragexit':
      case 'dragleave':
      case 'dragover':
      case 'mousemove':
      case 'mouseout':
      case 'mouseover':
      case 'pointermove':
      case 'pointerout':
      case 'pointerover':
      case 'scroll':
      case 'touchmove':
      case 'wheel':
      case 'mouseenter':
      case 'mouseleave':
      case 'pointerenter':
      case 'pointerleave':
        return 8
      case 'message':
        switch (uh()) {
          case Lc:
            return 2
          case Hc:
            return 8
          case fi:
          case rh:
            return 32
          case jc:
            return 268435456
          default:
            return 32
        }
      default:
        return 32
    }
  }
  var lc = !1,
    wa = null,
    za = null,
    Da = null,
    Ql = new Map(),
    Kl = new Map(),
    Ua = [],
    My =
      'mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset'.split(
        ' '
      )
  function _d(t, e) {
    switch (t) {
      case 'focusin':
      case 'focusout':
        wa = null
        break
      case 'dragenter':
      case 'dragleave':
        za = null
        break
      case 'mouseover':
      case 'mouseout':
        Da = null
        break
      case 'pointerover':
      case 'pointerout':
        Ql.delete(e.pointerId)
        break
      case 'gotpointercapture':
      case 'lostpointercapture':
        Kl.delete(e.pointerId)
    }
  }
  function Zl(t, e, a, n, i, r) {
    return t === null || t.nativeEvent !== r
      ? ((t = {
          blockedOn: e,
          domEventName: a,
          eventSystemFlags: n,
          nativeEvent: r,
          targetContainers: [i]
        }),
        e !== null && ((e = fn(e)), e !== null && Sd(e)),
        t)
      : ((t.eventSystemFlags |= n),
        (e = t.targetContainers),
        i !== null && e.indexOf(i) === -1 && e.push(i),
        t)
  }
  function Ay(t, e, a, n, i) {
    switch (e) {
      case 'focusin':
        return ((wa = Zl(wa, t, e, a, n, i)), !0)
      case 'dragenter':
        return ((za = Zl(za, t, e, a, n, i)), !0)
      case 'mouseover':
        return ((Da = Zl(Da, t, e, a, n, i)), !0)
      case 'pointerover':
        var r = i.pointerId
        return (Ql.set(r, Zl(Ql.get(r) || null, t, e, a, n, i)), !0)
      case 'gotpointercapture':
        return ((r = i.pointerId), Kl.set(r, Zl(Kl.get(r) || null, t, e, a, n, i)), !0)
    }
    return !1
  }
  function Gd(t) {
    var e = sn(t.target)
    if (e !== null) {
      var a = d(e)
      if (a !== null) {
        if (((e = a.tag), e === 13)) {
          if (((e = h(a)), e !== null)) {
            ;((t.blockedOn = e),
              gh(t.priority, function () {
                if (a.tag === 13) {
                  var n = Ae()
                  n = $u(n)
                  var i = Sn(a, n)
                  ;(i !== null && Se(i, a, n), tc(a, n))
                }
              }))
            return
          }
        } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null
          return
        }
      }
    }
    t.blockedOn = null
  }
  function bu(t) {
    if (t.blockedOn !== null) return !1
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = ac(t.nativeEvent)
      if (a === null) {
        a = t.nativeEvent
        var n = new a.constructor(a.type, a)
        ;((ir = n), a.target.dispatchEvent(n), (ir = null))
      } else return ((e = fn(a)), e !== null && Sd(e), (t.blockedOn = a), !1)
      e.shift()
    }
    return !0
  }
  function Rd(t, e, a) {
    bu(t) && a.delete(e)
  }
  function Sy() {
    ;((lc = !1),
      wa !== null && bu(wa) && (wa = null),
      za !== null && bu(za) && (za = null),
      Da !== null && bu(Da) && (Da = null),
      Ql.forEach(Rd),
      Kl.forEach(Rd))
  }
  function Mu(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      lc || ((lc = !0), l.unstable_scheduleCallback(l.unstable_NormalPriority, Sy)))
  }
  var Au = null
  function xd(t) {
    Au !== t &&
      ((Au = t),
      l.unstable_scheduleCallback(l.unstable_NormalPriority, function () {
        Au === t && (Au = null)
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e],
            n = t[e + 1],
            i = t[e + 2]
          if (typeof n != 'function') {
            if (nc(n || a) === null) continue
            break
          }
          var r = fn(a)
          r !== null &&
            (t.splice(e, 3),
            (e -= 3),
            ao(r, { pending: !0, data: i, method: a.method, action: n }, n, i))
        }
      }))
  }
  function Jl(t) {
    function e(b) {
      return Mu(b, t)
    }
    ;(wa !== null && Mu(wa, t),
      za !== null && Mu(za, t),
      Da !== null && Mu(Da, t),
      Ql.forEach(e),
      Kl.forEach(e))
    for (var a = 0; a < Ua.length; a++) {
      var n = Ua[a]
      n.blockedOn === t && (n.blockedOn = null)
    }
    for (; 0 < Ua.length && ((a = Ua[0]), a.blockedOn === null); )
      (Gd(a), a.blockedOn === null && Ua.shift())
    if (((a = (t.ownerDocument || t).$$reactFormReplay), a != null))
      for (n = 0; n < a.length; n += 3) {
        var i = a[n],
          r = a[n + 1],
          f = i[re] || null
        if (typeof r == 'function') f || xd(a)
        else if (f) {
          var m = null
          if (r && r.hasAttribute('formAction')) {
            if (((i = r), (f = r[re] || null))) m = f.formAction
            else if (nc(i) !== null) continue
          } else m = f.action
          ;(typeof m == 'function' ? (a[n + 1] = m) : (a.splice(n, 3), (n -= 3)), xd(a))
        }
      }
  }
  function ic(t) {
    this._internalRoot = t
  }
  ;((Su.prototype.render = ic.prototype.render =
    function (t) {
      var e = this._internalRoot
      if (e === null) throw Error(o(409))
      var a = e.current,
        n = Ae()
      Md(a, n, t, e, null, null)
    }),
    (Su.prototype.unmount = ic.prototype.unmount =
      function () {
        var t = this._internalRoot
        if (t !== null) {
          this._internalRoot = null
          var e = t.containerInfo
          ;(Md(t.current, 2, null, t, null, null), lu(), (e[cn] = null))
        }
      }))
  function Su(t) {
    this._internalRoot = t
  }
  Su.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Vc()
      t = { blockedOn: null, target: t, priority: e }
      for (var a = 0; a < Ua.length && e !== 0 && e < Ua[a].priority; a++);
      ;(Ua.splice(a, 0, t), a === 0 && Gd(t))
    }
  }
  var Od = u.version
  if (Od !== '19.1.0') throw Error(o(527, Od, '19.1.0'))
  Z.findDOMNode = function (t) {
    var e = t._reactInternals
    if (e === void 0)
      throw typeof t.render == 'function'
        ? Error(o(188))
        : ((t = Object.keys(t).join(',')), Error(o(268, t)))
    return ((t = y(e)), (t = t !== null ? g(t) : null), (t = t === null ? null : t.stateNode), t)
  }
  var Ey = {
    bundleType: 0,
    version: '19.1.0',
    rendererPackageName: 'react-dom',
    currentDispatcherRef: B,
    reconcilerVersion: '19.1.0'
  }
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < 'u') {
    var Eu = __REACT_DEVTOOLS_GLOBAL_HOOK__
    if (!Eu.isDisabled && Eu.supportsFiber)
      try {
        ;((Pn = Eu.inject(Ey)), (ge = Eu))
      } catch {}
  }
  return (
    (Fl.createRoot = function (t, e) {
      if (!s(t)) throw Error(o(299))
      var a = !1,
        n = '',
        i = Qf,
        r = Kf,
        f = Zf,
        m = null
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (a = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (i = e.onUncaughtError),
          e.onCaughtError !== void 0 && (r = e.onCaughtError),
          e.onRecoverableError !== void 0 && (f = e.onRecoverableError),
          e.unstable_transitionCallbacks !== void 0 && (m = e.unstable_transitionCallbacks)),
        (e = Td(t, 1, !1, null, null, a, n, i, r, f, m, null)),
        (t[cn] = e.current),
        Yo(t),
        new ic(e)
      )
    }),
    (Fl.hydrateRoot = function (t, e, a) {
      if (!s(t)) throw Error(o(299))
      var n = !1,
        i = '',
        r = Qf,
        f = Kf,
        m = Zf,
        b = null,
        G = null
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (n = !0),
          a.identifierPrefix !== void 0 && (i = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (r = a.onUncaughtError),
          a.onCaughtError !== void 0 && (f = a.onCaughtError),
          a.onRecoverableError !== void 0 && (m = a.onRecoverableError),
          a.unstable_transitionCallbacks !== void 0 && (b = a.unstable_transitionCallbacks),
          a.formState !== void 0 && (G = a.formState)),
        (e = Td(t, 1, !0, e, a ?? null, n, i, r, f, m, b, G)),
        (e.context = bd(null)),
        (a = e.current),
        (n = Ae()),
        (n = $u(n)),
        (i = va(n)),
        (i.callback = null),
        Ta(a, i, n),
        (a = n),
        (e.current.lanes = a),
        tl(e, a),
        Xe(e),
        (t[cn] = e.current),
        Yo(t),
        new Su(e)
      )
    }),
    (Fl.version = '19.1.0'),
    Fl
  )
}
var jd
function Uy() {
  if (jd) return oc.exports
  jd = 1
  function l() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)
      } catch (u) {
        console.error(u)
      }
  }
  return (l(), (oc.exports = Dy()), oc.exports)
}
var By = Uy(),
  Wl = {},
  qd
function Ly() {
  if (qd) return Wl
  ;((qd = 1),
    Object.defineProperty(Wl, '__esModule', { value: !0 }),
    (Wl.parse = h),
    (Wl.serialize = g))
  const l = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/,
    u = /^[\u0021-\u003A\u003C-\u007E]*$/,
    c = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,
    o = /^[\u0020-\u003A\u003D-\u007E]*$/,
    s = Object.prototype.toString,
    d = (() => {
      const R = function () {}
      return ((R.prototype = Object.create(null)), R)
    })()
  function h(R, k) {
    const S = new d(),
      D = R.length
    if (D < 2) return S
    const N = (k == null ? void 0 : k.decode) || T
    let C = 0
    do {
      const j = R.indexOf('=', C)
      if (j === -1) break
      const q = R.indexOf(';', C),
        K = q === -1 ? D : q
      if (j > K) {
        C = R.lastIndexOf(';', j - 1) + 1
        continue
      }
      const Q = p(R, C, j),
        ut = y(R, j, Q),
        P = R.slice(Q, ut)
      if (S[P] === void 0) {
        let I = p(R, j + 1, K),
          ot = y(R, K, I)
        const Gt = N(R.slice(I, ot))
        S[P] = Gt
      }
      C = K + 1
    } while (C < D)
    return S
  }
  function p(R, k, S) {
    do {
      const D = R.charCodeAt(k)
      if (D !== 32 && D !== 9) return k
    } while (++k < S)
    return S
  }
  function y(R, k, S) {
    for (; k > S; ) {
      const D = R.charCodeAt(--k)
      if (D !== 32 && D !== 9) return k + 1
    }
    return S
  }
  function g(R, k, S) {
    const D = (S == null ? void 0 : S.encode) || encodeURIComponent
    if (!l.test(R)) throw new TypeError(`argument name is invalid: ${R}`)
    const N = D(k)
    if (!u.test(N)) throw new TypeError(`argument val is invalid: ${k}`)
    let C = R + '=' + N
    if (!S) return C
    if (S.maxAge !== void 0) {
      if (!Number.isInteger(S.maxAge)) throw new TypeError(`option maxAge is invalid: ${S.maxAge}`)
      C += '; Max-Age=' + S.maxAge
    }
    if (S.domain) {
      if (!c.test(S.domain)) throw new TypeError(`option domain is invalid: ${S.domain}`)
      C += '; Domain=' + S.domain
    }
    if (S.path) {
      if (!o.test(S.path)) throw new TypeError(`option path is invalid: ${S.path}`)
      C += '; Path=' + S.path
    }
    if (S.expires) {
      if (!_(S.expires) || !Number.isFinite(S.expires.valueOf()))
        throw new TypeError(`option expires is invalid: ${S.expires}`)
      C += '; Expires=' + S.expires.toUTCString()
    }
    if (
      (S.httpOnly && (C += '; HttpOnly'),
      S.secure && (C += '; Secure'),
      S.partitioned && (C += '; Partitioned'),
      S.priority)
    )
      switch (typeof S.priority == 'string' ? S.priority.toLowerCase() : void 0) {
        case 'low':
          C += '; Priority=Low'
          break
        case 'medium':
          C += '; Priority=Medium'
          break
        case 'high':
          C += '; Priority=High'
          break
        default:
          throw new TypeError(`option priority is invalid: ${S.priority}`)
      }
    if (S.sameSite)
      switch (typeof S.sameSite == 'string' ? S.sameSite.toLowerCase() : S.sameSite) {
        case !0:
        case 'strict':
          C += '; SameSite=Strict'
          break
        case 'lax':
          C += '; SameSite=Lax'
          break
        case 'none':
          C += '; SameSite=None'
          break
        default:
          throw new TypeError(`option sameSite is invalid: ${S.sameSite}`)
      }
    return C
  }
  function T(R) {
    if (R.indexOf('%') === -1) return R
    try {
      return decodeURIComponent(R)
    } catch {
      return R
    }
  }
  function _(R) {
    return s.call(R) === '[object Date]'
  }
  return Wl
}
Ly()
var Yd = 'popstate'
function Hy(l = {}) {
  function u(o, s) {
    let { pathname: d, search: h, hash: p } = o.location
    return pc(
      '',
      { pathname: d, search: h, hash: p },
      (s.state && s.state.usr) || null,
      (s.state && s.state.key) || 'default'
    )
  }
  function c(o, s) {
    return typeof s == 'string' ? s : ei(s)
  }
  return qy(u, c, null, l)
}
function Vt(l, u) {
  if (l === !1 || l === null || typeof l > 'u') throw new Error(u)
}
function Qe(l, u) {
  if (!l) {
    typeof console < 'u' && console.warn(u)
    try {
      throw new Error(u)
    } catch {}
  }
}
function jy() {
  return Math.random().toString(36).substring(2, 10)
}
function kd(l, u) {
  return { usr: l.state, key: l.key, idx: u }
}
function pc(l, u, c = null, o) {
  return {
    pathname: typeof l == 'string' ? l : l.pathname,
    search: '',
    hash: '',
    ...(typeof u == 'string' ? li(u) : u),
    state: c,
    key: (u && u.key) || o || jy()
  }
}
function ei({ pathname: l = '/', search: u = '', hash: c = '' }) {
  return (
    u && u !== '?' && (l += u.charAt(0) === '?' ? u : '?' + u),
    c && c !== '#' && (l += c.charAt(0) === '#' ? c : '#' + c),
    l
  )
}
function li(l) {
  let u = {}
  if (l) {
    let c = l.indexOf('#')
    c >= 0 && ((u.hash = l.substring(c)), (l = l.substring(0, c)))
    let o = l.indexOf('?')
    ;(o >= 0 && ((u.search = l.substring(o)), (l = l.substring(0, o))), l && (u.pathname = l))
  }
  return u
}
function qy(l, u, c, o = {}) {
  let { window: s = document.defaultView, v5Compat: d = !1 } = o,
    h = s.history,
    p = 'POP',
    y = null,
    g = T()
  g == null && ((g = 0), h.replaceState({ ...h.state, idx: g }, ''))
  function T() {
    return (h.state || { idx: null }).idx
  }
  function _() {
    p = 'POP'
    let N = T(),
      C = N == null ? null : N - g
    ;((g = N), y && y({ action: p, location: D.location, delta: C }))
  }
  function R(N, C) {
    p = 'PUSH'
    let j = pc(D.location, N, C)
    g = T() + 1
    let q = kd(j, g),
      K = D.createHref(j)
    try {
      h.pushState(q, '', K)
    } catch (Q) {
      if (Q instanceof DOMException && Q.name === 'DataCloneError') throw Q
      s.location.assign(K)
    }
    d && y && y({ action: p, location: D.location, delta: 1 })
  }
  function k(N, C) {
    p = 'REPLACE'
    let j = pc(D.location, N, C)
    g = T()
    let q = kd(j, g),
      K = D.createHref(j)
    ;(h.replaceState(q, '', K), d && y && y({ action: p, location: D.location, delta: 0 }))
  }
  function S(N) {
    return Yy(N)
  }
  let D = {
    get action() {
      return p
    },
    get location() {
      return l(s, h)
    },
    listen(N) {
      if (y) throw new Error('A history only accepts one active listener')
      return (
        s.addEventListener(Yd, _),
        (y = N),
        () => {
          ;(s.removeEventListener(Yd, _), (y = null))
        }
      )
    },
    createHref(N) {
      return u(s, N)
    },
    createURL: S,
    encodeLocation(N) {
      let C = S(N)
      return { pathname: C.pathname, search: C.search, hash: C.hash }
    },
    push: R,
    replace: k,
    go(N) {
      return h.go(N)
    }
  }
  return D
}
function Yy(l, u = !1) {
  let c = 'http://localhost'
  ;(typeof window < 'u' &&
    (c = window.location.origin !== 'null' ? window.location.origin : window.location.href),
    Vt(c, 'No window.location.(origin|href) available to create URL'))
  let o = typeof l == 'string' ? l : ei(l)
  return ((o = o.replace(/ $/, '%20')), !u && o.startsWith('//') && (o = c + o), new URL(o, c))
}
function om(l, u, c = '/') {
  return ky(l, u, c, !1)
}
function ky(l, u, c, o) {
  let s = typeof u == 'string' ? li(u) : u,
    d = ca(s.pathname || '/', c)
  if (d == null) return null
  let h = cm(l)
  Xy(h)
  let p = null
  for (let y = 0; p == null && y < h.length; ++y) {
    let g = tp(d)
    p = Py(h[y], g, o)
  }
  return p
}
function cm(l, u = [], c = [], o = '') {
  let s = (d, h, p) => {
    let y = {
      relativePath: p === void 0 ? d.path || '' : p,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: h,
      route: d
    }
    y.relativePath.startsWith('/') &&
      (Vt(
        y.relativePath.startsWith(o),
        `Absolute route path "${y.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ),
      (y.relativePath = y.relativePath.slice(o.length)))
    let g = oa([o, y.relativePath]),
      T = c.concat(y)
    ;(d.children &&
      d.children.length > 0 &&
      (Vt(
        d.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${g}".`
      ),
      cm(d.children, u, T, g)),
      !(d.path == null && !d.index) && u.push({ path: g, score: Fy(g, d.index), routesMeta: T }))
  }
  return (
    l.forEach((d, h) => {
      var p
      if (d.path === '' || !((p = d.path) != null && p.includes('?'))) s(d, h)
      else for (let y of sm(d.path)) s(d, h, y)
    }),
    u
  )
}
function sm(l) {
  let u = l.split('/')
  if (u.length === 0) return []
  let [c, ...o] = u,
    s = c.endsWith('?'),
    d = c.replace(/\?$/, '')
  if (o.length === 0) return s ? [d, ''] : [d]
  let h = sm(o.join('/')),
    p = []
  return (
    p.push(...h.map((y) => (y === '' ? d : [d, y].join('/')))),
    s && p.push(...h),
    p.map((y) => (l.startsWith('/') && y === '' ? '/' : y))
  )
}
function Xy(l) {
  l.sort((u, c) =>
    u.score !== c.score
      ? c.score - u.score
      : Wy(
          u.routesMeta.map((o) => o.childrenIndex),
          c.routesMeta.map((o) => o.childrenIndex)
        )
  )
}
var Vy = /^:[\w-]+$/,
  Qy = 3,
  Ky = 2,
  Zy = 1,
  Jy = 10,
  $y = -2,
  Xd = (l) => l === '*'
function Fy(l, u) {
  let c = l.split('/'),
    o = c.length
  return (
    c.some(Xd) && (o += $y),
    u && (o += Ky),
    c.filter((s) => !Xd(s)).reduce((s, d) => s + (Vy.test(d) ? Qy : d === '' ? Zy : Jy), o)
  )
}
function Wy(l, u) {
  return l.length === u.length && l.slice(0, -1).every((o, s) => o === u[s])
    ? l[l.length - 1] - u[u.length - 1]
    : 0
}
function Py(l, u, c = !1) {
  let { routesMeta: o } = l,
    s = {},
    d = '/',
    h = []
  for (let p = 0; p < o.length; ++p) {
    let y = o[p],
      g = p === o.length - 1,
      T = d === '/' ? u : u.slice(d.length) || '/',
      _ = wu({ path: y.relativePath, caseSensitive: y.caseSensitive, end: g }, T),
      R = y.route
    if (
      (!_ &&
        g &&
        c &&
        !o[o.length - 1].route.index &&
        (_ = wu({ path: y.relativePath, caseSensitive: y.caseSensitive, end: !1 }, T)),
      !_)
    )
      return null
    ;(Object.assign(s, _.params),
      h.push({
        params: s,
        pathname: oa([d, _.pathname]),
        pathnameBase: lp(oa([d, _.pathnameBase])),
        route: R
      }),
      _.pathnameBase !== '/' && (d = oa([d, _.pathnameBase])))
  }
  return h
}
function wu(l, u) {
  typeof l == 'string' && (l = { path: l, caseSensitive: !1, end: !0 })
  let [c, o] = Iy(l.path, l.caseSensitive, l.end),
    s = u.match(c)
  if (!s) return null
  let d = s[0],
    h = d.replace(/(.)\/+$/, '$1'),
    p = s.slice(1)
  return {
    params: o.reduce((g, { paramName: T, isOptional: _ }, R) => {
      if (T === '*') {
        let S = p[R] || ''
        h = d.slice(0, d.length - S.length).replace(/(.)\/+$/, '$1')
      }
      const k = p[R]
      return (_ && !k ? (g[T] = void 0) : (g[T] = (k || '').replace(/%2F/g, '/')), g)
    }, {}),
    pathname: d,
    pathnameBase: h,
    pattern: l
  }
}
function Iy(l, u = !1, c = !0) {
  Qe(
    l === '*' || !l.endsWith('*') || l.endsWith('/*'),
    `Route path "${l}" will be treated as if it were "${l.replace(/\*$/, '/*')}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${l.replace(/\*$/, '/*')}".`
  )
  let o = [],
    s =
      '^' +
      l
        .replace(/\/*\*?$/, '')
        .replace(/^\/*/, '/')
        .replace(/[\\.*+^${}|()[\]]/g, '\\$&')
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (h, p, y) => (
            o.push({ paramName: p, isOptional: y != null }),
            y ? '/?([^\\/]+)?' : '/([^\\/]+)'
          )
        )
  return (
    l.endsWith('*')
      ? (o.push({ paramName: '*' }), (s += l === '*' || l === '/*' ? '(.*)$' : '(?:\\/(.+)|\\/*)$'))
      : c
        ? (s += '\\/*$')
        : l !== '' && l !== '/' && (s += '(?:(?=\\/|$))'),
    [new RegExp(s, u ? void 0 : 'i'), o]
  )
}
function tp(l) {
  try {
    return l
      .split('/')
      .map((u) => decodeURIComponent(u).replace(/\//g, '%2F'))
      .join('/')
  } catch (u) {
    return (
      Qe(
        !1,
        `The URL path "${l}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${u}).`
      ),
      l
    )
  }
}
function ca(l, u) {
  if (u === '/') return l
  if (!l.toLowerCase().startsWith(u.toLowerCase())) return null
  let c = u.endsWith('/') ? u.length - 1 : u.length,
    o = l.charAt(c)
  return o && o !== '/' ? null : l.slice(c) || '/'
}
function ep(l, u = '/') {
  let { pathname: c, search: o = '', hash: s = '' } = typeof l == 'string' ? li(l) : l
  return { pathname: c ? (c.startsWith('/') ? c : ap(c, u)) : u, search: ip(o), hash: up(s) }
}
function ap(l, u) {
  let c = u.replace(/\/+$/, '').split('/')
  return (
    l.split('/').forEach((s) => {
      s === '..' ? c.length > 1 && c.pop() : s !== '.' && c.push(s)
    }),
    c.length > 1 ? c.join('/') : '/'
  )
}
function dc(l, u, c, o) {
  return `Cannot include a '${l}' character in a manually specified \`to.${u}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${c}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function np(l) {
  return l.filter((u, c) => c === 0 || (u.route.path && u.route.path.length > 0))
}
function fm(l) {
  let u = np(l)
  return u.map((c, o) => (o === u.length - 1 ? c.pathname : c.pathnameBase))
}
function dm(l, u, c, o = !1) {
  let s
  typeof l == 'string'
    ? (s = li(l))
    : ((s = { ...l }),
      Vt(!s.pathname || !s.pathname.includes('?'), dc('?', 'pathname', 'search', s)),
      Vt(!s.pathname || !s.pathname.includes('#'), dc('#', 'pathname', 'hash', s)),
      Vt(!s.search || !s.search.includes('#'), dc('#', 'search', 'hash', s)))
  let d = l === '' || s.pathname === '',
    h = d ? '/' : s.pathname,
    p
  if (h == null) p = c
  else {
    let _ = u.length - 1
    if (!o && h.startsWith('..')) {
      let R = h.split('/')
      for (; R[0] === '..'; ) (R.shift(), (_ -= 1))
      s.pathname = R.join('/')
    }
    p = _ >= 0 ? u[_] : '/'
  }
  let y = ep(s, p),
    g = h && h !== '/' && h.endsWith('/'),
    T = (d || h === '.') && c.endsWith('/')
  return (!y.pathname.endsWith('/') && (g || T) && (y.pathname += '/'), y)
}
var oa = (l) => l.join('/').replace(/\/\/+/g, '/'),
  lp = (l) => l.replace(/\/+$/, '').replace(/^\/*/, '/'),
  ip = (l) => (!l || l === '?' ? '' : l.startsWith('?') ? l : '?' + l),
  up = (l) => (!l || l === '#' ? '' : l.startsWith('#') ? l : '#' + l)
function rp(l) {
  return (
    l != null &&
    typeof l.status == 'number' &&
    typeof l.statusText == 'string' &&
    typeof l.internal == 'boolean' &&
    'data' in l
  )
}
var mm = ['POST', 'PUT', 'PATCH', 'DELETE']
new Set(mm)
var op = ['GET', ...mm]
new Set(op)
var Jn = w.createContext(null)
Jn.displayName = 'DataRouter'
var Uu = w.createContext(null)
Uu.displayName = 'DataRouterState'
var hm = w.createContext({ isTransitioning: !1 })
hm.displayName = 'ViewTransition'
var cp = w.createContext(new Map())
cp.displayName = 'Fetchers'
var sp = w.createContext(null)
sp.displayName = 'Await'
var Ke = w.createContext(null)
Ke.displayName = 'Navigation'
var Bu = w.createContext(null)
Bu.displayName = 'Location'
var fa = w.createContext({ outlet: null, matches: [], isDataRoute: !1 })
fa.displayName = 'Route'
var Oc = w.createContext(null)
Oc.displayName = 'RouteError'
function fp(l, { relative: u } = {}) {
  Vt(ii(), 'useHref() may be used only in the context of a <Router> component.')
  let { basename: c, navigator: o } = w.useContext(Ke),
    { hash: s, pathname: d, search: h } = ui(l, { relative: u }),
    p = d
  return (
    c !== '/' && (p = d === '/' ? c : oa([c, d])),
    o.createHref({ pathname: p, search: h, hash: s })
  )
}
function ii() {
  return w.useContext(Bu) != null
}
function on() {
  return (
    Vt(ii(), 'useLocation() may be used only in the context of a <Router> component.'),
    w.useContext(Bu).location
  )
}
var gm =
  'You should call navigate() in a React.useEffect(), not when your component is first rendered.'
function ym(l) {
  w.useContext(Ke).static || w.useLayoutEffect(l)
}
function dp() {
  let { isDataRoute: l } = w.useContext(fa)
  return l ? _p() : mp()
}
function mp() {
  Vt(ii(), 'useNavigate() may be used only in the context of a <Router> component.')
  let l = w.useContext(Jn),
    { basename: u, navigator: c } = w.useContext(Ke),
    { matches: o } = w.useContext(fa),
    { pathname: s } = on(),
    d = JSON.stringify(fm(o)),
    h = w.useRef(!1)
  return (
    ym(() => {
      h.current = !0
    }),
    w.useCallback(
      (y, g = {}) => {
        if ((Qe(h.current, gm), !h.current)) return
        if (typeof y == 'number') {
          c.go(y)
          return
        }
        let T = dm(y, JSON.parse(d), s, g.relative === 'path')
        ;(l == null && u !== '/' && (T.pathname = T.pathname === '/' ? u : oa([u, T.pathname])),
          (g.replace ? c.replace : c.push)(T, g.state, g))
      },
      [u, c, d, s, l]
    )
  )
}
w.createContext(null)
function ui(l, { relative: u } = {}) {
  let { matches: c } = w.useContext(fa),
    { pathname: o } = on(),
    s = JSON.stringify(fm(c))
  return w.useMemo(() => dm(l, JSON.parse(s), o, u === 'path'), [l, s, o, u])
}
function hp(l, u, c, o) {
  Vt(ii(), 'useRoutes() may be used only in the context of a <Router> component.')
  let { navigator: s } = w.useContext(Ke),
    { matches: d } = w.useContext(fa),
    h = d[d.length - 1],
    p = h ? h.params : {},
    y = h ? h.pathname : '/',
    g = h ? h.pathnameBase : '/',
    T = h && h.route
  {
    let C = (T && T.path) || ''
    pm(
      y,
      !T || C.endsWith('*') || C.endsWith('*?'),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${y}" (under <Route path="${C}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${C}"> to <Route path="${C === '/' ? '*' : `${C}/*`}">.`
    )
  }
  let _ = on(),
    R
  R = _
  let k = R.pathname || '/',
    S = k
  if (g !== '/') {
    let C = g.replace(/^\//, '').split('/')
    S = '/' + k.replace(/^\//, '').split('/').slice(C.length).join('/')
  }
  let D = om(l, { pathname: S })
  return (
    Qe(T || D != null, `No routes matched location "${R.pathname}${R.search}${R.hash}" `),
    Qe(
      D == null ||
        D[D.length - 1].route.element !== void 0 ||
        D[D.length - 1].route.Component !== void 0 ||
        D[D.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${R.pathname}${R.search}${R.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
    ),
    Tp(
      D &&
        D.map((C) =>
          Object.assign({}, C, {
            params: Object.assign({}, p, C.params),
            pathname: oa([
              g,
              s.encodeLocation ? s.encodeLocation(C.pathname).pathname : C.pathname
            ]),
            pathnameBase:
              C.pathnameBase === '/'
                ? g
                : oa([
                    g,
                    s.encodeLocation ? s.encodeLocation(C.pathnameBase).pathname : C.pathnameBase
                  ])
          })
        ),
      d,
      c,
      o
    )
  )
}
function gp() {
  let l = Ep(),
    u = rp(l) ? `${l.status} ${l.statusText}` : l instanceof Error ? l.message : JSON.stringify(l),
    c = l instanceof Error ? l.stack : null,
    o = 'rgba(200,200,200, 0.5)',
    s = { padding: '0.5rem', backgroundColor: o },
    d = { padding: '2px 4px', backgroundColor: o },
    h = null
  return (
    console.error('Error handled by React Router default ErrorBoundary:', l),
    (h = w.createElement(
      w.Fragment,
      null,
      w.createElement('p', null, '💿 Hey developer 👋'),
      w.createElement(
        'p',
        null,
        'You can provide a way better UX than this when your app throws errors by providing your own ',
        w.createElement('code', { style: d }, 'ErrorBoundary'),
        ' or',
        ' ',
        w.createElement('code', { style: d }, 'errorElement'),
        ' prop on your route.'
      )
    )),
    w.createElement(
      w.Fragment,
      null,
      w.createElement('h2', null, 'Unexpected Application Error!'),
      w.createElement('h3', { style: { fontStyle: 'italic' } }, u),
      c ? w.createElement('pre', { style: s }, c) : null,
      h
    )
  )
}
var yp = w.createElement(gp, null),
  pp = class extends w.Component {
    constructor(l) {
      ;(super(l),
        (this.state = { location: l.location, revalidation: l.revalidation, error: l.error }))
    }
    static getDerivedStateFromError(l) {
      return { error: l }
    }
    static getDerivedStateFromProps(l, u) {
      return u.location !== l.location || (u.revalidation !== 'idle' && l.revalidation === 'idle')
        ? { error: l.error, location: l.location, revalidation: l.revalidation }
        : {
            error: l.error !== void 0 ? l.error : u.error,
            location: u.location,
            revalidation: l.revalidation || u.revalidation
          }
    }
    componentDidCatch(l, u) {
      console.error('React Router caught the following error during render', l, u)
    }
    render() {
      return this.state.error !== void 0
        ? w.createElement(
            fa.Provider,
            { value: this.props.routeContext },
            w.createElement(Oc.Provider, {
              value: this.state.error,
              children: this.props.component
            })
          )
        : this.props.children
    }
  }
function vp({ routeContext: l, match: u, children: c }) {
  let o = w.useContext(Jn)
  return (
    o &&
      o.static &&
      o.staticContext &&
      (u.route.errorElement || u.route.ErrorBoundary) &&
      (o.staticContext._deepestRenderedBoundaryId = u.route.id),
    w.createElement(fa.Provider, { value: l }, c)
  )
}
function Tp(l, u = [], c = null, o = null) {
  if (l == null) {
    if (!c) return null
    if (c.errors) l = c.matches
    else if (u.length === 0 && !c.initialized && c.matches.length > 0) l = c.matches
    else return null
  }
  let s = l,
    d = c == null ? void 0 : c.errors
  if (d != null) {
    let y = s.findIndex((g) => g.route.id && (d == null ? void 0 : d[g.route.id]) !== void 0)
    ;(Vt(
      y >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(',')}`
    ),
      (s = s.slice(0, Math.min(s.length, y + 1))))
  }
  let h = !1,
    p = -1
  if (c)
    for (let y = 0; y < s.length; y++) {
      let g = s[y]
      if (((g.route.HydrateFallback || g.route.hydrateFallbackElement) && (p = y), g.route.id)) {
        let { loaderData: T, errors: _ } = c,
          R = g.route.loader && !T.hasOwnProperty(g.route.id) && (!_ || _[g.route.id] === void 0)
        if (g.route.lazy || R) {
          ;((h = !0), p >= 0 ? (s = s.slice(0, p + 1)) : (s = [s[0]]))
          break
        }
      }
    }
  return s.reduceRight((y, g, T) => {
    let _,
      R = !1,
      k = null,
      S = null
    c &&
      ((_ = d && g.route.id ? d[g.route.id] : void 0),
      (k = g.route.errorElement || yp),
      h &&
        (p < 0 && T === 0
          ? (pm(
              'route-fallback',
              !1,
              'No `HydrateFallback` element provided to render during initial hydration'
            ),
            (R = !0),
            (S = null))
          : p === T && ((R = !0), (S = g.route.hydrateFallbackElement || null))))
    let D = u.concat(s.slice(0, T + 1)),
      N = () => {
        let C
        return (
          _
            ? (C = k)
            : R
              ? (C = S)
              : g.route.Component
                ? (C = w.createElement(g.route.Component, null))
                : g.route.element
                  ? (C = g.route.element)
                  : (C = y),
          w.createElement(vp, {
            match: g,
            routeContext: { outlet: y, matches: D, isDataRoute: c != null },
            children: C
          })
        )
      }
    return c && (g.route.ErrorBoundary || g.route.errorElement || T === 0)
      ? w.createElement(pp, {
          location: c.location,
          revalidation: c.revalidation,
          component: k,
          error: _,
          children: N(),
          routeContext: { outlet: null, matches: D, isDataRoute: !0 }
        })
      : N()
  }, null)
}
function Cc(l) {
  return `${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function bp(l) {
  let u = w.useContext(Jn)
  return (Vt(u, Cc(l)), u)
}
function Mp(l) {
  let u = w.useContext(Uu)
  return (Vt(u, Cc(l)), u)
}
function Ap(l) {
  let u = w.useContext(fa)
  return (Vt(u, Cc(l)), u)
}
function Nc(l) {
  let u = Ap(l),
    c = u.matches[u.matches.length - 1]
  return (Vt(c.route.id, `${l} can only be used on routes that contain a unique "id"`), c.route.id)
}
function Sp() {
  return Nc('useRouteId')
}
function Ep() {
  var o
  let l = w.useContext(Oc),
    u = Mp('useRouteError'),
    c = Nc('useRouteError')
  return l !== void 0 ? l : (o = u.errors) == null ? void 0 : o[c]
}
function _p() {
  let { router: l } = bp('useNavigate'),
    u = Nc('useNavigate'),
    c = w.useRef(!1)
  return (
    ym(() => {
      c.current = !0
    }),
    w.useCallback(
      async (s, d = {}) => {
        ;(Qe(c.current, gm),
          c.current &&
            (typeof s == 'number' ? l.navigate(s) : await l.navigate(s, { fromRouteId: u, ...d })))
      },
      [l, u]
    )
  )
}
var Vd = {}
function pm(l, u, c) {
  !u && !Vd[l] && ((Vd[l] = !0), Qe(!1, c))
}
w.memo(Gp)
function Gp({ routes: l, future: u, state: c }) {
  return hp(l, void 0, c, u)
}
function Rp({
  basename: l = '/',
  children: u = null,
  location: c,
  navigationType: o = 'POP',
  navigator: s,
  static: d = !1
}) {
  Vt(
    !ii(),
    'You cannot render a <Router> inside another <Router>. You should never have more than one in your app.'
  )
  let h = l.replace(/^\/*/, '/'),
    p = w.useMemo(() => ({ basename: h, navigator: s, static: d, future: {} }), [h, s, d])
  typeof c == 'string' && (c = li(c))
  let { pathname: y = '/', search: g = '', hash: T = '', state: _ = null, key: R = 'default' } = c,
    k = w.useMemo(() => {
      let S = ca(y, h)
      return S == null
        ? null
        : { location: { pathname: S, search: g, hash: T, state: _, key: R }, navigationType: o }
    }, [h, y, g, T, _, R, o])
  return (
    Qe(
      k != null,
      `<Router basename="${h}"> is not able to match the URL "${y}${g}${T}" because it does not start with the basename, so the <Router> won't render anything.`
    ),
    k == null
      ? null
      : w.createElement(
          Ke.Provider,
          { value: p },
          w.createElement(Bu.Provider, { children: u, value: k })
        )
  )
}
var Ru = 'get',
  xu = 'application/x-www-form-urlencoded'
function Lu(l) {
  return l != null && typeof l.tagName == 'string'
}
function xp(l) {
  return Lu(l) && l.tagName.toLowerCase() === 'button'
}
function Op(l) {
  return Lu(l) && l.tagName.toLowerCase() === 'form'
}
function Cp(l) {
  return Lu(l) && l.tagName.toLowerCase() === 'input'
}
function Np(l) {
  return !!(l.metaKey || l.altKey || l.ctrlKey || l.shiftKey)
}
function wp(l, u) {
  return l.button === 0 && (!u || u === '_self') && !Np(l)
}
var _u = null
function zp() {
  if (_u === null)
    try {
      ;(new FormData(document.createElement('form'), 0), (_u = !1))
    } catch {
      _u = !0
    }
  return _u
}
var Dp = new Set(['application/x-www-form-urlencoded', 'multipart/form-data', 'text/plain'])
function mc(l) {
  return l != null && !Dp.has(l)
    ? (Qe(
        !1,
        `"${l}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${xu}"`
      ),
      null)
    : l
}
function Up(l, u) {
  let c, o, s, d, h
  if (Op(l)) {
    let p = l.getAttribute('action')
    ;((o = p ? ca(p, u) : null),
      (c = l.getAttribute('method') || Ru),
      (s = mc(l.getAttribute('enctype')) || xu),
      (d = new FormData(l)))
  } else if (xp(l) || (Cp(l) && (l.type === 'submit' || l.type === 'image'))) {
    let p = l.form
    if (p == null)
      throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>')
    let y = l.getAttribute('formaction') || p.getAttribute('action')
    if (
      ((o = y ? ca(y, u) : null),
      (c = l.getAttribute('formmethod') || p.getAttribute('method') || Ru),
      (s = mc(l.getAttribute('formenctype')) || mc(p.getAttribute('enctype')) || xu),
      (d = new FormData(p, l)),
      !zp())
    ) {
      let { name: g, type: T, value: _ } = l
      if (T === 'image') {
        let R = g ? `${g}.` : ''
        ;(d.append(`${R}x`, '0'), d.append(`${R}y`, '0'))
      } else g && d.append(g, _)
    }
  } else {
    if (Lu(l))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      )
    ;((c = Ru), (o = null), (s = xu), (h = l))
  }
  return (
    d && s === 'text/plain' && ((h = d), (d = void 0)),
    { action: o, method: c.toLowerCase(), encType: s, formData: d, body: h }
  )
}
function wc(l, u) {
  if (l === !1 || l === null || typeof l > 'u') throw new Error(u)
}
async function Bp(l, u) {
  if (l.id in u) return u[l.id]
  try {
    let c = await import(l.module)
    return ((u[l.id] = c), c)
  } catch (c) {
    return (
      console.error(`Error loading route module \`${l.module}\`, reloading page...`),
      console.error(c),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    )
  }
}
function Lp(l) {
  return l == null
    ? !1
    : l.href == null
      ? l.rel === 'preload' && typeof l.imageSrcSet == 'string' && typeof l.imageSizes == 'string'
      : typeof l.rel == 'string' && typeof l.href == 'string'
}
async function Hp(l, u, c) {
  let o = await Promise.all(
    l.map(async (s) => {
      let d = u.routes[s.route.id]
      if (d) {
        let h = await Bp(d, c)
        return h.links ? h.links() : []
      }
      return []
    })
  )
  return kp(
    o
      .flat(1)
      .filter(Lp)
      .filter((s) => s.rel === 'stylesheet' || s.rel === 'preload')
      .map((s) =>
        s.rel === 'stylesheet' ? { ...s, rel: 'prefetch', as: 'style' } : { ...s, rel: 'prefetch' }
      )
  )
}
function Qd(l, u, c, o, s, d) {
  let h = (y, g) => (c[g] ? y.route.id !== c[g].route.id : !0),
    p = (y, g) => {
      var T
      return (
        c[g].pathname !== y.pathname ||
        (((T = c[g].route.path) == null ? void 0 : T.endsWith('*')) &&
          c[g].params['*'] !== y.params['*'])
      )
    }
  return d === 'assets'
    ? u.filter((y, g) => h(y, g) || p(y, g))
    : d === 'data'
      ? u.filter((y, g) => {
          var _
          let T = o.routes[y.route.id]
          if (!T || !T.hasLoader) return !1
          if (h(y, g) || p(y, g)) return !0
          if (y.route.shouldRevalidate) {
            let R = y.route.shouldRevalidate({
              currentUrl: new URL(s.pathname + s.search + s.hash, window.origin),
              currentParams: ((_ = c[0]) == null ? void 0 : _.params) || {},
              nextUrl: new URL(l, window.origin),
              nextParams: y.params,
              defaultShouldRevalidate: !0
            })
            if (typeof R == 'boolean') return R
          }
          return !0
        })
      : []
}
function jp(l, u, { includeHydrateFallback: c } = {}) {
  return qp(
    l
      .map((o) => {
        let s = u.routes[o.route.id]
        if (!s) return []
        let d = [s.module]
        return (
          s.clientActionModule && (d = d.concat(s.clientActionModule)),
          s.clientLoaderModule && (d = d.concat(s.clientLoaderModule)),
          c && s.hydrateFallbackModule && (d = d.concat(s.hydrateFallbackModule)),
          s.imports && (d = d.concat(s.imports)),
          d
        )
      })
      .flat(1)
  )
}
function qp(l) {
  return [...new Set(l)]
}
function Yp(l) {
  let u = {},
    c = Object.keys(l).sort()
  for (let o of c) u[o] = l[o]
  return u
}
function kp(l, u) {
  let c = new Set()
  return (
    new Set(u),
    l.reduce((o, s) => {
      let d = JSON.stringify(Yp(s))
      return (c.has(d) || (c.add(d), o.push({ key: d, link: s })), o)
    }, [])
  )
}
Object.getOwnPropertyNames(Object.prototype).sort().join('\0')
var Xp = new Set([100, 101, 204, 205])
function Vp(l, u) {
  let c =
    typeof l == 'string'
      ? new URL(l, typeof window > 'u' ? 'server://singlefetch/' : window.location.origin)
      : l
  return (
    c.pathname === '/'
      ? (c.pathname = '_root.data')
      : u && ca(c.pathname, u) === '/'
        ? (c.pathname = `${u.replace(/\/$/, '')}/_root.data`)
        : (c.pathname = `${c.pathname.replace(/\/$/, '')}.data`),
    c
  )
}
function vm() {
  let l = w.useContext(Jn)
  return (wc(l, 'You must render this element inside a <DataRouterContext.Provider> element'), l)
}
function Qp() {
  let l = w.useContext(Uu)
  return (
    wc(l, 'You must render this element inside a <DataRouterStateContext.Provider> element'),
    l
  )
}
var zc = w.createContext(void 0)
zc.displayName = 'FrameworkContext'
function Tm() {
  let l = w.useContext(zc)
  return (wc(l, 'You must render this element inside a <HydratedRouter> element'), l)
}
function Kp(l, u) {
  let c = w.useContext(zc),
    [o, s] = w.useState(!1),
    [d, h] = w.useState(!1),
    { onFocus: p, onBlur: y, onMouseEnter: g, onMouseLeave: T, onTouchStart: _ } = u,
    R = w.useRef(null)
  ;(w.useEffect(() => {
    if ((l === 'render' && h(!0), l === 'viewport')) {
      let D = (C) => {
          C.forEach((j) => {
            h(j.isIntersecting)
          })
        },
        N = new IntersectionObserver(D, { threshold: 0.5 })
      return (
        R.current && N.observe(R.current),
        () => {
          N.disconnect()
        }
      )
    }
  }, [l]),
    w.useEffect(() => {
      if (o) {
        let D = setTimeout(() => {
          h(!0)
        }, 100)
        return () => {
          clearTimeout(D)
        }
      }
    }, [o]))
  let k = () => {
      s(!0)
    },
    S = () => {
      ;(s(!1), h(!1))
    }
  return c
    ? l !== 'intent'
      ? [d, R, {}]
      : [
          d,
          R,
          {
            onFocus: Pl(p, k),
            onBlur: Pl(y, S),
            onMouseEnter: Pl(g, k),
            onMouseLeave: Pl(T, S),
            onTouchStart: Pl(_, k)
          }
        ]
    : [!1, R, {}]
}
function Pl(l, u) {
  return (c) => {
    ;(l && l(c), c.defaultPrevented || u(c))
  }
}
function Zp({ page: l, ...u }) {
  let { router: c } = vm(),
    o = w.useMemo(() => om(c.routes, l, c.basename), [c.routes, l, c.basename])
  return o ? w.createElement($p, { page: l, matches: o, ...u }) : null
}
function Jp(l) {
  let { manifest: u, routeModules: c } = Tm(),
    [o, s] = w.useState([])
  return (
    w.useEffect(() => {
      let d = !1
      return (
        Hp(l, u, c).then((h) => {
          d || s(h)
        }),
        () => {
          d = !0
        }
      )
    }, [l, u, c]),
    o
  )
}
function $p({ page: l, matches: u, ...c }) {
  let o = on(),
    { manifest: s, routeModules: d } = Tm(),
    { basename: h } = vm(),
    { loaderData: p, matches: y } = Qp(),
    g = w.useMemo(() => Qd(l, u, y, s, o, 'data'), [l, u, y, s, o]),
    T = w.useMemo(() => Qd(l, u, y, s, o, 'assets'), [l, u, y, s, o]),
    _ = w.useMemo(() => {
      if (l === o.pathname + o.search + o.hash) return []
      let S = new Set(),
        D = !1
      if (
        (u.forEach((C) => {
          var q
          let j = s.routes[C.route.id]
          !j ||
            !j.hasLoader ||
            ((!g.some((K) => K.route.id === C.route.id) &&
              C.route.id in p &&
              (q = d[C.route.id]) != null &&
              q.shouldRevalidate) ||
            j.hasClientLoader
              ? (D = !0)
              : S.add(C.route.id))
        }),
        S.size === 0)
      )
        return []
      let N = Vp(l, h)
      return (
        D &&
          S.size > 0 &&
          N.searchParams.set(
            '_routes',
            u
              .filter((C) => S.has(C.route.id))
              .map((C) => C.route.id)
              .join(',')
          ),
        [N.pathname + N.search]
      )
    }, [h, p, o, s, g, u, l, d]),
    R = w.useMemo(() => jp(T, s), [T, s]),
    k = Jp(T)
  return w.createElement(
    w.Fragment,
    null,
    _.map((S) => w.createElement('link', { key: S, rel: 'prefetch', as: 'fetch', href: S, ...c })),
    R.map((S) => w.createElement('link', { key: S, rel: 'modulepreload', href: S, ...c })),
    k.map(({ key: S, link: D }) => w.createElement('link', { key: S, ...D }))
  )
}
function Fp(...l) {
  return (u) => {
    l.forEach((c) => {
      typeof c == 'function' ? c(u) : c != null && (c.current = u)
    })
  }
}
var bm =
  typeof window < 'u' && typeof window.document < 'u' && typeof window.document.createElement < 'u'
try {
  bm && (window.__reactRouterVersion = '7.6.2')
} catch {}
function Wp({ basename: l, children: u, window: c }) {
  let o = w.useRef()
  o.current == null && (o.current = Hy({ window: c, v5Compat: !0 }))
  let s = o.current,
    [d, h] = w.useState({ action: s.action, location: s.location }),
    p = w.useCallback(
      (y) => {
        w.startTransition(() => h(y))
      },
      [h]
    )
  return (
    w.useLayoutEffect(() => s.listen(p), [s, p]),
    w.createElement(Rp, {
      basename: l,
      children: u,
      location: d.location,
      navigationType: d.action,
      navigator: s
    })
  )
}
var Mm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Am = w.forwardRef(function (
    {
      onClick: u,
      discover: c = 'render',
      prefetch: o = 'none',
      relative: s,
      reloadDocument: d,
      replace: h,
      state: p,
      target: y,
      to: g,
      preventScrollReset: T,
      viewTransition: _,
      ...R
    },
    k
  ) {
    let { basename: S } = w.useContext(Ke),
      D = typeof g == 'string' && Mm.test(g),
      N,
      C = !1
    if (typeof g == 'string' && D && ((N = g), bm))
      try {
        let ot = new URL(window.location.href),
          Gt = g.startsWith('//') ? new URL(ot.protocol + g) : new URL(g),
          Ct = ca(Gt.pathname, S)
        Gt.origin === ot.origin && Ct != null ? (g = Ct + Gt.search + Gt.hash) : (C = !0)
      } catch {
        Qe(
          !1,
          `<Link to="${g}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        )
      }
    let j = fp(g, { relative: s }),
      [q, K, Q] = Kp(o, R),
      ut = ev(g, {
        replace: h,
        state: p,
        target: y,
        preventScrollReset: T,
        relative: s,
        viewTransition: _
      })
    function P(ot) {
      ;(u && u(ot), ot.defaultPrevented || ut(ot))
    }
    let I = w.createElement('a', {
      ...R,
      ...Q,
      href: N || j,
      onClick: C || d ? u : P,
      ref: Fp(k, K),
      target: y,
      'data-discover': !D && c === 'render' ? 'true' : void 0
    })
    return q && !D ? w.createElement(w.Fragment, null, I, w.createElement(Zp, { page: j })) : I
  })
Am.displayName = 'Link'
var Pp = w.forwardRef(function (
  {
    'aria-current': u = 'page',
    caseSensitive: c = !1,
    className: o = '',
    end: s = !1,
    style: d,
    to: h,
    viewTransition: p,
    children: y,
    ...g
  },
  T
) {
  let _ = ui(h, { relative: g.relative }),
    R = on(),
    k = w.useContext(Uu),
    { navigator: S, basename: D } = w.useContext(Ke),
    N = k != null && uv(_) && p === !0,
    C = S.encodeLocation ? S.encodeLocation(_).pathname : _.pathname,
    j = R.pathname,
    q = k && k.navigation && k.navigation.location ? k.navigation.location.pathname : null
  ;(c || ((j = j.toLowerCase()), (q = q ? q.toLowerCase() : null), (C = C.toLowerCase())),
    q && D && (q = ca(q, D) || q))
  const K = C !== '/' && C.endsWith('/') ? C.length - 1 : C.length
  let Q = j === C || (!s && j.startsWith(C) && j.charAt(K) === '/'),
    ut = q != null && (q === C || (!s && q.startsWith(C) && q.charAt(C.length) === '/')),
    P = { isActive: Q, isPending: ut, isTransitioning: N },
    I = Q ? u : void 0,
    ot
  typeof o == 'function'
    ? (ot = o(P))
    : (ot = [o, Q ? 'active' : null, ut ? 'pending' : null, N ? 'transitioning' : null]
        .filter(Boolean)
        .join(' '))
  let Gt = typeof d == 'function' ? d(P) : d
  return w.createElement(
    Am,
    { ...g, 'aria-current': I, className: ot, ref: T, style: Gt, to: h, viewTransition: p },
    typeof y == 'function' ? y(P) : y
  )
})
Pp.displayName = 'NavLink'
var Ip = w.forwardRef(
  (
    {
      discover: l = 'render',
      fetcherKey: u,
      navigate: c,
      reloadDocument: o,
      replace: s,
      state: d,
      method: h = Ru,
      action: p,
      onSubmit: y,
      relative: g,
      preventScrollReset: T,
      viewTransition: _,
      ...R
    },
    k
  ) => {
    let S = lv(),
      D = iv(p, { relative: g }),
      N = h.toLowerCase() === 'get' ? 'get' : 'post',
      C = typeof p == 'string' && Mm.test(p),
      j = (q) => {
        if ((y && y(q), q.defaultPrevented)) return
        q.preventDefault()
        let K = q.nativeEvent.submitter,
          Q = (K == null ? void 0 : K.getAttribute('formmethod')) || h
        S(K || q.currentTarget, {
          fetcherKey: u,
          method: Q,
          navigate: c,
          replace: s,
          state: d,
          relative: g,
          preventScrollReset: T,
          viewTransition: _
        })
      }
    return w.createElement('form', {
      ref: k,
      method: N,
      action: D,
      onSubmit: o ? y : j,
      ...R,
      'data-discover': !C && l === 'render' ? 'true' : void 0
    })
  }
)
Ip.displayName = 'Form'
function tv(l) {
  return `${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Sm(l) {
  let u = w.useContext(Jn)
  return (Vt(u, tv(l)), u)
}
function ev(
  l,
  { target: u, replace: c, state: o, preventScrollReset: s, relative: d, viewTransition: h } = {}
) {
  let p = dp(),
    y = on(),
    g = ui(l, { relative: d })
  return w.useCallback(
    (T) => {
      if (wp(T, u)) {
        T.preventDefault()
        let _ = c !== void 0 ? c : ei(y) === ei(g)
        p(l, { replace: _, state: o, preventScrollReset: s, relative: d, viewTransition: h })
      }
    },
    [y, p, g, c, o, u, l, s, d, h]
  )
}
var av = 0,
  nv = () => `__${String(++av)}__`
function lv() {
  let { router: l } = Sm('useSubmit'),
    { basename: u } = w.useContext(Ke),
    c = Sp()
  return w.useCallback(
    async (o, s = {}) => {
      let { action: d, method: h, encType: p, formData: y, body: g } = Up(o, u)
      if (s.navigate === !1) {
        let T = s.fetcherKey || nv()
        await l.fetch(T, c, s.action || d, {
          preventScrollReset: s.preventScrollReset,
          formData: y,
          body: g,
          formMethod: s.method || h,
          formEncType: s.encType || p,
          flushSync: s.flushSync
        })
      } else
        await l.navigate(s.action || d, {
          preventScrollReset: s.preventScrollReset,
          formData: y,
          body: g,
          formMethod: s.method || h,
          formEncType: s.encType || p,
          replace: s.replace,
          state: s.state,
          fromRouteId: c,
          flushSync: s.flushSync,
          viewTransition: s.viewTransition
        })
    },
    [l, u, c]
  )
}
function iv(l, { relative: u } = {}) {
  let { basename: c } = w.useContext(Ke),
    o = w.useContext(fa)
  Vt(o, 'useFormAction must be used inside a RouteContext')
  let [s] = o.matches.slice(-1),
    d = { ...ui(l || '.', { relative: u }) },
    h = on()
  if (l == null) {
    d.search = h.search
    let p = new URLSearchParams(d.search),
      y = p.getAll('index')
    if (y.some((T) => T === '')) {
      ;(p.delete('index'), y.filter((_) => _).forEach((_) => p.append('index', _)))
      let T = p.toString()
      d.search = T ? `?${T}` : ''
    }
  }
  return (
    (!l || l === '.') &&
      s.route.index &&
      (d.search = d.search ? d.search.replace(/^\?/, '?index&') : '?index'),
    c !== '/' && (d.pathname = d.pathname === '/' ? c : oa([c, d.pathname])),
    ei(d)
  )
}
function uv(l, u = {}) {
  let c = w.useContext(hm)
  Vt(
    c != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  )
  let { basename: o } = Sm('useViewTransitionState'),
    s = ui(l, { relative: u.relative })
  if (!c.isTransitioning) return !1
  let d = ca(c.currentLocation.pathname, o) || c.currentLocation.pathname,
    h = ca(c.nextLocation.pathname, o) || c.nextLocation.pathname
  return wu(s.pathname, h) != null || wu(s.pathname, d) != null
}
;[...Xp]
function Em(l) {
  var u,
    c,
    o = ''
  if (typeof l == 'string' || typeof l == 'number') o += l
  else if (typeof l == 'object')
    if (Array.isArray(l)) {
      var s = l.length
      for (u = 0; u < s; u++) l[u] && (c = Em(l[u])) && (o && (o += ' '), (o += c))
    } else for (c in l) l[c] && (o && (o += ' '), (o += c))
  return o
}
function nn() {
  for (var l, u, c = 0, o = '', s = arguments.length; c < s; c++)
    (l = arguments[c]) && (u = Em(l)) && (o && (o += ' '), (o += u))
  return o
}
function rv(l) {
  if (typeof document > 'u') return
  let u = document.head || document.getElementsByTagName('head')[0],
    c = document.createElement('style')
  ;((c.type = 'text/css'),
    u.firstChild ? u.insertBefore(c, u.firstChild) : u.appendChild(c),
    c.styleSheet ? (c.styleSheet.cssText = l) : c.appendChild(document.createTextNode(l)))
}
rv(`:root{--toastify-color-light: #fff;--toastify-color-dark: #121212;--toastify-color-info: #3498db;--toastify-color-success: #07bc0c;--toastify-color-warning: #f1c40f;--toastify-color-error: hsl(6, 78%, 57%);--toastify-color-transparent: rgba(255, 255, 255, .7);--toastify-icon-color-info: var(--toastify-color-info);--toastify-icon-color-success: var(--toastify-color-success);--toastify-icon-color-warning: var(--toastify-color-warning);--toastify-icon-color-error: var(--toastify-color-error);--toastify-container-width: fit-content;--toastify-toast-width: 320px;--toastify-toast-offset: 16px;--toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));--toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));--toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));--toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));--toastify-toast-background: #fff;--toastify-toast-padding: 14px;--toastify-toast-min-height: 64px;--toastify-toast-max-height: 800px;--toastify-toast-bd-radius: 6px;--toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, .1);--toastify-font-family: sans-serif;--toastify-z-index: 9999;--toastify-text-color-light: #757575;--toastify-text-color-dark: #fff;--toastify-text-color-info: #fff;--toastify-text-color-success: #fff;--toastify-text-color-warning: #fff;--toastify-text-color-error: #fff;--toastify-spinner-color: #616161;--toastify-spinner-color-empty-area: #e0e0e0;--toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);--toastify-color-progress-dark: #bb86fc;--toastify-color-progress-info: var(--toastify-color-info);--toastify-color-progress-success: var(--toastify-color-success);--toastify-color-progress-warning: var(--toastify-color-warning);--toastify-color-progress-error: var(--toastify-color-error);--toastify-color-progress-bgo: .2}.Toastify__toast-container{z-index:var(--toastify-z-index);-webkit-transform:translate3d(0,0,var(--toastify-z-index));position:fixed;width:var(--toastify-container-width);box-sizing:border-box;color:#fff;display:flex;flex-direction:column}.Toastify__toast-container--top-left{top:var(--toastify-toast-top);left:var(--toastify-toast-left)}.Toastify__toast-container--top-center{top:var(--toastify-toast-top);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--top-right{top:var(--toastify-toast-top);right:var(--toastify-toast-right);align-items:end}.Toastify__toast-container--bottom-left{bottom:var(--toastify-toast-bottom);left:var(--toastify-toast-left)}.Toastify__toast-container--bottom-center{bottom:var(--toastify-toast-bottom);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--bottom-right{bottom:var(--toastify-toast-bottom);right:var(--toastify-toast-right);align-items:end}.Toastify__toast{--y: 0;position:relative;touch-action:none;width:var(--toastify-toast-width);min-height:var(--toastify-toast-min-height);box-sizing:border-box;margin-bottom:1rem;padding:var(--toastify-toast-padding);border-radius:var(--toastify-toast-bd-radius);box-shadow:var(--toastify-toast-shadow);max-height:var(--toastify-toast-max-height);font-family:var(--toastify-font-family);z-index:0;display:flex;flex:1 auto;align-items:center;word-break:break-word}@media only screen and (max-width: 480px){.Toastify__toast-container{width:100vw;left:env(safe-area-inset-left);margin:0}.Toastify__toast-container--top-left,.Toastify__toast-container--top-center,.Toastify__toast-container--top-right{top:env(safe-area-inset-top);transform:translate(0)}.Toastify__toast-container--bottom-left,.Toastify__toast-container--bottom-center,.Toastify__toast-container--bottom-right{bottom:env(safe-area-inset-bottom);transform:translate(0)}.Toastify__toast-container--rtl{right:env(safe-area-inset-right);left:initial}.Toastify__toast{--toastify-toast-width: 100%;margin-bottom:0;border-radius:0}}.Toastify__toast-container[data-stacked=true]{width:var(--toastify-toast-width)}.Toastify__toast--stacked{position:absolute;width:100%;transform:translate3d(0,var(--y),0) scale(var(--s));transition:transform .3s}.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,.Toastify__toast--stacked[data-collapsed] .Toastify__close-button{transition:opacity .1s}.Toastify__toast--stacked[data-collapsed=false]{overflow:visible}.Toastify__toast--stacked[data-collapsed=true]:not(:last-child)>*{opacity:0}.Toastify__toast--stacked:after{content:"";position:absolute;left:0;right:0;height:calc(var(--g) * 1px);bottom:100%}.Toastify__toast--stacked[data-pos=top]{top:0}.Toastify__toast--stacked[data-pos=bot]{bottom:0}.Toastify__toast--stacked[data-pos=bot].Toastify__toast--stacked:before{transform-origin:top}.Toastify__toast--stacked[data-pos=top].Toastify__toast--stacked:before{transform-origin:bottom}.Toastify__toast--stacked:before{content:"";position:absolute;left:0;right:0;bottom:0;height:100%;transform:scaleY(3);z-index:-1}.Toastify__toast--rtl{direction:rtl}.Toastify__toast--close-on-click{cursor:pointer}.Toastify__toast-icon{margin-inline-end:10px;width:22px;flex-shrink:0;display:flex}.Toastify--animate{animation-fill-mode:both;animation-duration:.5s}.Toastify--animate-icon{animation-fill-mode:both;animation-duration:.3s}.Toastify__toast-theme--dark{background:var(--toastify-color-dark);color:var(--toastify-text-color-dark)}.Toastify__toast-theme--light,.Toastify__toast-theme--colored.Toastify__toast--default{background:var(--toastify-color-light);color:var(--toastify-text-color-light)}.Toastify__toast-theme--colored.Toastify__toast--info{color:var(--toastify-text-color-info);background:var(--toastify-color-info)}.Toastify__toast-theme--colored.Toastify__toast--success{color:var(--toastify-text-color-success);background:var(--toastify-color-success)}.Toastify__toast-theme--colored.Toastify__toast--warning{color:var(--toastify-text-color-warning);background:var(--toastify-color-warning)}.Toastify__toast-theme--colored.Toastify__toast--error{color:var(--toastify-text-color-error);background:var(--toastify-color-error)}.Toastify__progress-bar-theme--light{background:var(--toastify-color-progress-light)}.Toastify__progress-bar-theme--dark{background:var(--toastify-color-progress-dark)}.Toastify__progress-bar--info{background:var(--toastify-color-progress-info)}.Toastify__progress-bar--success{background:var(--toastify-color-progress-success)}.Toastify__progress-bar--warning{background:var(--toastify-color-progress-warning)}.Toastify__progress-bar--error{background:var(--toastify-color-progress-error)}.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error{background:var(--toastify-color-transparent)}.Toastify__close-button{color:#fff;position:absolute;top:6px;right:6px;background:transparent;outline:none;border:none;padding:0;cursor:pointer;opacity:.7;transition:.3s ease;z-index:1}.Toastify__toast--rtl .Toastify__close-button{left:6px;right:unset}.Toastify__close-button--light{color:#000;opacity:.3}.Toastify__close-button>svg{fill:currentColor;height:16px;width:14px}.Toastify__close-button:hover,.Toastify__close-button:focus{opacity:1}@keyframes Toastify__trackProgress{0%{transform:scaleX(1)}to{transform:scaleX(0)}}.Toastify__progress-bar{position:absolute;bottom:0;left:0;width:100%;height:100%;z-index:1;opacity:.7;transform-origin:left}.Toastify__progress-bar--animated{animation:Toastify__trackProgress linear 1 forwards}.Toastify__progress-bar--controlled{transition:transform .2s}.Toastify__progress-bar--rtl{right:0;left:initial;transform-origin:right;border-bottom-left-radius:initial}.Toastify__progress-bar--wrp{position:absolute;overflow:hidden;bottom:0;left:0;width:100%;height:5px;border-bottom-left-radius:var(--toastify-toast-bd-radius);border-bottom-right-radius:var(--toastify-toast-bd-radius)}.Toastify__progress-bar--wrp[data-hidden=true]{opacity:0}.Toastify__progress-bar--bg{opacity:var(--toastify-color-progress-bgo);width:100%;height:100%}.Toastify__spinner{width:20px;height:20px;box-sizing:border-box;border:2px solid;border-radius:100%;border-color:var(--toastify-spinner-color-empty-area);border-right-color:var(--toastify-spinner-color);animation:Toastify__spin .65s linear infinite}@keyframes Toastify__bounceInRight{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(3000px,0,0)}60%{opacity:1;transform:translate3d(-25px,0,0)}75%{transform:translate3d(10px,0,0)}90%{transform:translate3d(-5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutRight{20%{opacity:1;transform:translate3d(-20px,var(--y),0)}to{opacity:0;transform:translate3d(2000px,var(--y),0)}}@keyframes Toastify__bounceInLeft{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(-3000px,0,0)}60%{opacity:1;transform:translate3d(25px,0,0)}75%{transform:translate3d(-10px,0,0)}90%{transform:translate3d(5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutLeft{20%{opacity:1;transform:translate3d(20px,var(--y),0)}to{opacity:0;transform:translate3d(-2000px,var(--y),0)}}@keyframes Toastify__bounceInUp{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,3000px,0)}60%{opacity:1;transform:translate3d(0,-20px,0)}75%{transform:translate3d(0,10px,0)}90%{transform:translate3d(0,-5px,0)}to{transform:translateZ(0)}}@keyframes Toastify__bounceOutUp{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,-2000px,0)}}@keyframes Toastify__bounceInDown{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,-3000px,0)}60%{opacity:1;transform:translate3d(0,25px,0)}75%{transform:translate3d(0,-10px,0)}90%{transform:translate3d(0,5px,0)}to{transform:none}}@keyframes Toastify__bounceOutDown{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,2000px,0)}}.Toastify__bounce-enter--top-left,.Toastify__bounce-enter--bottom-left{animation-name:Toastify__bounceInLeft}.Toastify__bounce-enter--top-right,.Toastify__bounce-enter--bottom-right{animation-name:Toastify__bounceInRight}.Toastify__bounce-enter--top-center{animation-name:Toastify__bounceInDown}.Toastify__bounce-enter--bottom-center{animation-name:Toastify__bounceInUp}.Toastify__bounce-exit--top-left,.Toastify__bounce-exit--bottom-left{animation-name:Toastify__bounceOutLeft}.Toastify__bounce-exit--top-right,.Toastify__bounce-exit--bottom-right{animation-name:Toastify__bounceOutRight}.Toastify__bounce-exit--top-center{animation-name:Toastify__bounceOutUp}.Toastify__bounce-exit--bottom-center{animation-name:Toastify__bounceOutDown}@keyframes Toastify__zoomIn{0%{opacity:0;transform:scale3d(.3,.3,.3)}50%{opacity:1}}@keyframes Toastify__zoomOut{0%{opacity:1}50%{opacity:0;transform:translate3d(0,var(--y),0) scale3d(.3,.3,.3)}to{opacity:0}}.Toastify__zoom-enter{animation-name:Toastify__zoomIn}.Toastify__zoom-exit{animation-name:Toastify__zoomOut}@keyframes Toastify__flipIn{0%{transform:perspective(400px) rotateX(90deg);animation-timing-function:ease-in;opacity:0}40%{transform:perspective(400px) rotateX(-20deg);animation-timing-function:ease-in}60%{transform:perspective(400px) rotateX(10deg);opacity:1}80%{transform:perspective(400px) rotateX(-5deg)}to{transform:perspective(400px)}}@keyframes Toastify__flipOut{0%{transform:translate3d(0,var(--y),0) perspective(400px)}30%{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(-20deg);opacity:1}to{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(90deg);opacity:0}}.Toastify__flip-enter{animation-name:Toastify__flipIn}.Toastify__flip-exit{animation-name:Toastify__flipOut}@keyframes Toastify__slideInRight{0%{transform:translate3d(110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInLeft{0%{transform:translate3d(-110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInUp{0%{transform:translate3d(0,110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInDown{0%{transform:translate3d(0,-110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideOutRight{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(110%,var(--y),0)}}@keyframes Toastify__slideOutLeft{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(-110%,var(--y),0)}}@keyframes Toastify__slideOutDown{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,500px,0)}}@keyframes Toastify__slideOutUp{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,-500px,0)}}.Toastify__slide-enter--top-left,.Toastify__slide-enter--bottom-left{animation-name:Toastify__slideInLeft}.Toastify__slide-enter--top-right,.Toastify__slide-enter--bottom-right{animation-name:Toastify__slideInRight}.Toastify__slide-enter--top-center{animation-name:Toastify__slideInDown}.Toastify__slide-enter--bottom-center{animation-name:Toastify__slideInUp}.Toastify__slide-exit--top-left,.Toastify__slide-exit--bottom-left{animation-name:Toastify__slideOutLeft;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-right,.Toastify__slide-exit--bottom-right{animation-name:Toastify__slideOutRight;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-center{animation-name:Toastify__slideOutUp;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--bottom-center{animation-name:Toastify__slideOutDown;animation-timing-function:ease-in;animation-duration:.3s}@keyframes Toastify__spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}
`)
var ri = (l) => typeof l == 'number' && !isNaN(l),
  un = (l) => typeof l == 'string',
  sa = (l) => typeof l == 'function',
  ov = (l) => un(l) || ri(l),
  vc = (l) => (un(l) || sa(l) ? l : null),
  cv = (l, u) => (l === !1 || (ri(l) && l > 0) ? l : u),
  Tc = (l) => w.isValidElement(l) || un(l) || sa(l) || ri(l)
function sv(l, u, c = 300) {
  let { scrollHeight: o, style: s } = l
  requestAnimationFrame(() => {
    ;((s.minHeight = 'initial'),
      (s.height = o + 'px'),
      (s.transition = `all ${c}ms`),
      requestAnimationFrame(() => {
        ;((s.height = '0'), (s.padding = '0'), (s.margin = '0'), setTimeout(u, c))
      }))
  })
}
function fv({
  enter: l,
  exit: u,
  appendPosition: c = !1,
  collapse: o = !0,
  collapseDuration: s = 300
}) {
  return function ({
    children: d,
    position: h,
    preventExitTransition: p,
    done: y,
    nodeRef: g,
    isIn: T,
    playToast: _
  }) {
    let R = c ? `${l}--${h}` : l,
      k = c ? `${u}--${h}` : u,
      S = w.useRef(0)
    return (
      w.useLayoutEffect(() => {
        let D = g.current,
          N = R.split(' '),
          C = (j) => {
            j.target === g.current &&
              (_(),
              D.removeEventListener('animationend', C),
              D.removeEventListener('animationcancel', C),
              S.current === 0 && j.type !== 'animationcancel' && D.classList.remove(...N))
          }
        ;(D.classList.add(...N),
          D.addEventListener('animationend', C),
          D.addEventListener('animationcancel', C))
      }, []),
      w.useEffect(() => {
        let D = g.current,
          N = () => {
            ;(D.removeEventListener('animationend', N), o ? sv(D, y, s) : y())
          }
        T ||
          (p
            ? N()
            : ((S.current = 1), (D.className += ` ${k}`), D.addEventListener('animationend', N)))
      }, [T]),
      Ot.createElement(Ot.Fragment, null, d)
    )
  }
}
function Kd(l, u) {
  return {
    content: _m(l.content, l.props),
    containerId: l.props.containerId,
    id: l.props.toastId,
    theme: l.props.theme,
    type: l.props.type,
    data: l.props.data || {},
    isLoading: l.props.isLoading,
    icon: l.props.icon,
    reason: l.removalReason,
    status: u
  }
}
function _m(l, u, c = !1) {
  return w.isValidElement(l) && !un(l.type)
    ? w.cloneElement(l, { closeToast: u.closeToast, toastProps: u, data: u.data, isPaused: c })
    : sa(l)
      ? l({ closeToast: u.closeToast, toastProps: u, data: u.data, isPaused: c })
      : l
}
function dv({ closeToast: l, theme: u, ariaLabel: c = 'close' }) {
  return Ot.createElement(
    'button',
    {
      className: `Toastify__close-button Toastify__close-button--${u}`,
      type: 'button',
      onClick: (o) => {
        ;(o.stopPropagation(), l(!0))
      },
      'aria-label': c
    },
    Ot.createElement(
      'svg',
      { 'aria-hidden': 'true', viewBox: '0 0 14 16' },
      Ot.createElement('path', {
        fillRule: 'evenodd',
        d: 'M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z'
      })
    )
  )
}
function mv({
  delay: l,
  isRunning: u,
  closeToast: c,
  type: o = 'default',
  hide: s,
  className: d,
  controlledProgress: h,
  progress: p,
  rtl: y,
  isIn: g,
  theme: T
}) {
  let _ = s || (h && p === 0),
    R = { animationDuration: `${l}ms`, animationPlayState: u ? 'running' : 'paused' }
  h && (R.transform = `scaleX(${p})`)
  let k = nn(
      'Toastify__progress-bar',
      h ? 'Toastify__progress-bar--controlled' : 'Toastify__progress-bar--animated',
      `Toastify__progress-bar-theme--${T}`,
      `Toastify__progress-bar--${o}`,
      { 'Toastify__progress-bar--rtl': y }
    ),
    S = sa(d) ? d({ rtl: y, type: o, defaultClassName: k }) : nn(k, d),
    D = {
      [h && p >= 1 ? 'onTransitionEnd' : 'onAnimationEnd']:
        h && p < 1
          ? null
          : () => {
              g && c()
            }
    }
  return Ot.createElement(
    'div',
    { className: 'Toastify__progress-bar--wrp', 'data-hidden': _ },
    Ot.createElement('div', {
      className: `Toastify__progress-bar--bg Toastify__progress-bar-theme--${T} Toastify__progress-bar--${o}`
    }),
    Ot.createElement('div', {
      role: 'progressbar',
      'aria-hidden': _ ? 'true' : 'false',
      'aria-label': 'notification timer',
      className: S,
      style: R,
      ...D
    })
  )
}
var hv = 1,
  Gm = () => `${hv++}`
function gv(l, u, c) {
  let o = 1,
    s = 0,
    d = [],
    h = [],
    p = u,
    y = new Map(),
    g = new Set(),
    T = (j) => (g.add(j), () => g.delete(j)),
    _ = () => {
      ;((h = Array.from(y.values())), g.forEach((j) => j()))
    },
    R = ({ containerId: j, toastId: q, updateId: K }) => {
      let Q = j ? j !== l : l !== 1,
        ut = y.has(q) && K == null
      return Q || ut
    },
    k = (j, q) => {
      y.forEach((K) => {
        var Q
        ;(q == null || q === K.props.toastId) && ((Q = K.toggle) == null || Q.call(K, j))
      })
    },
    S = (j) => {
      var q, K
      ;((K = (q = j.props) == null ? void 0 : q.onClose) == null || K.call(q, j.removalReason),
        (j.isActive = !1))
    },
    D = (j) => {
      if (j == null) y.forEach(S)
      else {
        let q = y.get(j)
        q && S(q)
      }
      _()
    },
    N = () => {
      ;((s -= d.length), (d = []))
    },
    C = (j) => {
      var q, K
      let { toastId: Q, updateId: ut } = j.props,
        P = ut == null
      ;(j.staleId && y.delete(j.staleId),
        (j.isActive = !0),
        y.set(Q, j),
        _(),
        c(Kd(j, P ? 'added' : 'updated')),
        P && ((K = (q = j.props).onOpen) == null || K.call(q)))
    }
  return {
    id: l,
    props: p,
    observe: T,
    toggle: k,
    removeToast: D,
    toasts: y,
    clearQueue: N,
    buildToast: (j, q) => {
      if (R(q)) return
      let { toastId: K, updateId: Q, data: ut, staleId: P, delay: I } = q,
        ot = Q == null
      ot && s++
      let Gt = {
        ...p,
        style: p.toastStyle,
        key: o++,
        ...Object.fromEntries(Object.entries(q).filter(([Rt, ie]) => ie != null)),
        toastId: K,
        updateId: Q,
        data: ut,
        isIn: !1,
        className: vc(q.className || p.toastClassName),
        progressClassName: vc(q.progressClassName || p.progressClassName),
        autoClose: q.isLoading ? !1 : cv(q.autoClose, p.autoClose),
        closeToast(Rt) {
          ;((y.get(K).removalReason = Rt), D(K))
        },
        deleteToast() {
          let Rt = y.get(K)
          if (Rt != null) {
            if ((c(Kd(Rt, 'removed')), y.delete(K), s--, s < 0 && (s = 0), d.length > 0)) {
              C(d.shift())
              return
            }
            _()
          }
        }
      }
      ;((Gt.closeButton = p.closeButton),
        q.closeButton === !1 || Tc(q.closeButton)
          ? (Gt.closeButton = q.closeButton)
          : q.closeButton === !0 && (Gt.closeButton = Tc(p.closeButton) ? p.closeButton : !0))
      let Ct = { content: j, props: Gt, staleId: P }
      p.limit && p.limit > 0 && s > p.limit && ot
        ? d.push(Ct)
        : ri(I)
          ? setTimeout(() => {
              C(Ct)
            }, I)
          : C(Ct)
    },
    setProps(j) {
      p = j
    },
    setToggle: (j, q) => {
      let K = y.get(j)
      K && (K.toggle = q)
    },
    isToastActive: (j) => {
      var q
      return (q = y.get(j)) == null ? void 0 : q.isActive
    },
    getSnapshot: () => h
  }
}
var le = new Map(),
  ai = [],
  bc = new Set(),
  yv = (l) => bc.forEach((u) => u(l)),
  Rm = () => le.size > 0
function pv() {
  ;(ai.forEach((l) => Om(l.content, l.options)), (ai = []))
}
var vv = (l, { containerId: u }) => {
  var c
  return (c = le.get(u || 1)) == null ? void 0 : c.toasts.get(l)
}
function xm(l, u) {
  var c
  if (u) return !!((c = le.get(u)) != null && c.isToastActive(l))
  let o = !1
  return (
    le.forEach((s) => {
      s.isToastActive(l) && (o = !0)
    }),
    o
  )
}
function Tv(l) {
  if (!Rm()) {
    ai = ai.filter((u) => l != null && u.options.toastId !== l)
    return
  }
  if (l == null || ov(l))
    le.forEach((u) => {
      u.removeToast(l)
    })
  else if (l && ('containerId' in l || 'id' in l)) {
    let u = le.get(l.containerId)
    u
      ? u.removeToast(l.id)
      : le.forEach((c) => {
          c.removeToast(l.id)
        })
  }
}
var bv = (l = {}) => {
  le.forEach((u) => {
    u.props.limit && (!l.containerId || u.id === l.containerId) && u.clearQueue()
  })
}
function Om(l, u) {
  Tc(l) &&
    (Rm() || ai.push({ content: l, options: u }),
    le.forEach((c) => {
      c.buildToast(l, u)
    }))
}
function Mv(l) {
  var u
  ;(u = le.get(l.containerId || 1)) == null || u.setToggle(l.id, l.fn)
}
function Cm(l, u) {
  le.forEach((c) => {
    ;(u == null ||
      !(u != null && u.containerId) ||
      (u == null ? void 0 : u.containerId) === c.id) &&
      c.toggle(l, u == null ? void 0 : u.id)
  })
}
function Av(l) {
  let u = l.containerId || 1
  return {
    subscribe(c) {
      let o = gv(u, l, yv)
      le.set(u, o)
      let s = o.observe(c)
      return (
        pv(),
        () => {
          ;(s(), le.delete(u))
        }
      )
    },
    setProps(c) {
      var o
      ;(o = le.get(u)) == null || o.setProps(c)
    },
    getSnapshot() {
      var c
      return (c = le.get(u)) == null ? void 0 : c.getSnapshot()
    }
  }
}
function Sv(l) {
  return (
    bc.add(l),
    () => {
      bc.delete(l)
    }
  )
}
function Ev(l) {
  return l && (un(l.toastId) || ri(l.toastId)) ? l.toastId : Gm()
}
function oi(l, u) {
  return (Om(l, u), u.toastId)
}
function Hu(l, u) {
  return { ...u, type: (u && u.type) || l, toastId: Ev(u) }
}
function ju(l) {
  return (u, c) => oi(u, Hu(l, c))
}
function pt(l, u) {
  return oi(l, Hu('default', u))
}
pt.loading = (l, u) =>
  oi(
    l,
    Hu('default', {
      isLoading: !0,
      autoClose: !1,
      closeOnClick: !1,
      closeButton: !1,
      draggable: !1,
      ...u
    })
  )
function _v(l, { pending: u, error: c, success: o }, s) {
  let d
  u && (d = un(u) ? pt.loading(u, s) : pt.loading(u.render, { ...s, ...u }))
  let h = {
      isLoading: null,
      autoClose: null,
      closeOnClick: null,
      closeButton: null,
      draggable: null
    },
    p = (g, T, _) => {
      if (T == null) {
        pt.dismiss(d)
        return
      }
      let R = { type: g, ...h, ...s, data: _ },
        k = un(T) ? { render: T } : T
      return (d ? pt.update(d, { ...R, ...k }) : pt(k.render, { ...R, ...k }), _)
    },
    y = sa(l) ? l() : l
  return (y.then((g) => p('success', o, g)).catch((g) => p('error', c, g)), y)
}
pt.promise = _v
pt.success = ju('success')
pt.info = ju('info')
pt.error = ju('error')
pt.warning = ju('warning')
pt.warn = pt.warning
pt.dark = (l, u) => oi(l, Hu('default', { theme: 'dark', ...u }))
function Gv(l) {
  Tv(l)
}
pt.dismiss = Gv
pt.clearWaitingQueue = bv
pt.isActive = xm
pt.update = (l, u = {}) => {
  let c = vv(l, u)
  if (c) {
    let { props: o, content: s } = c,
      d = { delay: 100, ...o, ...u, toastId: u.toastId || l, updateId: Gm() }
    d.toastId !== l && (d.staleId = l)
    let h = d.render || s
    ;(delete d.render, oi(h, d))
  }
}
pt.done = (l) => {
  pt.update(l, { progress: 1 })
}
pt.onChange = Sv
pt.play = (l) => Cm(!0, l)
pt.pause = (l) => Cm(!1, l)
function Rv(l) {
  var u
  let { subscribe: c, getSnapshot: o, setProps: s } = w.useRef(Av(l)).current
  s(l)
  let d = (u = w.useSyncExternalStore(c, o, o)) == null ? void 0 : u.slice()
  function h(p) {
    if (!d) return []
    let y = new Map()
    return (
      l.newestOnTop && d.reverse(),
      d.forEach((g) => {
        let { position: T } = g.props
        ;(y.has(T) || y.set(T, []), y.get(T).push(g))
      }),
      Array.from(y, (g) => p(g[0], g[1]))
    )
  }
  return { getToastToRender: h, isToastActive: xm, count: d == null ? void 0 : d.length }
}
function xv(l) {
  let [u, c] = w.useState(!1),
    [o, s] = w.useState(!1),
    d = w.useRef(null),
    h = w.useRef({
      start: 0,
      delta: 0,
      removalDistance: 0,
      canCloseOnClick: !0,
      canDrag: !1,
      didMove: !1
    }).current,
    { autoClose: p, pauseOnHover: y, closeToast: g, onClick: T, closeOnClick: _ } = l
  ;(Mv({ id: l.toastId, containerId: l.containerId, fn: c }),
    w.useEffect(() => {
      if (l.pauseOnFocusLoss)
        return (
          R(),
          () => {
            k()
          }
        )
    }, [l.pauseOnFocusLoss]))
  function R() {
    ;(document.hasFocus() || C(),
      window.addEventListener('focus', N),
      window.addEventListener('blur', C))
  }
  function k() {
    ;(window.removeEventListener('focus', N), window.removeEventListener('blur', C))
  }
  function S(P) {
    if (l.draggable === !0 || l.draggable === P.pointerType) {
      j()
      let I = d.current
      ;((h.canCloseOnClick = !0),
        (h.canDrag = !0),
        (I.style.transition = 'none'),
        l.draggableDirection === 'x'
          ? ((h.start = P.clientX),
            (h.removalDistance = I.offsetWidth * (l.draggablePercent / 100)))
          : ((h.start = P.clientY),
            (h.removalDistance =
              (I.offsetHeight *
                (l.draggablePercent === 80 ? l.draggablePercent * 1.5 : l.draggablePercent)) /
              100)))
    }
  }
  function D(P) {
    let { top: I, bottom: ot, left: Gt, right: Ct } = d.current.getBoundingClientRect()
    P.nativeEvent.type !== 'touchend' &&
    l.pauseOnHover &&
    P.clientX >= Gt &&
    P.clientX <= Ct &&
    P.clientY >= I &&
    P.clientY <= ot
      ? C()
      : N()
  }
  function N() {
    c(!0)
  }
  function C() {
    c(!1)
  }
  function j() {
    ;((h.didMove = !1),
      document.addEventListener('pointermove', K),
      document.addEventListener('pointerup', Q))
  }
  function q() {
    ;(document.removeEventListener('pointermove', K), document.removeEventListener('pointerup', Q))
  }
  function K(P) {
    let I = d.current
    if (h.canDrag && I) {
      ;((h.didMove = !0),
        u && C(),
        l.draggableDirection === 'x'
          ? (h.delta = P.clientX - h.start)
          : (h.delta = P.clientY - h.start),
        h.start !== P.clientX && (h.canCloseOnClick = !1))
      let ot =
        l.draggableDirection === 'x' ? `${h.delta}px, var(--y)` : `0, calc(${h.delta}px + var(--y))`
      ;((I.style.transform = `translate3d(${ot},0)`),
        (I.style.opacity = `${1 - Math.abs(h.delta / h.removalDistance)}`))
    }
  }
  function Q() {
    q()
    let P = d.current
    if (h.canDrag && h.didMove && P) {
      if (((h.canDrag = !1), Math.abs(h.delta) > h.removalDistance)) {
        ;(s(!0), l.closeToast(!0), l.collapseAll())
        return
      }
      ;((P.style.transition = 'transform 0.2s, opacity 0.2s'),
        P.style.removeProperty('transform'),
        P.style.removeProperty('opacity'))
    }
  }
  let ut = { onPointerDown: S, onPointerUp: D }
  return (
    p && y && ((ut.onMouseEnter = C), l.stacked || (ut.onMouseLeave = N)),
    _ &&
      (ut.onClick = (P) => {
        ;(T && T(P), h.canCloseOnClick && g(!0))
      }),
    {
      playToast: N,
      pauseToast: C,
      isRunning: u,
      preventExitTransition: o,
      toastRef: d,
      eventHandlers: ut
    }
  )
}
var Ov = typeof window < 'u' ? w.useLayoutEffect : w.useEffect,
  qu = ({ theme: l, type: u, isLoading: c, ...o }) =>
    Ot.createElement('svg', {
      viewBox: '0 0 24 24',
      width: '100%',
      height: '100%',
      fill: l === 'colored' ? 'currentColor' : `var(--toastify-icon-color-${u})`,
      ...o
    })
function Cv(l) {
  return Ot.createElement(
    qu,
    { ...l },
    Ot.createElement('path', {
      d: 'M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z'
    })
  )
}
function Nv(l) {
  return Ot.createElement(
    qu,
    { ...l },
    Ot.createElement('path', {
      d: 'M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z'
    })
  )
}
function wv(l) {
  return Ot.createElement(
    qu,
    { ...l },
    Ot.createElement('path', {
      d: 'M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z'
    })
  )
}
function zv(l) {
  return Ot.createElement(
    qu,
    { ...l },
    Ot.createElement('path', {
      d: 'M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z'
    })
  )
}
function Dv() {
  return Ot.createElement('div', { className: 'Toastify__spinner' })
}
var Mc = { info: Nv, warning: Cv, success: wv, error: zv, spinner: Dv },
  Uv = (l) => l in Mc
function Bv({ theme: l, type: u, isLoading: c, icon: o }) {
  let s = null,
    d = { theme: l, type: u }
  return (
    o === !1 ||
      (sa(o)
        ? (s = o({ ...d, isLoading: c }))
        : w.isValidElement(o)
          ? (s = w.cloneElement(o, d))
          : c
            ? (s = Mc.spinner())
            : Uv(u) && (s = Mc[u](d))),
    s
  )
}
var Lv = (l) => {
    let {
        isRunning: u,
        preventExitTransition: c,
        toastRef: o,
        eventHandlers: s,
        playToast: d
      } = xv(l),
      {
        closeButton: h,
        children: p,
        autoClose: y,
        onClick: g,
        type: T,
        hideProgressBar: _,
        closeToast: R,
        transition: k,
        position: S,
        className: D,
        style: N,
        progressClassName: C,
        updateId: j,
        role: q,
        progress: K,
        rtl: Q,
        toastId: ut,
        deleteToast: P,
        isIn: I,
        isLoading: ot,
        closeOnClick: Gt,
        theme: Ct,
        ariaLabel: Rt
      } = l,
      ie = nn(
        'Toastify__toast',
        `Toastify__toast-theme--${Ct}`,
        `Toastify__toast--${T}`,
        { 'Toastify__toast--rtl': Q },
        { 'Toastify__toast--close-on-click': Gt }
      ),
      Ee = sa(D) ? D({ rtl: Q, position: S, type: T, defaultClassName: ie }) : nn(ie, D),
      Dt = Bv(l),
      B = !!K || !y,
      Z = { closeToast: R, type: T, theme: Ct },
      tt = null
    return (
      h === !1 ||
        (sa(h) ? (tt = h(Z)) : w.isValidElement(h) ? (tt = w.cloneElement(h, Z)) : (tt = dv(Z))),
      Ot.createElement(
        k,
        { isIn: I, done: P, position: S, preventExitTransition: c, nodeRef: o, playToast: d },
        Ot.createElement(
          'div',
          {
            id: ut,
            tabIndex: 0,
            onClick: g,
            'data-in': I,
            className: Ee,
            ...s,
            style: N,
            ref: o,
            ...(I && { role: q, 'aria-label': Rt })
          },
          Dt != null &&
            Ot.createElement(
              'div',
              {
                className: nn('Toastify__toast-icon', {
                  'Toastify--animate-icon Toastify__zoom-enter': !ot
                })
              },
              Dt
            ),
          _m(p, l, !u),
          tt,
          !l.customProgressBar &&
            Ot.createElement(mv, {
              ...(j && !B ? { key: `p-${j}` } : {}),
              rtl: Q,
              theme: Ct,
              delay: y,
              isRunning: u,
              isIn: I,
              closeToast: R,
              hide: _,
              type: T,
              className: C,
              controlledProgress: B,
              progress: K || 0
            })
        )
      )
    )
  },
  Hv = (l, u = !1) => ({
    enter: `Toastify--animate Toastify__${l}-enter`,
    exit: `Toastify--animate Toastify__${l}-exit`,
    appendPosition: u
  }),
  jv = fv(Hv('bounce', !0)),
  qv = {
    position: 'top-right',
    transition: jv,
    autoClose: 5e3,
    closeButton: !0,
    pauseOnHover: !0,
    pauseOnFocusLoss: !0,
    draggable: 'touch',
    draggablePercent: 80,
    draggableDirection: 'x',
    role: 'alert',
    theme: 'light',
    'aria-label': 'Notifications Alt+T',
    hotKeys: (l) => l.altKey && l.code === 'KeyT'
  }
function Yv(l) {
  let u = { ...qv, ...l },
    c = l.stacked,
    [o, s] = w.useState(!0),
    d = w.useRef(null),
    { getToastToRender: h, isToastActive: p, count: y } = Rv(u),
    { className: g, style: T, rtl: _, containerId: R, hotKeys: k } = u
  function S(N) {
    let C = nn('Toastify__toast-container', `Toastify__toast-container--${N}`, {
      'Toastify__toast-container--rtl': _
    })
    return sa(g) ? g({ position: N, rtl: _, defaultClassName: C }) : nn(C, vc(g))
  }
  function D() {
    c && (s(!0), pt.play())
  }
  return (
    Ov(() => {
      var N
      if (c) {
        let C = d.current.querySelectorAll('[data-in="true"]'),
          j = 12,
          q = (N = u.position) == null ? void 0 : N.includes('top'),
          K = 0,
          Q = 0
        Array.from(C)
          .reverse()
          .forEach((ut, P) => {
            let I = ut
            ;(I.classList.add('Toastify__toast--stacked'),
              P > 0 && (I.dataset.collapsed = `${o}`),
              I.dataset.pos || (I.dataset.pos = q ? 'top' : 'bot'))
            let ot = K * (o ? 0.2 : 1) + (o ? 0 : j * P)
            ;(I.style.setProperty('--y', `${q ? ot : ot * -1}px`),
              I.style.setProperty('--g', `${j}`),
              I.style.setProperty('--s', `${1 - (o ? Q : 0)}`),
              (K += I.offsetHeight),
              (Q += 0.025))
          })
      }
    }, [o, y, c]),
    w.useEffect(() => {
      function N(C) {
        var j
        let q = d.current
        ;(k(C) && ((j = q.querySelector('[tabIndex="0"]')) == null || j.focus(), s(!1), pt.pause()),
          C.key === 'Escape' &&
            (document.activeElement === q || (q != null && q.contains(document.activeElement))) &&
            (s(!0), pt.play()))
      }
      return (
        document.addEventListener('keydown', N),
        () => {
          document.removeEventListener('keydown', N)
        }
      )
    }, [k]),
    Ot.createElement(
      'section',
      {
        ref: d,
        className: 'Toastify',
        id: R,
        onMouseEnter: () => {
          c && (s(!1), pt.pause())
        },
        onMouseLeave: D,
        'aria-live': 'polite',
        'aria-atomic': 'false',
        'aria-relevant': 'additions text',
        'aria-label': u['aria-label']
      },
      h((N, C) => {
        let j = C.length ? { ...T } : { ...T, pointerEvents: 'none' }
        return Ot.createElement(
          'div',
          { tabIndex: -1, className: S(N), 'data-stacked': c, style: j, key: `c-${N}` },
          C.map(({ content: q, props: K }) =>
            Ot.createElement(
              Lv,
              {
                ...K,
                stacked: c,
                collapseAll: D,
                isIn: p(K.toastId, K.containerId),
                key: `t-${K.key}`
              },
              q
            )
          )
        )
      })
    )
  )
}
function Nm(l, u) {
  return function () {
    return l.apply(u, arguments)
  }
}
const { toString: kv } = Object.prototype,
  { getPrototypeOf: Dc } = Object,
  { iterator: Yu, toStringTag: wm } = Symbol,
  ku = ((l) => (u) => {
    const c = kv.call(u)
    return l[c] || (l[c] = c.slice(8, -1).toLowerCase())
  })(Object.create(null)),
  Le = (l) => ((l = l.toLowerCase()), (u) => ku(u) === l),
  Xu = (l) => (u) => typeof u === l,
  { isArray: $n } = Array,
  ni = Xu('undefined')
function Xv(l) {
  return (
    l !== null &&
    !ni(l) &&
    l.constructor !== null &&
    !ni(l.constructor) &&
    de(l.constructor.isBuffer) &&
    l.constructor.isBuffer(l)
  )
}
const zm = Le('ArrayBuffer')
function Vv(l) {
  let u
  return (
    typeof ArrayBuffer < 'u' && ArrayBuffer.isView
      ? (u = ArrayBuffer.isView(l))
      : (u = l && l.buffer && zm(l.buffer)),
    u
  )
}
const Qv = Xu('string'),
  de = Xu('function'),
  Dm = Xu('number'),
  Vu = (l) => l !== null && typeof l == 'object',
  Kv = (l) => l === !0 || l === !1,
  Ou = (l) => {
    if (ku(l) !== 'object') return !1
    const u = Dc(l)
    return (
      (u === null || u === Object.prototype || Object.getPrototypeOf(u) === null) &&
      !(wm in l) &&
      !(Yu in l)
    )
  },
  Zv = Le('Date'),
  Jv = Le('File'),
  $v = Le('Blob'),
  Fv = Le('FileList'),
  Wv = (l) => Vu(l) && de(l.pipe),
  Pv = (l) => {
    let u
    return (
      l &&
      ((typeof FormData == 'function' && l instanceof FormData) ||
        (de(l.append) &&
          ((u = ku(l)) === 'formdata' ||
            (u === 'object' && de(l.toString) && l.toString() === '[object FormData]'))))
    )
  },
  Iv = Le('URLSearchParams'),
  [tT, eT, aT, nT] = ['ReadableStream', 'Request', 'Response', 'Headers'].map(Le),
  lT = (l) => (l.trim ? l.trim() : l.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ''))
function ci(l, u, { allOwnKeys: c = !1 } = {}) {
  if (l === null || typeof l > 'u') return
  let o, s
  if ((typeof l != 'object' && (l = [l]), $n(l)))
    for (o = 0, s = l.length; o < s; o++) u.call(null, l[o], o, l)
  else {
    const d = c ? Object.getOwnPropertyNames(l) : Object.keys(l),
      h = d.length
    let p
    for (o = 0; o < h; o++) ((p = d[o]), u.call(null, l[p], p, l))
  }
}
function Um(l, u) {
  u = u.toLowerCase()
  const c = Object.keys(l)
  let o = c.length,
    s
  for (; o-- > 0; ) if (((s = c[o]), u === s.toLowerCase())) return s
  return null
}
const an =
    typeof globalThis < 'u'
      ? globalThis
      : typeof self < 'u'
        ? self
        : typeof window < 'u'
          ? window
          : global,
  Bm = (l) => !ni(l) && l !== an
function Ac() {
  const { caseless: l } = (Bm(this) && this) || {},
    u = {},
    c = (o, s) => {
      const d = (l && Um(u, s)) || s
      Ou(u[d]) && Ou(o)
        ? (u[d] = Ac(u[d], o))
        : Ou(o)
          ? (u[d] = Ac({}, o))
          : $n(o)
            ? (u[d] = o.slice())
            : (u[d] = o)
    }
  for (let o = 0, s = arguments.length; o < s; o++) arguments[o] && ci(arguments[o], c)
  return u
}
const iT = (l, u, c, { allOwnKeys: o } = {}) => (
    ci(
      u,
      (s, d) => {
        c && de(s) ? (l[d] = Nm(s, c)) : (l[d] = s)
      },
      { allOwnKeys: o }
    ),
    l
  ),
  uT = (l) => (l.charCodeAt(0) === 65279 && (l = l.slice(1)), l),
  rT = (l, u, c, o) => {
    ;((l.prototype = Object.create(u.prototype, o)),
      (l.prototype.constructor = l),
      Object.defineProperty(l, 'super', { value: u.prototype }),
      c && Object.assign(l.prototype, c))
  },
  oT = (l, u, c, o) => {
    let s, d, h
    const p = {}
    if (((u = u || {}), l == null)) return u
    do {
      for (s = Object.getOwnPropertyNames(l), d = s.length; d-- > 0; )
        ((h = s[d]), (!o || o(h, l, u)) && !p[h] && ((u[h] = l[h]), (p[h] = !0)))
      l = c !== !1 && Dc(l)
    } while (l && (!c || c(l, u)) && l !== Object.prototype)
    return u
  },
  cT = (l, u, c) => {
    ;((l = String(l)), (c === void 0 || c > l.length) && (c = l.length), (c -= u.length))
    const o = l.indexOf(u, c)
    return o !== -1 && o === c
  },
  sT = (l) => {
    if (!l) return null
    if ($n(l)) return l
    let u = l.length
    if (!Dm(u)) return null
    const c = new Array(u)
    for (; u-- > 0; ) c[u] = l[u]
    return c
  },
  fT = (
    (l) => (u) =>
      l && u instanceof l
  )(typeof Uint8Array < 'u' && Dc(Uint8Array)),
  dT = (l, u) => {
    const o = (l && l[Yu]).call(l)
    let s
    for (; (s = o.next()) && !s.done; ) {
      const d = s.value
      u.call(l, d[0], d[1])
    }
  },
  mT = (l, u) => {
    let c
    const o = []
    for (; (c = l.exec(u)) !== null; ) o.push(c)
    return o
  },
  hT = Le('HTMLFormElement'),
  gT = (l) =>
    l.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (c, o, s) {
      return o.toUpperCase() + s
    }),
  Zd = (
    ({ hasOwnProperty: l }) =>
    (u, c) =>
      l.call(u, c)
  )(Object.prototype),
  yT = Le('RegExp'),
  Lm = (l, u) => {
    const c = Object.getOwnPropertyDescriptors(l),
      o = {}
    ;(ci(c, (s, d) => {
      let h
      ;(h = u(s, d, l)) !== !1 && (o[d] = h || s)
    }),
      Object.defineProperties(l, o))
  },
  pT = (l) => {
    Lm(l, (u, c) => {
      if (de(l) && ['arguments', 'caller', 'callee'].indexOf(c) !== -1) return !1
      const o = l[c]
      if (de(o)) {
        if (((u.enumerable = !1), 'writable' in u)) {
          u.writable = !1
          return
        }
        u.set ||
          (u.set = () => {
            throw Error("Can not rewrite read-only method '" + c + "'")
          })
      }
    })
  },
  vT = (l, u) => {
    const c = {},
      o = (s) => {
        s.forEach((d) => {
          c[d] = !0
        })
      }
    return ($n(l) ? o(l) : o(String(l).split(u)), c)
  },
  TT = () => {},
  bT = (l, u) => (l != null && Number.isFinite((l = +l)) ? l : u)
function MT(l) {
  return !!(l && de(l.append) && l[wm] === 'FormData' && l[Yu])
}
const AT = (l) => {
    const u = new Array(10),
      c = (o, s) => {
        if (Vu(o)) {
          if (u.indexOf(o) >= 0) return
          if (!('toJSON' in o)) {
            u[s] = o
            const d = $n(o) ? [] : {}
            return (
              ci(o, (h, p) => {
                const y = c(h, s + 1)
                !ni(y) && (d[p] = y)
              }),
              (u[s] = void 0),
              d
            )
          }
        }
        return o
      }
    return c(l, 0)
  },
  ST = Le('AsyncFunction'),
  ET = (l) => l && (Vu(l) || de(l)) && de(l.then) && de(l.catch),
  Hm = ((l, u) =>
    l
      ? setImmediate
      : u
        ? ((c, o) => (
            an.addEventListener(
              'message',
              ({ source: s, data: d }) => {
                s === an && d === c && o.length && o.shift()()
              },
              !1
            ),
            (s) => {
              ;(o.push(s), an.postMessage(c, '*'))
            }
          ))(`axios@${Math.random()}`, [])
        : (c) => setTimeout(c))(typeof setImmediate == 'function', de(an.postMessage)),
  _T =
    typeof queueMicrotask < 'u'
      ? queueMicrotask.bind(an)
      : (typeof process < 'u' && process.nextTick) || Hm,
  GT = (l) => l != null && de(l[Yu]),
  z = {
    isArray: $n,
    isArrayBuffer: zm,
    isBuffer: Xv,
    isFormData: Pv,
    isArrayBufferView: Vv,
    isString: Qv,
    isNumber: Dm,
    isBoolean: Kv,
    isObject: Vu,
    isPlainObject: Ou,
    isReadableStream: tT,
    isRequest: eT,
    isResponse: aT,
    isHeaders: nT,
    isUndefined: ni,
    isDate: Zv,
    isFile: Jv,
    isBlob: $v,
    isRegExp: yT,
    isFunction: de,
    isStream: Wv,
    isURLSearchParams: Iv,
    isTypedArray: fT,
    isFileList: Fv,
    forEach: ci,
    merge: Ac,
    extend: iT,
    trim: lT,
    stripBOM: uT,
    inherits: rT,
    toFlatObject: oT,
    kindOf: ku,
    kindOfTest: Le,
    endsWith: cT,
    toArray: sT,
    forEachEntry: dT,
    matchAll: mT,
    isHTMLForm: hT,
    hasOwnProperty: Zd,
    hasOwnProp: Zd,
    reduceDescriptors: Lm,
    freezeMethods: pT,
    toObjectSet: vT,
    toCamelCase: gT,
    noop: TT,
    toFiniteNumber: bT,
    findKey: Um,
    global: an,
    isContextDefined: Bm,
    isSpecCompliantForm: MT,
    toJSONObject: AT,
    isAsyncFn: ST,
    isThenable: ET,
    setImmediate: Hm,
    asap: _T,
    isIterable: GT
  }
function rt(l, u, c, o, s) {
  ;(Error.call(this),
    Error.captureStackTrace
      ? Error.captureStackTrace(this, this.constructor)
      : (this.stack = new Error().stack),
    (this.message = l),
    (this.name = 'AxiosError'),
    u && (this.code = u),
    c && (this.config = c),
    o && (this.request = o),
    s && ((this.response = s), (this.status = s.status ? s.status : null)))
}
z.inherits(rt, Error, {
  toJSON: function () {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: z.toJSONObject(this.config),
      code: this.code,
      status: this.status
    }
  }
})
const jm = rt.prototype,
  qm = {}
;[
  'ERR_BAD_OPTION_VALUE',
  'ERR_BAD_OPTION',
  'ECONNABORTED',
  'ETIMEDOUT',
  'ERR_NETWORK',
  'ERR_FR_TOO_MANY_REDIRECTS',
  'ERR_DEPRECATED',
  'ERR_BAD_RESPONSE',
  'ERR_BAD_REQUEST',
  'ERR_CANCELED',
  'ERR_NOT_SUPPORT',
  'ERR_INVALID_URL'
].forEach((l) => {
  qm[l] = { value: l }
})
Object.defineProperties(rt, qm)
Object.defineProperty(jm, 'isAxiosError', { value: !0 })
rt.from = (l, u, c, o, s, d) => {
  const h = Object.create(jm)
  return (
    z.toFlatObject(
      l,
      h,
      function (y) {
        return y !== Error.prototype
      },
      (p) => p !== 'isAxiosError'
    ),
    rt.call(h, l.message, u, c, o, s),
    (h.cause = l),
    (h.name = l.name),
    d && Object.assign(h, d),
    h
  )
}
const RT = null
function Sc(l) {
  return z.isPlainObject(l) || z.isArray(l)
}
function Ym(l) {
  return z.endsWith(l, '[]') ? l.slice(0, -2) : l
}
function Jd(l, u, c) {
  return l
    ? l
        .concat(u)
        .map(function (s, d) {
          return ((s = Ym(s)), !c && d ? '[' + s + ']' : s)
        })
        .join(c ? '.' : '')
    : u
}
function xT(l) {
  return z.isArray(l) && !l.some(Sc)
}
const OT = z.toFlatObject(z, {}, null, function (u) {
  return /^is[A-Z]/.test(u)
})
function Qu(l, u, c) {
  if (!z.isObject(l)) throw new TypeError('target must be an object')
  ;((u = u || new FormData()),
    (c = z.toFlatObject(c, { metaTokens: !0, dots: !1, indexes: !1 }, !1, function (D, N) {
      return !z.isUndefined(N[D])
    })))
  const o = c.metaTokens,
    s = c.visitor || T,
    d = c.dots,
    h = c.indexes,
    y = (c.Blob || (typeof Blob < 'u' && Blob)) && z.isSpecCompliantForm(u)
  if (!z.isFunction(s)) throw new TypeError('visitor must be a function')
  function g(S) {
    if (S === null) return ''
    if (z.isDate(S)) return S.toISOString()
    if (!y && z.isBlob(S)) throw new rt('Blob is not supported. Use a Buffer instead.')
    return z.isArrayBuffer(S) || z.isTypedArray(S)
      ? y && typeof Blob == 'function'
        ? new Blob([S])
        : Buffer.from(S)
      : S
  }
  function T(S, D, N) {
    let C = S
    if (S && !N && typeof S == 'object') {
      if (z.endsWith(D, '{}')) ((D = o ? D : D.slice(0, -2)), (S = JSON.stringify(S)))
      else if (
        (z.isArray(S) && xT(S)) ||
        ((z.isFileList(S) || z.endsWith(D, '[]')) && (C = z.toArray(S)))
      )
        return (
          (D = Ym(D)),
          C.forEach(function (q, K) {
            !(z.isUndefined(q) || q === null) &&
              u.append(h === !0 ? Jd([D], K, d) : h === null ? D : D + '[]', g(q))
          }),
          !1
        )
    }
    return Sc(S) ? !0 : (u.append(Jd(N, D, d), g(S)), !1)
  }
  const _ = [],
    R = Object.assign(OT, { defaultVisitor: T, convertValue: g, isVisitable: Sc })
  function k(S, D) {
    if (!z.isUndefined(S)) {
      if (_.indexOf(S) !== -1) throw Error('Circular reference detected in ' + D.join('.'))
      ;(_.push(S),
        z.forEach(S, function (C, j) {
          ;(!(z.isUndefined(C) || C === null) &&
            s.call(u, C, z.isString(j) ? j.trim() : j, D, R)) === !0 && k(C, D ? D.concat(j) : [j])
        }),
        _.pop())
    }
  }
  if (!z.isObject(l)) throw new TypeError('data must be an object')
  return (k(l), u)
}
function $d(l) {
  const u = { '!': '%21', "'": '%27', '(': '%28', ')': '%29', '~': '%7E', '%20': '+', '%00': '\0' }
  return encodeURIComponent(l).replace(/[!'()~]|%20|%00/g, function (o) {
    return u[o]
  })
}
function Uc(l, u) {
  ;((this._pairs = []), l && Qu(l, this, u))
}
const km = Uc.prototype
km.append = function (u, c) {
  this._pairs.push([u, c])
}
km.toString = function (u) {
  const c = u
    ? function (o) {
        return u.call(this, o, $d)
      }
    : $d
  return this._pairs
    .map(function (s) {
      return c(s[0]) + '=' + c(s[1])
    }, '')
    .join('&')
}
function CT(l) {
  return encodeURIComponent(l)
    .replace(/%3A/gi, ':')
    .replace(/%24/g, '$')
    .replace(/%2C/gi, ',')
    .replace(/%20/g, '+')
    .replace(/%5B/gi, '[')
    .replace(/%5D/gi, ']')
}
function Xm(l, u, c) {
  if (!u) return l
  const o = (c && c.encode) || CT
  z.isFunction(c) && (c = { serialize: c })
  const s = c && c.serialize
  let d
  if (
    (s ? (d = s(u, c)) : (d = z.isURLSearchParams(u) ? u.toString() : new Uc(u, c).toString(o)), d)
  ) {
    const h = l.indexOf('#')
    ;(h !== -1 && (l = l.slice(0, h)), (l += (l.indexOf('?') === -1 ? '?' : '&') + d))
  }
  return l
}
class Fd {
  constructor() {
    this.handlers = []
  }
  use(u, c, o) {
    return (
      this.handlers.push({
        fulfilled: u,
        rejected: c,
        synchronous: o ? o.synchronous : !1,
        runWhen: o ? o.runWhen : null
      }),
      this.handlers.length - 1
    )
  }
  eject(u) {
    this.handlers[u] && (this.handlers[u] = null)
  }
  clear() {
    this.handlers && (this.handlers = [])
  }
  forEach(u) {
    z.forEach(this.handlers, function (o) {
      o !== null && u(o)
    })
  }
}
const Vm = { silentJSONParsing: !0, forcedJSONParsing: !0, clarifyTimeoutError: !1 },
  NT = typeof URLSearchParams < 'u' ? URLSearchParams : Uc,
  wT = typeof FormData < 'u' ? FormData : null,
  zT = typeof Blob < 'u' ? Blob : null,
  DT = {
    isBrowser: !0,
    classes: { URLSearchParams: NT, FormData: wT, Blob: zT },
    protocols: ['http', 'https', 'file', 'blob', 'url', 'data']
  },
  Bc = typeof window < 'u' && typeof document < 'u',
  Ec = (typeof navigator == 'object' && navigator) || void 0,
  UT = Bc && (!Ec || ['ReactNative', 'NativeScript', 'NS'].indexOf(Ec.product) < 0),
  BT =
    typeof WorkerGlobalScope < 'u' &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == 'function',
  LT = (Bc && window.location.href) || 'http://localhost',
  HT = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: Bc,
        hasStandardBrowserEnv: UT,
        hasStandardBrowserWebWorkerEnv: BT,
        navigator: Ec,
        origin: LT
      },
      Symbol.toStringTag,
      { value: 'Module' }
    )
  ),
  ee = { ...HT, ...DT }
function jT(l, u) {
  return Qu(
    l,
    new ee.classes.URLSearchParams(),
    Object.assign(
      {
        visitor: function (c, o, s, d) {
          return ee.isNode && z.isBuffer(c)
            ? (this.append(o, c.toString('base64')), !1)
            : d.defaultVisitor.apply(this, arguments)
        }
      },
      u
    )
  )
}
function qT(l) {
  return z.matchAll(/\w+|\[(\w*)]/g, l).map((u) => (u[0] === '[]' ? '' : u[1] || u[0]))
}
function YT(l) {
  const u = {},
    c = Object.keys(l)
  let o
  const s = c.length
  let d
  for (o = 0; o < s; o++) ((d = c[o]), (u[d] = l[d]))
  return u
}
function Qm(l) {
  function u(c, o, s, d) {
    let h = c[d++]
    if (h === '__proto__') return !0
    const p = Number.isFinite(+h),
      y = d >= c.length
    return (
      (h = !h && z.isArray(s) ? s.length : h),
      y
        ? (z.hasOwnProp(s, h) ? (s[h] = [s[h], o]) : (s[h] = o), !p)
        : ((!s[h] || !z.isObject(s[h])) && (s[h] = []),
          u(c, o, s[h], d) && z.isArray(s[h]) && (s[h] = YT(s[h])),
          !p)
    )
  }
  if (z.isFormData(l) && z.isFunction(l.entries)) {
    const c = {}
    return (
      z.forEachEntry(l, (o, s) => {
        u(qT(o), s, c, 0)
      }),
      c
    )
  }
  return null
}
function kT(l, u, c) {
  if (z.isString(l))
    try {
      return ((u || JSON.parse)(l), z.trim(l))
    } catch (o) {
      if (o.name !== 'SyntaxError') throw o
    }
  return (c || JSON.stringify)(l)
}
const si = {
  transitional: Vm,
  adapter: ['xhr', 'http', 'fetch'],
  transformRequest: [
    function (u, c) {
      const o = c.getContentType() || '',
        s = o.indexOf('application/json') > -1,
        d = z.isObject(u)
      if ((d && z.isHTMLForm(u) && (u = new FormData(u)), z.isFormData(u)))
        return s ? JSON.stringify(Qm(u)) : u
      if (
        z.isArrayBuffer(u) ||
        z.isBuffer(u) ||
        z.isStream(u) ||
        z.isFile(u) ||
        z.isBlob(u) ||
        z.isReadableStream(u)
      )
        return u
      if (z.isArrayBufferView(u)) return u.buffer
      if (z.isURLSearchParams(u))
        return (
          c.setContentType('application/x-www-form-urlencoded;charset=utf-8', !1),
          u.toString()
        )
      let p
      if (d) {
        if (o.indexOf('application/x-www-form-urlencoded') > -1)
          return jT(u, this.formSerializer).toString()
        if ((p = z.isFileList(u)) || o.indexOf('multipart/form-data') > -1) {
          const y = this.env && this.env.FormData
          return Qu(p ? { 'files[]': u } : u, y && new y(), this.formSerializer)
        }
      }
      return d || s ? (c.setContentType('application/json', !1), kT(u)) : u
    }
  ],
  transformResponse: [
    function (u) {
      const c = this.transitional || si.transitional,
        o = c && c.forcedJSONParsing,
        s = this.responseType === 'json'
      if (z.isResponse(u) || z.isReadableStream(u)) return u
      if (u && z.isString(u) && ((o && !this.responseType) || s)) {
        const h = !(c && c.silentJSONParsing) && s
        try {
          return JSON.parse(u)
        } catch (p) {
          if (h)
            throw p.name === 'SyntaxError'
              ? rt.from(p, rt.ERR_BAD_RESPONSE, this, null, this.response)
              : p
        }
      }
      return u
    }
  ],
  timeout: 0,
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: ee.classes.FormData, Blob: ee.classes.Blob },
  validateStatus: function (u) {
    return u >= 200 && u < 300
  },
  headers: { common: { Accept: 'application/json, text/plain, */*', 'Content-Type': void 0 } }
}
z.forEach(['delete', 'get', 'head', 'post', 'put', 'patch'], (l) => {
  si.headers[l] = {}
})
const XT = z.toObjectSet([
    'age',
    'authorization',
    'content-length',
    'content-type',
    'etag',
    'expires',
    'from',
    'host',
    'if-modified-since',
    'if-unmodified-since',
    'last-modified',
    'location',
    'max-forwards',
    'proxy-authorization',
    'referer',
    'retry-after',
    'user-agent'
  ]),
  VT = (l) => {
    const u = {}
    let c, o, s
    return (
      l &&
        l
          .split(
            `
`
          )
          .forEach(function (h) {
            ;((s = h.indexOf(':')),
              (c = h.substring(0, s).trim().toLowerCase()),
              (o = h.substring(s + 1).trim()),
              !(!c || (u[c] && XT[c])) &&
                (c === 'set-cookie'
                  ? u[c]
                    ? u[c].push(o)
                    : (u[c] = [o])
                  : (u[c] = u[c] ? u[c] + ', ' + o : o)))
          }),
      u
    )
  },
  Wd = Symbol('internals')
function Il(l) {
  return l && String(l).trim().toLowerCase()
}
function Cu(l) {
  return l === !1 || l == null ? l : z.isArray(l) ? l.map(Cu) : String(l)
}
function QT(l) {
  const u = Object.create(null),
    c = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g
  let o
  for (; (o = c.exec(l)); ) u[o[1]] = o[2]
  return u
}
const KT = (l) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(l.trim())
function hc(l, u, c, o, s) {
  if (z.isFunction(o)) return o.call(this, u, c)
  if ((s && (u = c), !!z.isString(u))) {
    if (z.isString(o)) return u.indexOf(o) !== -1
    if (z.isRegExp(o)) return o.test(u)
  }
}
function ZT(l) {
  return l
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (u, c, o) => c.toUpperCase() + o)
}
function JT(l, u) {
  const c = z.toCamelCase(' ' + u)
  ;['get', 'set', 'has'].forEach((o) => {
    Object.defineProperty(l, o + c, {
      value: function (s, d, h) {
        return this[o].call(this, u, s, d, h)
      },
      configurable: !0
    })
  })
}
let me = class {
  constructor(u) {
    u && this.set(u)
  }
  set(u, c, o) {
    const s = this
    function d(p, y, g) {
      const T = Il(y)
      if (!T) throw new Error('header name must be a non-empty string')
      const _ = z.findKey(s, T)
      ;(!_ || s[_] === void 0 || g === !0 || (g === void 0 && s[_] !== !1)) && (s[_ || y] = Cu(p))
    }
    const h = (p, y) => z.forEach(p, (g, T) => d(g, T, y))
    if (z.isPlainObject(u) || u instanceof this.constructor) h(u, c)
    else if (z.isString(u) && (u = u.trim()) && !KT(u)) h(VT(u), c)
    else if (z.isObject(u) && z.isIterable(u)) {
      let p = {},
        y,
        g
      for (const T of u) {
        if (!z.isArray(T)) throw TypeError('Object iterator must return a key-value pair')
        p[(g = T[0])] = (y = p[g]) ? (z.isArray(y) ? [...y, T[1]] : [y, T[1]]) : T[1]
      }
      h(p, c)
    } else u != null && d(c, u, o)
    return this
  }
  get(u, c) {
    if (((u = Il(u)), u)) {
      const o = z.findKey(this, u)
      if (o) {
        const s = this[o]
        if (!c) return s
        if (c === !0) return QT(s)
        if (z.isFunction(c)) return c.call(this, s, o)
        if (z.isRegExp(c)) return c.exec(s)
        throw new TypeError('parser must be boolean|regexp|function')
      }
    }
  }
  has(u, c) {
    if (((u = Il(u)), u)) {
      const o = z.findKey(this, u)
      return !!(o && this[o] !== void 0 && (!c || hc(this, this[o], o, c)))
    }
    return !1
  }
  delete(u, c) {
    const o = this
    let s = !1
    function d(h) {
      if (((h = Il(h)), h)) {
        const p = z.findKey(o, h)
        p && (!c || hc(o, o[p], p, c)) && (delete o[p], (s = !0))
      }
    }
    return (z.isArray(u) ? u.forEach(d) : d(u), s)
  }
  clear(u) {
    const c = Object.keys(this)
    let o = c.length,
      s = !1
    for (; o--; ) {
      const d = c[o]
      ;(!u || hc(this, this[d], d, u, !0)) && (delete this[d], (s = !0))
    }
    return s
  }
  normalize(u) {
    const c = this,
      o = {}
    return (
      z.forEach(this, (s, d) => {
        const h = z.findKey(o, d)
        if (h) {
          ;((c[h] = Cu(s)), delete c[d])
          return
        }
        const p = u ? ZT(d) : String(d).trim()
        ;(p !== d && delete c[d], (c[p] = Cu(s)), (o[p] = !0))
      }),
      this
    )
  }
  concat(...u) {
    return this.constructor.concat(this, ...u)
  }
  toJSON(u) {
    const c = Object.create(null)
    return (
      z.forEach(this, (o, s) => {
        o != null && o !== !1 && (c[s] = u && z.isArray(o) ? o.join(', ') : o)
      }),
      c
    )
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]()
  }
  toString() {
    return Object.entries(this.toJSON()).map(([u, c]) => u + ': ' + c).join(`
`)
  }
  getSetCookie() {
    return this.get('set-cookie') || []
  }
  get [Symbol.toStringTag]() {
    return 'AxiosHeaders'
  }
  static from(u) {
    return u instanceof this ? u : new this(u)
  }
  static concat(u, ...c) {
    const o = new this(u)
    return (c.forEach((s) => o.set(s)), o)
  }
  static accessor(u) {
    const o = (this[Wd] = this[Wd] = { accessors: {} }).accessors,
      s = this.prototype
    function d(h) {
      const p = Il(h)
      o[p] || (JT(s, h), (o[p] = !0))
    }
    return (z.isArray(u) ? u.forEach(d) : d(u), this)
  }
}
me.accessor([
  'Content-Type',
  'Content-Length',
  'Accept',
  'Accept-Encoding',
  'User-Agent',
  'Authorization'
])
z.reduceDescriptors(me.prototype, ({ value: l }, u) => {
  let c = u[0].toUpperCase() + u.slice(1)
  return {
    get: () => l,
    set(o) {
      this[c] = o
    }
  }
})
z.freezeMethods(me)
function gc(l, u) {
  const c = this || si,
    o = u || c,
    s = me.from(o.headers)
  let d = o.data
  return (
    z.forEach(l, function (p) {
      d = p.call(c, d, s.normalize(), u ? u.status : void 0)
    }),
    s.normalize(),
    d
  )
}
function Km(l) {
  return !!(l && l.__CANCEL__)
}
function Fn(l, u, c) {
  ;(rt.call(this, l ?? 'canceled', rt.ERR_CANCELED, u, c), (this.name = 'CanceledError'))
}
z.inherits(Fn, rt, { __CANCEL__: !0 })
function Zm(l, u, c) {
  const o = c.config.validateStatus
  !c.status || !o || o(c.status)
    ? l(c)
    : u(
        new rt(
          'Request failed with status code ' + c.status,
          [rt.ERR_BAD_REQUEST, rt.ERR_BAD_RESPONSE][Math.floor(c.status / 100) - 4],
          c.config,
          c.request,
          c
        )
      )
}
function $T(l) {
  const u = /^([-+\w]{1,25})(:?\/\/|:)/.exec(l)
  return (u && u[1]) || ''
}
function FT(l, u) {
  l = l || 10
  const c = new Array(l),
    o = new Array(l)
  let s = 0,
    d = 0,
    h
  return (
    (u = u !== void 0 ? u : 1e3),
    function (y) {
      const g = Date.now(),
        T = o[d]
      ;(h || (h = g), (c[s] = y), (o[s] = g))
      let _ = d,
        R = 0
      for (; _ !== s; ) ((R += c[_++]), (_ = _ % l))
      if (((s = (s + 1) % l), s === d && (d = (d + 1) % l), g - h < u)) return
      const k = T && g - T
      return k ? Math.round((R * 1e3) / k) : void 0
    }
  )
}
function WT(l, u) {
  let c = 0,
    o = 1e3 / u,
    s,
    d
  const h = (g, T = Date.now()) => {
    ;((c = T), (s = null), d && (clearTimeout(d), (d = null)), l.apply(null, g))
  }
  return [
    (...g) => {
      const T = Date.now(),
        _ = T - c
      _ >= o
        ? h(g, T)
        : ((s = g),
          d ||
            (d = setTimeout(() => {
              ;((d = null), h(s))
            }, o - _)))
    },
    () => s && h(s)
  ]
}
const zu = (l, u, c = 3) => {
    let o = 0
    const s = FT(50, 250)
    return WT((d) => {
      const h = d.loaded,
        p = d.lengthComputable ? d.total : void 0,
        y = h - o,
        g = s(y),
        T = h <= p
      o = h
      const _ = {
        loaded: h,
        total: p,
        progress: p ? h / p : void 0,
        bytes: y,
        rate: g || void 0,
        estimated: g && p && T ? (p - h) / g : void 0,
        event: d,
        lengthComputable: p != null,
        [u ? 'download' : 'upload']: !0
      }
      l(_)
    }, c)
  },
  Pd = (l, u) => {
    const c = l != null
    return [(o) => u[0]({ lengthComputable: c, total: l, loaded: o }), u[1]]
  },
  Id =
    (l) =>
    (...u) =>
      z.asap(() => l(...u)),
  PT = ee.hasStandardBrowserEnv
    ? ((l, u) => (c) => (
        (c = new URL(c, ee.origin)),
        l.protocol === c.protocol && l.host === c.host && (u || l.port === c.port)
      ))(new URL(ee.origin), ee.navigator && /(msie|trident)/i.test(ee.navigator.userAgent))
    : () => !0,
  IT = ee.hasStandardBrowserEnv
    ? {
        write(l, u, c, o, s, d) {
          const h = [l + '=' + encodeURIComponent(u)]
          ;(z.isNumber(c) && h.push('expires=' + new Date(c).toGMTString()),
            z.isString(o) && h.push('path=' + o),
            z.isString(s) && h.push('domain=' + s),
            d === !0 && h.push('secure'),
            (document.cookie = h.join('; ')))
        },
        read(l) {
          const u = document.cookie.match(new RegExp('(^|;\\s*)(' + l + ')=([^;]*)'))
          return u ? decodeURIComponent(u[3]) : null
        },
        remove(l) {
          this.write(l, '', Date.now() - 864e5)
        }
      }
    : {
        write() {},
        read() {
          return null
        },
        remove() {}
      }
function t1(l) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(l)
}
function e1(l, u) {
  return u ? l.replace(/\/?\/$/, '') + '/' + u.replace(/^\/+/, '') : l
}
function Jm(l, u, c) {
  let o = !t1(u)
  return l && (o || c == !1) ? e1(l, u) : u
}
const tm = (l) => (l instanceof me ? { ...l } : l)
function rn(l, u) {
  u = u || {}
  const c = {}
  function o(g, T, _, R) {
    return z.isPlainObject(g) && z.isPlainObject(T)
      ? z.merge.call({ caseless: R }, g, T)
      : z.isPlainObject(T)
        ? z.merge({}, T)
        : z.isArray(T)
          ? T.slice()
          : T
  }
  function s(g, T, _, R) {
    if (z.isUndefined(T)) {
      if (!z.isUndefined(g)) return o(void 0, g, _, R)
    } else return o(g, T, _, R)
  }
  function d(g, T) {
    if (!z.isUndefined(T)) return o(void 0, T)
  }
  function h(g, T) {
    if (z.isUndefined(T)) {
      if (!z.isUndefined(g)) return o(void 0, g)
    } else return o(void 0, T)
  }
  function p(g, T, _) {
    if (_ in u) return o(g, T)
    if (_ in l) return o(void 0, g)
  }
  const y = {
    url: d,
    method: d,
    data: d,
    baseURL: h,
    transformRequest: h,
    transformResponse: h,
    paramsSerializer: h,
    timeout: h,
    timeoutMessage: h,
    withCredentials: h,
    withXSRFToken: h,
    adapter: h,
    responseType: h,
    xsrfCookieName: h,
    xsrfHeaderName: h,
    onUploadProgress: h,
    onDownloadProgress: h,
    decompress: h,
    maxContentLength: h,
    maxBodyLength: h,
    beforeRedirect: h,
    transport: h,
    httpAgent: h,
    httpsAgent: h,
    cancelToken: h,
    socketPath: h,
    responseEncoding: h,
    validateStatus: p,
    headers: (g, T, _) => s(tm(g), tm(T), _, !0)
  }
  return (
    z.forEach(Object.keys(Object.assign({}, l, u)), function (T) {
      const _ = y[T] || s,
        R = _(l[T], u[T], T)
      ;(z.isUndefined(R) && _ !== p) || (c[T] = R)
    }),
    c
  )
}
const $m = (l) => {
    const u = rn({}, l)
    let { data: c, withXSRFToken: o, xsrfHeaderName: s, xsrfCookieName: d, headers: h, auth: p } = u
    ;((u.headers = h = me.from(h)),
      (u.url = Xm(Jm(u.baseURL, u.url, u.allowAbsoluteUrls), l.params, l.paramsSerializer)),
      p &&
        h.set(
          'Authorization',
          'Basic ' +
            btoa(
              (p.username || '') +
                ':' +
                (p.password ? unescape(encodeURIComponent(p.password)) : '')
            )
        ))
    let y
    if (z.isFormData(c)) {
      if (ee.hasStandardBrowserEnv || ee.hasStandardBrowserWebWorkerEnv) h.setContentType(void 0)
      else if ((y = h.getContentType()) !== !1) {
        const [g, ...T] = y
          ? y
              .split(';')
              .map((_) => _.trim())
              .filter(Boolean)
          : []
        h.setContentType([g || 'multipart/form-data', ...T].join('; '))
      }
    }
    if (
      ee.hasStandardBrowserEnv &&
      (o && z.isFunction(o) && (o = o(u)), o || (o !== !1 && PT(u.url)))
    ) {
      const g = s && d && IT.read(d)
      g && h.set(s, g)
    }
    return u
  },
  a1 = typeof XMLHttpRequest < 'u',
  n1 =
    a1 &&
    function (l) {
      return new Promise(function (c, o) {
        const s = $m(l)
        let d = s.data
        const h = me.from(s.headers).normalize()
        let { responseType: p, onUploadProgress: y, onDownloadProgress: g } = s,
          T,
          _,
          R,
          k,
          S
        function D() {
          ;(k && k(),
            S && S(),
            s.cancelToken && s.cancelToken.unsubscribe(T),
            s.signal && s.signal.removeEventListener('abort', T))
        }
        let N = new XMLHttpRequest()
        ;(N.open(s.method.toUpperCase(), s.url, !0), (N.timeout = s.timeout))
        function C() {
          if (!N) return
          const q = me.from('getAllResponseHeaders' in N && N.getAllResponseHeaders()),
            Q = {
              data: !p || p === 'text' || p === 'json' ? N.responseText : N.response,
              status: N.status,
              statusText: N.statusText,
              headers: q,
              config: l,
              request: N
            }
          ;(Zm(
            function (P) {
              ;(c(P), D())
            },
            function (P) {
              ;(o(P), D())
            },
            Q
          ),
            (N = null))
        }
        ;('onloadend' in N
          ? (N.onloadend = C)
          : (N.onreadystatechange = function () {
              !N ||
                N.readyState !== 4 ||
                (N.status === 0 && !(N.responseURL && N.responseURL.indexOf('file:') === 0)) ||
                setTimeout(C)
            }),
          (N.onabort = function () {
            N && (o(new rt('Request aborted', rt.ECONNABORTED, l, N)), (N = null))
          }),
          (N.onerror = function () {
            ;(o(new rt('Network Error', rt.ERR_NETWORK, l, N)), (N = null))
          }),
          (N.ontimeout = function () {
            let K = s.timeout ? 'timeout of ' + s.timeout + 'ms exceeded' : 'timeout exceeded'
            const Q = s.transitional || Vm
            ;(s.timeoutErrorMessage && (K = s.timeoutErrorMessage),
              o(new rt(K, Q.clarifyTimeoutError ? rt.ETIMEDOUT : rt.ECONNABORTED, l, N)),
              (N = null))
          }),
          d === void 0 && h.setContentType(null),
          'setRequestHeader' in N &&
            z.forEach(h.toJSON(), function (K, Q) {
              N.setRequestHeader(Q, K)
            }),
          z.isUndefined(s.withCredentials) || (N.withCredentials = !!s.withCredentials),
          p && p !== 'json' && (N.responseType = s.responseType),
          g && (([R, S] = zu(g, !0)), N.addEventListener('progress', R)),
          y &&
            N.upload &&
            (([_, k] = zu(y)),
            N.upload.addEventListener('progress', _),
            N.upload.addEventListener('loadend', k)),
          (s.cancelToken || s.signal) &&
            ((T = (q) => {
              N && (o(!q || q.type ? new Fn(null, l, N) : q), N.abort(), (N = null))
            }),
            s.cancelToken && s.cancelToken.subscribe(T),
            s.signal && (s.signal.aborted ? T() : s.signal.addEventListener('abort', T))))
        const j = $T(s.url)
        if (j && ee.protocols.indexOf(j) === -1) {
          o(new rt('Unsupported protocol ' + j + ':', rt.ERR_BAD_REQUEST, l))
          return
        }
        N.send(d || null)
      })
    },
  l1 = (l, u) => {
    const { length: c } = (l = l ? l.filter(Boolean) : [])
    if (u || c) {
      let o = new AbortController(),
        s
      const d = function (g) {
        if (!s) {
          ;((s = !0), p())
          const T = g instanceof Error ? g : this.reason
          o.abort(T instanceof rt ? T : new Fn(T instanceof Error ? T.message : T))
        }
      }
      let h =
        u &&
        setTimeout(() => {
          ;((h = null), d(new rt(`timeout ${u} of ms exceeded`, rt.ETIMEDOUT)))
        }, u)
      const p = () => {
        l &&
          (h && clearTimeout(h),
          (h = null),
          l.forEach((g) => {
            g.unsubscribe ? g.unsubscribe(d) : g.removeEventListener('abort', d)
          }),
          (l = null))
      }
      l.forEach((g) => g.addEventListener('abort', d))
      const { signal: y } = o
      return ((y.unsubscribe = () => z.asap(p)), y)
    }
  },
  i1 = function* (l, u) {
    let c = l.byteLength
    if (c < u) {
      yield l
      return
    }
    let o = 0,
      s
    for (; o < c; ) ((s = o + u), yield l.slice(o, s), (o = s))
  },
  u1 = async function* (l, u) {
    for await (const c of r1(l)) yield* i1(c, u)
  },
  r1 = async function* (l) {
    if (l[Symbol.asyncIterator]) {
      yield* l
      return
    }
    const u = l.getReader()
    try {
      for (;;) {
        const { done: c, value: o } = await u.read()
        if (c) break
        yield o
      }
    } finally {
      await u.cancel()
    }
  },
  em = (l, u, c, o) => {
    const s = u1(l, u)
    let d = 0,
      h,
      p = (y) => {
        h || ((h = !0), o && o(y))
      }
    return new ReadableStream(
      {
        async pull(y) {
          try {
            const { done: g, value: T } = await s.next()
            if (g) {
              ;(p(), y.close())
              return
            }
            let _ = T.byteLength
            if (c) {
              let R = (d += _)
              c(R)
            }
            y.enqueue(new Uint8Array(T))
          } catch (g) {
            throw (p(g), g)
          }
        },
        cancel(y) {
          return (p(y), s.return())
        }
      },
      { highWaterMark: 2 }
    )
  },
  Ku = typeof fetch == 'function' && typeof Request == 'function' && typeof Response == 'function',
  Fm = Ku && typeof ReadableStream == 'function',
  o1 =
    Ku &&
    (typeof TextEncoder == 'function'
      ? (
          (l) => (u) =>
            l.encode(u)
        )(new TextEncoder())
      : async (l) => new Uint8Array(await new Response(l).arrayBuffer())),
  Wm = (l, ...u) => {
    try {
      return !!l(...u)
    } catch {
      return !1
    }
  },
  c1 =
    Fm &&
    Wm(() => {
      let l = !1
      const u = new Request(ee.origin, {
        body: new ReadableStream(),
        method: 'POST',
        get duplex() {
          return ((l = !0), 'half')
        }
      }).headers.has('Content-Type')
      return l && !u
    }),
  am = 64 * 1024,
  _c = Fm && Wm(() => z.isReadableStream(new Response('').body)),
  Du = { stream: _c && ((l) => l.body) }
Ku &&
  ((l) => {
    ;['text', 'arrayBuffer', 'blob', 'formData', 'stream'].forEach((u) => {
      !Du[u] &&
        (Du[u] = z.isFunction(l[u])
          ? (c) => c[u]()
          : (c, o) => {
              throw new rt(`Response type '${u}' is not supported`, rt.ERR_NOT_SUPPORT, o)
            })
    })
  })(new Response())
const s1 = async (l) => {
    if (l == null) return 0
    if (z.isBlob(l)) return l.size
    if (z.isSpecCompliantForm(l))
      return (await new Request(ee.origin, { method: 'POST', body: l }).arrayBuffer()).byteLength
    if (z.isArrayBufferView(l) || z.isArrayBuffer(l)) return l.byteLength
    if ((z.isURLSearchParams(l) && (l = l + ''), z.isString(l))) return (await o1(l)).byteLength
  },
  f1 = async (l, u) => {
    const c = z.toFiniteNumber(l.getContentLength())
    return c ?? s1(u)
  },
  d1 =
    Ku &&
    (async (l) => {
      let {
        url: u,
        method: c,
        data: o,
        signal: s,
        cancelToken: d,
        timeout: h,
        onDownloadProgress: p,
        onUploadProgress: y,
        responseType: g,
        headers: T,
        withCredentials: _ = 'same-origin',
        fetchOptions: R
      } = $m(l)
      g = g ? (g + '').toLowerCase() : 'text'
      let k = l1([s, d && d.toAbortSignal()], h),
        S
      const D =
        k &&
        k.unsubscribe &&
        (() => {
          k.unsubscribe()
        })
      let N
      try {
        if (y && c1 && c !== 'get' && c !== 'head' && (N = await f1(T, o)) !== 0) {
          let Q = new Request(u, { method: 'POST', body: o, duplex: 'half' }),
            ut
          if (
            (z.isFormData(o) && (ut = Q.headers.get('content-type')) && T.setContentType(ut),
            Q.body)
          ) {
            const [P, I] = Pd(N, zu(Id(y)))
            o = em(Q.body, am, P, I)
          }
        }
        z.isString(_) || (_ = _ ? 'include' : 'omit')
        const C = 'credentials' in Request.prototype
        S = new Request(u, {
          ...R,
          signal: k,
          method: c.toUpperCase(),
          headers: T.normalize().toJSON(),
          body: o,
          duplex: 'half',
          credentials: C ? _ : void 0
        })
        let j = await fetch(S)
        const q = _c && (g === 'stream' || g === 'response')
        if (_c && (p || (q && D))) {
          const Q = {}
          ;['status', 'statusText', 'headers'].forEach((ot) => {
            Q[ot] = j[ot]
          })
          const ut = z.toFiniteNumber(j.headers.get('content-length')),
            [P, I] = (p && Pd(ut, zu(Id(p), !0))) || []
          j = new Response(
            em(j.body, am, P, () => {
              ;(I && I(), D && D())
            }),
            Q
          )
        }
        g = g || 'text'
        let K = await Du[z.findKey(Du, g) || 'text'](j, l)
        return (
          !q && D && D(),
          await new Promise((Q, ut) => {
            Zm(Q, ut, {
              data: K,
              headers: me.from(j.headers),
              status: j.status,
              statusText: j.statusText,
              config: l,
              request: S
            })
          })
        )
      } catch (C) {
        throw (
          D && D(),
          C && C.name === 'TypeError' && /Load failed|fetch/i.test(C.message)
            ? Object.assign(new rt('Network Error', rt.ERR_NETWORK, l, S), { cause: C.cause || C })
            : rt.from(C, C && C.code, l, S)
        )
      }
    }),
  Gc = { http: RT, xhr: n1, fetch: d1 }
z.forEach(Gc, (l, u) => {
  if (l) {
    try {
      Object.defineProperty(l, 'name', { value: u })
    } catch {}
    Object.defineProperty(l, 'adapterName', { value: u })
  }
})
const nm = (l) => `- ${l}`,
  m1 = (l) => z.isFunction(l) || l === null || l === !1,
  Pm = {
    getAdapter: (l) => {
      l = z.isArray(l) ? l : [l]
      const { length: u } = l
      let c, o
      const s = {}
      for (let d = 0; d < u; d++) {
        c = l[d]
        let h
        if (((o = c), !m1(c) && ((o = Gc[(h = String(c)).toLowerCase()]), o === void 0)))
          throw new rt(`Unknown adapter '${h}'`)
        if (o) break
        s[h || '#' + d] = o
      }
      if (!o) {
        const d = Object.entries(s).map(
          ([p, y]) =>
            `adapter ${p} ` +
            (y === !1 ? 'is not supported by the environment' : 'is not available in the build')
        )
        let h = u
          ? d.length > 1
            ? `since :
` +
              d.map(nm).join(`
`)
            : ' ' + nm(d[0])
          : 'as no adapter specified'
        throw new rt('There is no suitable adapter to dispatch the request ' + h, 'ERR_NOT_SUPPORT')
      }
      return o
    },
    adapters: Gc
  }
function yc(l) {
  if ((l.cancelToken && l.cancelToken.throwIfRequested(), l.signal && l.signal.aborted))
    throw new Fn(null, l)
}
function lm(l) {
  return (
    yc(l),
    (l.headers = me.from(l.headers)),
    (l.data = gc.call(l, l.transformRequest)),
    ['post', 'put', 'patch'].indexOf(l.method) !== -1 &&
      l.headers.setContentType('application/x-www-form-urlencoded', !1),
    Pm.getAdapter(l.adapter || si.adapter)(l).then(
      function (o) {
        return (
          yc(l),
          (o.data = gc.call(l, l.transformResponse, o)),
          (o.headers = me.from(o.headers)),
          o
        )
      },
      function (o) {
        return (
          Km(o) ||
            (yc(l),
            o &&
              o.response &&
              ((o.response.data = gc.call(l, l.transformResponse, o.response)),
              (o.response.headers = me.from(o.response.headers)))),
          Promise.reject(o)
        )
      }
    )
  )
}
const Im = '1.9.0',
  Zu = {}
;['object', 'boolean', 'number', 'function', 'string', 'symbol'].forEach((l, u) => {
  Zu[l] = function (o) {
    return typeof o === l || 'a' + (u < 1 ? 'n ' : ' ') + l
  }
})
const im = {}
Zu.transitional = function (u, c, o) {
  function s(d, h) {
    return '[Axios v' + Im + "] Transitional option '" + d + "'" + h + (o ? '. ' + o : '')
  }
  return (d, h, p) => {
    if (u === !1) throw new rt(s(h, ' has been removed' + (c ? ' in ' + c : '')), rt.ERR_DEPRECATED)
    return (
      c &&
        !im[h] &&
        ((im[h] = !0),
        console.warn(
          s(h, ' has been deprecated since v' + c + ' and will be removed in the near future')
        )),
      u ? u(d, h, p) : !0
    )
  }
}
Zu.spelling = function (u) {
  return (c, o) => (console.warn(`${o} is likely a misspelling of ${u}`), !0)
}
function h1(l, u, c) {
  if (typeof l != 'object') throw new rt('options must be an object', rt.ERR_BAD_OPTION_VALUE)
  const o = Object.keys(l)
  let s = o.length
  for (; s-- > 0; ) {
    const d = o[s],
      h = u[d]
    if (h) {
      const p = l[d],
        y = p === void 0 || h(p, d, l)
      if (y !== !0) throw new rt('option ' + d + ' must be ' + y, rt.ERR_BAD_OPTION_VALUE)
      continue
    }
    if (c !== !0) throw new rt('Unknown option ' + d, rt.ERR_BAD_OPTION)
  }
}
const Nu = { assertOptions: h1, validators: Zu },
  Ve = Nu.validators
let ln = class {
  constructor(u) {
    ;((this.defaults = u || {}), (this.interceptors = { request: new Fd(), response: new Fd() }))
  }
  async request(u, c) {
    try {
      return await this._request(u, c)
    } catch (o) {
      if (o instanceof Error) {
        let s = {}
        Error.captureStackTrace ? Error.captureStackTrace(s) : (s = new Error())
        const d = s.stack ? s.stack.replace(/^.+\n/, '') : ''
        try {
          o.stack
            ? d &&
              !String(o.stack).endsWith(d.replace(/^.+\n.+\n/, '')) &&
              (o.stack +=
                `
` + d)
            : (o.stack = d)
        } catch {}
      }
      throw o
    }
  }
  _request(u, c) {
    ;(typeof u == 'string' ? ((c = c || {}), (c.url = u)) : (c = u || {}),
      (c = rn(this.defaults, c)))
    const { transitional: o, paramsSerializer: s, headers: d } = c
    ;(o !== void 0 &&
      Nu.assertOptions(
        o,
        {
          silentJSONParsing: Ve.transitional(Ve.boolean),
          forcedJSONParsing: Ve.transitional(Ve.boolean),
          clarifyTimeoutError: Ve.transitional(Ve.boolean)
        },
        !1
      ),
      s != null &&
        (z.isFunction(s)
          ? (c.paramsSerializer = { serialize: s })
          : Nu.assertOptions(s, { encode: Ve.function, serialize: Ve.function }, !0)),
      c.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (c.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (c.allowAbsoluteUrls = !0)),
      Nu.assertOptions(
        c,
        { baseUrl: Ve.spelling('baseURL'), withXsrfToken: Ve.spelling('withXSRFToken') },
        !0
      ),
      (c.method = (c.method || this.defaults.method || 'get').toLowerCase()))
    let h = d && z.merge(d.common, d[c.method])
    ;(d &&
      z.forEach(['delete', 'get', 'head', 'post', 'put', 'patch', 'common'], (S) => {
        delete d[S]
      }),
      (c.headers = me.concat(h, d)))
    const p = []
    let y = !0
    this.interceptors.request.forEach(function (D) {
      ;(typeof D.runWhen == 'function' && D.runWhen(c) === !1) ||
        ((y = y && D.synchronous), p.unshift(D.fulfilled, D.rejected))
    })
    const g = []
    this.interceptors.response.forEach(function (D) {
      g.push(D.fulfilled, D.rejected)
    })
    let T,
      _ = 0,
      R
    if (!y) {
      const S = [lm.bind(this), void 0]
      for (S.unshift.apply(S, p), S.push.apply(S, g), R = S.length, T = Promise.resolve(c); _ < R; )
        T = T.then(S[_++], S[_++])
      return T
    }
    R = p.length
    let k = c
    for (_ = 0; _ < R; ) {
      const S = p[_++],
        D = p[_++]
      try {
        k = S(k)
      } catch (N) {
        D.call(this, N)
        break
      }
    }
    try {
      T = lm.call(this, k)
    } catch (S) {
      return Promise.reject(S)
    }
    for (_ = 0, R = g.length; _ < R; ) T = T.then(g[_++], g[_++])
    return T
  }
  getUri(u) {
    u = rn(this.defaults, u)
    const c = Jm(u.baseURL, u.url, u.allowAbsoluteUrls)
    return Xm(c, u.params, u.paramsSerializer)
  }
}
z.forEach(['delete', 'get', 'head', 'options'], function (u) {
  ln.prototype[u] = function (c, o) {
    return this.request(rn(o || {}, { method: u, url: c, data: (o || {}).data }))
  }
})
z.forEach(['post', 'put', 'patch'], function (u) {
  function c(o) {
    return function (d, h, p) {
      return this.request(
        rn(p || {}, {
          method: u,
          headers: o ? { 'Content-Type': 'multipart/form-data' } : {},
          url: d,
          data: h
        })
      )
    }
  }
  ;((ln.prototype[u] = c()), (ln.prototype[u + 'Form'] = c(!0)))
})
let g1 = class th {
  constructor(u) {
    if (typeof u != 'function') throw new TypeError('executor must be a function.')
    let c
    this.promise = new Promise(function (d) {
      c = d
    })
    const o = this
    ;(this.promise.then((s) => {
      if (!o._listeners) return
      let d = o._listeners.length
      for (; d-- > 0; ) o._listeners[d](s)
      o._listeners = null
    }),
      (this.promise.then = (s) => {
        let d
        const h = new Promise((p) => {
          ;(o.subscribe(p), (d = p))
        }).then(s)
        return (
          (h.cancel = function () {
            o.unsubscribe(d)
          }),
          h
        )
      }),
      u(function (d, h, p) {
        o.reason || ((o.reason = new Fn(d, h, p)), c(o.reason))
      }))
  }
  throwIfRequested() {
    if (this.reason) throw this.reason
  }
  subscribe(u) {
    if (this.reason) {
      u(this.reason)
      return
    }
    this._listeners ? this._listeners.push(u) : (this._listeners = [u])
  }
  unsubscribe(u) {
    if (!this._listeners) return
    const c = this._listeners.indexOf(u)
    c !== -1 && this._listeners.splice(c, 1)
  }
  toAbortSignal() {
    const u = new AbortController(),
      c = (o) => {
        u.abort(o)
      }
    return (this.subscribe(c), (u.signal.unsubscribe = () => this.unsubscribe(c)), u.signal)
  }
  static source() {
    let u
    return {
      token: new th(function (s) {
        u = s
      }),
      cancel: u
    }
  }
}
function y1(l) {
  return function (c) {
    return l.apply(null, c)
  }
}
function p1(l) {
  return z.isObject(l) && l.isAxiosError === !0
}
const Rc = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511
}
Object.entries(Rc).forEach(([l, u]) => {
  Rc[u] = l
})
function eh(l) {
  const u = new ln(l),
    c = Nm(ln.prototype.request, u)
  return (
    z.extend(c, ln.prototype, u, { allOwnKeys: !0 }),
    z.extend(c, u, null, { allOwnKeys: !0 }),
    (c.create = function (s) {
      return eh(rn(l, s))
    }),
    c
  )
}
const jt = eh(si)
jt.Axios = ln
jt.CanceledError = Fn
jt.CancelToken = g1
jt.isCancel = Km
jt.VERSION = Im
jt.toFormData = Qu
jt.AxiosError = rt
jt.Cancel = jt.CanceledError
jt.all = function (u) {
  return Promise.all(u)
}
jt.spread = y1
jt.isAxiosError = p1
jt.mergeConfig = rn
jt.AxiosHeaders = me
jt.formToJSON = (l) => Qm(z.isHTMLForm(l) ? new FormData(l) : l)
jt.getAdapter = Pm.getAdapter
jt.HttpStatusCode = Rc
jt.default = jt
const {
    Axios: G1,
    AxiosError: R1,
    CanceledError: x1,
    isCancel: O1,
    CancelToken: C1,
    VERSION: N1,
    all: w1,
    Cancel: z1,
    isAxiosError: D1,
    spread: U1,
    toFormData: B1,
    AxiosHeaders: L1,
    HttpStatusCode: H1,
    formToJSON: j1,
    getAdapter: q1,
    mergeConfig: Y1
  } = jt,
  ah = '/api'
console.log('当前 baseURL:', ah)
const ti = jt.create({ baseURL: ah, timeout: 1e4, headers: { 'Content-Type': 'application/json' } })
ti.interceptors.request.use(
  (l) => l,
  (l) => Promise.reject(l)
)
ti.interceptors.response.use(
  (l) => l.data,
  (l) => {
    var u, c
    return (
      console.error('API 请求失败:', ((u = l.response) == null ? void 0 : u.data) || l.message),
      ((c = l.response) == null ? void 0 : c.status) === 404
        ? Promise.reject(new Error('接口未找到'))
        : l.code === 'ECONNABORTED'
          ? Promise.reject(new Error('请求超时，请重试'))
          : Promise.reject(l.message || '请求失败，请检查网络')
    )
  }
)
const Gu = {
    AD: './icon/flags/ad.svg',
    AE: './icon/flags/ae.svg',
    AF: './icon/flags/af.svg',
    AG: './icon/flags/ag.svg',
    AI: './icon/flags/ai.svg',
    AL: './icon/flags/al.svg',
    AM: './icon/flags/am.svg',
    AO: './icon/flags/ao.svg',
    AQ: './icon/flags/aq.svg',
    AR: './icon/flags/ar.svg',
    AS: './icon/flags/as.svg',
    AT: './icon/flags/at.svg',
    AU: './icon/flags/au.svg',
    AW: './icon/flags/aw.svg',
    AX: './icon/flags/ax.svg',
    AZ: './icon/flags/az.svg',
    BA: './icon/flags/ba.svg',
    BB: './icon/flags/bb.svg',
    BD: './icon/flags/bd.svg',
    BE: './icon/flags/be.svg',
    BF: './icon/flags/bf.svg',
    BG: './icon/flags/bg.svg',
    BH: './icon/flags/bh.svg',
    BI: './icon/flags/bi.svg',
    BJ: './icon/flags/bj.svg',
    BL: './icon/flags/bl.svg',
    BM: './icon/flags/bm.svg',
    BN: './icon/flags/bn.svg',
    BO: './icon/flags/bo.svg',
    BQ: './icon/flags/bq.svg',
    BR: './icon/flags/br.svg',
    BS: './icon/flags/bs.svg',
    BT: './icon/flags/bt.svg',
    BV: './icon/flags/bv.svg',
    BW: './icon/flags/bw.svg',
    BY: './icon/flags/by.svg',
    BZ: './icon/flags/bz.svg',
    CA: './icon/flags/ca.svg',
    CC: './icon/flags/cc.svg',
    CD: './icon/flags/cd.svg',
    CF: './icon/flags/cf.svg',
    CG: './icon/flags/cg.svg',
    CH: './icon/flags/ch.svg',
    CI: './icon/flags/ci.svg',
    CK: './icon/flags/ck.svg',
    CL: './icon/flags/cl.svg',
    CM: './icon/flags/cm.svg',
    CN: './icon/flags/cn.svg',
    CO: './icon/flags/co.svg',
    CR: './icon/flags/cr.svg',
    CU: './icon/flags/cu.svg',
    CV: './icon/flags/cv.svg',
    CW: './icon/flags/cw.svg',
    CX: './icon/flags/cx.svg',
    CY: './icon/flags/cy.svg',
    CZ: './icon/flags/cz.svg',
    DE: './icon/flags/de.svg',
    DJ: './icon/flags/dj.svg',
    DK: './icon/flags/dk.svg',
    DM: './icon/flags/dm.svg',
    DO: './icon/flags/do.svg',
    DZ: './icon/flags/dz.svg',
    EC: './icon/flags/ec.svg',
    EE: './icon/flags/ee.svg',
    EG: './icon/flags/eg.svg',
    EH: './icon/flags/eh.svg',
    ER: './icon/flags/er.svg',
    ES: './icon/flags/es.svg',
    ET: './icon/flags/et.svg',
    EU: './icon/flags/eu.svg',
    FI: './icon/flags/fi.svg',
    FJ: './icon/flags/fj.svg',
    FK: './icon/flags/fk.svg',
    FM: './icon/flags/fm.svg',
    FO: './icon/flags/fo.svg',
    FR: './icon/flags/fr.svg',
    GA: './icon/flags/ga.svg',
    'GB-ENG': './icon/flags/gb-eng.svg',
    'GB-NIR': './icon/flags/gb-nir.svg',
    'GB-SCT': './icon/flags/gb-sct.svg',
    'GB-WLS': './icon/flags/gb-wls.svg',
    GB: './icon/flags/gb.svg',
    GD: './icon/flags/gd.svg',
    GE: './icon/flags/ge.svg',
    GF: './icon/flags/gf.svg',
    GG: './icon/flags/gg.svg',
    GH: './icon/flags/gh.svg',
    GI: './icon/flags/gi.svg',
    GL: './icon/flags/gl.svg',
    GM: './icon/flags/gm.svg',
    GN: './icon/flags/gn.svg',
    GP: './icon/flags/gp.svg',
    GQ: './icon/flags/gq.svg',
    GR: './icon/flags/gr.svg',
    GS: './icon/flags/gs.svg',
    GT: './icon/flags/gt.svg',
    GU: './icon/flags/gu.svg',
    GW: './icon/flags/gw.svg',
    GY: './icon/flags/gy.svg',
    HK: './icon/flags/hk.svg',
    HM: './icon/flags/hm.svg',
    HN: './icon/flags/hn.svg',
    HR: './icon/flags/hr.svg',
    HT: './icon/flags/ht.svg',
    HU: './icon/flags/hu.svg',
    ID: './icon/flags/id.svg',
    IE: './icon/flags/ie.svg',
    IL: './icon/flags/il.svg',
    IM: './icon/flags/im.svg',
    IN: './icon/flags/in.svg',
    IO: './icon/flags/io.svg',
    IQ: './icon/flags/iq.svg',
    IR: './icon/flags/ir.svg',
    IS: './icon/flags/is.svg',
    IT: './icon/flags/it.svg',
    JE: './icon/flags/je.svg',
    JM: './icon/flags/jm.svg',
    JO: './icon/flags/jo.svg',
    JP: './icon/flags/jp.svg',
    KE: './icon/flags/ke.svg',
    KG: './icon/flags/kg.svg',
    KH: './icon/flags/kh.svg',
    KI: './icon/flags/ki.svg',
    KM: './icon/flags/km.svg',
    KN: './icon/flags/kn.svg',
    KP: './icon/flags/kp.svg',
    KR: './icon/flags/kr.svg',
    KW: './icon/flags/kw.svg',
    KY: './icon/flags/ky.svg',
    KZ: './icon/flags/kz.svg',
    LA: './icon/flags/la.svg',
    LB: './icon/flags/lb.svg',
    LC: './icon/flags/lc.svg',
    LI: './icon/flags/li.svg',
    LK: './icon/flags/lk.svg',
    LR: './icon/flags/lr.svg',
    LS: './icon/flags/ls.svg',
    LT: './icon/flags/lt.svg',
    LU: './icon/flags/lu.svg',
    LV: './icon/flags/lv.svg',
    LY: './icon/flags/ly.svg',
    MA: './icon/flags/ma.svg',
    MC: './icon/flags/mc.svg',
    MD: './icon/flags/md.svg',
    ME: './icon/flags/me.svg',
    MF: './icon/flags/mf.svg',
    MG: './icon/flags/mg.svg',
    MH: './icon/flags/mh.svg',
    MK: './icon/flags/mk.svg',
    ML: './icon/flags/ml.svg',
    MM: './icon/flags/mm.svg',
    MN: './icon/flags/mn.svg',
    MO: './icon/flags/mo.svg',
    MP: './icon/flags/mp.svg',
    MQ: './icon/flags/mq.svg',
    MR: './icon/flags/mr.svg',
    MS: './icon/flags/ms.svg',
    MT: './icon/flags/mt.svg',
    MU: './icon/flags/mu.svg',
    MV: './icon/flags/mv.svg',
    MW: './icon/flags/mw.svg',
    MX: './icon/flags/mx.svg',
    MY: './icon/flags/my.svg',
    MZ: './icon/flags/mz.svg',
    NA: './icon/flags/na.svg',
    NC: './icon/flags/nc.svg',
    NE: './icon/flags/ne.svg',
    NF: './icon/flags/nf.svg',
    NG: './icon/flags/ng.svg',
    NI: './icon/flags/ni.svg',
    NL: './icon/flags/nl.svg',
    NO: './icon/flags/no.svg',
    NP: './icon/flags/np.svg',
    NR: './icon/flags/nr.svg',
    NU: './icon/flags/nu.svg',
    NZ: './icon/flags/nz.svg',
    OM: './icon/flags/om.svg',
    PA: './icon/flags/pa.svg',
    PE: './icon/flags/pe.svg',
    PF: './icon/flags/pf.svg',
    PG: './icon/flags/pg.svg',
    PH: './icon/flags/ph.svg',
    PK: './icon/flags/pk.svg',
    PL: './icon/flags/pl.svg',
    PM: './icon/flags/pm.svg',
    PN: './icon/flags/pn.svg',
    PR: './icon/flags/pr.svg',
    PS: './icon/flags/ps.svg',
    PT: './icon/flags/pt.svg',
    PW: './icon/flags/pw.svg',
    PY: './icon/flags/py.svg',
    QA: './icon/flags/qa.svg',
    RE: './icon/flags/re.svg',
    RO: './icon/flags/ro.svg',
    RS: './icon/flags/rs.svg',
    RU: './icon/flags/ru.svg',
    RW: './icon/flags/rw.svg',
    SA: './icon/flags/sa.svg',
    SB: './icon/flags/sb.svg',
    SC: './icon/flags/sc.svg',
    SD: './icon/flags/sd.svg',
    SE: './icon/flags/se.svg',
    SG: './icon/flags/sg.svg',
    SH: './icon/flags/sh.svg',
    SI: './icon/flags/si.svg',
    SJ: './icon/flags/sj.svg',
    SK: './icon/flags/sk.svg',
    SL: './icon/flags/sl.svg',
    SM: './icon/flags/sm.svg',
    SN: './icon/flags/sn.svg',
    SO: './icon/flags/so.svg',
    SR: './icon/flags/sr.svg',
    SS: './icon/flags/ss.svg',
    ST: './icon/flags/st.svg',
    SV: './icon/flags/sv.svg',
    SX: './icon/flags/sx.svg',
    SY: './icon/flags/sy.svg',
    SZ: './icon/flags/sz.svg',
    TC: './icon/flags/tc.svg',
    TD: './icon/flags/td.svg',
    TF: './icon/flags/tf.svg',
    TG: './icon/flags/tg.svg',
    TH: './icon/flags/th.svg',
    TJ: './icon/flags/tj.svg',
    TK: './icon/flags/tk.svg',
    TL: './icon/flags/tl.svg',
    TM: './icon/flags/tm.svg',
    TN: './icon/flags/tn.svg',
    TO: './icon/flags/to.svg',
    TR: './icon/flags/tr.svg',
    TT: './icon/flags/tt.svg',
    TV: './icon/flags/tv.svg',
    TW: './icon/flags/tw.svg',
    TZ: './icon/flags/tz.svg',
    UA: './icon/flags/ua.svg',
    UG: './icon/flags/ug.svg',
    UM: './icon/flags/um.svg',
    US: './icon/flags/us.svg',
    UY: './icon/flags/uy.svg',
    UZ: './icon/flags/uz.svg',
    VA: './icon/flags/va.svg',
    VC: './icon/flags/vc.svg',
    VE: './icon/flags/ve.svg',
    VG: './icon/flags/vg.svg',
    VI: './icon/flags/vi.svg',
    VN: './icon/flags/vn.svg',
    VU: './icon/flags/vu.svg',
    WF: './icon/flags/wf.svg',
    WS: './icon/flags/ws.svg',
    XK: './icon/flags/xk.svg',
    YE: './icon/flags/ye.svg',
    YT: './icon/flags/yt.svg',
    ZA: './icon/flags/za.svg',
    ZM: './icon/flags/zm.svg',
    ZW: './icon/flags/zw.svg'
  },
  v1 = {
    'America/Scoresbysund': 'GMT-01:00',
    'Atlantic/Azores': 'GMT-01:00',
    'Atlantic/Cape_Verde': 'GMT-01:00',
    'Etc/GMT+1': 'GMT-01:00',
    'America/Noronha': 'GMT-02:00',
    'Atlantic/South_Georgia': 'GMT-02:00',
    'Etc/GMT+2': 'GMT-02:00',
    'America/Araguaina': 'GMT-03:00',
    'America/Argentina/Buenos_Aires': 'GMT-03:00',
    'America/Argentina/Catamarca': 'GMT-03:00',
    'America/Argentina/Cordoba': 'GMT-03:00',
    'America/Argentina/Jujuy': 'GMT-03:00',
    'America/Argentina/La_Rioja': 'GMT-03:00',
    'America/Argentina/Mendoza': 'GMT-03:00',
    'America/Argentina/Rio_Gallegos': 'GMT-03:00',
    'America/Argentina/Salta': 'GMT-03:00',
    'America/Argentina/San_Juan': 'GMT-03:00',
    'America/Argentina/San_Luis': 'GMT-03:00',
    'America/Argentina/Tucuman': 'GMT-03:00',
    'America/Argentina/Ushuaia': 'GMT-03:00',
    'America/Asuncion': 'GMT-03:00',
    'America/Bahia': 'GMT-03:00',
    'America/Belem': 'GMT-03:00',
    'America/Cayenne': 'GMT-03:00',
    'America/Fortaleza': 'GMT-03:00',
    'America/Godthab': 'GMT-03:00',
    'America/Maceio': 'GMT-03:00',
    'America/Miquelon': 'GMT-03:00',
    'America/Montevideo': 'GMT-03:00',
    'America/Nuuk': 'GMT-03:00',
    'America/Paramaribo': 'GMT-03:00',
    'America/Punta_Arenas': 'GMT-03:00',
    'America/Recife': 'GMT-03:00',
    'America/Santarem': 'GMT-03:00',
    'America/Santiago': 'GMT-03:00',
    'America/Sao_Paulo': 'GMT-03:00',
    'Antarctica/Palmer': 'GMT-03:00',
    'Antarctica/Rothera': 'GMT-03:00',
    'Atlantic/Stanley': 'GMT-03:00',
    'Etc/GMT+3': 'GMT-03:00',
    'America/St_Johns': 'GMT-03:30',
    'America/Anguilla': 'GMT-04:00',
    'America/Antigua': 'GMT-04:00',
    'America/Aruba': 'GMT-04:00',
    'America/Barbados': 'GMT-04:00',
    'America/Blanc-Sablon': 'GMT-04:00',
    'America/Boa_Vista': 'GMT-04:00',
    'America/Campo_Grande': 'GMT-04:00',
    'America/Caracas': 'GMT-04:00',
    'America/Cuiaba': 'GMT-04:00',
    'America/Curacao': 'GMT-04:00',
    'America/Dominica': 'GMT-04:00',
    'America/Glace_Bay': 'GMT-04:00',
    'America/Goose_Bay': 'GMT-04:00',
    'America/Grenada': 'GMT-04:00',
    'America/Guadeloupe': 'GMT-04:00',
    'America/Guyana': 'GMT-04:00',
    'America/Halifax': 'GMT-04:00',
    'America/Kralendijk': 'GMT-04:00',
    'America/La_Paz': 'GMT-04:00',
    'America/Lower_Princes': 'GMT-04:00',
    'America/Manaus': 'GMT-04:00',
    'America/Marigot': 'GMT-04:00',
    'America/Martinique': 'GMT-04:00',
    'America/Moncton': 'GMT-04:00',
    'America/Montserrat': 'GMT-04:00',
    'America/Port_of_Spain': 'GMT-04:00',
    'America/Porto_Velho': 'GMT-04:00',
    'America/Puerto_Rico': 'GMT-04:00',
    'America/Santo_Domingo': 'GMT-04:00',
    'America/St_Barthelemy': 'GMT-04:00',
    'America/St_Kitts': 'GMT-04:00',
    'America/St_Lucia': 'GMT-04:00',
    'America/St_Thomas': 'GMT-04:00',
    'America/St_Vincent': 'GMT-04:00',
    'America/Thule': 'GMT-04:00',
    'America/Tortola': 'GMT-04:00',
    'Atlantic/Bermuda': 'GMT-04:00',
    'Etc/GMT+4': 'GMT-04:00',
    'America/Atikokan': 'GMT-05:00',
    'America/Bogota': 'GMT-05:00',
    'America/Cancun': 'GMT-05:00',
    'America/Cayman': 'GMT-05:00',
    'America/Detroit': 'GMT-05:00',
    'America/Eirunepe': 'GMT-05:00',
    'America/Grand_Turk': 'GMT-05:00',
    'America/Guayaquil': 'GMT-05:00',
    'America/Havana': 'GMT-05:00',
    'America/Indiana/Indianapolis': 'GMT-05:00',
    'America/Indiana/Marengo': 'GMT-05:00',
    'America/Indiana/Petersburg': 'GMT-05:00',
    'America/Indiana/Vevay': 'GMT-05:00',
    'America/Indiana/Vincennes': 'GMT-05:00',
    'America/Indiana/Winamac': 'GMT-05:00',
    'America/Indianapolis': 'GMT-05:00',
    'America/Iqaluit': 'GMT-05:00',
    'America/Jamaica': 'GMT-05:00',
    'America/Kentucky/Louisville': 'GMT-05:00',
    'America/Kentucky/Monticello': 'GMT-05:00',
    'America/Lima': 'GMT-05:00',
    'America/Montreal': 'GMT-05:00',
    'America/Nassau': 'GMT-05:00',
    'America/New_York': 'GMT-05:00',
    'America/Nipigon': 'GMT-05:00',
    'America/Panama': 'GMT-05:00',
    'America/Pangnirtung': 'GMT-05:00',
    'America/Port-au-Prince': 'GMT-05:00',
    'America/Rio_Branco': 'GMT-05:00',
    'America/Thunder_Bay': 'GMT-05:00',
    'America/Toronto': 'GMT-05:00',
    EST: 'GMT-05:00',
    EST5EDT: 'GMT-05:00',
    'Etc/GMT+5': 'GMT-05:00',
    'Pacific/Easter': 'GMT-05:00',
    'America/Bahia_Banderas': 'GMT-06:00',
    'America/Belize': 'GMT-06:00',
    'America/Chicago': 'GMT-06:00',
    'America/Costa_Rica': 'GMT-06:00',
    'America/El_Salvador': 'GMT-06:00',
    'America/Guatemala': 'GMT-06:00',
    'America/Indiana/Knox': 'GMT-06:00',
    'America/Indiana/Tell_City': 'GMT-06:00',
    'America/Managua': 'GMT-06:00',
    'America/Matamoros': 'GMT-06:00',
    'America/Menominee': 'GMT-06:00',
    'America/Merida': 'GMT-06:00',
    'America/Mexico_City': 'GMT-06:00',
    'America/Monterrey': 'GMT-06:00',
    'America/North_Dakota/Beulah': 'GMT-06:00',
    'America/North_Dakota/Center': 'GMT-06:00',
    'America/North_Dakota/New_Salem': 'GMT-06:00',
    'America/Rainy_River': 'GMT-06:00',
    'America/Rankin_Inlet': 'GMT-06:00',
    'America/Regina': 'GMT-06:00',
    'America/Resolute': 'GMT-06:00',
    'America/Swift_Current': 'GMT-06:00',
    'America/Tegucigalpa': 'GMT-06:00',
    'America/Winnipeg': 'GMT-06:00',
    CST6CDT: 'GMT-06:00',
    'Etc/GMT+6': 'GMT-06:00',
    'Pacific/Galapagos': 'GMT-06:00',
    'America/Boise': 'GMT-07:00',
    'America/Cambridge_Bay': 'GMT-07:00',
    'America/Chihuahua': 'GMT-07:00',
    'America/Creston': 'GMT-07:00',
    'America/Dawson': 'GMT-07:00',
    'America/Dawson_Creek': 'GMT-07:00',
    'America/Denver': 'GMT-07:00',
    'America/Edmonton': 'GMT-07:00',
    'America/Fort_Nelson': 'GMT-07:00',
    'America/Hermosillo': 'GMT-07:00',
    'America/Inuvik': 'GMT-07:00',
    'America/Mazatlan': 'GMT-07:00',
    'America/Ojinaga': 'GMT-07:00',
    'America/Phoenix': 'GMT-07:00',
    'America/Whitehorse': 'GMT-07:00',
    'America/Yellowknife': 'GMT-07:00',
    'Etc/GMT+7': 'GMT-07:00',
    MST: 'GMT-07:00',
    MST7MDT: 'GMT-07:00',
    'America/Los_Angeles': 'GMT-08:00',
    'America/Tijuana': 'GMT-08:00',
    'America/Vancouver': 'GMT-08:00',
    'Etc/GMT+8': 'GMT-08:00',
    'Pacific/Pitcairn': 'GMT-08:00',
    PST8PDT: 'GMT-08:00',
    'America/Anchorage': 'GMT-09:00',
    'America/Juneau': 'GMT-09:00',
    'America/Metlakatla': 'GMT-09:00',
    'America/Nome': 'GMT-09:00',
    'America/Sitka': 'GMT-09:00',
    'America/Yakutat': 'GMT-09:00',
    'Etc/GMT+9': 'GMT-09:00',
    'Pacific/Gambier': 'GMT-09:00',
    'Pacific/Marquesas': 'GMT-09:30',
    'America/Adak': 'GMT-10:00',
    'Etc/GMT+10': 'GMT-10:00',
    HST: 'GMT-10:00',
    'Pacific/Honolulu': 'GMT-10:00',
    'Pacific/Rarotonga': 'GMT-10:00',
    'Pacific/Tahiti': 'GMT-10:00',
    'Etc/GMT+11': 'GMT-11:00',
    'Pacific/Midway': 'GMT-11:00',
    'Pacific/Niue': 'GMT-11:00',
    'Pacific/Pago_Pago': 'GMT-11:00',
    'Etc/GMT+12': 'GMT-12:00',
    'Africa/Abidjan': 'GMT+00:00',
    'Africa/Accra': 'GMT+00:00',
    'Africa/Bamako': 'GMT+00:00',
    'Africa/Banjul': 'GMT+00:00',
    'Africa/Bissau': 'GMT+00:00',
    'Africa/Conakry': 'GMT+00:00',
    'Africa/Dakar': 'GMT+00:00',
    'Africa/Freetown': 'GMT+00:00',
    'Africa/Lome': 'GMT+00:00',
    'Africa/Monrovia': 'GMT+00:00',
    'Africa/Nouakchott': 'GMT+00:00',
    'Africa/Ouagadougou': 'GMT+00:00',
    'Africa/Sao_Tome': 'GMT+00:00',
    'America/Danmarkshavn': 'GMT+00:00',
    'Antarctica/Troll': 'GMT+00:00',
    'Atlantic/Canary': 'GMT+00:00',
    'Atlantic/Faroe': 'GMT+00:00',
    'Atlantic/Madeira': 'GMT+00:00',
    'Atlantic/Reykjavik': 'GMT+00:00',
    'Atlantic/St_Helena': 'GMT+00:00',
    'Etc/GMT': 'GMT+00:00',
    'Etc/GMT-0': 'GMT+00:00',
    'Etc/GMT+0': 'GMT+00:00',
    'Etc/GMT0': 'GMT+00:00',
    'Etc/Greenwich': 'GMT+00:00',
    'Etc/Universal': 'GMT+00:00',
    'Etc/Zulu': 'GMT+00:00',
    'Europe/Dublin': 'GMT+00:00',
    'Europe/Guernsey': 'GMT+00:00',
    'Europe/Isle_of_Man': 'GMT+00:00',
    'Europe/Jersey': 'GMT+00:00',
    'Europe/Lisbon': 'GMT+00:00',
    'Europe/London': 'GMT+00:00',
    GMT: 'GMT+00:00',
    UTC: 'GMT+00:00',
    WET: 'GMT+00:00',
    'Africa/Algiers': 'GMT+01:00',
    'Africa/Bangui': 'GMT+01:00',
    'Africa/Brazzaville': 'GMT+01:00',
    'Africa/Casablanca': 'GMT+01:00',
    'Africa/Ceuta': 'GMT+01:00',
    'Africa/Douala': 'GMT+01:00',
    'Africa/El_Aaiun': 'GMT+01:00',
    'Africa/Kinshasa': 'GMT+01:00',
    'Africa/Lagos': 'GMT+01:00',
    'Africa/Libreville': 'GMT+01:00',
    'Africa/Luanda': 'GMT+01:00',
    'Africa/Malabo': 'GMT+01:00',
    'Africa/Ndjamena': 'GMT+01:00',
    'Africa/Niamey': 'GMT+01:00',
    'Africa/Porto-Novo': 'GMT+01:00',
    'Africa/Tunis': 'GMT+01:00',
    'Arctic/Longyearbyen': 'GMT+01:00',
    CET: 'GMT+01:00',
    'Etc/GMT-1': 'GMT+01:00',
    'Europe/Amsterdam': 'GMT+01:00',
    'Europe/Andorra': 'GMT+01:00',
    'Europe/Belgrade': 'GMT+01:00',
    'Europe/Berlin': 'GMT+01:00',
    'Europe/Bratislava': 'GMT+01:00',
    'Europe/Brussels': 'GMT+01:00',
    'Europe/Budapest': 'GMT+01:00',
    'Europe/Busingen': 'GMT+01:00',
    'Europe/Copenhagen': 'GMT+01:00',
    'Europe/Gibraltar': 'GMT+01:00',
    'Europe/Ljubljana': 'GMT+01:00',
    'Europe/Luxembourg': 'GMT+01:00',
    'Europe/Madrid': 'GMT+01:00',
    'Europe/Malta': 'GMT+01:00',
    'Europe/Monaco': 'GMT+01:00',
    'Europe/Oslo': 'GMT+01:00',
    'Europe/Paris': 'GMT+01:00',
    'Europe/Podgorica': 'GMT+01:00',
    'Europe/Prague': 'GMT+01:00',
    'Europe/Rome': 'GMT+01:00',
    'Europe/San_Marino': 'GMT+01:00',
    'Europe/Sarajevo': 'GMT+01:00',
    'Europe/Skopje': 'GMT+01:00',
    'Europe/Stockholm': 'GMT+01:00',
    'Europe/Tirane': 'GMT+01:00',
    'Europe/Vaduz': 'GMT+01:00',
    'Europe/Vatican': 'GMT+01:00',
    'Europe/Vienna': 'GMT+01:00',
    'Europe/Warsaw': 'GMT+01:00',
    'Europe/Zagreb': 'GMT+01:00',
    'Europe/Zurich': 'GMT+01:00',
    MET: 'GMT+01:00',
    'Africa/Blantyre': 'GMT+02:00',
    'Africa/Bujumbura': 'GMT+02:00',
    'Africa/Cairo': 'GMT+02:00',
    'Africa/Gaborone': 'GMT+02:00',
    'Africa/Harare': 'GMT+02:00',
    'Africa/Johannesburg': 'GMT+02:00',
    'Africa/Khartoum': 'GMT+02:00',
    'Africa/Kigali': 'GMT+02:00',
    'Africa/Lubumbashi': 'GMT+02:00',
    'Africa/Lusaka': 'GMT+02:00',
    'Africa/Maputo': 'GMT+02:00',
    'Africa/Maseru': 'GMT+02:00',
    'Africa/Mbabane': 'GMT+02:00',
    'Africa/Tripoli': 'GMT+02:00',
    'Africa/Windhoek': 'GMT+02:00',
    'Asia/Amman': 'GMT+02:00',
    'Asia/Beirut': 'GMT+02:00',
    'Asia/Damascus': 'GMT+02:00',
    'Asia/Famagusta': 'GMT+02:00',
    'Asia/Gaza': 'GMT+02:00',
    'Asia/Hebron': 'GMT+02:00',
    'Asia/Jerusalem': 'GMT+02:00',
    'Asia/Nicosia': 'GMT+02:00',
    EET: 'GMT+02:00',
    'Etc/GMT-2': 'GMT+02:00',
    'Europe/Athens': 'GMT+02:00',
    'Europe/Bucharest': 'GMT+02:00',
    'Europe/Chisinau': 'GMT+02:00',
    'Europe/Helsinki': 'GMT+02:00',
    'Europe/Kaliningrad': 'GMT+02:00',
    'Europe/Kiev': 'GMT+02:00',
    'Europe/Mariehamn': 'GMT+02:00',
    'Europe/Nicosia': 'GMT+02:00',
    'Europe/Riga': 'GMT+02:00',
    'Europe/Sofia': 'GMT+02:00',
    'Europe/Tallinn': 'GMT+02:00',
    'Europe/Uzhgorod': 'GMT+02:00',
    'Europe/Vilnius': 'GMT+02:00',
    'Europe/Zaporozhye': 'GMT+02:00',
    'Africa/Addis_Ababa': 'GMT+03:00',
    'Africa/Asmara': 'GMT+03:00',
    'Africa/Dar_es_Salaam': 'GMT+03:00',
    'Africa/Djibouti': 'GMT+03:00',
    'Africa/Juba': 'GMT+03:00',
    'Africa/Kampala': 'GMT+03:00',
    'Africa/Mogadishu': 'GMT+03:00',
    'Africa/Nairobi': 'GMT+03:00',
    'Antarctica/Syowa': 'GMT+03:00',
    'Asia/Aden': 'GMT+03:00',
    'Asia/Baghdad': 'GMT+03:00',
    'Asia/Bahrain': 'GMT+03:00',
    'Asia/Istanbul': 'GMT+03:00',
    'Asia/Kuwait': 'GMT+03:00',
    'Asia/Qatar': 'GMT+03:00',
    'Asia/Riyadh': 'GMT+03:00',
    'Etc/GMT-3': 'GMT+03:00',
    'Europe/Istanbul': 'GMT+03:00',
    'Europe/Kirov': 'GMT+03:00',
    'Europe/Minsk': 'GMT+03:00',
    'Europe/Moscow': 'GMT+03:00',
    'Europe/Simferopol': 'GMT+03:00',
    'Indian/Antananarivo': 'GMT+03:00',
    'Indian/Comoro': 'GMT+03:00',
    'Indian/Mayotte': 'GMT+03:00',
    'Asia/Tehran': 'GMT+03:30',
    'Asia/Baku': 'GMT+04:00',
    'Asia/Dubai': 'GMT+04:00',
    'Asia/Muscat': 'GMT+04:00',
    'Asia/Tbilisi': 'GMT+04:00',
    'Asia/Yerevan': 'GMT+04:00',
    'Etc/GMT-4': 'GMT+04:00',
    'Europe/Astrakhan': 'GMT+04:00',
    'Europe/Samara': 'GMT+04:00',
    'Europe/Saratov': 'GMT+04:00',
    'Europe/Ulyanovsk': 'GMT+04:00',
    'Europe/Volgograd': 'GMT+04:00',
    'Indian/Mahe': 'GMT+04:00',
    'Indian/Mauritius': 'GMT+04:00',
    'Indian/Reunion': 'GMT+04:00',
    'Asia/Kabul': 'GMT+04:30',
    'Antarctica/Mawson': 'GMT+05:00',
    'Asia/Aqtau': 'GMT+05:00',
    'Asia/Aqtobe': 'GMT+05:00',
    'Asia/Ashgabat': 'GMT+05:00',
    'Asia/Atyrau': 'GMT+05:00',
    'Asia/Dushanbe': 'GMT+05:00',
    'Asia/Karachi': 'GMT+05:00',
    'Asia/Oral': 'GMT+05:00',
    'Asia/Qyzylorda': 'GMT+05:00',
    'Asia/Samarkand': 'GMT+05:00',
    'Asia/Tashkent': 'GMT+05:00',
    'Asia/Yekaterinburg': 'GMT+05:00',
    'Etc/GMT-5': 'GMT+05:00',
    'Indian/Kerguelen': 'GMT+05:00',
    'Indian/Maldives': 'GMT+05:00',
    'Asia/Calcutta': 'GMT+05:30',
    'Asia/Colombo': 'GMT+05:30',
    'Asia/Kolkata': 'GMT+05:30',
    'Asia/Kathmandu': 'GMT+05:45',
    'Asia/Katmandu': 'GMT+05:45',
    'Antarctica/Vostok': 'GMT+06:00',
    'Asia/Almaty': 'GMT+06:00',
    'Asia/Bishkek': 'GMT+06:00',
    'Asia/Dhaka': 'GMT+06:00',
    'Asia/Omsk': 'GMT+06:00',
    'Asia/Qostanay': 'GMT+06:00',
    'Asia/Thimphu': 'GMT+06:00',
    'Asia/Urumqi': 'GMT+06:00',
    'Etc/GMT-6': 'GMT+06:00',
    'Indian/Chagos': 'GMT+06:00',
    'Asia/Yangon': 'GMT+06:30',
    'Indian/Cocos': 'GMT+06:30',
    'Antarctica/Davis': 'GMT+07:00',
    'Asia/Bangkok': 'GMT+07:00',
    'Asia/Barnaul': 'GMT+07:00',
    'Asia/Ho_Chi_Minh': 'GMT+07:00',
    'Asia/Hovd': 'GMT+07:00',
    'Asia/Jakarta': 'GMT+07:00',
    'Asia/Krasnoyarsk': 'GMT+07:00',
    'Asia/Novokuznetsk': 'GMT+07:00',
    'Asia/Novosibirsk': 'GMT+07:00',
    'Asia/Phnom_Penh': 'GMT+07:00',
    'Asia/Pontianak': 'GMT+07:00',
    'Asia/Tomsk': 'GMT+07:00',
    'Asia/Vientiane': 'GMT+07:00',
    'Etc/GMT-7': 'GMT+07:00',
    'Indian/Christmas': 'GMT+07:00',
    'Asia/Brunei': 'GMT+08:00',
    'Asia/Choibalsan': 'GMT+08:00',
    'Asia/Hong_Kong': 'GMT+08:00',
    'Asia/Irkutsk': 'GMT+08:00',
    'Asia/Kuala_Lumpur': 'GMT+08:00',
    'Asia/Kuching': 'GMT+08:00',
    'Asia/Macau': 'GMT+08:00',
    'Asia/Makassar': 'GMT+08:00',
    'Asia/Manila': 'GMT+08:00',
    'Asia/Shanghai': 'GMT+08:00',
    'Asia/Singapore': 'GMT+08:00',
    'Asia/Taipei': 'GMT+08:00',
    'Asia/Ulaanbaatar': 'GMT+08:00',
    'Australia/Perth': 'GMT+08:00',
    'Etc/GMT-8': 'GMT+08:00',
    'Australia/Eucla': 'GMT+08:45',
    'Asia/Chita': 'GMT+09:00',
    'Asia/Dili': 'GMT+09:00',
    'Asia/Jayapura': 'GMT+09:00',
    'Asia/Khandyga': 'GMT+09:00',
    'Asia/Pyongyang': 'GMT+09:00',
    'Asia/Seoul': 'GMT+09:00',
    'Asia/Tokyo': 'GMT+09:00',
    'Asia/Yakutsk': 'GMT+09:00',
    'Etc/GMT-9': 'GMT+09:00',
    'Pacific/Palau': 'GMT+09:00',
    'Australia/Darwin': 'GMT+09:30',
    'Antarctica/DumontDUrville': 'GMT+10:00',
    'Asia/Ust-Nera': 'GMT+10:00',
    'Asia/Vladivostok': 'GMT+10:00',
    'Australia/Brisbane': 'GMT+10:00',
    'Australia/Lindeman': 'GMT+10:00',
    'Etc/GMT-10': 'GMT+10:00',
    'Pacific/Chuuk': 'GMT+10:00',
    'Pacific/Guam': 'GMT+10:00',
    'Pacific/Port_Moresby': 'GMT+10:00',
    'Pacific/Saipan': 'GMT+10:00',
    'Australia/Adelaide': 'GMT+10:30',
    'Australia/Broken_Hill': 'GMT+10:30',
    'Antarctica/Casey': 'GMT+11:00',
    'Antarctica/Macquarie': 'GMT+11:00',
    'Asia/Magadan': 'GMT+11:00',
    'Asia/Sakhalin': 'GMT+11:00',
    'Asia/Srednekolymsk': 'GMT+11:00',
    'Australia/Currie': 'GMT+11:00',
    'Australia/Hobart': 'GMT+11:00',
    'Australia/Lord_Howe': 'GMT+11:00',
    'Australia/Melbourne': 'GMT+11:00',
    'Australia/Sydney': 'GMT+11:00',
    'Etc/GMT-11': 'GMT+11:00',
    'Pacific/Bougainville': 'GMT+11:00',
    'Pacific/Efate': 'GMT+11:00',
    'Pacific/Guadalcanal': 'GMT+11:00',
    'Pacific/Kosrae': 'GMT+11:00',
    'Pacific/Noumea': 'GMT+11:00',
    'Pacific/Pohnpei': 'GMT+11:00',
    'Asia/Anadyr': 'GMT+12:00',
    'Asia/Kamchatka': 'GMT+12:00',
    'Etc/GMT-12': 'GMT+12:00',
    'Pacific/Fiji': 'GMT+12:00',
    'Pacific/Funafuti': 'GMT+12:00',
    'Pacific/Kwajalein': 'GMT+12:00',
    'Pacific/Majuro': 'GMT+12:00',
    'Pacific/Nauru': 'GMT+12:00',
    'Pacific/Norfolk': 'GMT+12:00',
    'Pacific/Tarawa': 'GMT+12:00',
    'Pacific/Wake': 'GMT+12:00',
    'Pacific/Wallis': 'GMT+12:00',
    'Antarctica/McMurdo': 'GMT+13:00',
    'Etc/GMT-13': 'GMT+13:00',
    'Pacific/Auckland': 'GMT+13:00',
    'Pacific/Enderbury': 'GMT+13:00',
    'Pacific/Fakaofo': 'GMT+13:00',
    'Pacific/Tongatapu': 'GMT+13:00',
    'Pacific/Chatham': 'GMT+13:45',
    'Etc/GMT-14': 'GMT+14:00',
    'Pacific/Apia': 'GMT+14:00',
    'Pacific/Kiritimati': 'GMT+14:00'
  },
  T1 = {
    zh: {
      workbench: '工作台',
      windowInfo: '窗口信息',
      remark: '备注',
      group: '分组',
      noGroup: '未分组',
      fingerprintInfo: '指纹信息',
      osKernel: '系统/内核',
      language: '语言',
      accountInfo: '账号信息',
      account: '账号',
      twofa: '2FA验证码',
      twofaNotConfigured: '未配置',
      twofaClickToCopy: '点击复制',
      copySuccess: '复制成功',
      copyFailed: '复制失败',
      noIPToCopy: '暂无IP可复制',
      codeCopied: '验证码已复制',
      codeCopyFailed: '复制失败，请重试',
      ipSource: 'IP 查询数据来源：',
      errorTip1: '1. 请检查电脑网络是否满足代理服务商的条件（比如：仅限非中国大陆地区使用）。',
      errorTip2: '2. 如果检查代理失败，请联系供应商确认代理问题。',
      errorTip3: '3. 如果以上方法都无法解决问题，请随时联系我们的客服进行咨询。'
    },
    en: {
      workbench: 'Workbench',
      windowInfo: 'Window Info',
      remark: 'Remark',
      group: 'Group',
      noGroup: 'No Group',
      fingerprintInfo: 'Fingerprint Info',
      osKernel: 'OS/Kernel',
      language: 'Language',
      accountInfo: 'Account Info',
      account: 'Account',
      twofa: '2FA Code',
      twofaNotConfigured: 'Not configured',
      twofaClickToCopy: 'Click to copy',
      copySuccess: 'Copied',
      copyFailed: 'Copy failed',
      noIPToCopy: 'No IP to copy',
      codeCopied: 'Code copied',
      codeCopyFailed: 'Copy failed, please retry',
      ipSource: 'IP data source: ',
      errorTip1:
        "1. Please check if your network meets the proxy provider's requirements (e.g. only available outside mainland China).",
      errorTip2: '2. If the proxy check fails, please contact your provider to confirm the issue.',
      errorTip3: '3. If none of the above works, feel free to contact our support team.'
    },
    ru: {
      workbench: 'Рабочий стол',
      windowInfo: 'Информация об окне',
      remark: 'Примечание',
      group: 'Группа',
      noGroup: 'Без группы',
      fingerprintInfo: 'Данные отпечатка',
      osKernel: 'ОС/Ядро',
      language: 'Язык',
      accountInfo: 'Данные аккаунта',
      account: 'Аккаунт',
      twofa: 'Код 2FA',
      twofaNotConfigured: 'Не настроено',
      twofaClickToCopy: 'Нажмите для копирования',
      copySuccess: 'Скопировано',
      copyFailed: 'Ошибка копирования',
      noIPToCopy: 'Нет IP для копирования',
      codeCopied: 'Код скопирован',
      codeCopyFailed: 'Ошибка копирования, повторите попытку',
      ipSource: 'Источник данных IP: ',
      errorTip1:
        '1. Проверьте, соответствует ли ваша сеть требованиям провайдера прокси (например, доступно только за пределами материкового Китая).',
      errorTip2:
        '2. Если проверка прокси не удалась, обратитесь к провайдеру для подтверждения проблемы.',
      errorTip3: '3. Если ни один из способов не помог, свяжитесь с нашей службой поддержки.'
    }
  }
function b1() {
  const u = new URLSearchParams(window.location.search).get('lang')
  return u === 'en' || u === 'ru' ? u : 'zh'
}
function M1() {
  const l = b1()
  return T1[l]
}
const um = {
  x: 'Twitter',
  'login.live': 'Outlook',
  discord: 'Discord',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  stripe: 'Stripe',
  instagram: 'Instagram',
  reddit: 'Reddit',
  quora: 'Quora',
  tumblr: 'Tumblr',
  whatsapp: 'WhatsApp',
  line: 'Line',
  zalo: 'Zalo',
  telegram: 'Telegram',
  netflix: 'Netflix',
  steam: 'Steam',
  shopify: 'Shopify',
  amazon: 'Amazon',
  alibaba: 'Alibaba',
  shopee: 'Shopee',
  gmail: 'Gmail',
  hotmail: 'Hotmail',
  yahoo: 'Yahoo',
  rambler: 'Rambler',
  paypal: 'PayPal',
  alipay: 'Alipay',
  temu: 'Temu',
  chatgpt: 'ChatGPT',
  midjourney: 'Midjourney'
}
function A1() {
  var Ee, Dt, B, Z, tt
  const l = M1(),
    [u, c] = w.useState(null),
    [o, s] = w.useState(null),
    [d, h] = w.useState(null),
    [p, y] = w.useState(null),
    [g, T] = w.useState(''),
    [_, R] = w.useState({}),
    [k, S] = w.useState(''),
    D = {
      x: 'twitter.com',
      'login.live': 'outlook.com',
      discord: 'discord.com',
      tiktok: 'tiktok.com',
      youtube: 'youtube.com',
      linkedin: 'linkedin.com',
      facebook: 'facebook.com',
      stripe: 'stripe.com',
      instagram: 'instagram.com',
      reddit: 'reddit.com',
      quora: 'quora.com',
      tumblr: 'tumblr.com',
      whatsapp: 'whatsapp.com',
      line: 'line.me',
      zalo: 'zalo.me',
      telegram: 'telegram.org',
      netflix: 'netflix.com',
      steam: 'steampowered.com',
      shopify: 'shopify.com',
      amazon: 'amazon.com',
      alibaba: 'alibaba.com',
      shopee: 'shopee.com',
      gmail: 'gmail.com',
      hotmail: 'hotmail.com',
      yahoo: 'yahoo.com',
      rambler: 'rambler.ru',
      paypal: 'paypal.com',
      alipay: 'alipay.com',
      temu: 'temu.com',
      chatgpt: 'openai.com',
      midjourney: 'midjourney.com'
    },
    N = ($) => {
      if (!$) return ''
      const v = $.toLowerCase()
      for (const U of Object.keys(um)) if (v.includes(U)) return U
      return ''
    },
    C = ($) => {
      if (!$) return ''
      const v = D[$]
      return v ? `https://www.google.com/s2/favicons?domain=${v}&sz=16` : ''
    },
    j = ($) => um[$] || $,
    q = ($) => {
      navigator.clipboard
        .writeText($)
        .then(() => {
          pt.success(l.codeCopied, {
            position: 'top-right',
            autoClose: 2e3,
            hideProgressBar: !1,
            closeOnClick: !0,
            pauseOnHover: !0,
            draggable: !0
          })
        })
        .catch((v) => {
          ;(console.error('复制失败:', v),
            pt.error(l.codeCopyFailed, { position: 'top-right', autoClose: 2e3 }))
        })
    },
    K = ($) => {
      var v, U, V, X, F, ct
      if (!$) return new Date().toISOString().slice(0, 19).replace('T', ' ')
      try {
        const wt = new Intl.DateTimeFormat('zh-CN', {
            timeZone: $,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: !1
          }).formatToParts(new Date()),
          Tt = (v = wt.find((ae) => ae.type === 'year')) == null ? void 0 : v.value,
          he = (U = wt.find((ae) => ae.type === 'month')) == null ? void 0 : U.value,
          da = (V = wt.find((ae) => ae.type === 'day')) == null ? void 0 : V.value,
          ue = (X = wt.find((ae) => ae.type === 'hour')) == null ? void 0 : X.value,
          La = (F = wt.find((ae) => ae.type === 'minute')) == null ? void 0 : F.value,
          Wn = (ct = wt.find((ae) => ae.type === 'second')) == null ? void 0 : ct.value
        return `${Tt}-${he}-${da} ${ue}:${La}:${Wn}`
      } catch (at) {
        return (
          console.error('时区转换失败:', at),
          new Date().toISOString().slice(0, 19).replace('T', ' ')
        )
      }
    }
  ;(w.useEffect(() => {
    o
      ? (document.title = `${l.workbench} - ${o.browserName} | ${o.userIndex}`)
      : (document.title = l.workbench)
  }, [o]),
    w.useEffect(() => {
      const $ = () => {
        const U = K(u == null ? void 0 : u.timezone)
        T(U)
      }
      $()
      const v = setInterval($, 1e3)
      return () => clearInterval(v)
    }, [u == null ? void 0 : u.timezone]))
  const Q = async ($, v) => {
    try {
      console.log(`正在获取2FA验证码，密钥: ${$}, 索引: ${v}`)
      const U = await ti.get(`/app/twofa/generate?2fa=${$}`)
      ;(console.log('2FA API响应:', U),
        U.success && U.data
          ? (console.log(`设置2FA验证码，索引 ${v}:`, U.data), R((V) => ({ ...V, [v]: U.data })))
          : console.warn('2FA API 响应格式不正确:', U))
    } catch (U) {
      console.error('获取2FA验证码失败:', U)
    }
  }
  ;(w.useEffect(() => {
    ;(console.log('账号信息:', o == null ? void 0 : o.accountInfo),
      console.log('当前 twofaCodes 状态:', _),
      o != null &&
        o.accountInfo &&
        o.accountInfo.length > 0 &&
        o.accountInfo.forEach(($, v) => {
          ;(console.log(`账号 ${v}:`, $),
            $.twofa
              ? (console.log(`账号 ${v} 有2FA密钥，开始获取验证码`), Q($.twofa, v))
              : console.log(`账号 ${v} 没有2FA密钥`))
        }))
  }, [o == null ? void 0 : o.accountInfo]),
    w.useEffect(() => {
      const $ = setInterval(() => {
        o != null &&
          o.accountInfo &&
          o.accountInfo.length > 0 &&
          R((v) => {
            const U = { ...v }
            return (
              o.accountInfo.forEach((V, X) => {
                if (V.twofa) {
                  const F = v[X]
                  !F || F.timeRemaining <= 1
                    ? Q(V.twofa, X)
                    : (U[X] = { ...v[X], timeRemaining: v[X].timeRemaining - 1 })
                }
              }),
              U
            )
          })
      }, 1e3)
      return () => clearInterval($)
    }, [o == null ? void 0 : o.accountInfo]))
  const ut = async ($, v = 3, U = 1e3) => {
    let V = 0
    for (; V < v; )
      try {
        const X = await ti.post('/app/proxy/detection', { envId: $ })
        if (X.success === !1) {
          ;(y(X.message || '代理失败'), c(null))
          return
        }
        ;(c(X.data), y(null))
        return
      } catch (X) {
        ;(V++,
          console.error(`获取代理数据失败（第 ${V} 次）:`, X),
          V >= v
            ? y((X == null ? void 0 : X.message) || '代理失败')
            : await new Promise((F) => setTimeout(F, U)))
      }
  }
  ;(w.useEffect(() => {
    const v = new URLSearchParams(window.location.search).get('envId')
    h(v)
  }, []),
    w.useEffect(() => {
      d && (P(d), ut(d))
    }, [d]))
  const P = async ($, v = 3, U = 1e3) => {
    var X, F, ct, at, wt, Tt, he, da
    let V = 0
    for (; V < v; )
      try {
        const ue = await ti.post('/app/env/info', { envId: $ })
        ;(s(ue.data),
          (F = (X = ue.data) == null ? void 0 : X.proxy) != null &&
          F.ipChecker.includes('ipinfo.io')
            ? S('ipinfo')
            : (at = (ct = ue.data) == null ? void 0 : ct.proxy) != null &&
                at.ipChecker.includes('ip234.in')
              ? S('ip234')
              : (Tt = (wt = ue.data) == null ? void 0 : wt.proxy) != null &&
                  Tt.ipChecker.includes('iprust.io')
                ? S('iprust')
                : (da = (he = ue.data) == null ? void 0 : he.proxy) != null &&
                  da.ipChecker.includes('ip-api.com') &&
                  S('ip-api'))
        return
      } catch (ue) {
        ;(V++,
          console.error(`获取环境信息失败（第 ${V} 次）:`, ue),
          V < v && (await new Promise((La) => setTimeout(La, U))))
      }
    console.error('获取环境信息失败：已重试多次')
  }
  let I = '/icon/flags/country.svg'
  const { country_short: ot, country_code: Gt, country: Ct, countryCode: Rt } = u || {}
  ot != null
    ? (I = Gu[u == null ? void 0 : u.country_short.toUpperCase()] || '/icon/flags/country.svg')
    : Gt != null
      ? (I = Gu[u == null ? void 0 : u.country_code.toUpperCase()] || '/icon/flags/country.svg')
      : Rt != null
        ? (I = Gu[u == null ? void 0 : u.countryCode.toUpperCase()] || '/icon/flags/country.svg')
        : Ct != null &&
          (I = Gu[u == null ? void 0 : u.country.toUpperCase()] || '/icon/flags/country.svg')
  const ie = v1[u == null ? void 0 : u.timezone]
  return J.jsxs('div', {
    className: 'app-container',
    children: [
      J.jsx(Yv, {}),
      J.jsxs('div', {
        className: 'content-wrapper',
        children: [
          J.jsxs('div', {
            className: 'header-container',
            children: [
              J.jsx('div', {
                className: 'badge',
                children: (o == null ? void 0 : o.browserName) || '-'
              }),
              J.jsxs('div', {
                className: 'time-info',
                children: [
                  J.jsxs('div', {
                    children: [
                      (u == null ? void 0 : u.timezone) || '--',
                      '（',
                      ie || 'GMT+02:00',
                      '）'
                    ]
                  }),
                  J.jsx('div', { className: 'current-time', children: g })
                ]
              })
            ]
          }),
          J.jsx('div', {
            className: 'ip-card',
            children: J.jsxs('div', {
              className: 'ip-content',
              children: [
                J.jsxs('div', {
                  className: `ip-info${p ? ' has-error' : ''}`,
                  children: [
                    p
                      ? J.jsxs('div', {
                          className: 'error-tips',
                          children: [
                            J.jsx('p', { children: l.errorTip1 }),
                            J.jsx('p', { children: l.errorTip2 }),
                            J.jsx('p', { children: l.errorTip3 })
                          ]
                        })
                      : J.jsx('img', { src: I, alt: '', className: 'country-icon' }),
                    J.jsxs('div', {
                      className: 'ip-details',
                      children: [
                        !p &&
                          J.jsx('div', {
                            className: 'timezone',
                            children: (u == null ? void 0 : u.timezone) || '--'
                          }),
                        J.jsxs('div', {
                          className: 'ip-address',
                          children: [
                            'IP:',
                            ' ',
                            (u != null && u.ip) || (u != null && u.query)
                              ? (u == null ? void 0 : u.ip) || (u == null ? void 0 : u.query)
                              : p || '--'
                          ]
                        })
                      ]
                    })
                  ]
                }),
                J.jsx('div', {
                  className: 'copy-button',
                  onClick: () => {
                    const $ = (u == null ? void 0 : u.ip) || (u == null ? void 0 : u.query)
                    $
                      ? navigator.clipboard
                          .writeText($)
                          .then(() => {
                            pt.success(l.copySuccess, { position: 'top-right', autoClose: 2e3 })
                          })
                          .catch((v) => {
                            ;(console.error('复制失败:', v),
                              pt.error(l.copyFailed, { position: 'top-right', autoClose: 2e3 }))
                          })
                      : pt.warning(l.noIPToCopy, { position: 'top-right', autoClose: 2e3 })
                  },
                  children: J.jsx('img', {
                    src: './icon/Copy.svg',
                    className: 'copy-icon',
                    alt: l.copySuccess
                  })
                })
              ]
            })
          }),
          J.jsx('div', {
            className: 'info-card',
            children: J.jsxs('div', {
              className: 'info-content',
              children: [
                J.jsxs('div', {
                  className: 'window-info',
                  children: [
                    J.jsx('div', { className: 'section-title', children: l.windowInfo }),
                    J.jsxs('div', {
                      className: 'info-details',
                      children: [
                        J.jsxs('div', {
                          className: 'info-item remark-item',
                          children: [
                            J.jsxs('span', { className: 'label', children: [l.remark, ':'] }),
                            J.jsx('span', {
                              className: 'value remark-value',
                              children: (o == null ? void 0 : o.remark) || '-'
                            })
                          ]
                        }),
                        J.jsxs('div', {
                          className: 'info-item',
                          children: [
                            J.jsxs('span', { children: [l.group, ':'] }),
                            J.jsx('span', {
                              children:
                                ((Ee = o == null ? void 0 : o.groupInfo) == null
                                  ? void 0
                                  : Ee.name) || l.noGroup
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                J.jsxs('div', {
                  className: 'fingerprint-info',
                  children: [
                    J.jsx('div', { className: 'section-title', children: l.fingerprintInfo }),
                    J.jsxs('div', {
                      className: 'info-details',
                      children: [
                        J.jsxs('div', {
                          className: 'info-item',
                          children: [
                            J.jsxs('span', { className: 'label', children: [l.osKernel, ':'] }),
                            J.jsxs('span', {
                              className: 'value',
                              children: [
                                ((Dt = o == null ? void 0 : o.fingerprint) == null
                                  ? void 0
                                  : Dt.os) || '-',
                                '/',
                                ((B = o == null ? void 0 : o.fingerprint) == null
                                  ? void 0
                                  : B.kernel) || '-'
                              ]
                            })
                          ]
                        }),
                        J.jsxs('div', {
                          className: 'info-item',
                          children: [
                            J.jsxs('span', { className: 'label', children: [l.language, ':'] }),
                            J.jsx('span', {
                              className: 'value',
                              children:
                                ((Z = o == null ? void 0 : o.fingerprint) == null
                                  ? void 0
                                  : Z.language) || '-'
                            })
                          ]
                        }),
                        J.jsxs('div', {
                          className: 'info-item user-agent',
                          children: [
                            J.jsx('span', { className: 'label', children: 'User Agent:' }),
                            J.jsx('span', {
                              className: 'value',
                              children:
                                ((tt = o == null ? void 0 : o.fingerprint) == null
                                  ? void 0
                                  : tt.userAgent) || '-'
                            })
                          ]
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          }),
          (o == null ? void 0 : o.accountInfo) &&
            o.accountInfo.length > 0 &&
            J.jsxs('div', {
              className: 'info-card account-card',
              children: [
                J.jsx('div', { className: 'section-title', children: l.accountInfo }),
                J.jsx('div', {
                  className: 'account-list',
                  children: o.accountInfo.map(($, v) => {
                    var F, ct
                    const U = N($.url),
                      V = j(U),
                      X = C(U)
                    return J.jsxs(
                      'div',
                      {
                        className: 'account-item',
                        children: [
                          J.jsxs('div', {
                            className: 'account-header',
                            children: [
                              X &&
                                J.jsx('img', {
                                  src: X,
                                  alt: V,
                                  className: 'platform-logo',
                                  onError: (at) => {
                                    at.currentTarget.style.display = 'none'
                                  }
                                }),
                              J.jsx('a', {
                                href: $.url,
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                className: 'platform-link',
                                children: V || $.platform || '-'
                              })
                            ]
                          }),
                          J.jsxs('div', {
                            className: 'account-details',
                            children: [
                              J.jsxs('div', {
                                className: 'info-item',
                                children: [
                                  J.jsxs('span', {
                                    className: 'label',
                                    children: [l.account, ':']
                                  }),
                                  J.jsx('span', { className: 'value', children: $.account || '-' })
                                ]
                              }),
                              $.twofa
                                ? J.jsxs('div', {
                                    className: 'info-item twofa-item',
                                    children: [
                                      J.jsxs('span', {
                                        className: 'label',
                                        children: [l.twofa, ':']
                                      }),
                                      J.jsxs('div', {
                                        className: 'twofa-code-wrapper',
                                        children: [
                                          J.jsx('span', {
                                            className: 'twofa-code',
                                            onClick: () => {
                                              var at
                                              return (
                                                ((at = _[v]) == null ? void 0 : at.code) &&
                                                q(_[v].code)
                                              )
                                            },
                                            title: l.twofaClickToCopy,
                                            children:
                                              ((F = _[v]) == null ? void 0 : F.code) || '------'
                                          }),
                                          ((ct = _[v]) == null ? void 0 : ct.timeRemaining) &&
                                            J.jsxs('span', {
                                              className: 'twofa-timer',
                                              children: [_[v].timeRemaining, 's']
                                            })
                                        ]
                                      })
                                    ]
                                  })
                                : J.jsxs('div', {
                                    className: 'info-item',
                                    children: [
                                      J.jsx('span', { className: 'label', children: '2FA:' }),
                                      J.jsx('span', {
                                        className: 'value',
                                        children: l.twofaNotConfigured
                                      })
                                    ]
                                  })
                            ]
                          })
                        ]
                      },
                      v
                    )
                  })
                })
              ]
            }),
          J.jsxs('div', {
            className: 'footer-container',
            children: [
              J.jsxs('div', {
                className: 'footer-item',
                children: [
                  J.jsx('span', { children: l.ipSource }),
                  J.jsx('span', { className: 'source', children: k })
                ]
              }),
              J.jsx('div', { className: 'footer-item', children: 'version 5.5' })
            ]
          })
        ]
      })
    ]
  })
}
const nh = document.getElementById('root')
if (!nh) throw new Error('Failed to find the root element')
const S1 = By.createRoot(nh),
  rm = () => {
    S1.render(J.jsx(w.StrictMode, { children: J.jsx(Wp, { children: J.jsx(A1, {}) }) }))
  }
window.requestIdleCallback ? window.requestIdleCallback(rm) : setTimeout(rm, 50)
