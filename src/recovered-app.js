(function() {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) a(s);
  new MutationObserver(s => {
    for (const f of s)
      if (f.type === "childList")
        for (const h of f.addedNodes) h.tagName === "LINK" && h.rel === "modulepreload" && a(h)
  }).observe(document, {
    childList: !0,
    subtree: !0
  });

  function u(s) {
    const f = {};
    return s.integrity && (f.integrity = s.integrity), s.referrerPolicy && (f.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? f.credentials = "include" : s.crossOrigin === "anonymous" ? f.credentials = "omit" : f.credentials = "same-origin", f
  }

  function a(s) {
    if (s.ep) return;
    s.ep = !0;
    const f = u(s);
    fetch(s.href, f)
  }
})();
var wd = {
    exports: {}
  },
  Ss = {};
var rp;

function rb() {
  if (rp) return Ss;
  rp = 1;
  var o = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");

  function u(a, s, f) {
    var h = null;
    if (f !== void 0 && (h = "" + f), s.key !== void 0 && (h = "" + s.key), "key" in s) {
      f = {};
      for (var d in s) d !== "key" && (f[d] = s[d])
    } else f = s;
    return s = f.ref, {
      $$typeof: o,
      type: a,
      key: h,
      ref: s !== void 0 ? s : null,
      props: f
    }
  }
  return Ss.Fragment = i, Ss.jsx = u, Ss.jsxs = u, Ss
}
var sp;

function sb() {
  return sp || (sp = 1, wd.exports = rb()), wd.exports
}
var R = sb(),
  Ud = {
    exports: {}
  },
  Tt = {};
var cp;

function cb() {
  if (cp) return Tt;
  cp = 1;
  var o = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    u = Symbol.for("react.fragment"),
    a = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    f = Symbol.for("react.consumer"),
    h = Symbol.for("react.context"),
    d = Symbol.for("react.forward_ref"),
    g = Symbol.for("react.suspense"),
    v = Symbol.for("react.memo"),
    _ = Symbol.for("react.lazy"),
    y = Symbol.for("react.activity"),
    S = Symbol.for("react.view_transition"),
    T = Symbol.iterator;

  function x(O) {
    return O === null || typeof O != "object" ? null : (O = T && O[T] || O["@@iterator"], typeof O == "function" ? O : null)
  }
  var b = {
      isMounted: function() {
        return !1
      },
      enqueueForceUpdate: function() {},
      enqueueReplaceState: function() {},
      enqueueSetState: function() {}
    },
    N = Object.assign,
    q = {};

  function j(O, K, it) {
    this.props = O, this.context = K, this.refs = q, this.updater = it || b
  }
  j.prototype.isReactComponent = {}, j.prototype.setState = function(O, K) {
    if (typeof O != "object" && typeof O != "function" && O != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, O, K, "setState")
  }, j.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate")
  };

  function Q() {}
  Q.prototype = j.prototype;

  function L(O, K, it) {
    this.props = O, this.context = K, this.refs = q, this.updater = it || b
  }
  var X = L.prototype = new Q;
  X.constructor = L, N(X, j.prototype), X.isPureReactComponent = !0;
  var W = Array.isArray;

  function U() {}
  var Z = {
      H: null,
      A: null,
      T: null,
      S: null
    },
    F = Object.prototype.hasOwnProperty;

  function J(O, K, it) {
    var lt = it.ref;
    return {
      $$typeof: o,
      type: O,
      key: K,
      ref: lt !== void 0 ? lt : null,
      props: it
    }
  }

  function dt(O, K) {
    return J(O.type, K, O.props)
  }

  function $(O) {
    return typeof O == "object" && O !== null && O.$$typeof === o
  }

  function xt(O) {
    var K = {
      "=": "=0",
      ":": "=2"
    };
    return "$" + O.replace(/[=:]/g, function(it) {
      return K[it]
    })
  }
  var _t = /\/+/g;

  function mt(O, K) {
    return typeof O == "object" && O !== null && O.key != null ? xt("" + O.key) : K.toString(36)
  }

  function k(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(U, U) : (O.status = "pending", O.then(function(K) {
            O.status === "pending" && (O.status = "fulfilled", O.value = K)
          }, function(K) {
            O.status === "pending" && (O.status = "rejected", O.reason = K)
          })), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason
        }
    }
    throw O
  }

  function I(O, K, it, lt, pt) {
    var yt = typeof O;
    (yt === "undefined" || yt === "boolean") && (O = null);
    var Nt = !1;
    if (O === null) Nt = !0;
    else switch (yt) {
      case "bigint":
      case "string":
      case "number":
        Nt = !0;
        break;
      case "object":
        switch (O.$$typeof) {
          case o:
          case i:
            Nt = !0;
            break;
          case _:
            return Nt = O._init, I(Nt(O._payload), K, it, lt, pt)
        }
    }
    if (Nt) return pt = pt(O), Nt = lt === "" ? "." + mt(O, 0) : lt, W(pt) ? (it = "", Nt != null && (it = Nt.replace(_t, "$&/") + "/"), I(pt, K, it, "", function(Ot) {
      return Ot
    })) : pt != null && ($(pt) && (pt = dt(pt, it + (pt.key == null || O && O.key === pt.key ? "" : ("" + pt.key).replace(_t, "$&/") + "/") + Nt)), K.push(pt)), 1;
    Nt = 0;
    var nt = lt === "" ? "." : lt + ":";
    if (W(O))
      for (var ct = 0; ct < O.length; ct++) lt = O[ct], yt = nt + mt(lt, ct), Nt += I(lt, K, it, yt, pt);
    else if (ct = x(O), typeof ct == "function")
      for (O = ct.call(O), ct = 0; !(lt = O.next()).done;) lt = lt.value, yt = nt + mt(lt, ct++), Nt += I(lt, K, it, yt, pt);
    else if (yt === "object") {
      if (typeof O.then == "function") return I(k(O), K, it, lt, pt);
      throw K = String(O), Error("Objects are not valid as a React child (found: " + (K === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : K) + "). If you meant to render a collection of children, use an array instead.")
    }
    return Nt
  }

  function tt(O, K, it) {
    if (O == null) return O;
    var lt = [],
      pt = 0;
    return I(O, lt, "", "", function(yt) {
      return K.call(it, yt, pt++)
    }), lt
  }

  function ot(O) {
    if (O._status === -1) {
      var K = O._result,
        it = K();
      it.then(function(lt) {
        (O._status === 0 || O._status === -1) && (O._status = 1, O._result = lt, it.status === void 0 && (it.status = "fulfilled", it.value = lt))
      }, function(lt) {
        (O._status === 0 || O._status === -1) && (O._status = 2, O._result = lt, it.status === void 0 && (it.status = "rejected", it.reason = lt))
      }), O._status === -1 && (O._status = 0, O._result = it)
    }
    if (O._status === 1) return O._result.default;
    throw O._result
  }
  var A = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var K = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(K)) return
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return
    }
    console.error(O)
  };

  function Bt(O) {
    var K = Z.T,
      it = {};
    it.types = K !== null ? K.types : null, Z.T = it;
    try {
      var lt = O(),
        pt = Z.S;
      pt !== null && pt(it, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(U, A)
    } catch (yt) {
      A(yt)
    } finally {
      K !== null && it.types !== null && (K.types = it.types), Z.T = K
    }
  }

  function fe(O) {
    var K = Z.T;
    if (K !== null) {
      var it = K.types;
      it === null ? K.types = [O] : it.indexOf(O) === -1 && it.push(O)
    } else Bt(fe.bind(null, O))
  }
  var Ze = {
    map: tt,
    forEach: function(O, K, it) {
      tt(O, function() {
        K.apply(this, arguments)
      }, it)
    },
    count: function(O) {
      var K = 0;
      return tt(O, function() {
        K++
      }), K
    },
    toArray: function(O) {
      return tt(O, function(K) {
        return K
      }) || []
    },
    only: function(O) {
      if (!$(O)) throw Error("React.Children.only expected to receive a single React element child.");
      return O
    }
  };
  return Tt.Activity = y, Tt.Children = Ze, Tt.Component = j, Tt.Fragment = u, Tt.Profiler = s, Tt.PureComponent = L, Tt.StrictMode = a, Tt.Suspense = g, Tt.ViewTransition = S, Tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Z, Tt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return Z.H.useMemoCache(O)
    }
  }, Tt.addTransitionType = fe, Tt.cache = function(O) {
    return function() {
      return O.apply(null, arguments)
    }
  }, Tt.cacheSignal = function() {
    return null
  }, Tt.cloneElement = function(O, K, it) {
    if (O == null) throw Error("The argument must be a React element, but you passed " + O + ".");
    var lt = N({}, O.props),
      pt = O.key;
    if (K != null)
      for (yt in K.key !== void 0 && (pt = "" + K.key), K) !F.call(K, yt) || yt === "key" || yt === "__self" || yt === "__source" || yt === "ref" && K.ref === void 0 || (lt[yt] = K[yt]);
    var yt = arguments.length - 2;
    if (yt === 1) lt.children = it;
    else if (1 < yt) {
      for (var Nt = Array(yt), nt = 0; nt < yt; nt++) Nt[nt] = arguments[nt + 2];
      lt.children = Nt
    }
    return J(O.type, pt, lt)
  }, Tt.createContext = function(O) {
    return O = {
      $$typeof: h,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: f,
      _context: O
    }, O
  }, Tt.createElement = function(O, K, it) {
    var lt, pt = {},
      yt = null;
    if (K != null)
      for (lt in K.key !== void 0 && (yt = "" + K.key), K) F.call(K, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (pt[lt] = K[lt]);
    var Nt = arguments.length - 2;
    if (Nt === 1) pt.children = it;
    else if (1 < Nt) {
      for (var nt = Array(Nt), ct = 0; ct < Nt; ct++) nt[ct] = arguments[ct + 2];
      pt.children = nt
    }
    if (O && O.defaultProps)
      for (lt in Nt = O.defaultProps, Nt) pt[lt] === void 0 && (pt[lt] = Nt[lt]);
    return J(O, yt, pt)
  }, Tt.createRef = function() {
    return {
      current: null
    }
  }, Tt.forwardRef = function(O) {
    return {
      $$typeof: d,
      render: O
    }
  }, Tt.isValidElement = $, Tt.lazy = function(O) {
    return {
      $$typeof: _,
      _payload: {
        _status: -1,
        _result: O
      },
      _init: ot
    }
  }, Tt.memo = function(O, K) {
    return {
      $$typeof: v,
      type: O,
      compare: K === void 0 ? null : K
    }
  }, Tt.startTransition = Bt, Tt.unstable_useCacheRefresh = function() {
    return Z.H.useCacheRefresh()
  }, Tt.use = function(O) {
    return Z.H.use(O)
  }, Tt.useActionState = function(O, K, it) {
    return Z.H.useActionState(O, K, it)
  }, Tt.useCallback = function(O, K) {
    return Z.H.useCallback(O, K)
  }, Tt.useContext = function(O) {
    return Z.H.useContext(O)
  }, Tt.useDebugValue = function() {}, Tt.useDeferredValue = function(O, K) {
    return Z.H.useDeferredValue(O, K)
  }, Tt.useEffect = function(O, K) {
    return Z.H.useEffect(O, K)
  }, Tt.useEffectEvent = function(O) {
    return Z.H.useEffectEvent(O)
  }, Tt.useId = function() {
    return Z.H.useId()
  }, Tt.useImperativeHandle = function(O, K, it) {
    return Z.H.useImperativeHandle(O, K, it)
  }, Tt.useInsertionEffect = function(O, K) {
    return Z.H.useInsertionEffect(O, K)
  }, Tt.useLayoutEffect = function(O, K) {
    return Z.H.useLayoutEffect(O, K)
  }, Tt.useMemo = function(O, K) {
    return Z.H.useMemo(O, K)
  }, Tt.useOptimistic = function(O, K) {
    return Z.H.useOptimistic(O, K)
  }, Tt.useReducer = function(O, K, it) {
    return Z.H.useReducer(O, K, it)
  }, Tt.useRef = function(O) {
    return Z.H.useRef(O)
  }, Tt.useState = function(O) {
    return Z.H.useState(O)
  }, Tt.useSyncExternalStore = function(O, K, it) {
    return Z.H.useSyncExternalStore(O, K, it)
  }, Tt.useTransition = function() {
    return Z.H.useTransition()
  }, Tt.version = "19.3.0", Tt
}
var fp;

function E0() {
  return fp || (fp = 1, Ud.exports = cb()), Ud.exports
}
var Sn = E0(),
  Hd = {
    exports: {}
  },
  Ts = {},
  Yd = {
    exports: {}
  },
  Bd = {};
var op;

function fb() {
  return op || (op = 1, (function(o) {
    function i(k, I) {
      var tt = k.length;
      k.push(I);
      t: for (; 0 < tt;) {
        var ot = tt - 1 >>> 1,
          A = k[ot];
        if (0 < s(A, I)) k[ot] = I, k[tt] = A, tt = ot;
        else break t
      }
    }

    function u(k) {
      return k.length === 0 ? null : k[0]
    }

    function a(k) {
      if (k.length === 0) return null;
      var I = k[0],
        tt = k.pop();
      if (tt !== I) {
        k[0] = tt;
        t: for (var ot = 0, A = k.length, Bt = A >>> 1; ot < Bt;) {
          var fe = 2 * (ot + 1) - 1,
            Ze = k[fe],
            O = fe + 1,
            K = k[O];
          if (0 > s(Ze, tt)) O < A && 0 > s(K, Ze) ? (k[ot] = K, k[O] = tt, ot = O) : (k[ot] = Ze, k[fe] = tt, ot = fe);
          else if (O < A && 0 > s(K, tt)) k[ot] = K, k[O] = tt, ot = O;
          else break t
        }
      }
      return I
    }

    function s(k, I) {
      var tt = k.sortIndex - I.sortIndex;
      return tt !== 0 ? tt : k.id - I.id
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      o.unstable_now = function() {
        return f.now()
      }
    } else {
      var h = Date,
        d = h.now();
      o.unstable_now = function() {
        return h.now() - d
      }
    }
    var g = [],
      v = [],
      _ = 1,
      y = null,
      S = 3,
      T = !1,
      x = !1,
      b = !1,
      N = !1,
      q = typeof setTimeout == "function" ? setTimeout : null,
      j = typeof clearTimeout == "function" ? clearTimeout : null,
      Q = typeof setImmediate < "u" ? setImmediate : null;

    function L(k) {
      for (var I = u(v); I !== null;) {
        if (I.callback === null) a(v);
        else if (I.startTime <= k) a(v), I.sortIndex = I.expirationTime, i(g, I);
        else break;
        I = u(v)
      }
    }

    function X(k) {
      if (b = !1, L(k), !x)
        if (u(g) !== null) x = !0, W || (W = !0, $());
        else {
          var I = u(v);
          I !== null && mt(X, I.startTime - k)
        }
    }
    var W = !1,
      U = -1,
      Z = 5,
      F = -1;

    function J() {
      return N ? !0 : !(o.unstable_now() - F < Z)
    }

    function dt() {
      if (N = !1, W) {
        var k = o.unstable_now();
        F = k;
        var I = !0;
        try {
          t: {
            x = !1,
            b && (b = !1, j(U), U = -1),
            T = !0;
            var tt = S;
            try {
              e: {
                for (L(k), y = u(g); y !== null && !(y.expirationTime > k && J());) {
                  var ot = y.callback;
                  if (typeof ot == "function") {
                    y.callback = null, S = y.priorityLevel;
                    var A = ot(y.expirationTime <= k);
                    if (k = o.unstable_now(), typeof A == "function") {
                      y.callback = A, L(k), I = !0;
                      break e
                    }
                    y === u(g) && a(g), L(k)
                  } else a(g);
                  y = u(g)
                }
                if (y !== null) I = !0;
                else {
                  var Bt = u(v);
                  Bt !== null && mt(X, Bt.startTime - k), I = !1
                }
              }
              break t
            }
            finally {
              y = null, S = tt, T = !1
            }
            I = void 0
          }
        }
        finally {
          I ? $() : W = !1
        }
      }
    }
    var $;
    if (typeof Q == "function") $ = function() {
      Q(dt)
    };
    else if (typeof MessageChannel < "u") {
      var xt = new MessageChannel,
        _t = xt.port2;
      xt.port1.onmessage = dt, $ = function() {
        _t.postMessage(null)
      }
    } else $ = function() {
      q(dt, 0)
    };

    function mt(k, I) {
      U = q(function() {
        k(o.unstable_now())
      }, I)
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(k) {
      k.callback = null
    }, o.unstable_forceFrameRate = function(k) {
      0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Z = 0 < k ? Math.floor(1e3 / k) : 5
    }, o.unstable_getCurrentPriorityLevel = function() {
      return S
    }, o.unstable_next = function(k) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = S
      }
      var tt = S;
      S = I;
      try {
        return k()
      } finally {
        S = tt
      }
    }, o.unstable_requestPaint = function() {
      N = !0
    }, o.unstable_runWithPriority = function(k, I) {
      switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          k = 3
      }
      var tt = S;
      S = k;
      try {
        return I()
      } finally {
        S = tt
      }
    }, o.unstable_scheduleCallback = function(k, I, tt) {
      var ot = o.unstable_now();
      switch (typeof tt == "object" && tt !== null ? (tt = tt.delay, tt = typeof tt == "number" && 0 < tt ? ot + tt : ot) : tt = ot, k) {
        case 1:
          var A = -1;
          break;
        case 2:
          A = 250;
          break;
        case 5:
          A = 1073741823;
          break;
        case 4:
          A = 1e4;
          break;
        default:
          A = 5e3
      }
      return A = tt + A, k = {
        id: _++,
        callback: I,
        priorityLevel: k,
        startTime: tt,
        expirationTime: A,
        sortIndex: -1
      }, tt > ot ? (k.sortIndex = tt, i(v, k), u(g) === null && k === u(v) && (b ? (j(U), U = -1) : b = !0, mt(X, tt - ot))) : (k.sortIndex = A, i(g, k), x || T || (x = !0, W || (W = !0, $()))), k
    }, o.unstable_shouldYield = J, o.unstable_wrapCallback = function(k) {
      var I = S;
      return function() {
        var tt = S;
        S = I;
        try {
          return k.apply(this, arguments)
        } finally {
          S = tt
        }
      }
    }
  })(Bd)), Bd
}
var hp;

function ob() {
  return hp || (hp = 1, Yd.exports = fb()), Yd.exports
}
var jd = {
    exports: {}
  },
  ol = {};
var dp;

function hb() {
  if (dp) return ol;
  dp = 1;
  var o = E0();

  function i(_) {
    var y = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++) y += "&args[]=" + encodeURIComponent(arguments[S])
    }
    return "Minified React error #" + _ + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  }

  function u() {}
  var a = {
      d: {
        f: u,
        r: function() {
          throw Error(i(522))
        },
        D: u,
        C: u,
        L: u,
        m: u,
        X: u,
        S: u,
        M: u
      },
      p: 0,
      findDOMNode: null
    },
    s = Symbol.for("react.portal"),
    f = Symbol.for("react.recoverable"),
    h = Symbol.for("react.optimistic_key");

  function d(_, y, S) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: T == null ? null : T === h ? h : "" + T,
      children: _,
      containerInfo: y,
      implementation: S
    }
  }
  var g = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

  function v(_, y) {
    if (_ === "font") return "";
    if (typeof y == "string") return y === "use-credentials" ? y : ""
  }
  return ol.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, ol.browser = function(_) {
    return {
      $$typeof: f,
      _reason: _
    }
  }, ol.createPortal = function(_, y) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11) throw Error(i(299));
    return d(_, y, null, S)
  }, ol.flushSync = function(_) {
    var y = g.T,
      S = a.p;
    try {
      if (g.T = null, a.p = 2, _) return _()
    } finally {
      g.T = y, a.p = S, a.d.f()
    }
  }, ol.preconnect = function(_, y) {
    typeof _ == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, a.d.C(_, y))
  }, ol.prefetchDNS = function(_) {
    typeof _ == "string" && a.d.D(_)
  }, ol.preinit = function(_, y) {
    if (typeof _ == "string" && y && typeof y.as == "string") {
      var S = y.as,
        T = v(S, y.crossOrigin),
        x = typeof y.integrity == "string" ? y.integrity : void 0,
        b = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      S === "style" ? a.d.S(_, typeof y.precedence == "string" ? y.precedence : void 0, {
        crossOrigin: T,
        integrity: x,
        fetchPriority: b
      }) : S === "script" && a.d.X(_, {
        crossOrigin: T,
        integrity: x,
        fetchPriority: b,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      })
    }
  }, ol.preinitModule = function(_, y) {
    if (typeof _ == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var S = v(y.as, y.crossOrigin);
          a.d.M(_, {
            crossOrigin: S,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          })
        }
      } else y == null && a.d.M(_)
  }, ol.preload = function(_, y) {
    if (typeof _ == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var S = y.as,
        T = v(S, y.crossOrigin);
      a.d.L(_, S, {
        crossOrigin: T,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      })
    }
  }, ol.preloadModule = function(_, y) {
    if (typeof _ == "string")
      if (y) {
        var S = v(y.as, y.crossOrigin);
        a.d.m(_, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: S,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        })
      } else a.d.m(_)
  }, ol.requestFormReset = function(_) {
    a.d.r(_)
  }, ol.unstable_batchedUpdates = function(_, y) {
    return _(y)
  }, ol.useFormState = function(_, y, S) {
    return g.H.useFormState(_, y, S)
  }, ol.useFormStatus = function() {
    return g.H.useHostTransitionStatus()
  }, ol.version = "19.3.0", ol
}
var mp;

function db() {
  if (mp) return jd.exports;
  mp = 1;

  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)
    } catch (i) {
      console.error(i)
    }
  }
  return o(), jd.exports = hb(), jd.exports
}
var gp;

function mb() {
  if (gp) return Ts;
  gp = 1;
  var o = ob(),
    i = E0(),
    u = db();

  function a(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++) e += "&args[]=" + encodeURIComponent(arguments[l])
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  }

  function s(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
  }

  function f(t) {
    for (var e = t, l = e; l && !l.alternate;) e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return;) e = e.return;
    return e.tag === 3 ? t : null
  }

  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
    }
    return null
  }

  function d(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
    }
    return null
  }

  function g(t) {
    if (f(t) !== t) throw Error(a(188))
  }

  function v(t) {
    var e = t.alternate;
    if (!e) {
      if (e = f(t), e === null) throw Error(a(188));
      return e !== t ? null : t
    }
    for (var l = t, n = e;;) {
      var r = l.return;
      if (r === null) break;
      var c = r.alternate;
      if (c === null) {
        if (n = r.return, n !== null) {
          l = n;
          continue
        }
        break
      }
      if (r.child === c.child) {
        for (c = r.child; c;) {
          if (c === l) return g(r), t;
          if (c === n) return g(r), e;
          c = c.sibling
        }
        throw Error(a(188))
      }
      if (l.return !== n.return) l = r, n = c;
      else {
        for (var m = !1, p = r.child; p;) {
          if (p === l) {
            m = !0, l = r, n = c;
            break
          }
          if (p === n) {
            m = !0, n = r, l = c;
            break
          }
          p = p.sibling
        }
        if (!m) {
          for (p = c.child; p;) {
            if (p === l) {
              m = !0, l = c, n = r;
              break
            }
            if (p === n) {
              m = !0, n = c, l = r;
              break
            }
            p = p.sibling
          }
          if (!m) throw Error(a(189))
        }
      }
      if (l.alternate !== n) throw Error(a(190))
    }
    if (l.tag !== 3) throw Error(a(188));
    return l.stateNode.current === l ? t : e
  }

  function _(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (e = _(t), e !== null) return e;
      t = t.sibling
    }
    return null
  }

  function y(t, e, l, n, r, c) {
    for (; t !== null;) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, r, c) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && y(t.child, e, l, n, r, c)) return !0;
      t = t.sibling
    }
    return !1
  }

  function S(t) {
    for (t = t.return; t !== null;) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return
    }
    return null
  }

  function T(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));) t = t.return;
    return e
  }

  function x(t) {
    var e = [null, null],
      l = S(t);
    return l === null || b(e, t, l.child, {
      foundSelf: !1
    }), e
  }

  function b(t, e, l, n) {
    for (; l !== null;) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l
      } else if ((l.tag !== 22 || l.memoizedState === null) && b(t, e, l.child, n)) return !0;
      l = l.sibling
    }
    return !1
  }

  function N(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(a(559))
    }
  }
  var q = null,
    j = null;

  function Q(t, e, l) {
    return t === l ? !0 : t === e ? (q = t, !0) : !1
  }

  function L(t, e, l) {
    return t === l ? (j = t, !1) : t === e ? (j !== null && (q = t), !0) : !1
  }

  function X(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return; while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null
  }

  function W(t, e, l) {
    for (var n = 0, r = t; r; r = l(r)) n++;
    r = 0;
    for (var c = e; c; c = l(c)) r++;
    for (; 0 < n - r;) t = l(t), n--;
    for (; 0 < r - n;) e = l(e), r--;
    for (; n--;) {
      if (t === e || e !== null && t === e.alternate) return t;
      t = l(t), e = l(e)
    }
    return null
  }
  var U = Object.assign,
    Z = Symbol.for("react.element"),
    F = Symbol.for("react.transitional.element"),
    J = Symbol.for("react.portal"),
    dt = Symbol.for("react.fragment"),
    $ = Symbol.for("react.strict_mode"),
    xt = Symbol.for("react.profiler"),
    _t = Symbol.for("react.consumer"),
    mt = Symbol.for("react.context"),
    k = Symbol.for("react.forward_ref"),
    I = Symbol.for("react.suspense"),
    tt = Symbol.for("react.suspense_list"),
    ot = Symbol.for("react.memo"),
    A = Symbol.for("react.lazy"),
    Bt = Symbol.for("react.activity"),
    fe = Symbol.for("react.legacy_hidden"),
    Ze = Symbol.for("react.memo_cache_sentinel"),
    O = Symbol.for("react.view_transition"),
    K = Symbol.for("react.recoverable"),
    it = Symbol.iterator;

  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = it && t[it] || t["@@iterator"], typeof t == "function" ? t : null)
  }
  var pt = Symbol.for("react.client.reference");

  function yt(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.$$typeof === pt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case dt:
        return "Fragment";
      case xt:
        return "Profiler";
      case $:
        return "StrictMode";
      case I:
        return "Suspense";
      case tt:
        return "SuspenseList";
      case Bt:
        return "Activity";
      case O:
        return "ViewTransition"
    }
    if (typeof t == "object") switch (t.$$typeof) {
      case J:
        return "Portal";
      case mt:
        return t.displayName || "Context";
      case _t:
        return (t._context.displayName || "Context") + ".Consumer";
      case k:
        var e = t.render;
        return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
      case ot:
        return e = t.displayName || null, e !== null ? e : yt(t.type) || "Memo";
      case A:
        e = t._payload, t = t._init;
        try {
          return yt(t(e))
        } catch {}
    }
    return null
  }
  var Nt = Array.isArray,
    nt = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ct = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Ot = {
      pending: !1,
      data: null,
      method: null,
      action: null
    },
    oe = [],
    Me = -1;

  function de(t) {
    return {
      current: t
    }
  }

  function B(t) {
    0 > Me || (t.current = oe[Me], oe[Me] = null, Me--)
  }

  function Mt(t, e) {
    Me++, oe[Me] = t.current, t.current = e
  }
  var Ue = de(null),
    Rl = de(null),
    Zt = de(null),
    wl = de(null);

  function Wl(t, e) {
    switch (Mt(Zt, e), Mt(Rl, t), Mt(Ue, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? _v(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI) e = _v(e), t = vv(e, t);
        else switch (t) {
          case "svg":
            t = 1;
            break;
          case "math":
            t = 2;
            break;
          default:
            t = 0
        }
    }
    B(Ue), Mt(Ue, t)
  }

  function Ul() {
    B(Ue), B(Rl), B(Zt)
  }

  function Ee(t) {
    var e = t.memoizedState;
    e !== null && (ar._currentValue = e.memoizedState, Mt(wl, t)), e = Ue.current;
    var l = vv(e, t.type);
    e !== l && (Mt(Rl, t), Mt(Ue, l))
  }

  function Il(t) {
    Rl.current === t && (B(Ue), B(Rl)), wl.current === t && (B(wl), ar._currentValue = Ot)
  }
  var he, Hl;

  function Ce(t) {
    if (he === void 0) try {
      throw Error()
    } catch (l) {
      var e = l.stack.trim().match(/\n( *(at )?)/);
      he = e && e[1] || "", Hl = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : ""
    }
    return `
` + he + t + Hl
  }
  var Pl = !1;

  function _i(t, e) {
    if (!t || Pl) return "";
    Pl = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var V = function() {
                throw Error()
              };
              if (Object.defineProperty(V.prototype, "props", {
                  set: function() {
                    throw Error()
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(V, [])
                } catch (et) {
                  var M = et
                }
                Reflect.construct(t, [], V)
              } else {
                try {
                  V.call()
                } catch (et) {
                  M = et
                }
                V = !1;
                try {
                  var H = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error()
                    }
                  }), V = !0, new t
                } finally {
                  V && (H !== void 0 ? Object.defineProperty(t.prototype, "props", H) : delete t.prototype.props)
                }
              }
            } else {
              try {
                throw Error()
              } catch (et) {
                M = et
              }(V = t()) && typeof V.catch == "function" && V.catch(function() {})
            }
          } catch (et) {
            if (et && M && typeof et.stack == "string") return [et.stack, M.stack]
          }
          return [null, null]
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot, "name");
      r && r.configurable && Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
        value: "DetermineComponentFrameRoot"
      });
      var c = n.DetermineComponentFrameRoot(),
        m = c[0],
        p = c[1];
      if (m && p) {
        var E = m.split(`
`),
          D = p.split(`
`);
        for (r = n = 0; n < E.length && !E[n].includes("DetermineComponentFrameRoot");) n++;
        for (; r < D.length && !D[r].includes("DetermineComponentFrameRoot");) r++;
        if (n === E.length || r === D.length)
          for (n = E.length - 1, r = D.length - 1; 1 <= n && 0 <= r && E[n] !== D[r];) r--;
        for (; 1 <= n && 0 <= r; n--, r--)
          if (E[n] !== D[r]) {
            if (n !== 1 || r !== 1)
              do
                if (n--, r--, 0 > r || E[n] !== D[r]) {
                  var Y = `
` + E[n].replace(" at new ", " at ");
                  return t.displayName && Y.includes("<anonymous>") && (Y = Y.replace("<anonymous>", t.displayName)), Y
                } while (1 <= n && 0 <= r);
            break
          }
      }
    } finally {
      Pl = !1, Error.prepareStackTrace = l
    }
    return (l = t ? t.displayName || t.name : "") ? Ce(l) : ""
  }

  function xe(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ce(t.type);
      case 16:
        return Ce("Lazy");
      case 13:
        return t.child !== e && e !== null ? Ce("Suspense Fallback") : Ce("Suspense");
      case 19:
        return Ce("SuspenseList");
      case 0:
      case 15:
        return _i(t.type, !1);
      case 11:
        return _i(t.type.render, !1);
      case 1:
        return _i(t.type, !0);
      case 31:
        return Ce("Activity");
      case 30:
        return Ce("ViewTransition");
      default:
        return ""
    }
  }

  function Da(t) {
    try {
      var e = "",
        l = null;
      do e += xe(t, l), l = t, t = t.return; while (t);
      return e
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack
    }
  }
  var $l = Object.prototype.hasOwnProperty,
    Jn = o.unstable_scheduleCallback,
    kn = o.unstable_cancelCallback,
    Fn = o.unstable_shouldYield,
    vi = o.unstable_requestPaint,
    gt = o.unstable_now,
    pi = o.unstable_getCurrentPriorityLevel,
    Yl = o.unstable_ImmediatePriority,
    Bl = o.unstable_UserBlockingPriority,
    ml = o.unstable_NormalPriority,
    yi = o.unstable_LowPriority,
    Si = o.unstable_IdlePriority,
    Ln = o.log,
    Ra = o.unstable_setDisableYieldValue,
    St = null,
    st = null;

  function Ct(t) {
    if (typeof Ln == "function" && Ra(t), st && typeof st.setStrictMode == "function") try {
      st.setStrictMode(St, t)
    } catch {}
  }
  var P = Math.clz32 ? Math.clz32 : Et,
    bt = Math.log,
    ht = Math.LN2;

  function Et(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (bt(t) / ht | 0) | 0
  }
  var pe = 256,
    Dt = 262144,
    ue = 4194304;

  function me(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t
    }
  }

  function le(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      c = t.suspendedLanes,
      m = t.pingedLanes;
    t = t.warmLanes;
    var p = n & 134217727;
    return p !== 0 ? (n = p & ~c, n !== 0 ? r = me(n) : (m &= p, m !== 0 ? r = me(m) : l || (l = p & ~t, l !== 0 && (r = me(l))))) : (p = n & ~c, p !== 0 ? r = me(p) : m !== 0 ? r = me(m) : l || (l = n & ~t, l !== 0 && (r = me(l)))), r === 0 ? 0 : e !== 0 && e !== r && (e & c) === 0 && (c = r & -r, l = e & -e, c >= l || c === 32 && (l & 4194048) !== 0) ? e : r
  }

  function Jt(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
  }

  function kt(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l;) {
        var n = 31 - P(l),
          r = 1 << n;
        e |= t[n], l &= ~r
      }
    return e
  }

  function tn(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1
    }
  }

  function re() {
    var t = ue;
    return ue <<= 1, (ue & 62914560) === 0 && (ue = 4194304), t
  }

  function il(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e
  }

  function gl(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0)
  }

  function Ke(t, e, l, n, r, c) {
    var m = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var p = t.entanglements,
      E = t.expirationTimes,
      D = t.hiddenUpdates;
    for (l = m & ~l; 0 < l;) {
      var Y = 31 - P(l),
        V = 1 << Y;
      p[Y] = 0, E[Y] = -1;
      var M = D[Y];
      if (M !== null)
        for (D[Y] = null, Y = 0; Y < M.length; Y++) {
          var H = M[Y];
          H !== null && (H.lane &= -536870913)
        }
      l &= ~V
    }
    n !== 0 && He(t, n, 0), c !== 0 && r === 0 && t.tag !== 0 && (t.suspendedLanes |= c & ~(m & ~e))
  }

  function He(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - P(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930
  }

  function Je(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l;) {
      var n = 31 - P(l),
        r = 1 << n;
      r & e | t[n] & e && (t[n] |= e), l &= ~r
    }
  }

  function Wn(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Gi(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
  }

  function Gi(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0
    }
    return t
  }

  function Ye(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
  }

  function Oe() {
    var t = ct.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : tp(t.type))
  }

  function en(t, e) {
    var l = ct.p;
    try {
      return ct.p = t, e()
    } finally {
      ct.p = l
    }
  }
  var ln = Math.random().toString(36).slice(2),
    Be = "__reactFiber$" + ln,
    je = "__reactProps$" + ln,
    al = "__reactContainer$" + ln,
    Vi = "__reactEvents$" + ln,
    yu = "__reactListeners$" + ln,
    In = "__reactHandles$" + ln,
    W0 = "__reactResources$" + ln,
    Cr = "__reactMarker$" + ln,
    ec = "__reactLoad$" + ln;

  function lc(t) {
    delete t[Be], delete t[je], delete t[yu], delete t[In]
  }

  function wa(t) {
    var e;
    if (e = t[Be]) return e;
    for (var l = t.parentNode; l;) {
      if (e = l[al] || l[Be]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Uv(t); t !== null;) {
            if (l = t[Be]) return l;
            t = Uv(t)
          }
        return e
      }
      t = l, l = t.parentNode
    }
    return null
  }

  function Su(t) {
    if (t = t[Be] || t[al]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3) return t
    }
    return null
  }

  function Dr(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(a(33))
  }

  function Tu(t) {
    var e = t[W0];
    return e || (e = t[W0] = {
      hoistableStyles: new Map,
      hoistableScripts: new Map
    }), e
  }

  function Ie(t) {
    t[Cr] = !0
  }

  function I0(t) {
    t[ec] = void 0
  }
  var P0 = new Set,
    $0 = {};

  function Ua(t, e) {
    bu(t, e), bu(t + "Capture", e)
  }

  function bu(t, e) {
    for ($0[t] = e, t = 0; t < e.length; t++) P0.add(e[t])
  }
  var O1 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
    tm = {},
    em = {};

  function z1(t) {
    return $l.call(em, t) ? !0 : $l.call(tm, t) ? !1 : O1.test(t) ? em[t] = !0 : (tm[t] = !0, !1)
  }
  var Qt = !1;

  function lm() {
    var t = Qt;
    return Qt = !1, t
  }

  function nc(t, e, l) {
    if (z1(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return
            }
        }
        t.setAttribute(e, l)
      }
  }

  function ic(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return
      }
      t.setAttribute(e, l)
    }
  }

  function Ti(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return
      }
      t.setAttributeNS(e, l, n)
    }
  }

  function nn(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return ""
    }
  }

  function nm(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
  }

  function A1(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var r = n.get,
        c = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return r.call(this)
        },
        set: function(m) {
          l = "" + m, c.call(this, m)
        }
      }), Object.defineProperty(t, e, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return l
        },
        setValue: function(m) {
          l = "" + m
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e]
        }
      }
    }
  }

  function so(t) {
    if (!t._valueTracker) {
      var e = nm(t) ? "checked" : "value";
      t._valueTracker = A1(t, e, "" + t[e])
    }
  }

  function im(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      n = "";
    return t && (n = nm(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1
  }
  var N1 = /[\n"\\]/g;

  function xn(t) {
    return t.replace(N1, function(e) {
      return "\\" + e.charCodeAt(0).toString(16) + " "
    })
  }

  function co(t, e, l, n, r, c, m, p) {
    t.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.type = m : t.removeAttribute("type"), e != null ? m === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + nn(e)) : t.value !== "" + nn(e) && (t.value = "" + nn(e)) : m !== "submit" && m !== "reset" || t.removeAttribute("value"), e != null ? m === "number" && t.value == e ? fo(t, nn(t.value)) : fo(t, nn(e)) : l != null ? fo(t, nn(l)) : n != null && t.removeAttribute("value"), r == null && c != null && (t.defaultChecked = !!c), r != null && (t.checked = r && typeof r != "function" && typeof r != "symbol"), p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? t.name = "" + nn(p) : t.removeAttribute("name")
  }

  function am(t, e, l, n, r, c, m, p) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.type = c), e != null || l != null) {
      if (!(c !== "submit" && c !== "reset" || e != null)) {
        so(t);
        return
      }
      l = l != null ? "" + nn(l) : "", e = e != null ? "" + nn(e) : l, p || e === t.value || (t.value = e), t.defaultValue = e
    }
    n = n ?? r, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = p ? t.checked : !!n, t.defaultChecked = !!n, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (t.name = m), so(t)
  }

  function fo(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e)
  }

  function Eu(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var r = 0; r < l.length; r++) e["$" + l[r]] = !0;
      for (l = 0; l < t.length; l++) r = e.hasOwnProperty("$" + t[l].value), t[l].selected !== r && (t[l].selected = r), r && n && (t[l].defaultSelected = !0)
    } else {
      for (l = "" + nn(l), e = null, r = 0; r < t.length; r++) {
        if (t[r].value === l) {
          t[r].selected = !0, n && (t[r].defaultSelected = !0);
          return
        }
        e !== null || t[r].disabled || (e = t[r])
      }
      e !== null && (e.selected = !0)
    }
  }

  function um(t, e, l) {
    if (e != null && (e = "" + nn(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return
    }
    t.defaultValue = l != null ? "" + nn(l) : ""
  }

  function rm(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(a(92));
        if (Nt(n)) {
          if (1 < n.length) throw Error(a(93));
          n = n[0]
        }
        l = n
      }
      l == null && (l = ""), e = l
    }
    l = nn(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), so(t)
  }

  function xu(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return
      }
    }
    t.textContent = e
  }
  var M1 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

  function sm(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || M1.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px"
  }

  function cm(t, e, l) {
    if (e != null && typeof e != "object") throw Error(a(62));
    if (t = t.style, l != null) {
      for (var n in l) !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Qt = !0);
      for (var r in e) n = e[r], e.hasOwnProperty(r) && l[r] !== n && (sm(t, r, n), Qt = !0)
    } else
      for (var c in e) e.hasOwnProperty(c) && sm(t, c, e[c])
  }

  function oo(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0
    }
  }
  var C1 = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["maskType", "mask-type"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"]
    ]),
    D1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

  function ac(t) {
    return D1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
  }

  function Pn() {}
  var ho = null;

  function mo(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t
  }
  var Ou = null,
    zu = null;

  function fm(t) {
    var e = Su(t);
    if (e && (t = e.stateNode)) {
      var l = t[je] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (co(t, l.value, l.defaultValue, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode;) l = l.parentNode;
            for (l = l.querySelectorAll('input[name="' + xn("" + e) + '"][type="radio"]'), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var r = n[je] || null;
                if (!r) throw Error(a(90));
                co(n, r.value, r.defaultValue, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name)
              }
            }
            for (e = 0; e < l.length; e++) n = l[e], n.form === t.form && im(n)
          }
          break t;
        case "textarea":
          um(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Eu(t, !!l.multiple, e, !1)
      }
    }
  }
  var go = !1;

  function om(t, e, l) {
    if (go) return t(e, l);
    go = !0;
    try {
      var n = t(e);
      return n
    } finally {
      if (go = !1, (Ou !== null || zu !== null) && (uf(), Ou && (e = Ou, t = zu, zu = Ou = null, fm(e), t)))
        for (e = 0; e < t.length; e++) fm(t[e])
    }
  }

  function Rr(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[je] || null;
    if (n === null) return null;
    l = n[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
        break t;
      default:
        t = !1
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(a(231, e, typeof l));
    return l
  }
  var bi = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    _o = !1;
  if (bi) try {
    var wr = {};
    Object.defineProperty(wr, "passive", {
      get: function() {
        _o = !0
      }
    }), window.addEventListener("test", wr, wr), window.removeEventListener("test", wr, wr)
  } catch {
    _o = !1
  }
  var Qi = null,
    vo = null,
    uc = null;

  function hm() {
    if (uc) return uc;
    var t, e = vo,
      l = e.length,
      n, r = "value" in Qi ? Qi.value : Qi.textContent,
      c = r.length;
    for (t = 0; t < l && e[t] === r[t]; t++);
    var m = l - t;
    for (n = 1; n <= m && e[l - n] === r[c - n]; n++);
    return uc = r.slice(t, 1 < n ? 1 - n : void 0)
  }

  function rc(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0
  }

  function sc() {
    return !0
  }

  function dm() {
    return !1
  }

  function bl(t) {
    function e(l, n, r, c, m) {
      this._reactName = l, this._targetInst = r, this.type = n, this.nativeEvent = c, this.target = m, this.currentTarget = null;
      for (var p in t) t.hasOwnProperty(p) && (l = t[p], this[p] = l ? l(c) : c[p]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? sc : dm, this.isPropagationStopped = dm, this
    }
    return U(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = sc)
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = sc)
      },
      persist: function() {},
      isPersistent: sc
    }), e
  }
  var Zi = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(t) {
        return t.timeStamp || Date.now()
      },
      defaultPrevented: 0,
      isTrusted: 0
    },
    cc = bl(Zi),
    Ur = U({}, Zi, {
      view: 0,
      detail: 0
    }),
    R1 = bl(Ur),
    po, yo, Hr, fc = U({}, Ur, {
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
      getModifierState: To,
      button: 0,
      buttons: 0,
      relatedTarget: function(t) {
        return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
      },
      movementX: function(t) {
        return "movementX" in t ? t.movementX : (t !== Hr && (Hr && t.type === "mousemove" ? (po = t.screenX - Hr.screenX, yo = t.screenY - Hr.screenY) : yo = po = 0, Hr = t), po)
      },
      movementY: function(t) {
        return "movementY" in t ? t.movementY : yo
      }
    }),
    mm = bl(fc),
    w1 = U({}, fc, {
      dataTransfer: 0
    }),
    U1 = bl(w1),
    H1 = U({}, Ur, {
      relatedTarget: 0
    }),
    So = bl(H1),
    Y1 = U({}, Zi, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }),
    B1 = bl(Y1),
    j1 = U({}, Zi, {
      clipboardData: function(t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData
      }
    }),
    L1 = bl(j1),
    q1 = U({}, Zi, {
      data: 0
    }),
    gm = bl(q1),
    X1 = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified"
    },
    G1 = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta"
    },
    V1 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };

  function Q1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = V1[t]) ? !!e[t] : !1
  }

  function To() {
    return Q1
  }
  var Z1 = U({}, Ur, {
      key: function(t) {
        if (t.key) {
          var e = X1[t.key] || t.key;
          if (e !== "Unidentified") return e
        }
        return t.type === "keypress" ? (t = rc(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? G1[t.keyCode] || "Unidentified" : ""
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: To,
      charCode: function(t) {
        return t.type === "keypress" ? rc(t) : 0
      },
      keyCode: function(t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
      },
      which: function(t) {
        return t.type === "keypress" ? rc(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
      }
    }),
    K1 = bl(Z1),
    J1 = U({}, fc, {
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
    _m = bl(J1),
    k1 = U({}, Zi, {
      submitter: 0
    }),
    F1 = bl(k1),
    W1 = U({}, Ur, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: To
    }),
    I1 = bl(W1),
    P1 = U({}, Zi, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }),
    $1 = bl(P1),
    tS = U({}, fc, {
      deltaX: function(t) {
        return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0
      },
      deltaY: function(t) {
        return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0
      },
      deltaZ: 0,
      deltaMode: 0
    }),
    eS = bl(tS),
    lS = U({}, Zi, {
      newState: 0,
      oldState: 0,
      source: 0
    }),
    nS = bl(lS),
    iS = [9, 13, 27, 32],
    bo = bi && "CompositionEvent" in window,
    Yr = null;
  bi && "documentMode" in document && (Yr = document.documentMode);
  var aS = bi && "TextEvent" in window && !Yr,
    vm = bi && (!bo || Yr && 8 < Yr && 11 >= Yr),
    pm = " ",
    ym = !1;

  function Sm(t, e) {
    switch (t) {
      case "keyup":
        return iS.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1
    }
  }

  function Tm(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null
  }
  var Au = !1;

  function uS(t, e) {
    switch (t) {
      case "compositionend":
        return Tm(e);
      case "keypress":
        return e.which !== 32 ? null : (ym = !0, pm);
      case "textInput":
        return t = e.data, t === pm && ym ? null : t;
      default:
        return null
    }
  }

  function rS(t, e) {
    if (Au) return t === "compositionend" || !bo && Sm(t, e) ? (t = hm(), uc = vo = Qi = null, Au = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which)
        }
        return null;
      case "compositionend":
        return vm && e.locale !== "ko" ? null : e.data;
      default:
        return null
    }
  }
  var sS = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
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
  };

  function bm(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!sS[t.type] : e === "textarea"
  }

  function Em(t, e, l, n) {
    Ou ? zu ? zu.push(n) : zu = [n] : Ou = n, e = hf(e, "onChange"), 0 < e.length && (l = new cc("onChange", "change", null, l, n), t.push({
      event: l,
      listeners: e
    }))
  }
  var Br = null,
    jr = null;

  function cS(t) {
    fv(t, 0)
  }

  function oc(t) {
    var e = Dr(t);
    if (im(e)) return t
  }

  function xm(t, e) {
    if (t === "change") return e
  }
  var Om = !1;
  if (bi) {
    var Eo;
    if (bi) {
      var xo = "oninput" in document;
      if (!xo) {
        var zm = document.createElement("div");
        zm.setAttribute("oninput", "return;"), xo = typeof zm.oninput == "function"
      }
      Eo = xo
    } else Eo = !1;
    Om = Eo && (!document.documentMode || 9 < document.documentMode)
  }

  function Am() {
    Br && (Br.detachEvent("onpropertychange", Nm), jr = Br = null)
  }

  function Nm(t) {
    if (t.propertyName === "value" && oc(jr)) {
      var e = [];
      Em(e, jr, t, mo(t)), om(cS, e)
    }
  }

  function fS(t, e, l) {
    t === "focusin" ? (Am(), Br = e, jr = l, Br.attachEvent("onpropertychange", Nm)) : t === "focusout" && Am()
  }

  function oS(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown") return oc(jr)
  }

  function hS(t, e) {
    if (t === "click") return oc(e)
  }

  function dS(t, e) {
    if (t === "input" || t === "change") return oc(e)
  }

  function mS(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
  }
  var an = typeof Object.is == "function" ? Object.is : mS;

  function Lr(t, e) {
    if (an(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null) return !1;
    var l = Object.keys(t),
      n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var r = l[n];
      if (!$l.call(e, r) || !an(t[r], e[r])) return !1
    }
    return !0
  }

  function Oo(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body
    } catch {
      return t.body
    }
  }

  function Mm(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t
  }

  function Cm(t, e) {
    var l = Mm(t);
    t = 0;
    for (var n; l;) {
      if (l.nodeType === 3) {
        if (n = t + l.textContent.length, t <= e && n >= e) return {
          node: l,
          offset: e - t
        };
        t = n
      }
      t: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t
          }
          l = l.parentNode
        }
        l = void 0
      }
      l = Mm(l)
    }
  }

  function Dm(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Dm(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
  }

  function Rm(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Oo(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var l = typeof e.contentWindow.location.href == "string"
      } catch {
        l = !1
      }
      if (l) t = e.contentWindow;
      else break;
      e = Oo(t.document)
    }
    return e
  }

  function zo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
  }
  var gS = bi && "documentMode" in document && 11 >= document.documentMode,
    Nu = null,
    Ao = null,
    qr = null,
    No = !1;

  function wm(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    No || Nu == null || Nu !== Oo(n) || (n = Nu, "selectionStart" in n && zo(n) ? n = {
      start: n.selectionStart,
      end: n.selectionEnd
    } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), qr && Lr(qr, n) || (qr = n, n = hf(Ao, "onSelect"), 0 < n.length && (e = new cc("onSelect", "select", null, e, l), t.push({
      event: e,
      listeners: n
    }), e.target = Nu)))
  }

  function Ha(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l
  }
  var Mu = {
      animationend: Ha("Animation", "AnimationEnd"),
      animationiteration: Ha("Animation", "AnimationIteration"),
      animationstart: Ha("Animation", "AnimationStart"),
      transitionrun: Ha("Transition", "TransitionRun"),
      transitionstart: Ha("Transition", "TransitionStart"),
      transitioncancel: Ha("Transition", "TransitionCancel"),
      transitionend: Ha("Transition", "TransitionEnd")
    },
    Mo = {},
    Um = {};
  bi && (Um = document.createElement("div").style, "AnimationEvent" in window || (delete Mu.animationend.animation, delete Mu.animationiteration.animation, delete Mu.animationstart.animation), "TransitionEvent" in window || delete Mu.transitionend.transition);

  function Ya(t) {
    if (Mo[t]) return Mo[t];
    if (!Mu[t]) return t;
    var e = Mu[t],
      l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Um) return Mo[t] = e[l];
    return t
  }
  var Hm = Ya("animationend"),
    Ym = Ya("animationiteration"),
    Bm = Ya("animationstart"),
    _S = Ya("transitionrun"),
    vS = Ya("transitionstart"),
    pS = Ya("transitioncancel"),
    jm = Ya("transitionend"),
    Lm = new Map,
    Co = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  Co.push("scrollEnd");

  function qn(t, e) {
    Lm.set(t, e), Ua(e, [t])
  }
  var yS = 0;

  function Ei(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Qn.identifierPrefix;
    var l = yS++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t
  }

  function qm(t) {
    if (t == null || typeof t == "string") return t;
    var e = null,
      l = Fu;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var r = t[l[n]];
        if (r != null) {
          if (r === "none") return "none";
          e = e == null ? r : e + (" " + r)
        }
      }
    return e ?? t.default
  }

  function xi(t, e) {
    return t = qm(t), e = qm(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e
  }
  var hc = typeof reportError == "function" ? reportError : function(t) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var e = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
          error: t
        });
        if (!window.dispatchEvent(e)) return
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", t);
        return
      }
      console.error(t)
    },
    On = [],
    Cu = 0,
    Do = 0;

  function dc() {
    for (var t = Cu, e = Do = Cu = 0; e < t;) {
      var l = On[e];
      On[e++] = null;
      var n = On[e];
      On[e++] = null;
      var r = On[e];
      On[e++] = null;
      var c = On[e];
      if (On[e++] = null, n !== null && r !== null) {
        var m = n.pending;
        m === null ? r.next = r : (r.next = m.next, m.next = r), n.pending = r
      }
      c !== 0 && Xm(l, r, c)
    }
  }

  function mc(t, e, l, n) {
    On[Cu++] = t, On[Cu++] = e, On[Cu++] = l, On[Cu++] = n, Do |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n)
  }

  function Ro(t, e, l, n) {
    return mc(t, e, l, n), gc(t)
  }

  function Ba(t, e) {
    return mc(t, null, null, e), gc(t)
  }

  function Xm(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var r = !1, c = t.return; c !== null;) c.childLanes |= l, n = c.alternate, n !== null && (n.childLanes |= l), c.tag === 22 && (t = c.stateNode, t === null || t._visibility & 1 || (r = !0)), t = c, c = c.return;
    return t.tag === 3 ? (c = t.stateNode, r && e !== null && (r = 31 - P(l), t = c.hiddenUpdates, n = t[r], n === null ? t[r] = [e] : n.push(e), e.lane = l | 536870912), c) : null
  }

  function gc(t) {
    if (50 < ss) throw ss = 0, af = null, Error(a(185));
    for (var e = t.return; e !== null;) t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null
  }
  var Du = {};

  function SS(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
  }

  function jl(t, e, l, n) {
    return new SS(t, e, l, n)
  }

  function wo(t) {
    return t = t.prototype, !(!t || !t.isReactComponent)
  }

  function Oi(t, e) {
    var l = t.alternate;
    return l === null ? (l = jl(t.tag, e, t.key, t.mode), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l
  }

  function Gm(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t
  }

  function _c(t, e, l, n, r, c) {
    var m = 0;
    if (n = t, typeof n == "function") wo(n) && (m = 1);
    else if (typeof n == "string") m = kT(t, l, Ue.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else t: switch (n) {
      case Bt:
        return t = jl(31, l, e, r), t.elementType = Bt, t.lanes = c, t;
      case dt:
        return ja(l.children, r, c, e);
      case $:
        m = 8, r |= 24;
        break;
      case xt:
        return t = jl(12, l, e, r | 2), t.elementType = xt, t.lanes = c, t;
      case I:
        return t = jl(13, l, e, r), t.elementType = I, t.lanes = c, t;
      case tt:
        return t = jl(19, l, e, r), t.elementType = tt, t.lanes = c, t;
      case fe:
      case O:
        return t = r | 32, t = jl(30, l, e, t), t.elementType = O, t.lanes = c, t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }, t;
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case mt:
            m = 10;
            break t;
          case _t:
            m = 9;
            break t;
          case k:
            m = 11;
            break t;
          case ot:
            m = 14;
            break t;
          case A:
            m = 16, n = null;
            break t
        }
        m = 29, l = Error(a(130, t === null ? "null" : typeof t, "")), n = null
    }
    return e = jl(m, l, e, r), e.elementType = t, e.type = n, e.lanes = c, e
  }

  function ja(t, e, l, n) {
    return t = jl(7, t, n, e), t.lanes = l, t
  }

  function Uo(t, e, l) {
    return t = jl(6, t, null, e), t.lanes = l, t
  }

  function Vm(t) {
    var e = jl(18, null, null, 0);
    return e.stateNode = t, e
  }

  function Ho(t, e, l) {
    return e = jl(4, t.children !== null ? t.children : [], t.key, e), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e
  }
  var Qm = new WeakMap;

  function zn(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Qm.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Da(e)
      }, Qm.set(t, e), e)
    }
    return {
      value: t,
      source: e,
      stack: Da(e)
    }
  }
  var Ru = [],
    wu = 0,
    vc = null,
    Xr = 0,
    An = [],
    Nn = 0,
    Ki = null,
    $n = 1,
    ti = "";

  function zi(t, e) {
    Ru[wu++] = Xr, Ru[wu++] = vc, vc = t, Xr = e
  }

  function Zm(t, e, l) {
    An[Nn++] = $n, An[Nn++] = ti, An[Nn++] = Ki, Ki = t;
    var n = $n;
    t = ti;
    var r = 32 - P(n) - 1;
    n &= ~(1 << r), l += 1;
    var c = 32 - P(e) + r;
    if (30 < c) {
      var m = r - r % 5;
      c = (n & (1 << m) - 1).toString(32), n >>= m, r -= m, $n = 1 << 32 - P(e) + r | l << r | n, ti = c + t
    } else $n = 1 << c | l << r | n, ti = t
  }

  function pc(t) {
    t.return !== null && (zi(t, 1), Zm(t, 1, 0))
  }

  function Yo(t) {
    for (; t === vc;) vc = Ru[--wu], Ru[wu] = null, Xr = Ru[--wu], Ru[wu] = null;
    for (; t === Ki;) Ki = An[--Nn], An[Nn] = null, ti = An[--Nn], An[Nn] = null, $n = An[--Nn], An[Nn] = null
  }

  function Km(t, e) {
    An[Nn++] = $n, An[Nn++] = ti, An[Nn++] = Ki, $n = e.id, ti = e.overflow, Ki = t
  }
  var Pe = null,
    se = null,
    Rt = !1,
    Ji = null,
    Mn = !1,
    Bo = Error(a(519));

  function ki(t) {
    var e = Error(a(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
    throw Gr(zn(e, t)), Bo
  }

  function Jm(t) {
    var e = t.stateNode,
      l = t.type,
      n = t.memoizedProps;
    switch (e[Be] = t, e[je] = n, l) {
      case "dialog":
        Lt("cancel", e), Lt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Lt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < fs.length; l++) Lt(fs[l], e);
        break;
      case "source":
        Lt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Lt("error", e), Lt("load", e);
        break;
      case "details":
        Lt("toggle", e);
        break;
      case "input":
        Lt("invalid", e), am(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
        break;
      case "select":
        Lt("invalid", e);
        break;
      case "textarea":
        Lt("invalid", e), rm(e, n.value, n.defaultValue, n.children)
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || mv(e.textContent, l) ? (n.popover != null && (Lt("beforetoggle", e), Lt("toggle", e)), n.onScroll != null && Lt("scroll", e), n.onScrollEnd != null && Lt("scrollend", e), n.onClick != null && (e.onclick = Pn), e = !0) : e = !1, e || ki(t, !0)
  }

  function yc(t) {
    for (Pe = t.return; Pe;) switch (Pe.tag) {
      case 5:
      case 31:
      case 13:
        Mn = !1;
        return;
      case 27:
      case 3:
        Mn = !0;
        return;
      default:
        Pe = Pe.return
    }
  }

  function Uu(t) {
    if (t !== Pe) return !1;
    if (!Rt) return yc(t), Rt = !0, !1;
    var e = t.tag,
      l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || dd(t.type, t.memoizedProps)), l = !l), l && se && ki(t), yc(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(a(317));
      se = wv(t)
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(a(317));
      se = wv(t)
    } else e === 27 ? (e = se, fa(t.type) ? (t = bd, bd = null, se = t) : se = e) : se = Pe ? Dn(t.stateNode.nextSibling) : null;
    return !0
  }

  function La() {
    se = Pe = null, Rt = !1
  }

  function jo() {
    var t = Ji;
    return t !== null && (Xl === null ? Xl = t : Xl.push.apply(Xl, t), Ji = null), t
  }

  function Gr(t) {
    Ji === null ? Ji = [t] : Ji.push(t)
  }
  var Lo = de(null),
    qa = null,
    Ai = null;

  function Fi(t, e, l) {
    Mt(Lo, e._currentValue), e._currentValue = l
  }

  function Ni(t) {
    t._currentValue = Lo.current, B(Lo)
  }

  function Sc(t, e, l) {
    for (; t !== null;) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return
    }
  }

  function qo(t, e, l, n) {
    var r = t.child;
    for (r !== null && (r.return = t); r !== null;) {
      var c = r.dependencies;
      if (c !== null) {
        var m = r.child;
        c = c.firstContext;
        t: for (; c !== null;) {
          var p = c;
          c = r;
          for (var E = 0; E < e.length; E++)
            if (p.context === e[E]) {
              c.lanes |= l, p = c.alternate, p !== null && (p.lanes |= l), Sc(c.return, l, t), n || (m = null);
              break t
            } c = p.next
        }
      } else if (r.tag === 18) {
        if (m = r.return, m === null) throw Error(a(341));
        m.lanes |= l, c = m.alternate, c !== null && (c.lanes |= l), Sc(m, l, t), m = null
      } else r.tag === 13 && r.memoizedState !== null && r.memoizedState.dehydrated === null ? (r.lanes |= l, m = r.alternate, m !== null && (m.lanes |= l), Sc(r.return, l, t), m = r.child, m = m !== null ? m.sibling : null) : m = r.child;
      if (m !== null) m.return = r;
      else
        for (m = r; m !== null;) {
          if (m === t) {
            m = null;
            break
          }
          if (r = m.sibling, r !== null) {
            r.return = m.return, m = r;
            break
          }
          m = m.return
        }
      r = m
    }
  }

  function Xa(t, e, l, n) {
    t = null;
    for (var r = e, c = !1; r !== null;) {
      if (!c) {
        if ((r.flags & 524288) !== 0) c = !0;
        else if ((r.flags & 262144) !== 0) break
      }
      if (r.tag === 10) {
        var m = r.alternate;
        if (m === null) throw Error(a(387));
        if (m = m.memoizedProps, m !== null) {
          var p = r.type;
          an(r.pendingProps.value, m.value) || (t !== null ? t.push(p) : t = [p])
        }
      } else if (r === wl.current) {
        if (m = r.alternate, m === null) throw Error(a(387));
        m.memoizedState.memoizedState !== r.memoizedState.memoizedState && (t !== null ? t.push(ar) : t = [ar])
      }
      r = r.return
    }
    return t !== null && qo(e, t, l, n), e.flags |= 262144, t !== null
  }

  function Tc(t) {
    for (t = t.firstContext; t !== null;) {
      if (!an(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next
    }
    return !1
  }

  function Ga(t) {
    qa = t, Ai = null, t = t.dependencies, t !== null && (t.firstContext = null)
  }

  function ul(t) {
    return km(qa, t)
  }

  function bc(t, e) {
    return qa === null && Ga(t), km(t, e)
  }

  function km(t, e) {
    var l = e._currentValue;
    if (e = {
        context: e,
        memoizedValue: l,
        next: null
      }, Ai === null) {
      if (t === null) throw Error(a(308));
      Ai = e, t.dependencies = {
        lanes: 0,
        firstContext: e
      }, t.flags |= 524288
    } else Ai = Ai.next = e;
    return l
  }
  var TS = typeof AbortController < "u" ? AbortController : function() {
      var t = [],
        e = this.signal = {
          aborted: !1,
          addEventListener: function(l, n) {
            t.push(n)
          }
        };
      this.abort = function() {
        e.aborted = !0, t.forEach(function(l) {
          return l()
        })
      }
    },
    bS = o.unstable_scheduleCallback,
    ES = o.unstable_NormalPriority,
    Le = {
      $$typeof: mt,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };

  function Xo() {
    return {
      controller: new TS,
      data: new Map,
      refCount: 0
    }
  }

  function Vr(t) {
    t.refCount--, t.refCount === 0 && bS(ES, function() {
      t.controller.abort()
    })
  }

  function Fm(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n)
      }
    }
  }
  var Qr = null;

  function xS(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e
  }
  var Zr = null,
    Go = 0,
    Va = 0,
    Hu = null;

  function OS(t, e) {
    if (Zr === null) {
      var l = Zr = [];
      Go = 0, Va = id(), Hu = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n)
        }
      }
    }
    return Go++, e.then(Wm, Wm), e
  }

  function Wm() {
    if (--Go === 0 && (Qr = null, Zr !== null)) {
      Hu !== null && (Hu.status = "fulfilled");
      var t = Zr;
      Zr = null, Va = 0, Hu = null;
      for (var e = 0; e < t.length; e++)(0, t[e])()
    }
  }

  function zS(t, e) {
    var l = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function(r) {
          l.push(r)
        }
      };
    return t.then(function() {
      n.status = "fulfilled", n.value = e;
      for (var r = 0; r < l.length; r++)(0, l[r])(e)
    }, function(r) {
      for (n.status = "rejected", n.reason = r, r = 0; r < l.length; r++)(0, l[r])(void 0)
    }), n
  }
  var Im = nt.S;
  nt.S = function(t, e) {
    if (V_ = gt(), typeof e == "object" && e !== null && typeof e.then == "function" && OS(t, e), Qr !== null)
      for (var l = $u; l !== null;) Fm(l, Qr), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = $u; n !== null;) Fm(n, l), n = n.next;
      if (Va !== 0) {
        n = Qr, n === null && (n = Qr = []);
        for (var r = 0; r < l.length; r++) {
          var c = l[r];
          n.indexOf(c) === -1 && n.push(c)
        }
      }
    }
    Im !== null && Im(t, e)
  };
  var Qa = de(null);

  function Vo() {
    var t = Qa.current;
    return t !== null ? t : ne.pooledCache
  }

  function Ec(t, e) {
    e === null ? Mt(Qa, Qa.current) : Mt(Qa, e.pool)
  }

  function Pm() {
    var t = Vo();
    return t === null ? null : {
      parent: Le._currentValue,
      pool: t
    }
  }
  var Yu = Error(a(460)),
    Qo = Error(a(474)),
    xc = Error(a(542)),
    Oc = {
      then: function() {}
    };

  function $m(t) {
    return t = t.status, t === "fulfilled" || t === "rejected"
  }

  function tg(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Pn, Pn), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, lg(t), t === void 0 && !("reason" in e) ? Error(a(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Pn, Pn);
        else {
          if (t = ne, t !== null && 100 < t.shellSuspendCounter) throw Error(a(482));
          t = e, t.status = "pending", t.then(function(n) {
            if (e.status === "pending") {
              var r = e;
              r.status = "fulfilled", r.value = n
            }
          }, function(n) {
            if (e.status === "pending") {
              var r = e;
              r.status = "rejected", r.reason = n
            }
          })
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, lg(t), t
        }
        throw Ka = e, Yu
    }
  }

  function Za(t) {
    try {
      var e = t._init;
      return e(t._payload)
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ka = l, Yu) : l
    }
  }
  var Ka = null;

  function eg() {
    if (Ka === null) throw Error(a(459));
    var t = Ka;
    return Ka = null, t
  }

  function lg(t) {
    if (t === Yu || t === xc) throw Error(a(483))
  }
  var Bu = null,
    Kr = 0;

  function zc(t) {
    var e = Kr;
    return Kr += 1, Bu === null && (Bu = []), tg(Bu, t, e)
  }

  function Wi(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null
  }

  function Ac(t, e) {
    throw e.$$typeof === Z ? Error(a(525)) : (t = Object.prototype.toString.call(e), Error(a(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
  }

  function ng(t) {
    function e(C, z) {
      if (t) {
        var w = C.deletions;
        w === null ? (C.deletions = [z], C.flags |= 16) : w.push(z)
      }
    }

    function l(C, z) {
      if (!t) return null;
      for (; z !== null;) e(C, z), z = z.sibling;
      return null
    }

    function n(C) {
      for (var z = new Map; C !== null;) C.key === null ? z.set(C.index, C) : z.set(C.key, C), C = C.sibling;
      return z
    }

    function r(C, z) {
      return C = Oi(C, z), C.index = 0, C.sibling = null, C
    }

    function c(C, z, w) {
      return C.index = w, t ? (w = C.alternate, w !== null ? (w = w.index, w < z ? (C.flags |= 2, z) : w) : (C.flags |= 134217730, z)) : (C.flags |= 1048576, z)
    }

    function m(C) {
      return t && C.alternate === null && (C.flags |= 134217730), C
    }

    function p(C, z, w, G) {
      return z === null || z.tag !== 6 ? (z = Uo(w, C.mode, G), z.return = C, z) : (z = r(z, w), z.return = C, z)
    }

    function E(C, z, w, G) {
      var at = w.type;
      return at === dt ? (C = Y(C, z, w.props.children, G, w.key), Wi(C, w), C) : z !== null && (z.elementType === at || typeof at == "object" && at !== null && at.$$typeof === A && Za(at) === z.type) ? (z = r(z, w.props), Wi(z, w), z.return = C, z) : (z = _c(w.type, w.key, w.props, null, C.mode, G), Wi(z, w), z.return = C, z)
    }

    function D(C, z, w, G) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== w.containerInfo || z.stateNode.implementation !== w.implementation ? (z = Ho(w, C.mode, G), z.return = C, z) : (z = r(z, w.children || []), z.return = C, z)
    }

    function Y(C, z, w, G, at) {
      return z === null || z.tag !== 7 ? (z = ja(w, C.mode, G, at), z.return = C, z) : (z = r(z, w), z.return = C, z)
    }

    function V(C, z, w) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint") return z = Uo("" + z, C.mode, w), z.return = C, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case F:
            return w = _c(z.type, z.key, z.props, null, C.mode, w), Wi(w, z), w.return = C, w;
          case J:
            return z = Ho(z, C.mode, w), z.return = C, z;
          case A:
            return z = Za(z), V(C, z, w)
        }
        if (Nt(z) || lt(z)) return z = ja(z, C.mode, w, null), z.return = C, z;
        if (typeof z.then == "function") return V(C, zc(z), w);
        if (z.$$typeof === mt) return V(C, bc(C, z), w);
        Ac(C, z)
      }
      return null
    }

    function M(C, z, w, G) {
      var at = z !== null ? z.key : null;
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint") return at !== null ? null : p(C, z, "" + w, G);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case F:
            return w.key === at ? E(C, z, w, G) : null;
          case J:
            return w.key === at ? D(C, z, w, G) : null;
          case A:
            return w = Za(w), M(C, z, w, G)
        }
        if (Nt(w) || lt(w)) return at !== null ? null : Y(C, z, w, G, null);
        if (typeof w.then == "function") return M(C, z, zc(w), G);
        if (w.$$typeof === mt) return M(C, z, bc(C, w), G);
        Ac(C, w)
      }
      return null
    }

    function H(C, z, w, G, at) {
      if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint") return C = C.get(w) || null, p(z, C, "" + G, at);
      if (typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case F:
            return C = C.get(G.key === null ? w : G.key) || null, E(z, C, G, at);
          case J:
            return C = C.get(G.key === null ? w : G.key) || null, D(z, C, G, at);
          case A:
            return G = Za(G), H(C, z, w, G, at)
        }
        if (Nt(G) || lt(G)) return C = C.get(w) || null, Y(z, C, G, at, null);
        if (typeof G.then == "function") return H(C, z, w, zc(G), at);
        if (G.$$typeof === mt) return H(C, z, w, bc(z, G), at);
        Ac(z, G)
      }
      return null
    }

    function et(C, z, w, G) {
      for (var at = null, Xt = null, ft = z, vt = z = 0, Ge = null; ft !== null && vt < w.length; vt++) {
        ft.index > vt ? (Ge = ft, ft = null) : Ge = ft.sibling;
        var Vt = M(C, ft, w[vt], G);
        if (Vt === null) {
          ft === null && (ft = Ge);
          break
        }
        t && ft && Vt.alternate === null && e(C, ft), z = c(Vt, z, vt), Xt === null ? at = Vt : Xt.sibling = Vt, Xt = Vt, ft = Ge
      }
      if (vt === w.length) return l(C, ft), Rt && zi(C, vt), at;
      if (ft === null) {
        for (; vt < w.length; vt++) ft = V(C, w[vt], G), ft !== null && (z = c(ft, z, vt), Xt === null ? at = ft : Xt.sibling = ft, Xt = ft);
        return Rt && zi(C, vt), at
      }
      for (ft = n(ft); vt < w.length; vt++) Ge = H(ft, C, vt, w[vt], G), Ge !== null && (t && (Vt = Ge.alternate, Vt !== null && ft.delete(Vt.key === null ? vt : Vt.key)), z = c(Ge, z, vt), Xt === null ? at = Ge : Xt.sibling = Ge, Xt = Ge);
      return t && ft.forEach(function(ga) {
        return e(C, ga)
      }), Rt && zi(C, vt), at
    }

    function rt(C, z, w, G) {
      if (w == null) throw Error(a(151));
      for (var at = null, Xt = null, ft = z, vt = z = 0, Ge = null, Vt = w.next(); ft !== null && !Vt.done; vt++, Vt = w.next()) {
        ft.index > vt ? (Ge = ft, ft = null) : Ge = ft.sibling;
        var ga = M(C, ft, Vt.value, G);
        if (ga === null) {
          ft === null && (ft = Ge);
          break
        }
        t && ft && ga.alternate === null && e(C, ft), z = c(ga, z, vt), Xt === null ? at = ga : Xt.sibling = ga, Xt = ga, ft = Ge
      }
      if (Vt.done) return l(C, ft), Rt && zi(C, vt), at;
      if (ft === null) {
        for (; !Vt.done; vt++, Vt = w.next()) Vt = V(C, Vt.value, G), Vt !== null && (z = c(Vt, z, vt), Xt === null ? at = Vt : Xt.sibling = Vt, Xt = Vt);
        return Rt && zi(C, vt), at
      }
      for (ft = n(ft); !Vt.done; vt++, Vt = w.next()) Vt = H(ft, C, vt, Vt.value, G), Vt !== null && (t && (Ge = Vt.alternate, Ge !== null && ft.delete(Ge.key === null ? vt : Ge.key)), z = c(Vt, z, vt), Xt === null ? at = Vt : Xt.sibling = Vt, Xt = Vt);
      return t && ft.forEach(function(ub) {
        return e(C, ub)
      }), Rt && zi(C, vt), at
    }

    function At(C, z, w, G) {
      if (typeof w == "object" && w !== null && w.type === dt && w.key === null && w.props.ref === void 0 && (w = w.props.children), typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case F:
            t: {
              for (var at = w.key; z !== null;) {
                if (z.key === at) {
                  if (at = w.type, at === dt) {
                    if (z.tag === 7) {
                      l(C, z.sibling), G = r(z, w.props.children), Wi(G, w), G.return = C, C = G;
                      break t
                    }
                  } else if (z.elementType === at || typeof at == "object" && at !== null && at.$$typeof === A && Za(at) === z.type) {
                    l(C, z.sibling), G = r(z, w.props), Wi(G, w), G.return = C, C = G;
                    break t
                  }
                  l(C, z);
                  break
                } else e(C, z);
                z = z.sibling
              }
              w.type === dt ? (G = ja(w.props.children, C.mode, G, w.key), Wi(G, w), G.return = C, C = G) : (G = _c(w.type, w.key, w.props, null, C.mode, G), Wi(G, w), G.return = C, C = G)
            }
            return m(C);
          case J:
            t: {
              for (at = w.key; z !== null;) {
                if (z.key === at)
                  if (z.tag === 4 && z.stateNode.containerInfo === w.containerInfo && z.stateNode.implementation === w.implementation) {
                    l(C, z.sibling), G = r(z, w.children || []), G.return = C, C = G;
                    break t
                  } else {
                    l(C, z);
                    break
                  }
                else e(C, z);
                z = z.sibling
              }
              G = Ho(w, C.mode, G),
              G.return = C,
              C = G
            }
            return m(C);
          case A:
            return w = Za(w), At(C, z, w, G)
        }
        if (Nt(w)) return et(C, z, w, G);
        if (lt(w)) {
          if (at = lt(w), typeof at != "function") throw Error(a(150));
          return w = at.call(w), rt(C, z, w, G)
        }
        if (typeof w.then == "function") return At(C, z, zc(w), G);
        if (w.$$typeof === mt) return At(C, z, bc(C, w), G);
        Ac(C, w)
      }
      return typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint" ? (w = "" + w, z !== null && z.tag === 6 ? (l(C, z.sibling), G = r(z, w), G.return = C, C = G) : (l(C, z), G = Uo(w, C.mode, G), G.return = C, C = G), m(C)) : l(C, z)
    }
    return function(C, z, w, G) {
      try {
        Kr = 0;
        var at = At(C, z, w, G);
        return Bu = null, at
      } catch (ft) {
        if (ft === Yu || ft === xc) throw ft;
        var Xt = jl(29, ft, null, C.mode);
        return Xt.lanes = G, Xt.return = C, Xt
      }
    }
  }
  var Ja = ng(!0),
    ig = ng(!1),
    Ii = !1;

  function Zo(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: {
        pending: null,
        lanes: 0,
        hiddenCallbacks: null
      },
      callbacks: null
    }
  }

  function Ko(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    })
  }

  function Pi(t) {
    return {
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null
    }
  }

  function $i(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Kt & 2) !== 0) {
      var r = n.pending;
      return r === null ? e.next = e : (e.next = r.next, r.next = e), n.pending = e, e = gc(t), Xm(t, null, l), e
    }
    return mc(t, n, e, l), gc(t)
  }

  function Jr(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, Je(t, l)
    }
  }

  function Jo(t, e) {
    var l = t.updateQueue,
      n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var r = null,
        c = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var m = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          c === null ? r = c = m : c = c.next = m, l = l.next
        } while (l !== null);
        c === null ? r = c = e : c = c.next = e
      } else r = c = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: c,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e
  }
  var ko = !1;

  function kr() {
    if (ko) {
      var t = Hu;
      if (t !== null) throw t
    }
  }

  function Fr(t, e, l, n) {
    ko = !1;
    var r = t.updateQueue;
    Ii = !1;
    var c = r.firstBaseUpdate,
      m = r.lastBaseUpdate,
      p = r.shared.pending;
    if (p !== null) {
      r.shared.pending = null;
      var E = p,
        D = E.next;
      E.next = null, m === null ? c = D : m.next = D, m = E;
      var Y = t.alternate;
      Y !== null && (Y = Y.updateQueue, p = Y.lastBaseUpdate, p !== m && (p === null ? Y.firstBaseUpdate = D : p.next = D, Y.lastBaseUpdate = E))
    }
    if (c !== null) {
      var V = r.baseState;
      m = 0, Y = D = E = null, p = c;
      do {
        var M = p.lane & -536870913,
          H = M !== p.lane;
        if (H ? (qt & M) === M : (n & M) === M) {
          M !== 0 && M === Va && (ko = !0), Y !== null && (Y = Y.next = {
            lane: 0,
            tag: p.tag,
            payload: p.payload,
            callback: null,
            next: null
          });
          t: {
            var et = t,
              rt = p;M = e;
            var At = l;
            switch (rt.tag) {
              case 1:
                if (et = rt.payload, typeof et == "function") {
                  V = et.call(At, V, M);
                  break t
                }
                V = et;
                break t;
              case 3:
                et.flags = et.flags & -65537 | 128;
              case 0:
                if (et = rt.payload, M = typeof et == "function" ? et.call(At, V, M) : et, M == null) break t;
                V = U({}, V, M);
                break t;
              case 2:
                Ii = !0
            }
          }
          M = p.callback, M !== null && (t.flags |= 64, H && (t.flags |= 8192), H = r.callbacks, H === null ? r.callbacks = [M] : H.push(M))
        } else H = {
          lane: M,
          tag: p.tag,
          payload: p.payload,
          callback: p.callback,
          next: null
        }, Y === null ? (D = Y = H, E = V) : Y = Y.next = H, m |= M;
        if (p = p.next, p === null) {
          if (p = r.shared.pending, p === null) break;
          H = p, p = H.next, H.next = null, r.lastBaseUpdate = H, r.shared.pending = null
        }
      } while (!0);
      Y === null && (E = V), r.baseState = E, r.firstBaseUpdate = D, r.lastBaseUpdate = Y, c === null && (r.shared.lanes = 0), ua |= m, t.lanes = m, t.memoizedState = V
    }
  }

  function ag(t, e) {
    if (typeof t != "function") throw Error(a(191, t));
    t.call(e)
  }

  function ug(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) ag(l[t], e)
  }
  var ta = de(null),
    Nc = de(0);

  function rg(t, e) {
    t = wi, Mt(Nc, t), Mt(ta, e), wi = t | e.baseLanes
  }

  function Fo() {
    Mt(Nc, wi), Mt(ta, ta.current)
  }

  function Wo() {
    wi = Nc.current, B(ta), B(Nc)
  }
  var rl = de(null),
    _l = null;

  function ea(t) {
    var e = t.alternate;
    Mt(sl, sl.current & 1), Mt(rl, t), _l === null && (e === null || ta.current !== null || e.memoizedState !== null) && (_l = t)
  }

  function Io(t) {
    Mt(sl, sl.current), Mt(rl, t), _l === null && (_l = t)
  }

  function sg(t) {
    t.tag === 22 ? (Mt(sl, sl.current), Mt(rl, t), _l === null && (_l = t)) : la()
  }

  function la() {
    Mt(sl, sl.current), Mt(rl, rl.current)
  }

  function un(t) {
    B(rl), _l === t && (_l = null), B(sl)
  }
  var sl = de(0);

  function Wr(t, e) {
    Mt(rl, rl.current), Mt(sl, e)
  }

  function Po(t) {
    B(sl), B(rl), _l === t && (_l = null)
  }

  function Mc(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Sd(l) || Td(l))) return e
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return
      }
      e.sibling.return = e.return, e = e.sibling
    }
    return null
  }
  var Mi = 0,
    zt = null,
    ee = null,
    qe = null,
    Cc = !1,
    ju = !1,
    ka = !1,
    Dc = 0,
    Ir = 0,
    Lu = null,
    AS = 0;

  function ze() {
    throw Error(a(321))
  }

  function $o(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!an(t[l], e[l])) return !1;
    return !0
  }

  function th(t, e, l, n, r, c) {
    return Mi = c, zt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, nt.H = t === null || t.memoizedState === null ? Zg : Kg, ka = !1, c = l(n, r), ka = !1, ju && (c = fg(e, l, n, r)), cg(t), c
  }

  function cg(t) {
    nt.H = jc;
    var e = ee !== null && ee.next !== null;
    if (Mi = 0, qe = ee = zt = null, Cc = !1, Ir = 0, Lu = null, e) throw Error(a(300));
    t === null || Xe || (t = t.dependencies, t !== null && Tc(t) && (Xe = !0))
  }

  function fg(t, e, l, n) {
    zt = t;
    var r = 0;
    do {
      if (ju && (Lu = null), Ir = 0, ju = !1, 25 <= r) throw Error(a(301));
      if (r += 1, qe = ee = null, t.updateQueue != null) {
        var c = t.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0)
      }
      nt.H = HS, c = e(l, n)
    } while (ju);
    return c
  }

  function NS() {
    var t = nt.H,
      e = t.useState()[0];
    return e = typeof e.then == "function" ? Pr(e) : e, t = t.useState()[0], (ee !== null ? ee.memoizedState : null) !== t && (zt.flags |= 1024), e
  }

  function eh() {
    var t = Dc !== 0;
    return Dc = 0, t
  }

  function lh(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l
  }

  function nh(t) {
    if (Cc) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next
      }
      Cc = !1
    }
    Mi = 0, qe = ee = zt = null, ju = !1, Ir = Dc = 0, Lu = null
  }

  function El() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return qe === null ? zt.memoizedState = qe = t : qe = qe.next = t, qe
  }

  function De() {
    if (ee === null) {
      var t = zt.alternate;
      t = t !== null ? t.memoizedState : null
    } else t = ee.next;
    var e = qe === null ? zt.memoizedState : qe.next;
    if (e !== null) qe = e, ee = t;
    else {
      if (t === null) throw zt.alternate === null ? Error(a(467)) : Error(a(310));
      ee = t, t = {
        memoizedState: ee.memoizedState,
        baseState: ee.baseState,
        baseQueue: ee.baseQueue,
        queue: ee.queue,
        next: null
      }, qe === null ? zt.memoizedState = qe = t : qe = qe.next = t
    }
    return qe
  }

  function Rc() {
    return {
      lastEffect: null,
      events: null,
      stores: null,
      memoCache: null
    }
  }

  function Pr(t) {
    var e = Ir;
    return Ir += 1, Lu === null && (Lu = []), t = tg(Lu, t, e), e = zt, (qe === null ? e.memoizedState : qe.next) === null && (e = e.alternate, nt.H = e === null || e.memoizedState === null ? Zg : Kg), t
  }

  function wc(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Pr(t);
      if (t.$$typeof === K) return;
      if (t.$$typeof === mt) return ul(t)
    }
    throw Error(a(438, String(t)))
  }

  function ih(t) {
    var e = null,
      l = zt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = zt.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(r) {
          return r.slice()
        }),
        index: 0
      })))
    }
    if (e == null && (e = {
        data: [],
        index: 0
      }), l === null && (l = Rc(), zt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++) l[n] = Ze;
    return e.index++, l
  }

  function Ci(t, e) {
    return typeof e == "function" ? e(t) : e
  }

  function Uc(t) {
    var e = De();
    return ah(e, ee, t)
  }

  function ah(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = l;
    var r = t.baseQueue,
      c = n.pending;
    if (c !== null) {
      if (r !== null) {
        var m = r.next;
        r.next = c.next, c.next = m
      }
      e.baseQueue = r = c, n.pending = null
    }
    if (c = t.baseState, r === null) t.memoizedState = c;
    else {
      e = r.next;
      var p = m = null,
        E = null,
        D = e,
        Y = !1;
      do {
        var V = D.lane & -536870913;
        if (V !== D.lane ? (qt & V) === V : (Mi & V) === V) {
          var M = D.revertLane;
          if (M === 0) E !== null && (E = E.next = {
            lane: 0,
            revertLane: 0,
            gesture: null,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }), V === Va && (Y = !0);
          else if ((Mi & M) === M) {
            D = D.next, M === Va && (Y = !0);
            continue
          } else V = {
            lane: 0,
            revertLane: D.revertLane,
            gesture: null,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, E === null ? (p = E = V, m = c) : E = E.next = V, zt.lanes |= M, ua |= M;
          V = D.action, ka && l(c, V), c = D.hasEagerState ? D.eagerState : l(c, V)
        } else M = {
          lane: V,
          revertLane: D.revertLane,
          gesture: D.gesture,
          action: D.action,
          hasEagerState: D.hasEagerState,
          eagerState: D.eagerState,
          next: null
        }, E === null ? (p = E = M, m = c) : E = E.next = M, zt.lanes |= V, ua |= V;
        D = D.next
      } while (D !== null && D !== e);
      if (E === null ? m = c : E.next = p, !an(c, t.memoizedState) && (Xe = !0, Y && (l = Hu, l !== null))) throw l;
      t.memoizedState = c, t.baseState = m, t.baseQueue = E, n.lastRenderedState = c
    }
    return r === null && (n.lanes = 0), [t.memoizedState, n.dispatch]
  }

  function uh(t) {
    var e = De(),
      l = e.queue;
    if (l === null) throw Error(a(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch,
      r = l.pending,
      c = e.memoizedState;
    if (r !== null) {
      l.pending = null;
      var m = r = r.next;
      do c = t(c, m.action), m = m.next; while (m !== r);
      an(c, e.memoizedState) || (Xe = !0), e.memoizedState = c, e.baseQueue === null && (e.baseState = c), l.lastRenderedState = c
    }
    return [c, n]
  }

  function og(t, e, l) {
    var n = zt,
      r = De(),
      c = Rt;
    if (c) {
      if (l === void 0) throw Error(a(407));
      l = l()
    } else l = e();
    var m = !an((ee || r).memoizedState, l);
    if (m && (r.memoizedState = l, Xe = !0), r = r.queue, ch(mg.bind(null, n, r, t), [t]), t = r.getSnapshot !== e || m || qe !== null && (qe.memoizedState.tag & 1) !== 0, qu(t ? 9 : 8, {
        destroy: void 0
      }, dg.bind(null, n, r, l, e), null), t) {
      if (n.flags |= 2048, ne === null) throw Error(a(349));
      c || (Mi & 127) !== 0 || hg(n, e, l)
    }
    return l
  }

  function hg(t, e, l) {
    t.flags |= 16384, t = {
      getSnapshot: e,
      value: l
    }, e = zt.updateQueue, e === null ? (e = Rc(), zt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t))
  }

  function dg(t, e, l, n) {
    e.value = l, e.getSnapshot = n, gg(e) && _g(t)
  }

  function mg(t, e, l) {
    return l(function() {
      gg(e) && _g(t)
    })
  }

  function gg(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !an(t, l)
    } catch {
      return !0
    }
  }

  function _g(t) {
    var e = Ba(t, 2);
    e !== null && Gl(e, t, 2)
  }

  function rh(t) {
    var e = El();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ka) {
        Ct(!0);
        try {
          l()
        } finally {
          Ct(!1)
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ci,
      lastRenderedState: t
    }, e
  }

  function vg(t, e, l, n) {
    return t.baseState = l, ah(t, ee, typeof n == "function" ? n : Ci)
  }

  function MS(t, e, l, n, r) {
    if (Bc(t)) throw Error(a(485));
    if (t = e.action, t !== null) {
      var c = {
        payload: r,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          c.listeners.push(m)
        }
      };
      nt.T !== null ? l(!0) : c.isTransition = !1, n(c), l = e.pending, l === null ? (c.next = e.pending = c, pg(e, c)) : (c.next = l.next, e.pending = l.next = c)
    }
  }

  function pg(t, e) {
    var l = e.action,
      n = e.payload,
      r = t.state;
    if (e.isTransition) {
      var c = nt.T,
        m = {};
      m.types = c !== null ? c.types : null, nt.T = m;
      try {
        var p = l(r, n),
          E = nt.S;
        E !== null && E(m, p), yg(t, e, p)
      } catch (D) {
        sh(t, e, D)
      } finally {
        c !== null && m.types !== null && (c.types = m.types), nt.T = c
      }
    } else try {
      c = l(r, n), yg(t, e, c)
    } catch (D) {
      sh(t, e, D)
    }
  }

  function yg(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(function(n) {
      Sg(t, e, n)
    }, function(n) {
      return sh(t, e, n)
    }) : Sg(t, e, l)
  }

  function Sg(t, e, l) {
    e.status = "fulfilled", e.value = l, Tg(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, pg(t, l)))
  }

  function sh(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do e.status = "rejected", e.reason = l, Tg(e), e = e.next; while (e !== n)
    }
    t.action = null
  }

  function Tg(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++)(0, t[e])()
  }

  function bg(t, e) {
    return e
  }

  function Eg(t, e) {
    if (Rt) {
      var l = ne.formState;
      if (l !== null) {
        t: {
          var n = zt;
          if (Rt) {
            if (se) {
              e: {
                for (var r = se, c = Mn; r.nodeType !== 8;) {
                  if (!c) {
                    r = null;
                    break e
                  }
                  if (r = Dn(r.nextSibling), r === null) {
                    r = null;
                    break e
                  }
                }
                c = r.data,
                r = c === "F!" || c === "F" ? r : null
              }
              if (r) {
                se = Dn(r.nextSibling), n = r.data === "F!";
                break t
              }
            }
            ki(n)
          }
          n = !1
        }
        n && (e = l[0])
      }
    }
    return l = El(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: bg,
      lastRenderedState: e
    }, l.queue = n, l = Gg.bind(null, zt, n), n.dispatch = l, n = rh(!1), c = mh.bind(null, zt, !1, n.queue), n = El(), r = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = r, l = MS.bind(null, zt, r, c, l), r.dispatch = l, n.memoizedState = t, [e, l, !1]
  }

  function xg(t) {
    var e = De();
    return Og(e, ee, t)
  }

  function Og(t, e, l) {
    if (e = ah(t, e, bg)[0], t = Uc(Ci)[0], typeof e == "object" && e !== null && typeof e.then == "function") try {
      var n = Pr(e)
    } catch (m) {
      throw m === Yu ? xc : m
    } else n = e;
    e = De();
    var r = e.queue,
      c = r.dispatch;
    return l !== e.memoizedState && (zt.flags |= 2048, qu(9, {
      destroy: void 0
    }, CS.bind(null, r, l), null)), [n, c, t]
  }

  function CS(t, e) {
    t.action = e
  }

  function zg(t) {
    var e = De(),
      l = ee;
    if (l !== null) return Og(e, l, t);
    De(), e = e.memoizedState, l = De();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1]
  }

  function qu(t, e, l, n) {
    return t = {
      tag: t,
      create: l,
      deps: n,
      inst: e,
      next: null
    }, e = zt.updateQueue, e === null && (e = Rc(), zt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t
  }

  function Ag() {
    return De().memoizedState
  }

  function Hc(t, e, l, n) {
    var r = El();
    zt.flags |= t, r.memoizedState = qu(1 | e, {
      destroy: void 0
    }, l, n === void 0 ? null : n)
  }

  function Yc(t, e, l, n) {
    var r = De();
    n = n === void 0 ? null : n;
    var c = r.memoizedState.inst;
    ee !== null && n !== null && $o(n, ee.memoizedState.deps) ? r.memoizedState = qu(e, c, l, n) : (zt.flags |= t, r.memoizedState = qu(1 | e, c, l, n))
  }

  function Ng(t, e) {
    Hc(8390656, 8, t, e)
  }

  function ch(t, e) {
    Yc(2048, 8, t, e)
  }

  function DS(t) {
    zt.flags |= 4;
    var e = zt.updateQueue;
    if (e === null) e = Rc(), zt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t)
    }
  }

  function Mg(t) {
    var e = De().memoizedState;
    return DS({
        ref: e,
        nextImpl: t
      }),
      function() {
        if ((Kt & 2) !== 0) throw Error(a(440));
        return e.impl.apply(void 0, arguments)
      }
  }

  function Cg(t, e) {
    return Yc(4, 2, t, e)
  }

  function Dg(t, e) {
    return Yc(4, 4, t, e)
  }

  function Rg(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null)
      }
    }
    if (e != null) return t = t(), e.current = t,
      function() {
        e.current = null
      }
  }

  function wg(t, e, l) {
    l = l != null ? l.concat([t]) : null, Yc(4, 4, Rg.bind(null, e, t), l)
  }

  function fh() {}

  function Ug(t, e) {
    var l = De();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && $o(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t)
  }

  function Hg(t, e) {
    var l = De();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && $o(e, n[1])) return n[0];
    if (n = t(), ka) {
      Ct(!0);
      try {
        t()
      } finally {
        Ct(!1)
      }
    }
    return l.memoizedState = [n, e], n
  }

  function oh(t, e, l) {
    return l === void 0 || (Mi & 1073741824) !== 0 && (qt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Z_(), zt.lanes |= t, ua |= t, l)
  }

  function Yg(t, e, l, n) {
    return an(l, e) ? l : ta.current !== null ? (t = oh(t, l, n), an(t, e) || (Xe = !0), t) : (Mi & 106) === 0 || (Mi & 1073741824) !== 0 && (qt & 261930) === 0 ? (Xe = !0, t.memoizedState = l) : (t = Z_(), zt.lanes |= t, ua |= t, e)
  }

  function Bg(t, e, l, n, r) {
    var c = ct.p;
    ct.p = c !== 0 && 8 > c ? c : 8;
    var m = nt.T,
      p = {};
    p.types = m !== null ? m.types : null, nt.T = p, mh(t, !1, e, l);
    try {
      var E = r(),
        D = nt.S;
      if (D !== null && D(p, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var Y = zS(E, n);
        $r(t, e, Y, fn(t))
      } else $r(t, e, n, fn(t))
    } catch (V) {
      $r(t, e, {
        then: function() {},
        status: "rejected",
        reason: V
      }, fn())
    } finally {
      ct.p = c, m !== null && p.types !== null && (m.types = p.types), nt.T = m
    }
  }

  function RS() {}

  function hh(t, e, l, n) {
    if (t.tag !== 5) throw Error(a(476));
    var r = jg(t).queue;
    Bg(t, r, e, Ot, l === null ? RS : function() {
      return Lg(t), l(n)
    })
  }

  function jg(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Ot,
      baseState: Ot,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ci,
        lastRenderedState: Ot
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ci,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e
  }

  function Lg(t) {
    var e = jg(t);
    e.next === null && (e = t.alternate.memoizedState), $r(t, e.next.queue, {}, fn())
  }

  function dh() {
    return ul(ar)
  }

  function qg() {
    return De().memoizedState
  }

  function Xg() {
    return De().memoizedState
  }

  function wS(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = fn();
          t = Pi(l);
          var n = $i(e, t, l);
          n !== null && (Gl(n, e, l), Jr(n, e, l)), e = {
            cache: Xo()
          }, t.payload = e;
          return
      }
      e = e.return
    }
  }

  function US(t, e, l) {
    var n = fn();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Bc(t) ? Vg(e, l) : (l = Ro(t, e, l, n), l !== null && (Gl(l, t, n), Qg(l, e, n)))
  }

  function Gg(t, e, l) {
    var n = fn();
    $r(t, e, l, n)
  }

  function $r(t, e, l, n) {
    var r = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Bc(t)) Vg(e, r);
    else {
      var c = t.alternate;
      if (t.lanes === 0 && (c === null || c.lanes === 0) && (c = e.lastRenderedReducer, c !== null)) try {
        var m = e.lastRenderedState,
          p = c(m, l);
        if (r.hasEagerState = !0, r.eagerState = p, an(p, m)) return mc(t, e, r, 0), ne === null && dc(), !1
      } catch {}
      if (l = Ro(t, e, r, n), l !== null) return Gl(l, t, n), Qg(l, e, n), !0
    }
    return !1
  }

  function mh(t, e, l, n) {
    if (n = {
        lane: 2,
        revertLane: id(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Bc(t)) {
      if (e) throw Error(a(479))
    } else e = Ro(t, l, n, 2), e !== null && Gl(e, t, 2)
  }

  function Bc(t) {
    var e = t.alternate;
    return t === zt || e !== null && e === zt
  }

  function Vg(t, e) {
    ju = Cc = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e
  }

  function Qg(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, Je(t, l)
    }
  }
  var jc = {
      readContext: ul,
      use: wc,
      useCallback: ze,
      useContext: ze,
      useEffect: ze,
      useImperativeHandle: ze,
      useLayoutEffect: ze,
      useInsertionEffect: ze,
      useMemo: ze,
      useReducer: ze,
      useRef: ze,
      useState: ze,
      useDebugValue: ze,
      useDeferredValue: ze,
      useTransition: ze,
      useSyncExternalStore: ze,
      useId: ze,
      useHostTransitionStatus: ze,
      useFormState: ze,
      useActionState: ze,
      useOptimistic: ze,
      useMemoCache: ze,
      useCacheRefresh: ze,
      useEffectEvent: ze
    },
    Zg = {
      readContext: ul,
      use: wc,
      useCallback: function(t, e) {
        return El().memoizedState = [t, e === void 0 ? null : e], t
      },
      useContext: ul,
      useEffect: Ng,
      useImperativeHandle: function(t, e, l) {
        l = l != null ? l.concat([t]) : null, Hc(4194308, 4, Rg.bind(null, e, t), l)
      },
      useLayoutEffect: function(t, e) {
        return Hc(4194308, 4, t, e)
      },
      useInsertionEffect: function(t, e) {
        Hc(4, 2, t, e)
      },
      useMemo: function(t, e) {
        var l = El();
        e = e === void 0 ? null : e;
        var n = t();
        if (ka) {
          Ct(!0);
          try {
            t()
          } finally {
            Ct(!1)
          }
        }
        return l.memoizedState = [n, e], n
      },
      useReducer: function(t, e, l) {
        var n = El();
        if (l !== void 0) {
          var r = l(e);
          if (ka) {
            Ct(!0);
            try {
              l(e)
            } finally {
              Ct(!1)
            }
          }
        } else r = e;
        return n.memoizedState = n.baseState = r, t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: t,
          lastRenderedState: r
        }, n.queue = t, t = t.dispatch = US.bind(null, zt, t), [n.memoizedState, t]
      },
      useRef: function(t) {
        var e = El();
        return t = {
          current: t
        }, e.memoizedState = t
      },
      useState: function(t) {
        t = rh(t);
        var e = t.queue,
          l = Gg.bind(null, zt, e);
        return e.dispatch = l, [t.memoizedState, l]
      },
      useDebugValue: fh,
      useDeferredValue: function(t, e) {
        var l = El();
        return oh(l, t, e)
      },
      useTransition: function() {
        var t = rh(!1);
        return t = Bg.bind(null, zt, t.queue, !0, !1), El().memoizedState = t, [!1, t]
      },
      useSyncExternalStore: function(t, e, l) {
        var n = zt,
          r = El();
        if (Rt) {
          if (l === void 0) throw Error(a(407));
          l = l()
        } else {
          if (l = e(), ne === null) throw Error(a(349));
          (qt & 127) !== 0 || hg(n, e, l)
        }
        r.memoizedState = l;
        var c = {
          value: l,
          getSnapshot: e
        };
        return r.queue = c, Ng(mg.bind(null, n, c, t), [t]), n.flags |= 2048, qu(9, {
          destroy: void 0
        }, dg.bind(null, n, c, l, e), null), l
      },
      useId: function() {
        var t = El(),
          e = ne.identifierPrefix;
        if (Rt) {
          var l = ti,
            n = $n;
          l = (n & ~(1 << 32 - P(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Dc++, 0 < l && (e += "H" + l.toString(32)), e += "_"
        } else l = AS++, e = "_" + e + "r_" + l.toString(32) + "_";
        return t.memoizedState = e
      },
      useHostTransitionStatus: dh,
      useFormState: Eg,
      useActionState: Eg,
      useOptimistic: function(t) {
        var e = El();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return e.queue = l, e = mh.bind(null, zt, !0, l), l.dispatch = e, [t, e]
      },
      useMemoCache: ih,
      useCacheRefresh: function() {
        return El().memoizedState = wS.bind(null, zt)
      },
      useEffectEvent: function(t) {
        var e = El(),
          l = {
            impl: t
          };
        return e.memoizedState = l,
          function() {
            if ((Kt & 2) !== 0) throw Error(a(440));
            return l.impl.apply(void 0, arguments)
          }
      }
    },
    Kg = {
      readContext: ul,
      use: wc,
      useCallback: Ug,
      useContext: ul,
      useEffect: ch,
      useImperativeHandle: wg,
      useInsertionEffect: Cg,
      useLayoutEffect: Dg,
      useMemo: Hg,
      useReducer: Uc,
      useRef: Ag,
      useState: function() {
        return Uc(Ci)
      },
      useDebugValue: fh,
      useDeferredValue: function(t, e) {
        var l = De();
        return Yg(l, ee.memoizedState, t, e)
      },
      useTransition: function() {
        var t = Uc(Ci)[0],
          e = De().memoizedState;
        return [typeof t == "boolean" ? t : Pr(t), e]
      },
      useSyncExternalStore: og,
      useId: qg,
      useHostTransitionStatus: dh,
      useFormState: xg,
      useActionState: xg,
      useOptimistic: function(t, e) {
        var l = De();
        return vg(l, ee, t, e)
      },
      useMemoCache: ih,
      useCacheRefresh: Xg,
      useEffectEvent: Mg
    },
    HS = {
      readContext: ul,
      use: wc,
      useCallback: Ug,
      useContext: ul,
      useEffect: ch,
      useImperativeHandle: wg,
      useInsertionEffect: Cg,
      useLayoutEffect: Dg,
      useMemo: Hg,
      useReducer: uh,
      useRef: Ag,
      useState: function() {
        return uh(Ci)
      },
      useDebugValue: fh,
      useDeferredValue: function(t, e) {
        var l = De();
        return ee === null ? oh(l, t, e) : Yg(l, ee.memoizedState, t, e)
      },
      useTransition: function() {
        var t = uh(Ci)[0],
          e = De().memoizedState;
        return [typeof t == "boolean" ? t : Pr(t), e]
      },
      useSyncExternalStore: og,
      useId: qg,
      useHostTransitionStatus: dh,
      useFormState: zg,
      useActionState: zg,
      useOptimistic: function(t, e) {
        var l = De();
        return ee !== null ? vg(l, ee, t, e) : (l.baseState = t, [t, l.queue.dispatch])
      },
      useMemoCache: ih,
      useCacheRefresh: Xg,
      useEffectEvent: Mg
    };

  function gh(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : U({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l)
  }
  var _h = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = fn(),
        r = Pi(n);
      r.payload = e, l != null && (r.callback = l), e = $i(t, r, n), e !== null && (Gl(e, t, n), Jr(e, t, n))
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = fn(),
        r = Pi(n);
      r.tag = 1, r.payload = e, l != null && (r.callback = l), e = $i(t, r, n), e !== null && (Gl(e, t, n), Jr(e, t, n))
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = fn(),
        n = Pi(l);
      n.tag = 2, e != null && (n.callback = e), e = $i(t, n, l), e !== null && (Gl(e, t, l), Jr(e, t, l))
    }
  };

  function Jg(t, e, l, n, r, c, m) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, c, m) : e.prototype && e.prototype.isPureReactComponent ? !Lr(l, n) || !Lr(r, c) : !0
  }

  function kg(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && _h.enqueueReplaceState(e, e.state, null)
  }

  function Fa(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e) n !== "ref" && (l[n] = e[n])
    }
    if (t = t.defaultProps) {
      l === e && (l = U({}, l));
      for (var r in t) l[r] === void 0 && (l[r] = t[r])
    }
    return l
  }

  function Fg(t) {
    hc(t)
  }

  function Wg(t) {
    console.error(t)
  }

  function Ig(t) {
    hc(t)
  }

  function Lc(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, {
        componentStack: e.stack
      })
    } catch (n) {
      setTimeout(function() {
        throw n
      })
    }
  }

  function Pg(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      })
    } catch (r) {
      setTimeout(function() {
        throw r
      })
    }
  }

  function vh(t, e, l) {
    return l = Pi(l), l.tag = 3, l.payload = {
      element: null
    }, l.callback = function() {
      Lc(t, e)
    }, l
  }

  function $g(t) {
    return t = Pi(t), t.tag = 3, t
  }

  function t_(t, e, l, n) {
    var r = l.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var c = n.value;
      t.payload = function() {
        return r(c)
      }, t.callback = function() {
        Pg(e, l, n)
      }
    }
    var m = l.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (t.callback = function() {
      Pg(e, l, n), typeof r != "function" && (ra === null ? ra = new Set([this]) : ra.add(this));
      var p = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: p !== null ? p : ""
      })
    })
  }

  function YS(t, e, l, n, r) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && Xa(e, l, r, !0), l = rl.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return _l === null ? rf() : l.alternate === null && Ae === 0 && (Ae = 3), l.flags &= -257, l.flags |= 65536, l.lanes = r, n === Oc ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = new Set([n]) : e.add(n), ed(t, n, r)), !1;
          case 22:
            return l.flags |= 65536, n === Oc ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = new Set([n]) : l.add(n)), ed(t, n, r)), !1
        }
        throw Error(a(435, l.tag))
      }
      return ed(t, n, r), rf(), !1
    }
    if (Rt) return e = rl.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = r, n !== Bo && (t = Error(a(422), {
      cause: n
    }), Gr(zn(t, l)))) : (n !== Bo && (e = Error(a(423), {
      cause: n
    }), Gr(zn(e, l))), t = t.current.alternate, t.flags |= 65536, r &= -r, t.lanes |= r, n = zn(n, l), r = vh(t.stateNode, n, r), Jo(t, r), Ae !== 4 && (Ae = 2)), !1;
    var c = Error(a(520), {
      cause: n
    });
    if (c = zn(c, l), rs === null ? rs = [c] : rs.push(c), Ae !== 4 && (Ae = 2), e === null) return !0;
    n = zn(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = r & -r, l.lanes |= t, t = vh(l.stateNode, n, t), Jo(l, t), !1;
        case 1:
          if (e = l.type, c = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (ra === null || !ra.has(c)))) return l.flags |= 65536, r &= -r, l.lanes |= r, r = $g(r), t_(r, t, l, n), Jo(l, r), !1;
          break;
        case 22:
          if (l.memoizedState !== null) return l.flags |= 65536, !1
      }
      l = l.return
    } while (l !== null);
    return !1
  }
  var ph = Error(a(461)),
    Xe = !1;

  function ke(t, e, l, n) {
    e.child = t === null ? ig(e, null, l, n) : Ja(e, t.child, l, n)
  }

  function e_(t, e, l, n, r) {
    l = l.render;
    var c = e.ref;
    if ("ref" in n) {
      var m = {};
      for (var p in n) p !== "ref" && (m[p] = n[p])
    } else m = n;
    return Ga(e), n = th(t, e, l, m, c, r), p = eh(), t !== null && !Xe ? (lh(t, e, r), Di(t, e, r)) : (Rt && p && pc(e), e.flags |= 1, ke(t, e, n, r), e.child)
  }

  function l_(t, e, l, n, r) {
    if (t === null) {
      var c = l.type;
      return typeof c == "function" && !wo(c) && c.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = c, n_(t, e, c, n, r)) : (t = _c(l.type, null, n, e, e.mode, r), t.ref = e.ref, t.return = e, e.child = t)
    }
    if (c = t.child, !zh(t, r)) {
      var m = c.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Lr, l(m, n) && t.ref === e.ref) return Di(t, e, r)
    }
    return e.flags |= 1, t = Oi(c, n), t.ref = e.ref, t.return = e, e.child = t
  }

  function n_(t, e, l, n, r) {
    if (t !== null) {
      var c = t.memoizedProps;
      if (Lr(c, n) && t.ref === e.ref)
        if (Xe = !1, e.pendingProps = n = c, zh(t, r))(t.flags & 131072) !== 0 && (Xe = !0);
        else return e.lanes = t.lanes, Di(t, e, r)
    }
    return yh(t, e, l, n, r)
  }

  function i_(t, e, l, n) {
    var r = n.children,
      c = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, r = 0; n !== null;) r = r | n.lanes | n.childLanes, n = n.sibling;
          n = r & ~c
        } else n = 0, e.child = null;
        return a_(t, e, c, l, n)
      }
      if ((l & 536870912) !== 0) e.memoizedState = {
        baseLanes: 0,
        cachePool: null
      }, t !== null && Ec(e, c !== null ? c.cachePool : null), c !== null ? rg(e, c) : Fo(), sg(e);
      else return n = e.lanes = 536870912, a_(t, e, c !== null ? c.baseLanes | l : l, l, n)
    } else c !== null ? (Ec(e, c.cachePool), rg(e, c), la(), e.memoizedState = null) : (t !== null && Ec(e, null), Fo(), la());
    return ke(t, e, r, l), e.child
  }

  function ts(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling
  }

  function a_(t, e, l, n, r) {
    var c = Vo();
    return c = c === null ? null : {
      parent: Le._currentValue,
      pool: c
    }, e.memoizedState = {
      baseLanes: l,
      cachePool: c
    }, t !== null && Ec(e, null), Fo(), sg(e), t !== null && Xa(t, e, n, !0), e.childLanes = r, null
  }

  function qc(t, e) {
    return e = Xc({
      mode: e.mode,
      children: e.children
    }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e
  }

  function u_(t, e, l) {
    return Ja(e, t.child, null, l), t = qc(e, e.pendingProps), t.flags |= 2, un(e), e.memoizedState = null, t
  }

  function BS(t, e, l) {
    var n = e.pendingProps,
      r = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Rt) {
        if (n.mode === "hidden") return t = qc(e, n), e.lanes = 536870912, t.memoizedState = {
          baseLanes: 0,
          cachePool: null
        }, ts(null, t);
        if (Io(e), (t = se) ? (t = Rv(t, Mn), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
            dehydrated: t,
            treeContext: Ki !== null ? {
              id: $n,
              overflow: ti
            } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, l = Vm(t), l.return = e, e.child = l, Pe = e, se = null)) : t = null, t === null) throw ki(e);
        return e.lanes = 536870912, null
      }
      return qc(e, n)
    }
    var c = t.memoizedState;
    if (c !== null) {
      var m = c.dehydrated;
      if (Io(e), r)
        if (e.flags & 256) e.flags &= -257, e = u_(t, e, l);
        else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;
      else throw Error(a(558));
      else if (Xe || Xa(t, e, l, !1), r = (l & t.childLanes) !== 0, Xe || r) {
        if (ta.current === null) {
          if (n = ne, n !== null && (m = Wn(n, l), m !== 0 && m !== c.retryLane)) throw c.retryLane = m, Ba(t, m), Gl(n, t, m), ph;
          rf()
        }
        e = u_(t, e, l)
      } else t = c.treeContext, se = Dn(m.nextSibling), Pe = e, Rt = !0, Ji = null, Mn = !1, t !== null && Km(e, t), e = qc(e, n), e.flags |= 134221824;
      return e
    }
    return t = Oi(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t
  }

  function Xu(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(a(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816)
    }
  }

  function yh(t, e, l, n, r) {
    return Ga(e), l = th(t, e, l, n, void 0, r), n = eh(), t !== null && !Xe ? (lh(t, e, r), Di(t, e, r)) : (Rt && n && pc(e), e.flags |= 1, ke(t, e, l, r), e.child)
  }

  function r_(t, e, l, n, r, c) {
    return Ga(e), e.updateQueue = null, l = fg(e, n, l, r), cg(t), n = eh(), t !== null && !Xe ? (lh(t, e, c), Di(t, e, c)) : (Rt && n && pc(e), e.flags |= 1, ke(t, e, l, c), e.child)
  }

  function s_(t, e, l, n, r) {
    if (Ga(e), e.stateNode === null) {
      var c = Du,
        m = l.contextType;
      typeof m == "object" && m !== null && (c = ul(m)), c = new l(n, c), e.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = _h, e.stateNode = c, c._reactInternals = e, c = e.stateNode, c.props = n, c.state = e.memoizedState, c.refs = {}, Zo(e), m = l.contextType, c.context = typeof m == "object" && m !== null ? ul(m) : Du, c.state = e.memoizedState, m = l.getDerivedStateFromProps, typeof m == "function" && (gh(e, l, m, n), c.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (m = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), m !== c.state && _h.enqueueReplaceState(c, c.state, null), Fr(e, n, c, r), kr(), c.state = e.memoizedState), typeof c.componentDidMount == "function" && (e.flags |= 4194308), n = !0
    } else if (t === null) {
      c = e.stateNode;
      var p = e.memoizedProps,
        E = Fa(l, p);
      c.props = E;
      var D = c.context,
        Y = l.contextType;
      m = Du, typeof Y == "object" && Y !== null && (m = ul(Y));
      var V = l.getDerivedStateFromProps;
      Y = typeof V == "function" || typeof c.getSnapshotBeforeUpdate == "function", p = e.pendingProps !== p, Y || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (p || D !== m) && kg(e, c, n, m), Ii = !1;
      var M = e.memoizedState;
      c.state = M, Fr(e, n, c, r), kr(), D = e.memoizedState, p || M !== D || Ii ? (typeof V == "function" && (gh(e, l, V, n), D = e.memoizedState), (E = Ii || Jg(e, l, E, n, M, D, m)) ? (Y || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = D), c.props = n, c.state = D, c.context = m, n = E) : (typeof c.componentDidMount == "function" && (e.flags |= 4194308), n = !1)
    } else {
      c = e.stateNode, Ko(t, e), m = e.memoizedProps, Y = Fa(l, m), c.props = Y, V = e.pendingProps, M = c.context, D = l.contextType, E = Du, typeof D == "object" && D !== null && (E = ul(D)), p = l.getDerivedStateFromProps, (D = typeof p == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m !== V || M !== E) && kg(e, c, n, E), Ii = !1, M = e.memoizedState, c.state = M, Fr(e, n, c, r), kr();
      var H = e.memoizedState;
      m !== V || M !== H || Ii || t !== null && t.dependencies !== null && Tc(t.dependencies) ? (typeof p == "function" && (gh(e, l, p, n), H = e.memoizedState), (Y = Ii || Jg(e, l, Y, n, M, H, E) || t !== null && t.dependencies !== null && Tc(t.dependencies)) ? (D || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(n, H, E), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(n, H, E)), typeof c.componentDidUpdate == "function" && (e.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || m === t.memoizedProps && M === t.memoizedState || (e.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === t.memoizedProps && M === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = H), c.props = n, c.state = H, c.context = E, n = Y) : (typeof c.componentDidUpdate != "function" || m === t.memoizedProps && M === t.memoizedState || (e.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === t.memoizedProps && M === t.memoizedState || (e.flags |= 1024), n = !1)
    }
    return c = n, Xu(t, e), n = (e.flags & 128) !== 0, c || n ? (c = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : c.render(), e.flags |= 1, t !== null && n ? (e.child = Ja(e, t.child, null, r), e.child = Ja(e, null, l, r)) : ke(t, e, l, r), e.memoizedState = c.state, t = e.child) : t = Di(t, e, r), t
  }

  function c_(t, e, l, n) {
    return La(), e.flags |= 256, ke(t, e, l, n), e.child
  }
  var Sh = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };

  function Th(t) {
    return {
      baseLanes: t,
      cachePool: Pm()
    }
  }

  function bh(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= cn), t
  }

  function f_(t, e, l) {
    var n = e.pendingProps,
      r = !1,
      c = (e.flags & 128) !== 0,
      m;
    if ((m = c) || (m = t !== null && t.memoizedState === null ? !1 : (sl.current & 2) !== 0), m && (r = !0, e.flags &= -129), m = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Rt) {
        if (r ? ea(e) : la(), (t = se) ? (t = Rv(t, Mn), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
            dehydrated: t,
            treeContext: Ki !== null ? {
              id: $n,
              overflow: ti
            } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, l = Vm(t), l.return = e, e.child = l, Pe = e, se = null)) : t = null, t === null) throw ki(e);
        return Td(t) ? e.lanes = 32 : e.lanes = 536870912, null
      }
      return c = n.children, n = n.fallback, r ? (la(), r = e.mode, c = Xc({
        mode: "hidden",
        children: c
      }, r), n = ja(n, r, l, null), c.return = e, n.return = e, c.sibling = n, e.child = c, n = e.child, n.memoizedState = Th(l), n.childLanes = bh(t, m, l), e.memoizedState = Sh, ts(null, n)) : (ea(e), Eh(e, c))
    }
    var p = t.memoizedState;
    if (p !== null) {
      var E = p.dehydrated;
      if (E !== null) return jS(t, e, c, m, n, E, p, l)
    }
    return r ? (la(), r = n.fallback, c = e.mode, p = t.child, E = p.sibling, n = Oi(p, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = p.subtreeFlags & 1206910976, E !== null ? r = Oi(E, r) : (r = ja(r, c, l, null), r.flags |= 2), r.return = e, n.return = e, n.sibling = r, e.child = n, ts(null, n), n = e.child, r = t.child.memoizedState, r === null ? r = Th(l) : (c = r.cachePool, c !== null ? (p = Le._currentValue, c = c.parent !== p ? {
      parent: p,
      pool: p
    } : c) : c = Pm(), r = {
      baseLanes: r.baseLanes | l,
      cachePool: c
    }), n.memoizedState = r, n.childLanes = bh(t, m, l), e.memoizedState = Sh, ts(t.child, n)) : (ea(e), l = t.child, t = l.sibling, l = Oi(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (m = e.deletions, m === null ? (e.deletions = [t], e.flags |= 16) : m.push(t)), e.child = l, e.memoizedState = null, l)
  }

  function Eh(t, e) {
    return e = Xc({
      mode: "visible",
      children: e
    }, t.mode), e.return = t, t.child = e
  }

  function Xc(t, e) {
    return t = jl(22, t, null, e), t.lanes = 0, t
  }

  function Gc(t, e, l) {
    return Ja(e, t.child, null, l), t = Eh(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t
  }

  function jS(t, e, l, n, r, c, m, p) {
    if (l) return e.flags & 256 ? (ea(e), e.flags &= -257, Gc(t, e, p)) : e.memoizedState !== null ? (la(), e.child = t.child, e.flags |= 128, null) : (la(), c = r.fallback, m = e.mode, r = Xc({
      mode: "visible",
      children: r.children
    }, m), c = ja(c, m, p, null), c.flags |= 2, r.return = e, c.return = e, r.sibling = c, e.child = r, Ja(e, t.child, null, p), r = e.child, r.memoizedState = Th(p), r.childLanes = bh(t, n, p), e.memoizedState = Sh, ts(null, r));
    if (ea(e), Td(c)) {
      if (n = c.nextSibling && c.nextSibling.dataset, n) var E = n.dgst;
      return n = E, n !== "" && (r = Error(a(419)), r.stack = "", r.digest = n, Gr({
        value: r,
        source: null,
        stack: null
      })), Gc(t, e, p)
    }
    if (Xe || Xa(t, e, p, !1), n = (p & t.childLanes) !== 0, Xe || n) {
      if (ta.current !== null) return Gc(t, e, p);
      if (n = ne, n !== null && (r = Wn(n, p), r !== 0 && r !== m.retryLane)) throw m.retryLane = r, Ba(t, r), Gl(n, t, r), ph;
      return Sd(c) || rf(), Gc(t, e, p)
    }
    return Sd(c) ? (e.flags |= 192, e.child = t.child, null) : (t = m.treeContext, se = Dn(c.nextSibling), Pe = e, Rt = !0, Ji = null, Mn = !1, t !== null && Km(e, t), e = Eh(e, r.children), e.flags |= 134221824, e)
  }

  function o_(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), Sc(t.return, e, l)
  }

  function h_(t) {
    for (var e = null; t !== null;) {
      var l = t.alternate;
      l !== null && Mc(l) === null && (e = t), t = t.sibling
    }
    return e
  }

  function Vc(t, e, l, n, r, c) {
    var m = t.memoizedState;
    m === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: r,
      treeForkCount: c
    } : (m.isBackwards = e, m.rendering = null, m.renderingStartTime = 0, m.last = n, m.tail = l, m.tailMode = r, m.treeForkCount = c)
  }

  function xh(t) {
    var e = t.child;
    for (t.child = null; e !== null;) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l
    }
  }

  function Oh(t, e, l) {
    var n = e.pendingProps,
      r = n.revealOrder,
      c = n.tail;
    n = n.children;
    var m = sl.current;
    if (e.flags & 128) return Wr(e, m), null;
    var p = (m & 2) !== 0;
    if (p ? (m = m & 1 | 2, e.flags |= 128) : m &= 1, Wr(e, m), r === "backwards" && t !== null ? (xh(t), ke(t, e, n, l), xh(t)) : ke(t, e, n, l), n = Rt ? Xr : 0, !p && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
      if (t.tag === 13) t.memoizedState !== null && o_(t, l, e);
      else if (t.tag === 19) o_(t, l, e);
      else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue
      }
      if (t === e) break t;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) break t;
        t = t.return
      }
      t.sibling.return = t.return, t = t.sibling
    }
    switch (r) {
      case "backwards":
        l = h_(e.child), l === null ? (r = e.child, e.child = null) : (r = l.sibling, l.sibling = null, xh(e)), Vc(e, !0, r, null, c, n);
        break;
      case "unstable_legacy-backwards":
        for (l = null, r = e.child, e.child = null; r !== null;) {
          if (t = r.alternate, t !== null && Mc(t) === null) {
            e.child = r;
            break
          }
          t = r.sibling, r.sibling = l, l = r, r = t
        }
        Vc(e, !0, l, null, c, n);
        break;
      case "together":
        Vc(e, !1, null, null, void 0, n);
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = h_(e.child), l === null ? (r = e.child, e.child = null) : (r = l.sibling, l.sibling = null), Vc(e, !1, r, l, c, n)
    }
    return e.child
  }

  function d_(t, e, l) {
    var n = e.pendingProps;
    return Fi(e, e.type, n.value), ke(t, e, n.children, l), e.child
  }

  function Di(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), ua |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (Xa(t, e, l, !1), (l & e.childLanes) === 0) return null
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(a(153));
    if (e.child !== null) {
      for (t = e.child, l = Oi(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null;) t = t.sibling, l = l.sibling = Oi(t, t.pendingProps), l.return = e;
      l.sibling = null
    }
    return e.child
  }

  function zh(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Tc(t)))
  }

  function LS(t, e, l) {
    switch (e.tag) {
      case 3:
        Wl(e, e.stateNode.containerInfo), Fi(e, Le, t.memoizedState.cache), La();
        break;
      case 27:
      case 5:
        Ee(e);
        break;
      case 4:
        Wl(e, e.stateNode.containerInfo);
        break;
      case 10:
        Fi(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return e.flags |= 128, Io(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null) return ea(e), e.flags |= 128, null;
          n = Xa(t, e, l, !1);
          var r = e.child.childLanes;
          return n || (l & r) !== 0 ? f_(t, e, l) : (ea(e), t = Di(t, e, l), t !== null ? t.sibling : null)
        }
        ea(e);
        break;
      case 19:
        if (e.flags & 128) return Oh(t, e, l);
        if (r = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (Xa(t, e, l, !1), n = (l & e.childLanes) !== 0), r) {
          if (n) return Oh(t, e, l);
          e.flags |= 128
        }
        if (r = e.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), Wr(e, sl.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, i_(t, e, l, e.pendingProps);
      case 24:
        Fi(e, Le, t.memoizedState.cache)
    }
    return Di(t, e, l)
  }

  function m_(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Xe = !0;
      else {
        if (!zh(t, l) && (e.flags & 128) === 0) return Xe = !1, LS(t, e, l);
        Xe = (t.flags & 131072) !== 0
      }
    else Xe = !1, Rt && (e.flags & 1048576) !== 0 && Zm(e, Xr, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = Za(e.elementType), e.type = t, typeof t == "function") wo(t) ? (n = Fa(t, n), e.tag = 1, e = s_(null, e, t, n, l)) : (e.tag = 0, e = yh(null, e, t, n, l));
          else {
            if (t != null) {
              var r = t.$$typeof;
              if (r === k) {
                e.tag = 11, e = e_(null, e, t, n, l);
                break t
              } else if (r === ot) {
                e.tag = 14, e = l_(null, e, t, n, l);
                break t
              } else if (r === mt) {
                e.tag = 10, e.type = t, e = d_(null, e, l);
                break t
              }
            }
            throw e = yt(t) || t, Error(a(306, e, ""))
          }
        }
        return e;
      case 0:
        return yh(t, e, e.type, e.pendingProps, l);
      case 1:
        return n = e.type, r = Fa(n, e.pendingProps), s_(t, e, n, r, l);
      case 3:
        t: {
          if (Wl(e, e.stateNode.containerInfo), t === null) throw Error(a(387));n = e.pendingProps;
          var c = e.memoizedState;r = c.element,
          Ko(t, e),
          Fr(e, n, null, l);
          var m = e.memoizedState;
          if (n = m.cache, Fi(e, Le, n), n !== c.cache && qo(e, [Le], l, !0), kr(), n = m.element, c.isDehydrated)
            if (c = {
                element: n,
                isDehydrated: !1,
                cache: m.cache
              }, e.updateQueue.baseState = c, e.memoizedState = c, e.flags & 256) {
              e = c_(t, e, n, l);
              break t
            } else if (n !== r) {
            r = zn(Error(a(424)), e), Gr(r), e = c_(t, e, n, l);
            break t
          } else
            for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, se = Dn(t.firstChild), Pe = e, Rt = !0, Ji = null, Mn = !0, l = ig(e, null, n, l), e.child = l; l;) l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (La(), n === r) {
              e = Di(t, e, l);
              break t
            }
            ke(t, e, n, l)
          }
          e = e.child
        }
        return e;
      case 26:
        return Xu(t, e), t === null ? (l = Lv(e.type, null, e.pendingProps, null)) ? e.memoizedState = l : Rt || (e.stateNode = pv(e.type, e.pendingProps, Zt.current, e)) : e.memoizedState = Lv(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
      case 27:
        return Ee(e), t === null && Rt && (n = e.stateNode = Hv(e.type, e.pendingProps, Zt.current), Pe = e, Mn = !0, r = se, fa(e.type) ? (bd = r, se = Dn(n.firstChild)) : se = r), ke(t, e, e.pendingProps.children, l), Xu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Rt && ((r = n = se) && (n = wT(n, e.type, e.pendingProps, Mn), n !== null ? (e.stateNode = n, Pe = e, se = Dn(n.firstChild), Mn = !1, r = !0) : r = !1), r || ki(e)), Ee(e), r = e.type, c = e.pendingProps, m = t !== null ? t.memoizedProps : null, n = c.children, dd(r, c) ? n = null : m !== null && dd(r, m) && (e.flags |= 32), e.memoizedState !== null && (r = th(t, e, NS, null, null, l), ar._currentValue = r), Xu(t, e), ke(t, e, n, l), e.child;
      case 6:
        return t === null && Rt && ((t = l = se) && (l = UT(l, e.pendingProps, Mn), l !== null ? (e.stateNode = l, Pe = e, se = null, t = !0) : t = !1), t || ki(e)), null;
      case 13:
        return f_(t, e, l);
      case 4:
        return Wl(e, e.stateNode.containerInfo), n = e.pendingProps, t === null ? e.child = Ja(e, null, n, l) : ke(t, e, n, l), e.child;
      case 11:
        return e_(t, e, e.type, e.pendingProps, l);
      case 7:
        return n = e.pendingProps, Xu(t, e), ke(t, e, n, l), e.child;
      case 8:
        return ke(t, e, e.pendingProps.children, l), e.child;
      case 12:
        return ke(t, e, e.pendingProps.children, l), e.child;
      case 10:
        return d_(t, e, l);
      case 9:
        return r = e.type._context, n = e.pendingProps.children, Ga(e), r = ul(r), n = n(r), e.flags |= 1, ke(t, e, n, l), e.child;
      case 14:
        return l_(t, e, e.type, e.pendingProps, l);
      case 15:
        return n_(t, e, e.type, e.pendingProps, l);
      case 19:
        return Oh(t, e, l);
      case 31:
        return BS(t, e, l);
      case 22:
        return i_(t, e, l, e.pendingProps);
      case 24:
        return Ga(e), n = ul(Le), t === null ? (r = Vo(), r === null && (r = ne, c = Xo(), r.pooledCache = c, c.refCount++, c !== null && (r.pooledCacheLanes |= l), r = c), e.memoizedState = {
          parent: n,
          cache: r
        }, Zo(e), Fi(e, Le, r)) : ((t.lanes & l) !== 0 && (Ko(t, e), Fr(e, null, null, l), kr()), r = t.memoizedState, c = e.memoizedState, r.parent !== n ? (r = {
          parent: n,
          cache: n
        }, e.memoizedState = r, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = r), Fi(e, Le, n)) : (n = c.cache, Fi(e, Le, n), n !== r.cache && qo(e, [Le], l, !0))), ke(t, e, e.pendingProps.children, l), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Rt && pc(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : Xu(t, e), ke(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps
    }
    throw Error(a(156, e.tag))
  }

  function Ri(t) {
    t.flags |= 4
  }

  function Ah(t, e, l, n, r) {
    var c;
    if ((c = (t.mode & 32) !== 0) && (c = l === null ? Vv(e, n) : Vv(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), c) {
      if (t.flags |= 16777216, (r & 335544128) === r)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (F_()) t.flags |= 8192;
      else throw Ka = Oc, Qo
    } else t.flags &= -16777217
  }

  function g_(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;
    else if (t.flags |= 16777216, !Qv(e))
      if (F_()) t.flags |= 8192;
      else throw Ka = Oc, Qo
  }

  function Qc(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? re() : 536870912, t.lanes |= e, Ku |= e)
  }

  function es(t, e) {
    if (!Rt) switch (t.tailMode) {
      case "visible":
        break;
      case "collapsed":
        for (var l = t.tail, n = null; l !== null;) l.alternate !== null && (n = l), l = l.sibling;
        n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
        break;
      default:
        for (e = t.tail, l = null; e !== null;) e.alternate !== null && (l = e), e = e.sibling;
        l === null ? t.tail = null : l.sibling = null
    }
  }

  function ce(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      n = 0;
    if (e)
      for (var r = t.child; r !== null;) l |= r.lanes | r.childLanes, n |= r.subtreeFlags & 1206910976, n |= r.flags & 1206910976, r.return = t, r = r.sibling;
    else
      for (r = t.child; r !== null;) l |= r.lanes | r.childLanes, n |= r.subtreeFlags, n |= r.flags, r.return = t, r = r.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e
  }

  function qS(t, e, l) {
    var n = e.pendingProps;
    switch (Yo(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ce(e), null;
      case 1:
        return ce(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Ni(Le), Ul(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Uu(e) ? Ri(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, jo())), ce(e), null;
      case 26:
        var r = e.type,
          c = e.memoizedState;
        return t === null ? (Ri(e), c !== null ? (ce(e), g_(e, c)) : (ce(e), Ah(e, r, null, n, l))) : c ? c !== t.memoizedState ? (Ri(e), ce(e), g_(e, c)) : (ce(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Ri(e), ce(e), Ah(e, r, t, n, l)), null;
      case 27:
        if (Il(e), l = Zt.current, r = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && Ri(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(a(166));
            return ce(e), e.subtreeFlags &= -33554433, null
          }
          t = Ue.current, Uu(e) ? Jm(e) : (t = Hv(r, n, l), e.stateNode = t, Ri(e))
        }
        return ce(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Il(e), r = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && Ri(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(a(166));
            return ce(e), e.subtreeFlags &= -33554433, null
          }
          if (c = Ue.current, Uu(e)) Jm(e);
          else {
            var m = hs(Zt.current);
            switch (c) {
              case 1:
                c = m.createElementNS("http://www.w3.org/2000/svg", r);
                break;
              case 2:
                c = m.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                break;
              default:
                switch (r) {
                  case "svg":
                    c = m.createElementNS("http://www.w3.org/2000/svg", r);
                    break;
                  case "math":
                    c = m.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                    break;
                  case "script":
                    c = m.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(c.firstChild);
                    break;
                  case "select":
                    c = typeof n.is == "string" ? m.createElement("select", {
                      is: n.is
                    }) : m.createElement("select"), n.multiple ? c.multiple = !0 : n.size && (c.size = n.size);
                    break;
                  default:
                    c = typeof n.is == "string" ? m.createElement(r, {
                      is: n.is
                    }) : m.createElement(r)
                }
            }
            c[Be] = e, c[je] = n;
            t: for (m = e.child; m !== null;) {
              if (m.tag === 5 || m.tag === 6) c.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue
              }
              if (m === e) break t;
              for (; m.sibling === null;) {
                if (m.return === null || m.return === e) break t;
                m = m.return
              }
              m.sibling.return = m.return, m = m.sibling
            }
            e.stateNode = c;
            t: switch (fl(c, r, n), r) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1
            }
            n && Ri(e)
          }
        }
        return ce(e), e.subtreeFlags &= -33554433, Ah(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l), null;
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && Ri(e);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(a(166));
          if (t = Zt.current, Uu(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, r = Pe, r !== null) switch (r.tag) {
              case 27:
              case 5:
                n = r.memoizedProps
            }
            t[Be] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || mv(t.nodeValue, l)), t || ki(e, !0)
          } else t = hs(t).createTextNode(n), t[Be] = e, e.stateNode = t
        }
        return ce(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Uu(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(a(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(a(557));
              t[Be] = e
            } else La(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            ce(e), t = !1
          } else l = jo(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t) return e.flags & 256 ? (un(e), e) : (un(e), null);
          if ((e.flags & 128) !== 0) throw Error(a(558))
        }
        return ce(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (r = Uu(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!r) throw Error(a(318));
              if (r = e.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(a(317));
              r[Be] = e
            } else La(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            ce(e), r = !1
          } else r = jo(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = r), r = !0;
          if (!r) return e.flags & 256 ? (un(e), e) : (un(e), null)
        }
        return un(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, r = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (r = n.alternate.memoizedState.cachePool.pool), c = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (c = n.memoizedState.cachePool.pool), c !== r && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Qc(e, e.updateQueue), ce(e), null);
      case 4:
        return Ul(), t === null && sd(e.stateNode.containerInfo), e.flags |= 67108864, ce(e), null;
      case 10:
        return Ni(e.type), ce(e), null;
      case 19:
        if (Po(e), n = e.memoizedState, n === null) return ce(e), null;
        if (r = (e.flags & 128) !== 0, c = n.rendering, c === null)
          if (r) es(n, !1);
          else {
            if (Ae !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null;) {
                if (c = Mc(t), c !== null) {
                  for (e.flags |= 128, es(n, !1), t = c.updateQueue, e.updateQueue = t, Qc(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null;) Gm(l, t), l = l.sibling;
                  return Wr(e, sl.current & 1 | 2), Rt && zi(e, n.treeForkCount), e.child
                }
                t = t.sibling
              }
            n.tail !== null && gt() > lf && (e.flags |= 128, r = !0, es(n, !1), e.lanes = 4194304)
          }
        else {
          if (!r)
            if (t = Mc(c), t !== null) {
              if (e.flags |= 128, r = !0, t = t.updateQueue, e.updateQueue = t, Qc(e, t), es(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !c.alternate && !Rt) return ce(e), null
            } else 2 * gt() - n.renderingStartTime > lf && l !== 536870912 && (e.flags |= 128, r = !0, es(n, !1), e.lanes = 4194304);
          n.isBackwards ? (c.sibling = e.child, e.child = c) : (t = n.last, t !== null ? t.sibling = c : e.child = c, n.last = c)
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (l = t; l !== null;) {
              if (l.alternate !== null) {
                l = !1;
                break t
              }
              l = l.sibling
            }
            l = !0
          }
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = gt(), t.sibling = null, c = sl.current, c = r ? c & 1 | 2 : c & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || Rt ? Wr(e, c) : (l = c, Mt(rl, e), Mt(sl, l), _l === null && (_l = e)), Rt && zi(e, n.treeForkCount), t
        }
        return ce(e), null;
      case 22:
      case 23:
        return un(e), Wo(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (ce(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : ce(e), l = e.updateQueue, l !== null && Qc(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && B(Qa), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Ni(Le), ce(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, ce(e), null
    }
    throw Error(a(156, e.tag))
  }

  function XS(t, e) {
    switch (Yo(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Ni(Le), Ul(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Il(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (un(e), e.alternate === null) throw Error(a(340));
          La()
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (un(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null) throw Error(a(340));
          La()
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Po(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ul(), null;
      case 10:
        return Ni(e.type), null;
      case 22:
      case 23:
        return un(e), Wo(), t !== null && B(Qa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Ni(Le), null;
      case 25:
        return null;
      default:
        return null
    }
  }

  function __(t, e) {
    switch (Yo(e), e.tag) {
      case 3:
        Ni(Le), Ul();
        break;
      case 26:
      case 27:
      case 5:
        Il(e);
        break;
      case 4:
        Ul();
        break;
      case 31:
        e.memoizedState !== null && un(e);
        break;
      case 13:
        un(e);
        break;
      case 19:
        Po(e);
        break;
      case 10:
        Ni(e.type);
        break;
      case 22:
      case 23:
        un(e), Wo(), t !== null && B(Qa);
        break;
      case 24:
        Ni(Le)
    }
  }

  function ls(t, e) {
    try {
      var l = e.updateQueue,
        n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var r = n.next;
        l = r;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var c = l.create,
              m = l.inst;
            n = c(), m.destroy = n
          }
          l = l.next
        } while (l !== r)
      }
    } catch (p) {
      Pt(e, e.return, p)
    }
  }

  function na(t, e, l) {
    try {
      var n = e.updateQueue,
        r = n !== null ? n.lastEffect : null;
      if (r !== null) {
        var c = r.next;
        n = c;
        do {
          if ((n.tag & t) === t) {
            var m = n.inst,
              p = m.destroy;
            if (p !== void 0) {
              m.destroy = void 0, r = e;
              var E = l,
                D = p;
              try {
                D()
              } catch (Y) {
                Pt(r, E, Y)
              }
            }
          }
          n = n.next
        } while (n !== c)
      }
    } catch (Y) {
      Pt(e, e.return, Y)
    }
  }

  function v_(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        ug(e, l)
      } catch (n) {
        Pt(t, t.return, n)
      }
    }
  }

  function p_(t, e, l) {
    l.props = Fa(t.type, t.memoizedProps), l.state = t.memoizedState;
    try {
      l.componentWillUnmount()
    } catch (n) {
      Pt(t, e, n)
    }
  }

  function ei(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var r = t.stateNode,
              c = Ei(t.memoizedProps, r);
            (r.ref === null || r.ref.name !== c) && (r.ref = Ov(c)), n = r.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var m = new on(t);
              y(t.child, !1, DT, m, void 0, void 0), t.stateNode = m
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode
        }
        typeof l == "function" ? t.refCleanup = l(n) : l.current = n
      }
    } catch (p) {
      Pt(t, e, p)
    }
  }

  function cl(t, e) {
    var l = t.ref,
      n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function") try {
        n()
      } catch (r) {
        Pt(t, e, r)
      } finally {
        t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null)
      } else if (typeof l == "function") try {
        l(null)
      } catch (r) {
        Pt(t, e, r)
      } else l.current = null
  }

  function Zc(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++) Dv(t.stateNode, e[l])
  }

  function y_(t) {
    for (var e = t.return; e !== null && (Mh(e) && Dv(t.stateNode, e.stateNode), !Nh(e));) e = e.return
  }

  function ns(t) {
    for (var e = t.return; e !== null && (Mh(e) && RT(t.stateNode, e.stateNode), !Nh(e));) e = e.return
  }

  function Nh(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27
  }

  function Mh(t) {
    return t && t.tag === 7 && t.stateNode !== null
  }

  function Ch(t) {
    var e = t.type,
      l = t.memoizedProps,
      n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet)
      }
    }
    catch (r) {
      Pt(t, t.return, r)
    }
  }

  function Dh(t, e, l) {
    try {
      var n = t.stateNode;
      dT(n, t.type, l, e), n[je] = e
    } catch (r) {
      Pt(t, t.return, r)
    }
  }

  function S_(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && fa(t.type) || t.tag === 4
  }

  function Rh(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || S_(t.return)) return null;
        t = t.return
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
        if (t.tag === 27 && fa(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child
      }
      if (!(t.flags & 2)) return t.stateNode
    }
  }

  function wh(t, e, l, n) {
    var r = t.tag;
    if (r === 5 || r === 6) r = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(r, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(r), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Pn)), Zc(t, n), Qt = !0;
    else if (r !== 4 && (r === 27 && (Zc(t, n), n = null, fa(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (wh(t, e, l, n), t = t.sibling; t !== null;) wh(t, e, l, n), t = t.sibling
  }

  function Kc(t, e, l, n) {
    var r = t.tag;
    if (r === 5 || r === 6) r = t.stateNode, e ? l.insertBefore(r, e) : l.appendChild(r), Zc(t, n), Qt = !0;
    else if (r !== 4 && (r === 27 && (Zc(t, n), n = null, fa(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Kc(t, e, l, n), t = t.sibling; t !== null;) Kc(t, e, l, n), t = t.sibling
  }

  function T_(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var n = t.type, r = e.attributes; r.length;) e.removeAttributeNode(r[0]);
      fl(e, n, l), e[Be] = t, e[je] = l
    } catch (c) {
      Pt(t, t.return, c)
    }
  }
  var Jc = !1,
    rn = null;

  function b_(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Jc = !0)
  }
  var li = null;

  function E_() {
    var t = li;
    return li = null, t
  }
  var Ll = 0;

  function Gu(t, e, l, n, r) {
    return Ll = 0, x_(t.child, e, l, n, r)
  }

  function x_(t, e, l, n, r) {
    for (var c = !1; t !== null;) {
      if (t.tag === 5) {
        var m = t.stateNode;
        if (n !== null) {
          var p = _d(m);
          n.push(p), p.view && (c = !0)
        } else c || _d(m).view && (c = !0);
        Jc = !0, Ev(m, Ll === 0 ? e : e + "_" + Ll, l), Ll++
      } else(t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && r || x_(t.child, e, l, n, r) && (c = !0));
      t = t.sibling
    }
    return c
  }

  function ni(t, e) {
    for (; t !== null;) t.tag === 5 ? xv(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ni(t.child, e)), t = t.sibling
  }

  function kc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if ((t.tag !== 22 || t.memoizedState === null) && (kc(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto") throw Error(a(544));
          var l = e.name;
          e = xi(e.default, e.share), e !== "none" && (Gu(t, l, e, null, !1) || ni(t.child, !1))
        }
        t = t.sibling
      }
  }

  function Uh(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode,
        n = t.memoizedProps,
        r = Ei(n, l),
        c = xi(n.default, l.paired ? n.share : n.enter);
      c !== "none" ? Gu(t, r, c, null, !1) ? (kc(t), l.paired || e || Wu(t, n.onEnter)) : ni(t.child, !1) : kc(t)
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) Uh(t, e), t = t.sibling;
    else kc(t)
  }

  function Hh(t) {
    if (rn !== null && rn.size !== 0) {
      var e = rn;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps,
                n = l.name;
              if (n != null && n !== "auto") {
                var r = e.get(n);
                if (r !== void 0) {
                  var c = xi(l.default, l.share);
                  if (c !== "none" && (Gu(t, n, c, null, !1) ? (c = t.stateNode, r.paired = c, c.paired = r, Wu(t, l.onShare)) : ni(t.child, !1)), e.delete(n), e.size === 0) break
                }
              }
            }
            Hh(t)
          }
          t = t.sibling
        }
    }
  }

  function Yh(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps,
        l = Ei(e, t.stateNode),
        n = rn !== null ? rn.get(l) : void 0,
        r = xi(e.default, n !== void 0 ? e.share : e.exit);
      r !== "none" && (Gu(t, l, r, null, !1) ? n !== void 0 ? (r = t.stateNode, n.paired = r, r.paired = n, rn.delete(l), Wu(t, e.onShare)) : Wu(t, e.onExit) : ni(t.child, !1)), rn !== null && Hh(t)
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) Yh(t), t = t.sibling;
    else rn !== null && Hh(t)
  }

  function O_(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          l = Ei(e, t.stateNode);
        e = xi(e.default, e.update), t.flags &= -5, e !== "none" && Gu(t, l, e, t.memoizedState = [], !1)
      } else(t.subtreeFlags & 33554432) !== 0 && O_(t);
      t = t.sibling
    }
  }

  function Bh(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ni(t.child, !1))
          }
          Bh(t)
        }
        t = t.sibling
      }
  }

  function Fc(t) {
    if (t.tag === 30) t.stateNode.paired = null, ni(t.child, !1), Bh(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) Fc(t), t = t.sibling;
    else Bh(t)
  }

  function z_(t) {
    for (t = t.child; t !== null;) t.tag === 30 ? ni(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && z_(t), t = t.sibling
  }

  function jh(t, e, l, n, r, c, m) {
    for (var p = !1; e !== null;) {
      if (e.tag === 5) {
        var E = e.stateNode;
        if (c !== null && Ll < c.length) {
          var D = c[Ll],
            Y = _d(E);
          (D.view || Y.view) && (p = !0);
          var V;
          if (V = (t.flags & 4) === 0)
            if (Y.clip) V = !0;
            else {
              V = D.rect;
              var M = Y.rect;
              V = V.y !== M.y || V.x !== M.x || V.height !== M.height || V.width !== M.width
            } V && (t.flags |= 4), Y.abs ? Y = !D.abs : (D = D.rect, Y = Y.rect, Y = D.height !== Y.height || D.width !== Y.width), Y && (t.flags |= 32)
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Ev(E, Ll === 0 ? l : l + "_" + Ll, r), p && (t.flags & 4) !== 0 || (li === null && (li = []), li.push(E, Ll === 0 ? n : n + "_" + Ll, e.memoizedProps)), Ll++
      } else(e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && m ? t.flags |= e.flags & 32 : jh(t, e.child, l, n, r, c, m) && (p = !0));
      e = e.sibling
    }
    return p
  }

  function A_(t, e) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var l = t.memoizedProps,
          n = t.stateNode,
          r = Ei(l, n),
          c = xi(l.default, l.update),
          m;
        m = t.memoizedState, t.memoizedState = null, n = t;
        var p = t.child;
        Ll = 0, r = jh(n, p, r, r, c, m, !1), (t.flags & 4) !== 0 && r && Wu(t, l.onUpdate)
      } else(t.subtreeFlags & 33554432) !== 0 && A_(t);
      t = t.sibling
    }
  }
  var $e = !1,
    Ft = !1,
    ii = !1,
    Lh = !1,
    N_ = typeof WeakSet == "function" ? WeakSet : Set,
    tl = null,
    ai = !1,
    is = !1,
    Wc = !1,
    qh = !1;

  function GS(t, e, l) {
    if (t = t.containerInfo, od = ur, t = Rm(t), zo(t)) {
      if ("selectionStart" in t) var n = {
        start: t.selectionStart,
        end: t.selectionEnd
      };
      else t: {
        n = (n = t.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var c = r.anchorOffset,
            m = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, m.nodeType
          } catch {
            n = null;
            break t
          }
          var p = 0,
            E = -1,
            D = -1,
            Y = 0,
            V = 0,
            M = t,
            H = null;
          e: for (;;) {
            for (var et; M !== n || c !== 0 && M.nodeType !== 3 || (E = p + c), M !== m || r !== 0 && M.nodeType !== 3 || (D = p + r), M.nodeType === 3 && (p += M.nodeValue.length), (et = M.firstChild) !== null;) H = M, M = et;
            for (;;) {
              if (M === t) break e;
              if (H === n && ++Y === c && (E = p), H === m && ++V === r && (D = p), (et = M.nextSibling) !== null) break;
              M = H, H = M.parentNode
            }
            M = et
          }
          n = E === -1 || D === -1 ? null : {
            start: E,
            end: D
          }
        } else n = null
      }
      n = n || {
        start: 0,
        end: 0
      }
    } else n = null;
    for (hd = {
        focusedElem: t,
        selectionRange: n
      }, ur = !1, l = (l & 335544064) === l, tl = e, e = l ? 9270 : 1024; tl !== null;) {
      if (t = tl, l && (n = t.deletions, n !== null))
        for (c = 0; c < n.length; c++) l && Yh(n[c]);
      if (t.alternate === null && (t.flags & 2) !== 0) l && b_(t), Ic(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && Yh(n), Ic(l);
            continue
          } else if (n !== null && n.memoizedState !== null) {
            l && b_(t), Ic(l);
            continue
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, tl = n) : (l && O_(t), Ic(l))
      }
    }
    rn = null
  }

  function Ic(t) {
    for (; tl !== null;) {
      var e = tl,
        l = t,
        n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((r & 1024) !== 0 && n !== null) {
            l = void 0, r = n.memoizedProps, n = n.memoizedState;
            var c = e.stateNode;
            try {
              var m = Fa(e.type, r);
              l = c.getSnapshotBeforeUpdate(m, n), c.__reactInternalSnapshotBeforeUpdate = l
            } catch (p) {
              Pt(e, e.return, p)
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9) yd(n);
            else if (l === 1) switch (n.nodeName) {
              case "HEAD":
              case "HTML":
              case "BODY":
                yd(n);
                break;
              default:
                n.textContent = ""
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && n !== null && (l = Ei(n.memoizedProps, n.stateNode), r = e.memoizedProps, r = xi(r.default, r.update), r !== "none" && Gu(n, l, r, n.memoizedState = [], !0));
          break;
        default:
          if ((r & 1024) !== 0) throw Error(a(163))
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, tl = n;
        break
      }
      tl = e.return
    }
  }

  function M_(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ui(t, l), n & 4 && ls(5, l);
        break;
      case 1:
        if (ui(t, l), n & 4)
          if (t = l.stateNode, e === null) try {
            t.componentDidMount()
          } catch (m) {
            Pt(l, l.return, m)
          } else {
            var r = Fa(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(r, e, t.__reactInternalSnapshotBeforeUpdate)
            } catch (m) {
              Pt(l, l.return, m)
            }
          }
        n & 64 && v_(l), n & 512 && ei(l, l.return);
        break;
      case 3:
        if (ui(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null) switch (l.child.tag) {
            case 27:
            case 5:
              e = l.child.stateNode;
              break;
            case 1:
              e = l.child.stateNode
          }
          try {
            ug(t, e)
          } catch (m) {
            Pt(l, l.return, m)
          }
        }
        break;
      case 27:
        e === null && n & 4 && T_(l);
      case 26:
      case 5:
        ui(t, l), e === null && n & 4 && Ch(l), n & 512 && ei(l, l.return);
        break;
      case 12:
        ui(t, l);
        break;
      case 31:
        ui(t, l), n & 4 && w_(t, l);
        break;
      case 13:
        ui(t, l), n & 4 && U_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = tT.bind(null, l), HT(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || $e, !n) {
          var c = e !== null && e.memoizedState !== null || Ft;
          e = $e, r = Ft, $e = n, (Ft = c) && !r ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), Vn(t, l, n)) : ui(t, l), $e = e, Ft = r
        }
        break;
      case 30:
        ui(t, l), n & 512 && ei(l, l.return);
        break;
      case 7:
        n & 512 && ei(l, l.return);
      default:
        ui(t, l)
    }
  }

  function Xh(t, e) {
    for (t = t.child; t !== null;) C_(t, e), t = t.sibling
  }

  function C_(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none"
          } else {
            var r = t.stateNode,
              c = t.memoizedProps.style,
              m = c != null && c.hasOwnProperty("display") ? c.display : null;
            r.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim()
          }
        } catch (E) {
          Pt(t, t.return, E)
        }
        Gh(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Qt = !0
        } catch (E) {
          Pt(t, t.return, E)
        }
        break;
      case 18:
        try {
          var p = t.stateNode;
          e ? bv(p, !0) : bv(t.stateNode, !1)
        } catch (E) {
          Pt(t, t.return, E)
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Xh(t, e);
        break;
      default:
        Xh(t, e)
    }
  }

  function Gh(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null;) {
        t: {
          var l = t,
            n = e;
          switch (l.tag) {
            case 4:
              C_(l, n);
              break t;
            case 22:
              l.memoizedState === null && Gh(l, n);
              break t;
            default:
              Gh(l, n)
          }
        }
        t = t.sibling
      }
  }

  function D_(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, D_(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && lc(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null
  }
  var ge = null,
    ql = !1;

  function Xn(t, e, l) {
    for (l = l.child; l !== null;) R_(t, e, l), l = l.sibling
  }

  function R_(t, e, l) {
    if (st && typeof st.onCommitFiberUnmount == "function") try {
      st.onCommitFiberUnmount(St, l)
    } catch {}
    switch (l.tag) {
      case 26:
        Ft || cl(l, e), Xn(t, e, l), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ft && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ft || cl(l, e), ns(l);
        var n = ge,
          r = ql;
        fa(l.type) && (ge = l.stateNode, ql = !1), Xn(t, e, l), Yv(l.stateNode, l.type, l.memoizedProps), ge = n, ql = r;
        break;
      case 5:
        Ft || cl(l, e), ns(l);
      case 6:
        if (l.tag === 6 && ns(l), n = ge, r = ql, ge = null, Xn(t, e, l), ge = n, ql = r, ge !== null)
          if (ql) try {
            (ge.nodeType === 9 ? ge.body : ge.nodeName === "HTML" ? ge.ownerDocument.body : ge).removeChild(l.stateNode), Qt = !0
          } catch (c) {
            Pt(l, e, c)
          } else try {
            ge.removeChild(l.stateNode), Qt = !0
          } catch (c) {
            Pt(l, e, c)
          }
        break;
      case 18:
        ge !== null && (ql ? (t = ge, Tv(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, l.stateNode), rr(t)) : Tv(ge, l.stateNode));
        break;
      case 4:
        n = ge, r = ql, ge = l.stateNode.containerInfo, ql = !0, Xn(t, e, l), ge = n, ql = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        na(2, l, e), Ft || na(4, l, e), Xn(t, e, l);
        break;
      case 1:
        Ft || (cl(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && p_(l, e, n)), Xn(t, e, l);
        break;
      case 21:
        Xn(t, e, l);
        break;
      case 22:
        Ft = (n = Ft) || l.memoizedState !== null, Xn(t, e, l), Ft = n;
        break;
      case 30:
        cl(l, e), Xn(t, e, l);
        break;
      case 7:
        Ft || cl(l, e), Xn(t, e, l);
        break;
      default:
        Xn(t, e, l)
    }
  }

  function w_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        rr(t)
      } catch (l) {
        Pt(e, e.return, l)
      }
    }
  }

  function U_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
      rr(t)
    } catch (l) {
      Pt(e, e.return, l)
    }
  }

  function VS(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new N_), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new N_), e;
      default:
        throw Error(a(435, t.tag))
    }
  }

  function Pc(t, e) {
    var l = VS(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var r = eT.bind(null, t, n);
        n.then(r, r)
      }
    })
  }

  function xl(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var c = n[r],
          m = t,
          p = e,
          E = p;
        t: for (; E !== null;) {
          switch (E.tag) {
            case 27:
              if (fa(E.type)) {
                ge = E.stateNode, ql = !1;
                break t
              }
              break;
            case 5:
              ge = E.stateNode, ql = !1;
              break t;
            case 3:
            case 4:
              ge = E.stateNode.containerInfo, ql = !0;
              break t
          }
          E = E.return
        }
        if (ge === null) throw Error(a(160));
        R_(m, p, c), ge = null, ql = !1, m = c.alternate, m !== null && (m.return = null), c.return = null
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) H_(e, t, l), e = e.sibling
  }
  var Gn = null;

  function H_(t, e, l) {
    var n = t.alternate,
      r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (r & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var c = 0; c < n.length; c++) {
            var m = n[c];
            m.ref.impl = m.nextImpl
          }
        xl(e, t, l), Ol(t), r & 4 && (na(3, t, t.return), ls(3, t), na(5, t, t.return));
        break;
      case 1:
        xl(e, t, l), Ol(t), r & 512 && (Ft || n === null || cl(n, n.return)), r & 64 && $e && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (c = Gn, xl(e, t, l), Ol(t), r & 512 && (Ft || n === null || cl(n, n.return)), r & 4)
          if (r = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if ($e) t.stateNode = pv(t.type, t.memoizedProps, e.containerInfo, t);
                else {
                  t: {
                    e = t.type,
                    l = t.memoizedProps,
                    r = c.ownerDocument || c;e: switch (e) {
                      case "title":
                        n = r.getElementsByTagName("title")[0], (!n || n[Cr] || n[Be] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = r.createElement(e), r.head.insertBefore(n, r.querySelector("head > title"))), fl(n, e, l), n[Be] = t, Ie(n), e = n;
                        break t;
                      case "link":
                        if (c = Gv("link", "href", r).get(e + (l.href || ""))) {
                          for (m = 0; m < c.length; m++)
                            if (n = c[m], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              c.splice(m, 1);
                              break e
                            }
                        }
                        n = r.createElement(e), fl(n, e, l), r.head.appendChild(n);
                        break;
                      case "meta":
                        if (c = Gv("meta", "content", r).get(e + (l.content || ""))) {
                          for (m = 0; m < c.length; m++)
                            if (n = c[m], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              c.splice(m, 1);
                              break e
                            }
                        }
                        n = r.createElement(e), fl(n, e, l), r.head.appendChild(n);
                        break;
                      default:
                        throw Error(a(468, e))
                    }
                    n[Be] = t,
                    Ie(n),
                    e = n
                  }
                  t.stateNode = e
                }
        else $e || zd(c, t.type, t.stateNode);
        else t.stateNode = Xv(c, l, t.memoizedProps);
        else r !== l ? (r === null ? (e = n.stateNode, e === null || Ft || e.parentNode.removeChild(e)) : r.count--, l === null ? $e || zd(c, t.type, t.stateNode) : Xv(c, l, t.memoizedProps)) : l === null && t.stateNode !== null && Dh(t, t.memoizedProps, n.memoizedProps);
        break;
      case 27:
        xl(e, t, l), Ol(t), r & 512 && (Ft || n === null || cl(n, n.return)), n !== null && r & 4 && Dh(t, t.memoizedProps, n.memoizedProps);
        break;
      case 5:
        if (c = ii, ii = !1, xl(e, t, l), ii = c, Ol(t), r & 512 && (Ft || n === null || cl(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            xu(e, ""), Qt = !0
          } catch (Y) {
            Pt(t, t.return, Y)
          }
        }
        r & 4 && t.stateNode != null && (e = t.memoizedProps, Dh(t, e, n !== null ? n.memoizedProps : e)), r & 1024 && (Lh = !0);
        break;
      case 6:
        if (xl(e, t, l), Ol(t), r & 4) {
          if (t.stateNode === null) throw Error(a(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Qt = !0
          } catch (Y) {
            Pt(t, t.return, Y)
          }
        }
        break;
      case 3:
        if (Qt = !1, mf = null, c = Gn, Gn = ds(e.containerInfo), xl(e, t, l), Gn = c, Ol(t), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          rr(e.containerInfo)
        } catch (Y) {
          Pt(t, t.return, Y)
        }
        Lh && (Lh = !1, Y_(t)), Qt = !1;
        break;
      case 4:
        r = ii, ii = $e, n = lm(), c = Gn, Gn = ds(t.stateNode.containerInfo), xl(e, t, l), Ol(t), Gn = c, Qt && is && (Wc = !0), Qt = n, ii = r;
        break;
      case 12:
        xl(e, t, l), Ol(t);
        break;
      case 31:
        xl(e, t, l), Ol(t), r & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Pc(t, e)));
        break;
      case 13:
        xl(e, t, l), Ol(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (ef = gt()), r & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Pc(t, e)));
        break;
      case 22:
        c = t.memoizedState !== null, m = n !== null && n.memoizedState !== null;
        var p = $e,
          E = Ft,
          D = ii;
        $e = p || c, ii = D || c, Ft = E || m, xl(e, t, l), Ft = E, ii = D, $e = p, Ol(t), r & 8192 && (e = t.stateNode, e._visibility = c ? e._visibility & -2 : e._visibility | 1, !c || n === null || m || $e || Ft || (e = m || Ft, l = $e, n = Ft, $e = c || $e, Ft = e, ia(t, 2), $e = l, Ft = n), !c && ii || Xh(t, c)), r & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Pc(t, l))));
        break;
      case 19:
        xl(e, t, l), Ol(t), r & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Pc(t, e)));
        break;
      case 30:
        r & 512 && (Ft || n === null || cl(n, n.return)), r = lm(), c = is, m = (l & 335544064) === l, p = t.memoizedProps, is = m && xi(p.default, p.update) !== "none", xl(e, t, l), Ol(t), m && n !== null && Qt && (t.flags |= 4), is = c, Qt = r;
        break;
      case 21:
        break;
      case 7:
        r & 512 && (Ft || n === null || cl(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        xl(e, t, l), Ol(t)
    }
  }

  function Ol(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null;) {
          if (S_(n)) {
            l = n;
            break
          }
          n = n.return
        }
        n = null;
        for (var r = t.return; r !== null;) {
          if (Mh(r)) {
            var c = r.stateNode;
            n === null ? n = [c] : n.push(c)
          }
          if (Nh(r)) break;
          r = r.return
        }
        var m = n;
        if (l == null) throw Error(a(160));
        switch (l.tag) {
          case 27:
            var p = l.stateNode,
              E = Rh(t);
            Kc(t, E, p, m);
            break;
          case 5:
            var D = l.stateNode;
            l.flags & 32 && (xu(D, ""), l.flags &= -33);
            var Y = Rh(t);
            Kc(t, Y, D, m);
            break;
          case 3:
          case 4:
            var V = l.stateNode.containerInfo,
              M = Rh(t);
            wh(t, M, V, m);
            break;
          default:
            throw Error(a(161))
        }
      } catch (H) {
        Pt(t, t.return, H)
      }
      t.flags &= -3
    }
    e & 4096 && (t.flags &= -4097)
  }

  function Y_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        Y_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, ur = !0, e.reset(), ur = !1), t = t.sibling
      }
  }

  function Vu(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null;) B_(e, t), e = e.sibling;
    else A_(e)
  }

  function B_(t, e) {
    var l = t.alternate;
    if (l === null) Uh(t, !1);
    else switch (t.tag) {
      case 3:
        if (qh = ai = !1, E_(), Vu(e, t), !ai && !Wc) {
          if (t = li, t !== null)
            for (var n = 0; n < t.length; n += 3) {
              l = t[n];
              var r = t[n + 1];
              xv(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate({
                opacity: [0, 0],
                pointerEvents: ["none", "none"]
              }, {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(" + r + ")"
              })
            }
          t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate({
            opacity: [0, 0],
            pointerEvents: ["none", "none"]
          }, {
            duration: 0,
            fill: "forwards",
            pseudoElement: "::view-transition-group(root)"
          }), t.animate({
            width: [0, 0],
            height: [0, 0]
          }, {
            duration: 0,
            fill: "forwards",
            pseudoElement: "::view-transition"
          })), qh = !0
        }
        li = null;
        break;
      case 5:
        Vu(e, t);
        break;
      case 4:
        n = ai, ai = !1, Vu(e, t), ai && (Wc = !0), ai = n;
        break;
      case 22:
        t.memoizedState === null && (l.memoizedState !== null ? Uh(t, !1) : Vu(e, t));
        break;
      case 30:
        n = ai, r = E_(), ai = !1, Vu(e, t), ai && (t.flags |= 4);
        var c = t.memoizedProps,
          m = t.stateNode;
        e = Ei(c, m), m = Ei(l.memoizedProps, m);
        var p = xi(c.default, c.update);
        p === "none" ? e = !1 : (c = l.memoizedState, l.memoizedState = null, l = t.child, Ll = 0, e = jh(t, l, e, m, p, c, !0), Ll !== (c === null ? 0 : c.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Wu(t, t.memoizedProps.onUpdate), li = r) : r !== null && (r.push.apply(r, li), li = r), ai = (t.flags & 32) !== 0 ? !0 : n;
        break;
      default:
        Vu(e, t)
    }
  }

  function ui(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) M_(t, e.alternate, e), e = e.sibling
  }

  function ia(t, e) {
    for (t = t.child; t !== null;) {
      var l = t,
        n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          na(4, l, l.return), ia(l, n);
          break;
        case 1:
          cl(l, l.return);
          var r = l.stateNode;
          typeof r.componentWillUnmount == "function" && p_(l, l.return, r), ia(l, n);
          break;
        case 27:
          (n & 2) !== 0 && Yv(l.stateNode, l.type, l.memoizedProps);
        case 5:
          cl(l, l.return), l.tag !== 5 && l.tag !== 27 || ns(l), ia(l, n);
          break;
        case 6:
          ns(l);
          break;
        case 26:
          cl(l, l.return), r = l.stateNode, l.memoizedState !== null || r === null || Ft || r.parentNode.removeChild(r), ia(l, n);
          break;
        case 22:
          l.memoizedState === null && ia(l, n);
          break;
        case 30:
          cl(l, l.return), ia(l, n);
          break;
        case 7:
          cl(l, l.return);
        default:
          ia(l, n)
      }
      t = t.sibling
    }
  }

  function Vn(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null;) {
      var n = e.alternate,
        r = t,
        c = e,
        m = c.flags,
        p = (l & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Vn(r, c, l), ls(4, c);
          break;
        case 1:
          if (Vn(r, c, l), n = c, r = n.stateNode, typeof r.componentDidMount == "function") try {
            r.componentDidMount()
          } catch (Y) {
            Pt(n, n.return, Y)
          }
          if (n = c, r = n.updateQueue, r !== null) {
            var E = n.stateNode;
            try {
              var D = r.shared.hiddenCallbacks;
              if (D !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < D.length; r++) ag(D[r], E)
            } catch (Y) {
              Pt(n, n.return, Y)
            }
          }
          p && m & 64 && v_(c), ei(c, c.return);
          break;
        case 27:
          (l & 2) !== 0 && T_(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || y_(c), Vn(r, c, l), p && n === null && m & 4 && Ch(c), ei(c, c.return);
          break;
        case 6:
          y_(c);
          break;
        case 26:
          E = c.stateNode, c.memoizedState !== null || E === null || $e || zd(ds(E.ownerDocument), c.type, E), Vn(r, c, l), p && n === null && m & 4 && Ch(c), ei(c, c.return);
          break;
        case 12:
          Vn(r, c, l);
          break;
        case 31:
          Vn(r, c, l), p && m & 4 && w_(r, c);
          break;
        case 13:
          Vn(r, c, l), p && m & 4 && U_(r, c);
          break;
        case 22:
          c.memoizedState === null && Vn(r, c, l), ei(c, c.return);
          break;
        case 30:
          Vn(r, c, l), ei(c, c.return);
          break;
        case 7:
          ei(c, c.return);
        default:
          Vn(r, c, l)
      }
      e = e.sibling
    }
  }

  function Vh(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Vr(l))
  }

  function Qh(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Vr(t))
  }

  function Cn(t, e, l, n) {
    var r = (l & 335544064) === l;
    if (e.subtreeFlags & (r ? 10262 : 10256))
      for (e = e.child; e !== null;) j_(t, e, l, n), e = e.sibling;
    else r && z_(e)
  }

  function j_(t, e, l, n) {
    var r = (l & 335544064) === l;
    r && e.alternate === null && e.return !== null && e.return.alternate !== null && Fc(e);
    var c = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Cn(t, e, l, n), c & 2048 && ls(9, e);
        break;
      case 1:
        Cn(t, e, l, n);
        break;
      case 3:
        Cn(t, e, l, n), r && qh && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), c & 2048 && (c = null, e.alternate !== null && (c = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== c && (e.refCount++, c != null && Vr(c)));
        break;
      case 12:
        if (c & 2048) {
          Cn(t, e, l, n), c = e.stateNode;
          try {
            var m = e.memoizedProps,
              p = m.id,
              E = m.onPostCommit;
            typeof E == "function" && E(p, e.alternate === null ? "mount" : "update", c.passiveEffectDuration, -0)
          } catch (D) {
            Pt(e, e.return, D)
          }
        } else Cn(t, e, l, n);
        break;
      case 31:
        Cn(t, e, l, n);
        break;
      case 13:
        Cn(t, e, l, n);
        break;
      case 23:
        break;
      case 22:
        m = e.stateNode, p = e.alternate, e.memoizedState !== null ? (r && p !== null && p.memoizedState === null && Fc(p), m._visibility & 2 ? Cn(t, e, l, n) : as(t, e)) : (r && p !== null && p.memoizedState !== null && Fc(e), m._visibility & 2 ? Cn(t, e, l, n) : (m._visibility |= 2, Qu(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1))), c & 2048 && Vh(p, e);
        break;
      case 24:
        Cn(t, e, l, n), c & 2048 && Qh(e.alternate, e);
        break;
      case 30:
        r && (c = e.alternate, c !== null && (ni(c.child, !0), ni(e.child, !0))), Cn(t, e, l, n);
        break;
      default:
        Cn(t, e, l, n)
    }
  }

  function Qu(t, e, l, n, r) {
    for (r = r && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null;) {
      var c = t,
        m = e,
        p = l,
        E = n,
        D = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Qu(c, m, p, E, r), ls(8, m);
          break;
        case 23:
          break;
        case 22:
          var Y = m.stateNode;
          m.memoizedState !== null ? Y._visibility & 2 ? Qu(c, m, p, E, r) : as(c, m) : (Y._visibility |= 2, Qu(c, m, p, E, r)), r && D & 2048 && Vh(m.alternate, m);
          break;
        case 24:
          Qu(c, m, p, E, r), r && D & 2048 && Qh(m.alternate, m);
          break;
        default:
          Qu(c, m, p, E, r)
      }
      e = e.sibling
    }
  }

  function as(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var l = t,
          n = e,
          r = n.flags;
        switch (n.tag) {
          case 22:
            as(l, n), r & 2048 && Vh(n.alternate, n);
            break;
          case 24:
            as(l, n), r & 2048 && Qh(n.alternate, n);
            break;
          default:
            as(l, n)
        }
        e = e.sibling
      }
  }
  var Wa = 8192;

  function Ia(t, e, l) {
    if (t.subtreeFlags & Wa)
      for (t = t.child; t !== null;) L_(t, e, l), t = t.sibling
  }

  function L_(t, e, l) {
    switch (t.tag) {
      case 26:
        Ia(t, e, l), t.flags & Wa && (t.memoizedState !== null ? FT(l, Gn, t.memoizedState, t.memoizedProps) : (t = t.stateNode, (e & 335544128) === e && Kv(l, t)));
        break;
      case 5:
        Ia(t, e, l), t.flags & Wa && (t = t.stateNode, (e & 335544128) === e && Kv(l, t));
        break;
      case 3:
      case 4:
        var n = Gn;
        Gn = ds(t.stateNode.containerInfo), Ia(t, e, l), Gn = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Wa, Wa = 16777216, Ia(t, e, l), Wa = n) : Ia(t, e, l));
        break;
      case 30:
        if ((t.flags & Wa) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var r = t.stateNode;
          r.paired = null, rn === null && (rn = new Map), rn.set(n, r)
        }
        Ia(t, e, l);
        break;
      default:
        Ia(t, e, l)
    }
  }

  function q_(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do e = t.sibling, t.sibling = null, t = e; while (t !== null)
    }
  }

  function us(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          tl = n, G_(n, t)
        }
      q_(t)
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) X_(t), t = t.sibling
  }

  function X_(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        us(t), t.flags & 2048 && na(9, t, t.return);
        break;
      case 3:
        us(t);
        break;
      case 12:
        us(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, $c(t)) : us(t);
        break;
      default:
        us(t)
    }
  }

  function $c(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          tl = n, G_(n, t)
        }
      q_(t)
    }
    for (t = t.child; t !== null;) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          na(8, e, e.return), $c(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, $c(e));
          break;
        default:
          $c(e)
      }
      t = t.sibling
    }
  }

  function G_(t, e) {
    for (; tl !== null;) {
      var l = tl;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          na(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++
          }
          break;
        case 24:
          Vr(l.memoizedState.cache)
      }
      if (n = l.child, n !== null) n.return = l, tl = n;
      else t: for (l = t; tl !== null;) {
        n = tl;
        var r = n.sibling,
          c = n.return;
        if (D_(n), n === l) {
          tl = null;
          break t
        }
        if (r !== null) {
          r.return = c, tl = r;
          break t
        }
        tl = c
      }
    }
  }
  var QS = {
      getCacheForType: function(t) {
        var e = ul(Le),
          l = e.data.get(t);
        return l === void 0 && (l = t(), e.data.set(t, l)), l
      },
      cacheSignal: function() {
        return ul(Le).controller.signal
      }
    },
    ZS = typeof WeakMap == "function" ? WeakMap : Map,
    Kt = 0,
    ne = null,
    jt = null,
    qt = 0,
    It = 0,
    sn = null,
    aa = !1,
    Zu = !1,
    Zh = !1,
    wi = 0,
    Ae = 0,
    ua = 0,
    Pa = 0,
    tf = 0,
    cn = 0,
    Ku = 0,
    rs = null,
    Xl = null,
    Kh = !1,
    ef = 0,
    V_ = 0,
    lf = 1 / 0,
    nf = null,
    ra = null,
    ye = 0,
    Qn = null,
    $a = null,
    ri = 0,
    Jh = 0,
    kh = null,
    Q_ = null,
    Ju = null,
    ku = null,
    Fu = null,
    ss = 0,
    af = null;

  function fn() {
    return (Kt & 2) !== 0 && qt !== 0 ? qt & -qt : nt.T !== null ? id() : Oe()
  }

  function Z_() {
    if (cn === 0)
      if ((qt & 536870912) === 0 || Rt) {
        var t = Dt;
        Dt <<= 1, (Dt & 3932160) === 0 && (Dt = 262144), cn = t
      } else cn = 536870912;
    return t = rl.current, t !== null && (t.flags |= 32), cn
  }

  function Wu(t, e) {
    if (e != null) {
      var l = t.stateNode,
        n = l.ref;
      n === null && (n = l.ref = Ov(Ei(t.memoizedProps, l))), ku === null && (ku = []), ku.push(e.bind(null, n))
    }
  }

  function Gl(t, e, l) {
    (t === ne && (It === 2 || It === 9) || t.cancelPendingCommit !== null) && (Iu(t, 0), sa(t, qt, cn, !1)), gl(t, l), ((Kt & 2) === 0 || t !== ne) && (t === ne && ((Kt & 2) === 0 && (Pa |= l), Ae === 4 && sa(t, qt, cn, !1)), si(t))
  }

  function K_(t, e, l) {
    if ((Kt & 6) !== 0) throw Error(a(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Jt(t, e),
      r = n ? kS(t, e) : Wh(t, e, !0),
      c = n;
    do {
      if (r === 0) {
        Zu && !n && sa(t, e, 0, !1);
        break
      } else {
        if (l = t.current.alternate, c && !KS(l)) {
          r = Wh(t, e, !1), c = !1;
          continue
        }
        if (r === 2) {
          if (c = e, t.errorRecoveryDisabledLanes & c) var m = 0;
          else m = t.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            e = m;
            t: {
              var p = t;r = rs;
              var E = p.current.memoizedState.isDehydrated;
              if (E && (Iu(p, m).flags |= 256), m = Wh(p, m, !1), m !== 2 && m !== 6) {
                if (Zh && !E) {
                  p.errorRecoveryDisabledLanes |= c, Pa |= c, r = 4;
                  break t
                }
                c = Xl, Xl = r, c !== null && (Xl === null ? Xl = c : Xl.push.apply(Xl, c))
              }
              r = m
            }
            if (c = !1, r !== 2) continue
          }
        }
        if (r === 1) {
          Iu(t, 0), sa(t, e, 0, !0);
          break
        }
        t: {
          switch (n = t, c = r, c) {
            case 0:
            case 1:
              throw Error(a(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e) break;
            case 6:
              sa(n, e, cn, !aa);
              break t;
            case 2:
              Xl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329))
          }
          if ((e & 62914560) === e && (r = ef + 300 - gt(), 10 < r)) {
            if (sa(n, e, cn, !aa), le(n, 0, !0) !== 0) break t;
            ri = e, n.timeoutHandle = gd(J_.bind(null, n, l, Xl, nf, Kh, e, cn, Pa, Ku, aa, c, "Throttled", -0, 0), r);
            break t
          }
          J_(n, l, Xl, nf, Kh, e, cn, Pa, Ku, aa, c, null, -0, 0)
        }
      }
      break
    } while (!0);
    si(t)
  }

  function J_(t, e, l, n, r, c, m, p, E, D, Y, V, M, H) {
    t.timeoutHandle = -1;
    var et = e.subtreeFlags,
      rt = (c & 335544064) === c;
    if (V = null, (rt || et & 8192 || (et & 16785408) === 16785408) && (V = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Pn
      }, rn = null, L_(e, c, V), rt && (et = V, rt = t.containerInfo, rt = (rt.nodeType === 9 ? rt : rt.ownerDocument).__reactViewTransition, rt != null && (et.count++, et.waitingForViewTransition = !0, et = _s.bind(et), rt.finished.then(et, et))), et = (c & 62914560) === c ? ef - gt() : (c & 4194048) === c ? V_ - gt() : 0, et = WT(V, et), et !== null)) {
      ri = c, t.cancelPendingCommit = et(ev.bind(null, t, e, c, l, n, r, m, p, E, D, Y, V, null, M, H)), sa(t, c, m, !D);
      return
    }
    ev(t, e, c, l, n, r, m, p, E, D, Y, V)
  }

  function KS(t) {
    for (var e = t;;) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var r = l[n],
            c = r.getSnapshot;
          r = r.value;
          try {
            if (!an(c(), r)) return !1
          } catch {
            return !1
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null) l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return
        }
        e.sibling.return = e.return, e = e.sibling
      }
    }
    return !0
  }

  function sa(t, e, l, n) {
    e = kt(t, e), e &= ~tf, e &= ~Pa, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var r = e; 0 < r;) {
      var c = 31 - P(r),
        m = 1 << c;
      n[c] = -1, r &= ~m
    }
    l !== 0 && He(t, l, e)
  }

  function uf() {
    return (Kt & 6) === 0 ? (cs(0), !1) : !0
  }

  function Fh() {
    if (jt !== null) {
      if (It === 0) var t = jt.return;
      else t = jt, Ai = qa = null, nh(t), Bu = null, Kr = 0, t = jt;
      for (; t !== null;) __(t.alternate, t), t = t.return;
      jt = null
    }
  }

  function Iu(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, _T(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), ri = 0, Fh(), ne = t, jt = l = Oi(t.current, null), qt = e, It = 0, sn = null, aa = !1, Zu = Jt(t, e), Zh = !1, Ku = cn = tf = Pa = ua = Ae = 0, Xl = rs = null, Kh = !1, wi = kt(t, e), dc(), l
  }

  function k_(t, e) {
    zt = null, nt.H = jc, e === Yu || e === xc ? (e = eg(), It = 3) : e === Qo ? (e = eg(), It = 4) : It = e === ph ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, sn = e, jt === null && (Ae = 1, Lc(t, zn(e, t.current)))
  }

  function F_() {
    var t = rl.current;
    return t === null ? !0 : (qt & 4194048) === qt ? _l === null : (qt & 62914560) === qt || (qt & 536870912) !== 0 ? t === _l : !1
  }

  function W_() {
    var t = nt.H;
    return nt.H = jc, t === null ? jc : t
  }

  function I_() {
    var t = nt.A;
    return nt.A = QS, t
  }

  function rf() {
    Ae = 4, aa || (qt & 4194048) !== qt && rl.current !== null || (Zu = !0), (ua & 134217727) === 0 && (Pa & 134217727) === 0 || ne === null || sa(ne, qt, cn, !1)
  }

  function Wh(t, e, l) {
    var n = Kt;
    Kt |= 2;
    var r = W_(),
      c = I_();
    (ne !== t || qt !== e) && (nf = null, Iu(t, e)), e = !1;
    var m = Ae;
    t: do try {
        if (It !== 0 && jt !== null) {
          var p = jt,
            E = sn;
          switch (It) {
            case 8:
              Fh(), m = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              rl.current === null && (e = !0);
              var D = It;
              if (It = 0, sn = null, Pu(t, p, E, D), l && Zu) {
                m = 0;
                break t
              }
              break;
            default:
              D = It, It = 0, sn = null, Pu(t, p, E, D)
          }
        }
        JS(), m = Ae;
        break
      } catch (Y) {
        k_(t, Y)
      }
      while (!0);
      return e && t.shellSuspendCounter++, Ai = qa = null, Kt = n, nt.H = r, nt.A = c, jt === null && (ne = null, qt = 0, dc()), m
  }

  function JS() {
    for (; jt !== null;) P_(jt)
  }

  function kS(t, e) {
    var l = Kt;
    Kt |= 2;
    var n = W_(),
      r = I_();
    ne !== t || qt !== e ? (nf = null, lf = gt() + 500, Iu(t, e)) : Zu = Jt(t, e);
    t: do try {
        if (It !== 0 && jt !== null) {
          e = jt;
          var c = sn;
          e: switch (It) {
            case 1:
              It = 0, sn = null, Pu(t, e, c, 1);
              break;
            case 2:
            case 9:
              if ($m(c)) {
                It = 0, sn = null, $_(e);
                break
              }
              e = function() {
                It !== 2 && It !== 9 || ne !== t || (It = 7), si(t)
              }, c.then(e, e);
              break t;
            case 3:
              It = 7;
              break t;
            case 4:
              It = 5;
              break t;
            case 7:
              $m(c) ? (It = 0, sn = null, $_(e)) : (It = 0, sn = null, Pu(t, e, c, 7));
              break;
            case 5:
              var m = null;
              switch (jt.tag) {
                case 26:
                  m = jt.memoizedState;
                case 5:
                case 27:
                  var p = jt;
                  if (m ? Qv(m) : p.stateNode.complete) {
                    It = 0, sn = null;
                    var E = p.sibling;
                    if (E !== null) jt = E;
                    else {
                      var D = p.return;
                      D !== null ? (jt = D, sf(D)) : jt = null
                    }
                    break e
                  }
              }
              It = 0, sn = null, Pu(t, e, c, 5);
              break;
            case 6:
              It = 0, sn = null, Pu(t, e, c, 6);
              break;
            case 8:
              Fh(), Ae = 6;
              break t;
            default:
              throw Error(a(462))
          }
        }
        FS();
        break
      } catch (Y) {
        k_(t, Y)
      }
      while (!0);
      return Ai = qa = null, nt.H = n, nt.A = r, Kt = l, jt !== null ? 0 : (ne = null, qt = 0, dc(), Ae)
  }

  function FS() {
    for (; jt !== null && !Fn();) P_(jt)
  }

  function P_(t) {
    var e = m_(t.alternate, t, wi);
    t.memoizedProps = t.pendingProps, e === null ? sf(t) : jt = e
  }

  function $_(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = r_(l, e, e.pendingProps, e.type, void 0, qt);
        break;
      case 11:
        e = r_(l, e, e.pendingProps, e.type.render, e.ref, qt);
        break;
      case 5:
        nh(e);
        var n = e;
        n === Pe && (Rt ? (yc(n), n.tag === 5 && n.stateNode != null && (se = n.stateNode)) : (yc(n), Rt = !0));
      default:
        __(l, e), e = jt = Gm(e, wi), e = m_(l, e, wi)
    }
    t.memoizedProps = t.pendingProps, e === null ? sf(t) : jt = e
  }

  function Pu(t, e, l, n) {
    Ai = qa = null, nh(e), Bu = null, Kr = 0;
    var r = e.return;
    try {
      if (YS(t, r, e, l, qt)) {
        Ae = 1, Lc(t, zn(l, t.current)), jt = null;
        return
      }
    } catch (c) {
      if (r !== null) throw jt = r, c;
      Ae = 1, Lc(t, zn(l, t.current)), jt = null;
      return
    }
    e.flags & 32768 ? (Rt || n === 1 ? t = !0 : Zu || (qt & 536870912) !== 0 ? t = !1 : (aa = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = rl.current, n !== null && n.tag === 13 && (n.flags |= 16384))), tv(e, t)) : sf(e)
  }

  function sf(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        tv(e, aa);
        return
      }
      t = e.return;
      var l = qS(e.alternate, e, wi);
      if (l !== null) {
        jt = l;
        return
      }
      if (e = e.sibling, e !== null) {
        jt = e;
        return
      }
      jt = e = t
    } while (e !== null);
    Ae === 0 && (Ae = 5)
  }

  function tv(t, e) {
    do {
      var l = XS(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, jt = l;
        return
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        jt = t;
        return
      }
      jt = t = l
    } while (t !== null);
    Ae = 6, jt = null
  }

  function ev(t, e, l, n, r, c, m, p, E, D, Y, V) {
    t.cancelPendingCommit = null;
    do cf(); while (ye !== 0);
    if ((Kt & 6) !== 0) throw Error(a(327));
    if (e !== null) {
      if (e === t.current) throw Error(a(177));
      t === ne && (jt = ne = null, qt = 0), $a = e, Qn = t, ri = l, kh = r, Q_ = n, WS(t, e, l, m, p, E, V)
    }
  }

  function WS(t, e, l, n, r, c, m) {
    var p = e.lanes | e.childLanes;
    if (Jh = p, p |= Do, Ke(t, l, p, n, r, c), ku = null, (l & 335544064) === l ? (Fu = xS(t), n = 10262) : (Fu = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, lT(ml, function() {
        return td(), null
      })) : (t.callbackNode = null, t.callbackPriority = 0), Jc = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = nt.T, nt.T = null, r = ct.p, ct.p = 2, c = Kt, Kt |= 4;
      try {
        GS(t, e, l)
      } finally {
        Kt = c, ct.p = r, nt.T = n
      }
    }
    ye = 1, Jc ? Ju = bT(m, t.containerInfo, Fu, Ih, Ph, PS, $h, td, IS) : (Ih(), Ph(), $h())
  }

  function IS(t) {
    if (ye !== 0) {
      var e = Qn.onRecoverableError;
      e(t, {
        componentStack: null
      })
    }
  }

  function PS() {
    ye === 3 && (ye = 0, B_($a, Qn), ye = 4)
  }

  function Ih() {
    if (ye === 1) {
      ye = 0;
      var t = Qn,
        e = $a,
        l = ri,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = nt.T, nt.T = null;
        var r = ct.p;
        ct.p = 2;
        var c = Kt;
        Kt |= 4;
        try {
          is = Wc = !1, H_(e, t, l), l = hd;
          var m = Rm(t.containerInfo),
            p = l.focusedElem,
            E = l.selectionRange;
          if (m !== p && p && p.ownerDocument && Dm(p.ownerDocument.documentElement, p)) {
            if (E !== null && zo(p)) {
              var D = E.start,
                Y = E.end;
              if (Y === void 0 && (Y = D), "selectionStart" in p) p.selectionStart = D, p.selectionEnd = Math.min(Y, p.value.length);
              else {
                var V = p.ownerDocument || document,
                  M = V && V.defaultView || window;
                if (M.getSelection) {
                  var H = M.getSelection(),
                    et = p.textContent.length,
                    rt = Math.min(E.start, et),
                    At = E.end === void 0 ? rt : Math.min(E.end, et);
                  !H.extend && rt > At && (m = At, At = rt, rt = m);
                  var C = Cm(p, rt),
                    z = Cm(p, At);
                  if (C && z && (H.rangeCount !== 1 || H.anchorNode !== C.node || H.anchorOffset !== C.offset || H.focusNode !== z.node || H.focusOffset !== z.offset)) {
                    var w = V.createRange();
                    w.setStart(C.node, C.offset), H.removeAllRanges(), rt > At ? (H.addRange(w), H.extend(z.node, z.offset)) : (w.setEnd(z.node, z.offset), H.addRange(w))
                  }
                }
              }
            }
            for (V = [], H = p; H = H.parentNode;) H.nodeType === 1 && V.push({
              element: H,
              left: H.scrollLeft,
              top: H.scrollTop
            });
            for (typeof p.focus == "function" && p.focus(), p = 0; p < V.length; p++) {
              var G = V[p];
              G.element.scrollLeft = G.left, G.element.scrollTop = G.top
            }
          }
          ur = !!od, hd = od = null
        } finally {
          Kt = c, ct.p = r, nt.T = n
        }
      }
      t.current = e, ye = 2
    }
  }

  function Ph() {
    if (ye === 2) {
      ye = 0;
      var t = Qn,
        e = $a,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = nt.T, nt.T = null;
        var n = ct.p;
        ct.p = 2;
        var r = Kt;
        Kt |= 4;
        try {
          M_(t, e.alternate, e)
        } finally {
          Kt = r, ct.p = n, nt.T = l
        }
      }
      ye = 3
    }
  }

  function $h() {
    if (ye === 4 || ye === 3) {
      ye = 0;
      var t = Ju;
      Ju = null, vi();
      var e = Qn,
        l = $a,
        n = ri,
        r = Q_,
        c = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & c) !== 0 || (l.flags & c) !== 0 ? ye = 5 : (ye = 0, $a = Qn = null, lv(e, e.pendingLanes)), c = e.pendingLanes, c === 0 && (ra = null), Ye(n), l = l.stateNode, st && typeof st.onCommitFiberRoot == "function") try {
        st.onCommitFiberRoot(St, l, void 0, (l.current.flags & 128) === 128)
      } catch {}
      if (r !== null) {
        l = nt.T, c = ct.p, ct.p = 2, nt.T = null;
        try {
          for (var m = e.onRecoverableError, p = 0; p < r.length; p++) {
            var E = r[p];
            m(E.value, {
              componentStack: E.stack
            })
          }
        } finally {
          nt.T = l, ct.p = c
        }
      }
      if (r = ku, m = Fu, Fu = null, r !== null && (ku = null, m === null && (m = []), t !== null))
        for (E = 0; E < r.length; E++) l = (0, r[E])(m), l !== void 0 && t.finished.finally(l);
      (ri & 3) !== 0 && cf(), si(e), c = e.pendingLanes, (n & 261930) !== 0 && (c & 42) !== 0 ? e === af ? ss++ : (ss = 0, af = e) : (ss = 0, af = null), cs(0)
    }
  }

  function lv(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Vr(e)))
  }

  function cf() {
    return Ju !== null && (Ju.skipTransition(), Ju = null), Ih(), Ph(), $h(), td()
  }

  function td() {
    if (ye !== 5) return !1;
    var t = Qn,
      e = Jh;
    Jh = 0;
    var l = Ye(ri),
      n = nt.T,
      r = ct.p;
    try {
      ct.p = 32 > l ? 32 : l, nt.T = null, l = kh, kh = null;
      var c = Qn,
        m = ri;
      if (ye = 0, $a = Qn = null, ri = 0, (Kt & 6) !== 0) throw Error(a(331));
      var p = Kt;
      if (Kt |= 4, X_(c.current), j_(c, c.current, m, l), Kt = p, cs(0, !1), st && typeof st.onPostCommitFiberRoot == "function") try {
        st.onPostCommitFiberRoot(St, c)
      } catch {}
      return !0
    } finally {
      ct.p = r, nt.T = n, lv(t, e)
    }
  }

  function nv(t, e, l) {
    e = zn(l, e), e = vh(t.stateNode, e, 2), t = $i(t, e, 2), t !== null && (gl(t, 2), si(t))
  }

  function Pt(t, e, l) {
    if (t.tag === 3) nv(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          nv(e, t, l);
          break
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (ra === null || !ra.has(n))) {
            t = zn(l, t), l = $g(2), n = $i(e, l, 2), n !== null && (t_(l, n, e, t), gl(n, 2), si(n));
            break
          }
        }
        e = e.return
      }
  }

  function ed(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new ZS;
      var r = new Set;
      n.set(e, r)
    } else r = n.get(e), r === void 0 && (r = new Set, n.set(e, r));
    r.has(l) || (Zh = !0, r.add(l), t = $S.bind(null, t, e, l), e.then(t, t))
  }

  function $S(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, ne === t && (qt & l) === l && ((Ae === 4 || Ae === 3 && (qt & 62914560) === qt && 300 > gt() - ef) && (Kt & 2) === 0 ? Iu(t, 0) : tf |= l, Ku === qt && (Ku = 0)), si(t)
  }

  function iv(t, e) {
    e === 0 && (e = re()), t = Ba(t, e), t !== null && (gl(t, e), si(t))
  }

  function tT(t) {
    var e = t.memoizedState,
      l = 0;
    e !== null && (l = e.retryLane), iv(t, l)
  }

  function eT(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode,
          r = t.memoizedState;
        r !== null && (l = r.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(a(314))
    }
    n !== null && n.delete(e), iv(t, l)
  }

  function lT(t, e) {
    return Jn(t, e)
  }
  var $u = null,
    tr = null,
    ld = !1,
    ff = !1,
    nd = !1,
    ca = 0;

  function si(t) {
    t !== tr && t.next === null && (tr === null ? $u = tr = t : tr = tr.next = t), ff = !0, ld || (ld = !0, iT())
  }

  function cs(t, e) {
    if (!nd && ff) {
      nd = !0;
      do
        for (var l = !1, n = $u; n !== null;) {
          if (t !== 0) {
            var r = n.pendingLanes;
            if (r === 0) var c = 0;
            else {
              var m = n.suspendedLanes,
                p = n.pingedLanes;
              c = (1 << 31 - P(42 | t) + 1) - 1, c &= r & ~(m & ~p), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0
            }
            c !== 0 && (l = !0, sv(n, c))
          } else c = qt, c = le(n, n === ne ? c : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), (c & 3) === 0 || Jt(n, c) || (l = !0, sv(n, c));
          n = n.next
        }
      while (l);
      nd = !1
    }
  }

  function nT() {
    av()
  }

  function av() {
    ff = ld = !1;
    var t = 0;
    ca !== 0 && gT() && (t = ca);
    for (var e = gt(), l = null, n = $u; n !== null;) {
      var r = n.next,
        c = uv(n, e);
      c === 0 ? (n.next = null, l === null ? $u = r : l.next = r, r === null && (tr = l)) : (l = n, (t !== 0 || (c & 3) !== 0) && (ff = !0)), n = r
    }
    ye !== 0 && ye !== 5 || cs(t), ca !== 0 && (ca = 0)
  }

  function uv(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, r = t.expirationTimes, c = t.pendingLanes & -62914561; 0 < c;) {
      var m = 31 - P(c),
        p = 1 << m,
        E = r[m];
      E === -1 ? ((p & l) === 0 || (p & n) !== 0) && (r[m] = tn(p, e)) : E <= e && (t.expiredLanes |= p), c &= ~p
    }
    if (e = ne, l = qt, l = le(t, t === e ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n = t.callbackNode, l === 0 || t === e && (It === 2 || It === 9) || t.cancelPendingCommit !== null) return n !== null && n !== null && kn(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Jt(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && kn(n), Ye(l)) {
        case 2:
        case 8:
          l = Bl;
          break;
        case 32:
          l = ml;
          break;
        case 268435456:
          l = Si;
          break;
        default:
          l = ml
      }
      return n = rv.bind(null, t), l = Jn(l, n), t.callbackPriority = e, t.callbackNode = l, e
    }
    return n !== null && n !== null && kn(n), t.callbackPriority = 2, t.callbackNode = null, 2
  }

  function rv(t, e) {
    if (ye !== 0 && ye !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (cf() && t.callbackNode !== l) return null;
    var n = qt;
    return n = le(t, t === ne ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n === 0 ? null : (K_(t, n, e), uv(t, gt()), t.callbackNode != null && t.callbackNode === l ? rv.bind(null, t) : null)
  }

  function sv(t, e) {
    if (cf()) return null;
    K_(t, e, !0)
  }

  function iT() {
    vT(function() {
      (Kt & 6) !== 0 ? Jn(Yl, nT) : av()
    })
  }

  function id() {
    if (ca === 0) {
      var t = Va;
      t === 0 && (t = pe, pe <<= 1, (pe & 261888) === 0 && (pe = 256)), ca = t
    }
    return ca
  }

  function cv(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : ac(t)
  }

  function aT(t, e, l, n, r) {
    if (e === "submit" && l && l.stateNode === r) {
      var c = cv((r[je] || null).action),
        m = n.submitter;
      m && (e = (e = m[je] || null) ? cv(e.formAction) : m.getAttribute("formAction"), e !== null && (c = e, m = null));
      var p = new cc("action", "action", null, n, r);
      t.push({
        event: p,
        listeners: [{
          instance: null,
          listener: function() {
            if (n.defaultPrevented) {
              if (ca !== 0) {
                var E = new FormData(r, m);
                hh(l, {
                  pending: !0,
                  data: E,
                  method: r.method,
                  action: c
                }, null, E)
              }
            } else typeof c == "function" && (p.preventDefault(), E = new FormData(r, m), hh(l, {
              pending: !0,
              data: E,
              method: r.method,
              action: c
            }, c, E))
          },
          currentTarget: r
        }]
      })
    }
  }
  for (var ad = 0; ad < Co.length; ad++) {
    var ud = Co[ad],
      uT = ud.toLowerCase(),
      rT = ud[0].toUpperCase() + ud.slice(1);
    qn(uT, "on" + rT)
  }
  qn(Hm, "onAnimationEnd"), qn(Ym, "onAnimationIteration"), qn(Bm, "onAnimationStart"), qn("dblclick", "onDoubleClick"), qn("focusin", "onFocus"), qn("focusout", "onBlur"), qn(_S, "onTransitionRun"), qn(vS, "onTransitionStart"), qn(pS, "onTransitionCancel"), qn(jm, "onTransitionEnd"), bu("onMouseEnter", ["mouseout", "mouseover"]), bu("onMouseLeave", ["mouseout", "mouseover"]), bu("onPointerEnter", ["pointerout", "pointerover"]), bu("onPointerLeave", ["pointerout", "pointerover"]), Ua("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Ua("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Ua("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Ua("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Ua("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Ua("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var fs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    sT = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fs));

  function fv(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l],
        r = n.event;
      n = n.listeners;
      t: {
        var c = void 0;
        if (e)
          for (var m = n.length - 1; 0 <= m; m--) {
            var p = n[m],
              E = p.instance,
              D = p.currentTarget;
            if (p = p.listener, E !== c && r.isPropagationStopped()) break t;
            c = p, r.currentTarget = D;
            try {
              c(r)
            } catch (Y) {
              hc(Y)
            }
            r.currentTarget = null, c = E
          } else
            for (m = 0; m < n.length; m++) {
              if (p = n[m], E = p.instance, D = p.currentTarget, p = p.listener, E !== c && r.isPropagationStopped()) break t;
              c = p, r.currentTarget = D;
              try {
                c(r)
              } catch (Y) {
                hc(Y)
              }
              r.currentTarget = null, c = E
            }
      }
    }
  }

  function Lt(t, e) {
    var l = e[Vi];
    l === void 0 && (l = e[Vi] = new Set);
    var n = t + "__bubble";
    l.has(n) || (ov(e, t, 2, !1), l.add(n))
  }

  function rd(t, e, l) {
    var n = 0;
    e && (n |= 4), ov(l, t, n, e)
  }
  var of = "_reactListening" + Math.random().toString(36).slice(2);

  function sd(t) {
    if (!t[of]) {
      t[of] = !0, P0.forEach(function(l) {
        l !== "selectionchange" && (sT.has(l) || rd(l, !1, t), rd(l, !0, t))
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[of] || (e[of] = !0, rd("selectionchange", !1, e))
    }
  }

  function ov(t, e, l, n) {
    switch (tp(e)) {
      case 2:
        var r = tb;
        break;
      case 8:
        r = eb;
        break;
      default:
        r = Nd
    }
    l = r.bind(null, e, l, t), r = void 0, !_o || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (r = !0), n ? r !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: r
    }) : t.addEventListener(e, l, !0) : r !== void 0 ? t.addEventListener(e, l, {
      passive: r
    }) : t.addEventListener(e, l, !1)
  }

  function cd(t, e, l, n, r) {
    var c = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null) t: for (;;) {
      if (n === null) return;
      var m = n.tag;
      if (m === 3 || m === 4) {
        var p = n.stateNode.containerInfo;
        if (p === r) break;
        if (m === 4)
          for (m = n.return; m !== null;) {
            var E = m.tag;
            if ((E === 3 || E === 4) && m.stateNode.containerInfo === r) return;
            m = m.return
          }
        for (; p !== null;) {
          if (m = wa(p), m === null) return;
          if (E = m.tag, E === 5 || E === 6 || E === 26 || E === 27) {
            n = c = m;
            continue t
          }
          p = p.parentNode
        }
      }
      n = n.return
    }
    om(function() {
      var D = c,
        Y = mo(l),
        V = [];
      t: {
        var M = Lm.get(t);
        if (M !== void 0) {
          var H = cc,
            et = t;
          switch (t) {
            case "keypress":
              if (rc(l) === 0) break t;
            case "keydown":
            case "keyup":
              H = K1;
              break;
            case "focusin":
              et = "focus", H = So;
              break;
            case "focusout":
              et = "blur", H = So;
              break;
            case "beforeblur":
            case "afterblur":
              H = So;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              H = mm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = U1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = I1;
              break;
            case Hm:
            case Ym:
            case Bm:
              H = B1;
              break;
            case jm:
              H = $1;
              break;
            case "scroll":
            case "scrollend":
              H = R1;
              break;
            case "wheel":
              H = eS;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = L1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = _m;
              break;
            case "submit":
              H = F1;
              break;
            case "toggle":
            case "beforetoggle":
              H = nS
          }
          var rt = (e & 4) !== 0,
            At = !rt && (t === "scroll" || t === "scrollend"),
            C = rt ? M !== null ? M + "Capture" : null : M;
          rt = [];
          for (var z = D, w; z !== null;) {
            var G = z;
            if (w = G.stateNode, G = G.tag, G !== 5 && G !== 26 && G !== 27 || w === null || C === null || (G = Rr(z, C), G != null && rt.push(os(z, G, w))), At) break;
            z = z.return
          }
          0 < rt.length && (M = new H(M, et, null, l, Y), V.push({
            event: M,
            listeners: rt
          }))
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (H = t === "mouseover" || t === "pointerover", M = t === "mouseout" || t === "pointerout", H && l !== ho && (et = l.relatedTarget || l.fromElement) && (wa(et) || et[al])) break t;
          (M || H) && (et = Y.window === Y ? Y : (H = Y.ownerDocument) ? H.defaultView || H.parentWindow : window, M ? (H = l.relatedTarget || l.toElement, M = D, H = H ? wa(H) : null, H !== null && (At = f(H), rt = H.tag, H !== At || rt !== 5 && rt !== 27 && rt !== 6) && (H = null)) : (M = null, H = D), M !== H && (rt = mm, G = "onMouseLeave", C = "onMouseEnter", z = "mouse", (t === "pointerout" || t === "pointerover") && (rt = _m, G = "onPointerLeave", C = "onPointerEnter", z = "pointer"), At = M == null ? et : Dr(M), w = H == null ? et : Dr(H), et = new rt(G, z + "leave", M, l, Y), et.target = At, et.relatedTarget = w, G = null, wa(Y) === D && (rt = new rt(C, z + "enter", H, l, Y), rt.target = w, rt.relatedTarget = At, G = rt), At = G, rt = M && H ? W(M, H, cT) : null, M !== null && hv(V, et, M, rt, !1), H !== null && At !== null && hv(V, At, H, rt, !0)))
        }
        t: {
          if (M = D ? Dr(D) : window, H = M.nodeName && M.nodeName.toLowerCase(), H === "select" || H === "input" && M.type === "file") var at = xm;
          else if (bm(M))
            if (Om) at = dS;
            else {
              at = oS;
              var Xt = fS
            }
          else H = M.nodeName,
          !H || H.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? D && oo(D.elementType) && (at = xm) : at = hS;
          if (at && (at = at(t, D))) {
            Em(V, at, l, Y);
            break t
          }
          Xt && Xt(t, M, D)
        }
        switch (Xt = D ? Dr(D) : window, t) {
          case "focusin":
            (bm(Xt) || Xt.contentEditable === "true") && (Nu = Xt, Ao = D, qr = null);
            break;
          case "focusout":
            qr = Ao = Nu = null;
            break;
          case "mousedown":
            No = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            No = !1, wm(V, l, Y);
            break;
          case "selectionchange":
            if (gS) break;
          case "keydown":
          case "keyup":
            wm(V, l, Y)
        }
        var ft;
        if (bo) t: {
          switch (t) {
            case "compositionstart":
              var vt = "onCompositionStart";
              break t;
            case "compositionend":
              vt = "onCompositionEnd";
              break t;
            case "compositionupdate":
              vt = "onCompositionUpdate";
              break t
          }
          vt = void 0
        }
        else Au ? Sm(t, l) && (vt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (vt = "onCompositionStart");vt && (vm && l.locale !== "ko" && (Au || vt !== "onCompositionStart" ? vt === "onCompositionEnd" && Au && (ft = hm()) : (Qi = Y, vo = "value" in Qi ? Qi.value : Qi.textContent, Au = !0)), Xt = hf(D, vt), 0 < Xt.length && (vt = new gm(vt, t, null, l, Y), V.push({
          event: vt,
          listeners: Xt
        }), ft ? vt.data = ft : (ft = Tm(l), ft !== null && (vt.data = ft)))),
        (ft = aS ? uS(t, l) : rS(t, l)) && (vt = hf(D, "onBeforeInput"), 0 < vt.length && (Xt = new gm("onBeforeInput", "beforeinput", null, l, Y), V.push({
          event: Xt,
          listeners: vt
        }), Xt.data = ft)),
        aT(V, t, D, l, Y)
      }
      fv(V, e)
    })
  }

  function os(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    }
  }

  function hf(t, e) {
    for (var l = e + "Capture", n = []; t !== null;) {
      var r = t,
        c = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || c === null || (r = Rr(t, l), r != null && n.unshift(os(t, r, c)), r = Rr(t, e), r != null && n.push(os(t, r, c))), t.tag === 3) return n;
      t = t.return
    }
    return []
  }

  function cT(t) {
    if (t === null) return null;
    do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
    return t || null
  }

  function hv(t, e, l, n, r) {
    for (var c = e._reactName, m = []; l !== null && l !== n;) {
      var p = l,
        E = p.alternate,
        D = p.stateNode;
      if (p = p.tag, E !== null && E === n) break;
      p !== 5 && p !== 26 && p !== 27 || D === null || (E = D, r ? (D = Rr(l, c), D != null && m.unshift(os(l, D, E))) : r || (D = Rr(l, c), D != null && m.push(os(l, D, E)))), l = l.return
    }
    m.length !== 0 && t.push({
      event: e,
      listeners: m
    })
  }
  var fT = /\r\n?/g,
    oT = /\u0000|\uFFFD/g;

  function dv(t) {
    return (typeof t == "string" ? t : "" + t).replace(fT, `
`).replace(oT, "")
  }

  function mv(t, e) {
    return e = dv(e), dv(t) === e
  }

  function $t(t, e, l, n, r, c) {
    switch (l) {
      case "children":
        if (typeof n == "string") e === "body" || e === "textarea" && n === "" || xu(t, n);
        else if (typeof n == "number" || typeof n == "bigint") e !== "body" && xu(t, "" + n);
        else return;
        break;
      case "className":
        ic(t, "class", n);
        break;
      case "tabIndex":
        ic(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ic(t, l, n);
        break;
      case "style":
        cm(t, n, c);
        return;
      case "data":
        if (e !== "object") {
          ic(t, "data", n);
          break
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break
        }
        n = ac(n), t.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(l, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
          break
        } else typeof c == "function" && (l === "formAction" ? (e !== "input" && $t(t, e, "name", r.name, r, null), $t(t, e, "formEncType", r.formEncType, r, null), $t(t, e, "formMethod", r.formMethod, r, null), $t(t, e, "formTarget", r.formTarget, r, null)) : ($t(t, e, "encType", r.encType, r, null), $t(t, e, "method", r.method, r, null), $t(t, e, "target", r.target, r, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break
        }
        n = ac(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = Pn);
        return;
      case "onScroll":
        n != null && Lt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Lt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(a(61));
          if (l = n.__html, l != null) {
            if (r.children != null) throw Error(a(60));
            c?.__html !== l && (t.innerHTML = l)
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          t.removeAttribute("xlink:href");
          break
        }
        l = ac(n), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
        break;
      case "popover":
        Lt("beforetoggle", t), Lt("toggle", t), nc(t, "popover", n);
        break;
      case "xlinkActuate":
        Ti(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        Ti(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        Ti(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        Ti(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        Ti(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        Ti(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        Ti(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        Ti(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        Ti(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        nc(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") l = C1.get(l) || l, nc(t, l, n);
        else return
    }
    Qt = !0
  }

  function fd(t, e, l, n, r, c) {
    switch (l) {
      case "style":
        cm(t, n, c);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(a(61));
          if (l = n.__html, l != null) {
            if (r.children != null) throw Error(a(60));
            c?.__html !== l && (t.innerHTML = l)
          }
        }
        break;
      case "children":
        if (typeof n == "string") xu(t, n);
        else if (typeof n == "number" || typeof n == "bigint") xu(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && Lt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Lt("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = Pn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!$0.hasOwnProperty(l)) t: {
          if (l[0] === "o" && l[1] === "n" && (r = l.endsWith("Capture"), c = l.slice(2, r ? l.length - 7 : void 0), e = t[je] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(c, e, r), typeof n == "function")) {
            typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(c, n, r);
            break t
          }
          Qt = !0,
          l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : nc(t, l, n)
        }
        return
    }
    Qt = !0
  }

  function fl(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Lt("error", t), Lt("load", t);
        var n = !1,
          r = !1,
          c;
        for (c in l)
          if (l.hasOwnProperty(c)) {
            var m = l[c];
            if (m != null) switch (c) {
              case "src":
                n = !0;
                break;
              case "srcSet":
                r = !0;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(a(137, e));
              default:
                $t(t, e, c, m, l, null)
            }
          } r && $t(t, e, "srcSet", l.srcSet, l, null), n && $t(t, e, "src", l.src, l, null);
        return;
      case "input":
        Lt("invalid", t);
        var p = c = m = r = null,
          E = null,
          D = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var Y = l[n];
            if (Y != null) switch (n) {
              case "name":
                r = Y;
                break;
              case "type":
                m = Y;
                break;
              case "checked":
                E = Y;
                break;
              case "defaultChecked":
                D = Y;
                break;
              case "value":
                c = Y;
                break;
              case "defaultValue":
                p = Y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Y != null) throw Error(a(137, e));
                break;
              default:
                $t(t, e, n, Y, l, null)
            }
          } am(t, c, p, E, D, m, r, !1);
        return;
      case "select":
        Lt("invalid", t), n = m = c = null;
        for (r in l)
          if (l.hasOwnProperty(r) && (p = l[r], p != null)) switch (r) {
            case "value":
              c = p;
              break;
            case "defaultValue":
              m = p;
              break;
            case "multiple":
              n = p;
            default:
              $t(t, e, r, p, l, null)
          }
        e = c, l = m, t.multiple = !!n, e != null ? Eu(t, !!n, e, !1) : l != null && Eu(t, !!n, l, !0);
        return;
      case "textarea":
        Lt("invalid", t), c = r = n = null;
        for (m in l)
          if (l.hasOwnProperty(m) && (p = l[m], p != null)) switch (m) {
            case "value":
              n = p;
              break;
            case "defaultValue":
              r = p;
              break;
            case "children":
              c = p;
              break;
            case "dangerouslySetInnerHTML":
              if (p != null) throw Error(a(91));
              break;
            default:
              $t(t, e, m, p, l, null)
          }
        rm(t, n, r, c);
        return;
      case "option":
        for (E in l) l.hasOwnProperty(E) && (n = l[E], n != null) && (E === "selected" ? t.selected = n && typeof n != "function" && typeof n != "symbol" : $t(t, e, E, n, l, null));
        return;
      case "dialog":
        Lt("beforetoggle", t), Lt("toggle", t), Lt("cancel", t), Lt("close", t);
        break;
      case "iframe":
      case "object":
        Lt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < fs.length; n++) Lt(fs[n], t);
        break;
      case "image":
        Lt("error", t), Lt("load", t);
        break;
      case "details":
        Lt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Lt("error", t), Lt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (D in l)
          if (l.hasOwnProperty(D) && (n = l[D], n != null)) switch (D) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(a(137, e));
            default:
              $t(t, e, D, n, l, null)
          }
        return;
      default:
        if (oo(e)) {
          for (Y in l) l.hasOwnProperty(Y) && (n = l[Y], n !== void 0 && fd(t, e, Y, n, l, void 0));
          return
        }
    }
    for (p in l) l.hasOwnProperty(p) && (n = l[p], n != null && $t(t, e, p, n, l, null))
  }
  var hT = {};

  function dT(t, e, l, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var r = null,
          c = null,
          m = null,
          p = null,
          E = null,
          D = null,
          Y = null;
        for (H in l) {
          var V = l[H];
          if (l.hasOwnProperty(H) && V != null) switch (H) {
            case "checked":
              break;
            case "value":
              break;
            case "defaultValue":
              E = V;
            default:
              n.hasOwnProperty(H) || $t(t, e, H, null, n, V)
          }
        }
        for (var M in n) {
          var H = n[M];
          if (V = l[M], n.hasOwnProperty(M) && (H != null || V != null)) switch (M) {
            case "type":
              H !== V && (Qt = !0), c = H;
              break;
            case "name":
              H !== V && (Qt = !0), r = H;
              break;
            case "checked":
              H !== V && (Qt = !0), D = H;
              break;
            case "defaultChecked":
              H !== V && (Qt = !0), Y = H;
              break;
            case "value":
              H !== V && (Qt = !0), m = H;
              break;
            case "defaultValue":
              H !== V && (Qt = !0), p = H;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (H != null) throw Error(a(137, e));
              break;
            default:
              H !== V && $t(t, e, M, H, n, V)
          }
        }
        co(t, m, p, E, D, Y, c, r);
        return;
      case "select":
        H = m = p = M = null;
        for (c in l)
          if (E = l[c], l.hasOwnProperty(c) && E != null) switch (c) {
            case "value":
              break;
            case "multiple":
              H = E;
            default:
              n.hasOwnProperty(c) || $t(t, e, c, null, n, E)
          }
        for (r in n)
          if (c = n[r], E = l[r], n.hasOwnProperty(r) && (c != null || E != null)) switch (r) {
            case "value":
              c !== E && (Qt = !0), M = c;
              break;
            case "defaultValue":
              c !== E && (Qt = !0), p = c;
              break;
            case "multiple":
              c !== E && (Qt = !0), m = c;
            default:
              c !== E && $t(t, e, r, c, n, E)
          }
        e = p, l = m, n = H, M != null ? Eu(t, !!l, M, !1) : !!n != !!l && (e != null ? Eu(t, !!l, e, !0) : Eu(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        H = M = null;
        for (p in l)
          if (r = l[p], l.hasOwnProperty(p) && r != null && !n.hasOwnProperty(p)) switch (p) {
            case "value":
              break;
            case "children":
              break;
            default:
              $t(t, e, p, null, n, r)
          }
        for (m in n)
          if (r = n[m], c = l[m], n.hasOwnProperty(m) && (r != null || c != null)) switch (m) {
            case "value":
              r !== c && (Qt = !0), M = r;
              break;
            case "defaultValue":
              r !== c && (Qt = !0), H = r;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (r != null) throw Error(a(91));
              break;
            default:
              r !== c && $t(t, e, m, r, n, c)
          }
        um(t, M, H);
        return;
      case "option":
        for (var et in l) M = l[et], l.hasOwnProperty(et) && M != null && !n.hasOwnProperty(et) && (et === "selected" ? t.selected = !1 : $t(t, e, et, null, n, M));
        for (E in n) M = n[E], H = l[E], n.hasOwnProperty(E) && M !== H && (M != null || H != null) && (E === "selected" ? (M !== H && (Qt = !0), t.selected = M && typeof M != "function" && typeof M != "symbol") : $t(t, e, E, M, n, H));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var rt in l) M = l[rt], l.hasOwnProperty(rt) && M != null && !n.hasOwnProperty(rt) && $t(t, e, rt, null, n, M);
        for (D in n)
          if (M = n[D], H = l[D], n.hasOwnProperty(D) && M !== H && (M != null || H != null)) switch (D) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (M != null) throw Error(a(137, e));
              break;
            default:
              $t(t, e, D, M, n, H)
          }
        return;
      default:
        if (oo(e)) {
          for (var At in l) M = l[At], l.hasOwnProperty(At) && M !== void 0 && !n.hasOwnProperty(At) && fd(t, e, At, void 0, n, M);
          for (Y in n) M = n[Y], H = l[Y], !n.hasOwnProperty(Y) || M === H || M === void 0 && H === void 0 || fd(t, e, Y, M, n, H);
          return
        }
    }
    for (var C in l) M = l[C], l.hasOwnProperty(C) && M != null && !n.hasOwnProperty(C) && $t(t, e, C, null, n, M);
    for (V in n) M = n[V], H = l[V], !n.hasOwnProperty(V) || M === H || M == null && H == null || $t(t, e, V, M, n, H)
  }

  function gv(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1
    }
  }

  function mT() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var r = l[n],
          c = r.transferSize,
          m = r.initiatorType,
          p = r.duration;
        if (c && p && gv(m)) {
          for (m = 0, p = r.responseEnd, n += 1; n < l.length; n++) {
            var E = l[n],
              D = E.startTime;
            if (D > p) break;
            var Y = E.transferSize,
              V = E.initiatorType;
            Y && gv(V) && (E = E.responseEnd, m += Y * (E < p ? 1 : (p - D) / (E - D)))
          }
          if (--n, e += 8 * (c + m) / (r.duration / 1e3), t++, 10 < t) break
        }
      }
      if (0 < t) return e / t / 1e6
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5
  }
  var od = null,
    hd = null;

  function hs(t) {
    return t.nodeType === 9 ? t : t.ownerDocument
  }

  function _v(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0
    }
  }

  function vv(t, e) {
    if (t === 0) switch (e) {
      case "svg":
        return 1;
      case "math":
        return 2;
      default:
        return 0
    }
    return t === 1 && e === "foreignObject" ? 0 : t
  }

  function pv(t, e, l, n) {
    return l = hs(l).createElement(t), l[Be] = n, l[je] = e, fl(l, t, e), Ie(l), l
  }

  function dd(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
  }
  var md = null;

  function gT() {
    var t = window.event;
    return t && t.type === "popstate" ? t === md ? !1 : (md = t, !0) : (md = null, !1)
  }
  var gd = typeof setTimeout == "function" ? setTimeout : void 0,
    _T = typeof clearTimeout == "function" ? clearTimeout : void 0,
    yv = typeof Promise == "function" ? Promise : void 0,
    Sv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gd,
    vT = typeof queueMicrotask == "function" ? queueMicrotask : typeof yv < "u" ? function(t) {
      return yv.resolve(null).then(t).catch(pT)
    } : gd;

  function pT(t) {
    setTimeout(function() {
      throw t
    })
  }

  function fa(t) {
    return t === "head"
  }

  function Tv(t, e) {
    var l = e,
      n = 0;
    do {
      var r = l.nextSibling;
      if (t.removeChild(l), r && r.nodeType === 8)
        if (l = r.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(r), rr(e);
            return
          }
          n--
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&") n++;
      else if (l === "html") Ed(t.ownerDocument.documentElement);
      else if (l === "head") {
        l = t.ownerDocument.head, Ed(l);
        for (var c = l.firstChild; c;) {
          var m = c.nextSibling,
            p = c.nodeName;
          c[Cr] || p === "SCRIPT" || p === "STYLE" || p === "LINK" && c.rel.toLowerCase() === "stylesheet" || l.removeChild(c), c = m
        }
      } else l === "body" && Ed(t.ownerDocument.body);
      l = r
    } while (l);
    rr(e)
  }

  function bv(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
        if (l = n.data, l === "/$") {
          if (t === 0) break;
          t--
        } else l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = n
    } while (l)
  }

  function Ev(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var n = 1;
      else
        for (var r = n = 0; r < e.length; r++) {
          var c = e[r];
          0 < c.width && 0 < c.height && n++
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom)
    }
  }

  function xv(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)))
  }

  function yT(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    }
  }

  function _d(t) {
    var e = t.getBoundingClientRect(),
      l = getComputedStyle(t);
    return yT(e, l, t)
  }

  function ST(t) {
    return t.documentElement.clientHeight
  }

  function TT(t) {
    this.addEventListener("load", t), this.addEventListener("error", t)
  }

  function bT(t, e, l, n, r, c, m, p, E) {
    var D = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var Y = D.startViewTransition({
        update: function() {
          var M = D.defaultView,
            H = M.navigation && M.navigation.transition,
            et = D.fonts.status;
          n();
          var rt = [];
          if (et === "loaded" && (ST(D), D.fonts.status === "loading" && rt.push(D.fonts.ready)), et = rt.length, t !== null)
            for (var At = t.suspenseyImages, C = 0, z = 0; z < At.length; z++) {
              var w = At[z];
              if (!w.complete) {
                var G = w.getBoundingClientRect();
                if (0 < G.bottom && 0 < G.right && G.top < M.innerHeight && G.left < M.innerWidth) {
                  if (C += Zv(w), C > gf) {
                    rt.length = et;
                    break
                  }
                  w = new Promise(TT.bind(w)), rt.push(w)
                }
              }
            }
          if (0 < rt.length) return M = Promise.race([Promise.all(rt), new Promise(function(at) {
            return setTimeout(at, 500)
          })]).then(r, r), (H ? Promise.allSettled([H.finished, M]) : M).then(c, c);
          if (r(), H) return H.finished.then(c, c);
          c()
        },
        types: l
      });
      D.__reactViewTransition = Y;
      var V = [];
      return Y.ready.then(function() {
        for (var M = D.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < M.length; H++) {
          var et = M[H],
            rt = et.effect,
            At = rt.pseudoElement;
          if (At != null && At.startsWith("::view-transition")) {
            V.push(et), et = rt.getKeyframes();
            for (var C = At = void 0, z = !0, w = 0; w < et.length; w++) {
              var G = et[w],
                at = G.width;
              if (At === void 0) At = at;
              else if (At !== at) {
                z = !1;
                break
              }
              if (at = G.height, C === void 0) C = at;
              else if (C !== at) {
                z = !1;
                break
              }
              delete G.width, delete G.height, G.transform === "none" && delete G.transform
            }
            z && At !== void 0 && C !== void 0 && (rt.setKeyframes(et), z = getComputedStyle(rt.target, rt.pseudoElement), z.width !== At || z.height !== C) && (z = et[0], z.width = At, z.height = C, z = et[et.length - 1], z.width = At, z.height = C, rt.setKeyframes(et))
          }
        }
        m()
      }, function(M) {
        D.__reactViewTransition === Y && (D.__reactViewTransition = null);
        try {
          typeof M == "object" && M !== null && M.name === "InvalidStateError" && (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null), M !== null && E(M)
        } finally {
          n(), r(), m()
        }
      }), Y.finished.finally(function() {
        for (var M = 0; M < V.length; M++) V[M].cancel();
        D.__reactViewTransition === Y && (D.__reactViewTransition = null), p()
      }), Y
    } catch {
      return n(), r(), m(), null
    }
  }

  function tu(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")"
  }
  tu.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? {
      duration: e
    } : U({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e)
  }, tu.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({
        subtree: !0
      }), n = [], r = 0; r < l.length; r++) {
      var c = l[r].effect;
      c !== null && c.target === t && c.pseudoElement === e && n.push(l[r])
    }
    return n
  }, tu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector)
  };

  function Ov(t) {
    return {
      name: t,
      group: new tu("group", t),
      imagePair: new tu("image-pair", t),
      old: new tu("old", t),
      new: new tu("new", t)
    }
  }

  function on(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null
  }
  on.prototype.addEventListener = function(t, e, l) {
    var n = null,
      r = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (Av(c, t, e, l) === -1) {
        var m = this,
          p = e;
        l != null && typeof l != "boolean" && l.once === !0 && (p = function(E) {
          m.removeEventListener(t, e, l), typeof e == "function" ? e.call(this, E) : e.handleEvent(E)
        }), n !== null && (r = m.removeEventListener.bind(m, t, e, l), n.addEventListener("abort", r, {
          once: !0
        }), r = n.removeEventListener.bind(n, "abort", r)), n = er(l), c.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: p,
          cleanup: r
        }), y(this._fragmentFiber.child, !1, ET, t, p, n)
      }
      this._eventListeners = c
    }
  };

  function ET(t, e, l, n) {
    return N(t).addEventListener(e, l, n), !1
  }
  on.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = Av(n, t, e, l), e !== -1)) {
      var r = n[e];
      l = r.attachedListener;
      var c = r.cleanup;
      r = er(r.optionsOrUseCapture), y(this._fragmentFiber.child, !1, xT, t, l, r), n.splice(e, 1), c !== null && c()
    }
  };

  function xT(t, e, l, n) {
    return N(t).removeEventListener(e, l, n), !1
  }

  function er(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? {
      capture: t.capture,
      passive: t.passive
    } : t
  }

  function zv(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0")
  }

  function Av(t, e, l, n) {
    if (t.length === 0) return -1;
    n = zv(n);
    for (var r = 0; r < t.length; r++) {
      var c = t[r];
      if (c.type === e && c.listener === l && zv(c.optionsOrUseCapture) === n) return r
    }
    return -1
  }
  on.prototype.dispatchEvent = function(t) {
    var e = S(this._fragmentFiber);
    if (e === null) return !0;
    e = N(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var r = 0; r < l.length; r++) {
          var c = l[r];
          n.addEventListener(c.type, c.attachedListener, er(c.optionsOrUseCapture))
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (r = 0; r < l.length; r++) c = l[r], n.removeEventListener(c.type, c.attachedListener, er(c.optionsOrUseCapture));
      return e.removeChild(n), t
    }
    return e.dispatchEvent(t)
  }, on.prototype.focus = function(t) {
    y(this._fragmentFiber.child, !0, Nv, t, void 0, void 0)
  };

  function Nv(t, e) {
    return t.tag === 6 ? !1 : (t = N(t), YT(t, e))
  }
  on.prototype.focusLast = function(t) {
    var e = [];
    y(this._fragmentFiber.child, !0, vd, e, void 0, void 0);
    for (var l = e.length - 1; 0 <= l && !Nv(e[l], t); l--);
  };

  function vd(t, e) {
    return e.push(t), !1
  }
  on.prototype.blur = function() {
    var t = S(this._fragmentFiber);
    t !== null && (t = N(t), t = hs(t).activeElement, t !== null && y(this._fragmentFiber.child, !1, OT, t, void 0, void 0))
  };

  function OT(t, e) {
    return t.tag === 6 ? !1 : (t = N(t), t === e || t.contains(e) ? (e.blur(), !0) : !1)
  }
  on.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = new Set), this._observers.add(t), y(this._fragmentFiber.child, !1, zT, t, void 0, void 0)
  };

  function zT(t, e) {
    return t.tag === 6 || (t = N(t), e.observe(t)), !1
  }
  on.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), y(this._fragmentFiber.child, !1, AT, t, void 0, void 0);
      for (var l = e = 0; l < Zn.length; l++) {
        var n = Zn[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Zn[e++] = n
      }
      Zn.length = e
    }
  };

  function AT(t, e) {
    return t.tag === 6 || (t = N(t), e.unobserve(t)), !1
  }
  var Zn = [],
    pd = !1;

  function NT(t, e, l) {
    Zn.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), pd || (pd = !0, BT(function() {
      pd = !1;
      var n = Zn;
      Zn = [];
      for (var r = 0; r < n.length; r++) {
        var c = n[r];
        c.observer.unobserve(c.instance)
      }
    }))
  }
  on.prototype.getClientRects = function() {
    var t = [];
    return y(this._fragmentFiber.child, !1, MT, t, void 0, void 0), t
  };

  function MT(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects())
    } else t = N(t), e.push.apply(e, t.getClientRects());
    return !1
  }
  on.prototype.getRootNode = function(t) {
    var e = S(this._fragmentFiber);
    return e === null ? this : N(e).getRootNode(t)
  }, on.prototype.compareDocumentPosition = function(t) {
    var e = S(this._fragmentFiber);
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    y(this._fragmentFiber.child, !1, vd, l, void 0, void 0);
    var n = N(e);
    if (l.length === 0) {
      if (l = n, T(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null;) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
            e = e.return
          }
          e = null
        }
        e != null && (l = e)
      }
      e = this._fragmentFiber;
      var r = n = l.compareDocumentPosition(t);
      return l === t ? r = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = x(e)[1], l === null ? r = Node.DOCUMENT_POSITION_PRECEDING : (t = N(l).compareDocumentPosition(t), r = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
    }
    e = N(l[0]), r = N(l[l.length - 1]);
    var c = T(this._fragmentFiber) ? e.parentElement : n;
    if (c == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = c.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = e.compareDocumentPosition(t),
      p = r.compareDocumentPosition(t),
      E = m & Node.DOCUMENT_POSITION_CONTAINED_BY || p & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return p = n && c && m & Node.DOCUMENT_POSITION_FOLLOWING && p & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || c && r === t || E || p ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !c && r === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || CT(e, this._fragmentFiber, l[0], l[l.length - 1], t) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
  };

  function CT(t, e, l, n, r) {
    var c = wa(r);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!c) t: {
        for (; c !== null;) {
          if (c.tag === 7 && (c === e || c.alternate === e)) {
            l = !0;
            break t
          }
          c = c.return
        }
        l = !1
      }
      return l
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null) return c = r.ownerDocument, r === c || r === c.documentElement || r === c.body;
      t: {
        for (c = e, e = S(e); c !== null;) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== e && c.alternate !== e)) {
            c = !0;
            break t
          }
          c = c.return
        }
        c = !1
      }
      return c
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!c) && !(e = c === l) && (e = W(l, c, X), e === null ? e = !1 : (y(e, !0, Q, c, l), c = q, q = null, e = c !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!c) && !(e = c === n) && (e = W(n, c, X), e === null ? e = !1 : (y(e, !0, L, c, n), c = q, j = q = null, e = c !== null)), e) : !1
  }

  function Mv(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(window.scrollX + t.left, e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight)
  }
  on.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(a(566));
    var e = [];
    y(this._fragmentFiber.child, !1, vd, e, void 0, void 0);
    var l = t !== !1;
    if (e.length === 0) {
      var n = x(this._fragmentFiber);
      if (n = l ? n[1] || n[0] || S(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = N(n), Mv(t, l);
        return
      }
      if (n = N(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return
        }
        n.scrollIntoView(t)
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length);) {
      var r = e[n];
      r.tag === 6 ? (r = N(r), Mv(r, l)) : N(r).scrollIntoView(t), n += l ? -1 : 1
    }
  };

  function DT(t, e) {
    return t = N(t), Cv(t, e), !1
  }

  function Cv(t, e) {
    t.reactFragments == null && (t.reactFragments = new Set), t.reactFragments.add(e)
  }

  function Dv(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var r = l[n];
        t.addEventListener(r.type, r.attachedListener, er(r.optionsOrUseCapture))
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(c) {
      for (var m = 0, p = 0; p < Zn.length; p++) {
        var E = Zn[p];
        (E.fragmentInstance !== e || E.observer !== c || E.instance !== t) && (Zn[m++] = E)
      }
      Zn.length = m, c.observe(t)
    }), Cv(t, e))
  }

  function RT(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var r = l[n];
        t.removeEventListener(r.type, r.attachedListener, er(r.optionsOrUseCapture))
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(c) {
      typeof c.rootMargin == "string" ? NT(e, c, t) : c.unobserve(t)
    }), t.reactFragments != null && t.reactFragments.delete(e))
  }

  function yd(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          yd(l), lc(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue
      }
      t.removeChild(l)
    }
  }

  function wT(t, e, l, n) {
    for (; t.nodeType === 1;) {
      var r = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break
      } else if (n) {
        if (!t[Cr]) switch (e) {
          case "meta":
            if (!t.hasAttribute("itemprop")) break;
            return t;
          case "link":
            if (c = t.getAttribute("rel"), c === "stylesheet" && t.hasAttribute("data-precedence")) break;
            if (c !== r.rel || t.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || t.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || t.getAttribute("title") !== (r.title == null ? null : r.title)) break;
            return t;
          case "style":
            if (t.hasAttribute("data-precedence")) break;
            return t;
          case "script":
            if (c = t.getAttribute("src"), (c !== (r.src == null ? null : r.src) || t.getAttribute("type") !== (r.type == null ? null : r.type) || t.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && c && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
            return t;
          default:
            return t
        }
      } else if (e === "input" && t.type === "hidden") {
        var c = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && t.getAttribute("name") === c) return t
      } else return t;
      if (t = Dn(t.nextSibling), t === null) break
    }
    return null
  }

  function UT(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Dn(t.nextSibling), t === null)) return null;
    return t
  }

  function Rv(t, e) {
    for (; t.nodeType !== 8;)
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Dn(t.nextSibling), t === null)) return null;
    return t
  }

  function Sd(t) {
    return t.data === "$?" || t.data === "$~"
  }

  function Td(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading"
  }

  function HT(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading") e();
    else {
      var n = function() {
        e(), l.removeEventListener("DOMContentLoaded", n)
      };
      l.addEventListener("DOMContentLoaded", n), t._reactRetry = n
    }
  }

  function Dn(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F") break;
        if (e === "/$" || e === "/&") return null
      }
    }
    return t
  }
  var bd = null;

  function wv(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0) return Dn(t.nextSibling);
          e--
        } else l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++
      }
      t = t.nextSibling
    }
    return null
  }

  function Uv(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--
        } else l !== "/$" && l !== "/&" || e++
      }
      t = t.previousSibling
    }
    return null
  }

  function YT(t, e) {
    function l() {
      n = !0
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e)
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0)
    }
    return n
  }

  function BT(t) {
    Sv(function() {
      Sv(function(e) {
        return t(e)
      })
    })
  }

  function Hv(t, e, l) {
    switch (e = hs(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(a(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(a(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(a(454));
        return t;
      default:
        throw Error(a(451))
    }
  }

  function Yv(t, e, l) {
    for (var n in l) {
      var r = l[n];
      l.hasOwnProperty(n) && r != null && $t(t, e, n, null, hT, r)
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Pn && (t.onclick = null), lc(t)
  }

  function Ed(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    lc(t)
  }
  var Rn = new Map,
    Bv = new Set;

  function ds(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e
    }
    return t.nodeType === 9 ? t : t.ownerDocument
  }
  var Ui = ct.d;
  ct.d = {
    f: jT,
    r: LT,
    D: qT,
    C: XT,
    L: GT,
    m: VT,
    X: ZT,
    S: QT,
    M: KT
  };

  function jT() {
    var t = Ui.f(),
      e = uf();
    return t || e
  }

  function LT(t) {
    var e = Su(t);
    e !== null && e.tag === 5 && e.type === "form" ? Lg(e) : Ui.r(t)
  }
  var lr = typeof document > "u" ? null : document;

  function jv(t, e, l) {
    var n = lr;
    if (n && typeof e == "string" && e) {
      var r = xn(e);
      r = 'link[rel="' + t + '"][href="' + r + '"]', typeof l == "string" && (r += '[crossorigin="' + l + '"]'), Bv.has(r) || (Bv.add(r), t = {
        rel: t,
        crossOrigin: l,
        href: e
      }, n.querySelector(r) === null && (e = n.createElement("link"), fl(e, "link", t), Ie(e), n.head.appendChild(e)))
    }
  }

  function qT(t) {
    Ui.D(t), jv("dns-prefetch", t, null)
  }

  function XT(t, e) {
    Ui.C(t, e), jv("preconnect", t, e)
  }

  function GT(t, e, l) {
    Ui.L(t, e, l);
    var n = lr;
    if (n && t && e) {
      var r = 'link[rel="preload"][as="' + xn(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (r += '[imagesrcset="' + xn(l.imageSrcSet) + '"]', typeof l.imageSizes == "string" && (r += '[imagesizes="' + xn(l.imageSizes) + '"]')) : r += '[href="' + xn(t) + '"]';
      var c = r;
      switch (e) {
        case "style":
          c = nr(t);
          break;
        case "script":
          c = ir(t)
      }
      if (!(Rn.has(c) || (t = U({
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        }, l), Rn.set(c, t), n.querySelector(r) !== null || e === "style" && n.querySelector(ms(c)) || e === "script" && n.querySelector(gs(c))))) {
        var m = n.createElement("link");
        fl(m, "link", t), e === "style" && (m[ec] = !0, m.onload = m.onerror = function() {
          I0(m)
        }), Ie(m), n.head.appendChild(m)
      }
    }
  }

  function VT(t, e) {
    Ui.m(t, e);
    var l = lr;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script",
        r = 'link[rel="modulepreload"][as="' + xn(n) + '"][href="' + xn(t) + '"]',
        c = r;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = ir(t)
      }
      if (!Rn.has(c) && (t = U({
          rel: "modulepreload",
          href: t
        }, e), Rn.set(c, t), l.querySelector(r) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(gs(c))) return
        }
        n = l.createElement("link"), fl(n, "link", t), Ie(n), l.head.appendChild(n)
      }
    }
  }

  function QT(t, e, l) {
    Ui.S(t, e, l);
    var n = lr;
    if (n && t) {
      var r = Tu(n).hoistableStyles,
        c = nr(t);
      e = e || "default";
      var m = r.get(c);
      if (!m) {
        var p = {
          loading: 0,
          preload: null
        };
        if (m = n.querySelector(ms(c))) p.loading = 5;
        else {
          t = U({
            rel: "stylesheet",
            href: t,
            "data-precedence": e
          }, l), (l = Rn.get(c)) && xd(t, l);
          var E = m = n.createElement("link");
          Ie(E), fl(E, "link", t), E._p = new Promise(function(D, Y) {
            E.onload = D, E.onerror = Y
          }), E.addEventListener("load", function() {
            p.loading |= 1
          }), E.addEventListener("error", function() {
            p.loading |= 2
          }), p.loading |= 4, df(m, e, n)
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: p
        }, r.set(c, m)
      }
    }
  }

  function ZT(t, e) {
    Ui.X(t, e);
    var l = lr;
    if (l && t) {
      var n = Tu(l).hoistableScripts,
        r = ir(t),
        c = n.get(r);
      c || (c = l.querySelector(gs(r)), c || (t = U({
        src: t,
        async: !0
      }, e), (e = Rn.get(r)) && Od(t, e), c = l.createElement("script"), Ie(c), fl(c, "link", t), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, n.set(r, c))
    }
  }

  function KT(t, e) {
    Ui.M(t, e);
    var l = lr;
    if (l && t) {
      var n = Tu(l).hoistableScripts,
        r = ir(t),
        c = n.get(r);
      c || (c = l.querySelector(gs(r)), c || (t = U({
        src: t,
        async: !0,
        type: "module"
      }, e), (e = Rn.get(r)) && Od(t, e), c = l.createElement("script"), Ie(c), fl(c, "link", t), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, n.set(r, c))
    }
  }

  function Lv(t, e, l, n) {
    var r = (r = Zt.current) ? ds(r) : null;
    if (!r) throw Error(a(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = nr(l.href), e = Tu(r).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : {
          type: "void",
          instance: null,
          count: 0,
          state: null
        };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = nr(l.href);
          var c = Tu(r).hoistableStyles,
            m = c.get(t);
          if (m || (r = r.ownerDocument || r, m = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: {
                loading: 0,
                preload: null
              }
            }, c.set(t, m), (c = r.querySelector(ms(t))) ? c._p || (m.instance = c, m.state.loading = 5) : (c = Rn.get(t), c || (c = {
              rel: "preload",
              as: "style",
              href: l.href,
              crossOrigin: l.crossOrigin,
              integrity: l.integrity,
              media: l.media,
              hrefLang: l.hrefLang,
              referrerPolicy: l.referrerPolicy
            }, Rn.set(t, c)), JT(r, t, c, m.state))), e && n === null) throw Error(a(528, ""));
          return m
        }
        if (e && n !== null) throw Error(a(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = ir(l), e = Tu(r).hoistableScripts, n = e.get(l), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : {
          type: "void",
          instance: null,
          count: 0,
          state: null
        };
      default:
        throw Error(a(444, t))
    }
  }

  function nr(t) {
    return 'href="' + xn(t) + '"'
  }

  function ms(t) {
    return 'link[rel="stylesheet"][' + t + "]"
  }

  function qv(t) {
    return U({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    })
  }

  function JT(t, e, l, n) {
    if (e = t.querySelector('link[rel="preload"][as="style"][' + e + "]")) {
      if (e[ec] !== !0) {
        n.loading = 1;
        return
      }
    } else e = t.createElement("link"), e[ec] = !0, e.onload = e.onerror = I0.bind(null, e), fl(e, "link", l), Ie(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1
    }), e.addEventListener("error", function() {
      return n.loading |= 2
    })
  }

  function ir(t) {
    return '[src="' + xn(t) + '"]'
  }

  function gs(t) {
    return "script[async]" + t
  }

  function Xv(t, e, l) {
    if (e.count++, e.instance === null) switch (e.type) {
      case "style":
        var n = t.querySelector('style[data-href~="' + xn(l.href) + '"]');
        if (n) return e.instance = n, Ie(n), n;
        var r = U({}, l, {
          "data-href": l.href,
          "data-precedence": l.precedence,
          href: null,
          precedence: null
        });
        return n = (t.ownerDocument || t).createElement("style"), Ie(n), fl(n, "style", r), df(n, l.precedence, t), e.instance = n;
      case "stylesheet":
        r = nr(l.href);
        var c = t.querySelector(ms(r));
        if (c) return e.state.loading |= 4, e.instance = c, Ie(c), c;
        n = qv(l), (r = Rn.get(r)) && xd(n, r), c = (t.ownerDocument || t).createElement("link"), Ie(c);
        var m = c;
        return m._p = new Promise(function(p, E) {
          m.onload = p, m.onerror = E
        }), fl(c, "link", n), e.state.loading |= 4, df(c, l.precedence, t), e.instance = c;
      case "script":
        return c = ir(l.src), (r = t.querySelector(gs(c))) ? (e.instance = r, Ie(r), r) : (n = l, (r = Rn.get(c)) && (n = U({}, l), Od(n, r)), t = t.ownerDocument || t, r = t.createElement("script"), Ie(r), fl(r, "link", n), t.head.appendChild(r), e.instance = r);
      case "void":
        return null;
      default:
        throw Error(a(443, e.type))
    } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, df(n, l.precedence, t));
    return e.instance
  }

  function df(t, e, l) {
    for (var n = l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), r = n.length ? n[n.length - 1] : null, c = r, m = 0; m < n.length; m++) {
      var p = n[m];
      if (p.dataset.precedence === e) c = p;
      else if (c !== r) break
    }
    c ? c.parentNode.insertBefore(t, c.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild))
  }

  function xd(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title)
  }

  function Od(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity)
  }
  var mf = null;

  function Gv(t, e, l) {
    if (mf === null) {
      var n = new Map,
        r = mf = new Map;
      r.set(l, n)
    } else r = mf, n = r.get(l), n || (n = new Map, r.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), r = 0; r < l.length; r++) {
      var c = l[r];
      if (!(c[Cr] || c[Be] || t === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = c.getAttribute(e) || "";
        m = t + m;
        var p = n.get(m);
        p ? p.push(c) : n.set(m, [c])
      }
    }
    return n
  }

  function zd(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(l, e === "title" ? t.querySelector("head > title") : null)
  }

  function kT(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "") break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError) break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string") return !0
    }
    return !1
  }

  function Vv(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy"
  }

  function Qv(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
  }

  function Zv(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25
  }

  function Kv(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Zv(e), t.suspenseyImages.push(e)), t = IT.bind(t), e.decode().then(t, t))
  }

  function FT(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var r = nr(n.href),
          c = e.querySelector(ms(r));
        if (c) {
          e = c._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = _s.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = c, Ie(c);
          return
        }
        c = e.ownerDocument || e, n = qv(n), (r = Rn.get(r)) && xd(n, r), c = c.createElement("link"), Ie(c);
        var m = c;
        m._p = new Promise(function(p, E) {
          m.onload = p, m.onerror = E
        }), fl(c, "link", n), l.instance = c
      }
      t.stylesheets === null && (t.stylesheets = new Map), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = _s.bind(t), e.addEventListener("load", l), e.addEventListener("error", l))
    }
  }
  var gf = 0;

  function WT(t, e) {
    return t.stylesheets && t.count === 0 && vf(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && vf(t, t.stylesheets), t.unsuspend) {
          var c = t.unsuspend;
          t.unsuspend = null, c()
        }
      }, 6e4 + e);
      0 < t.imgBytes && gf === 0 && (gf = 62500 * mT());
      var r = setTimeout(function() {
        if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && vf(t, t.stylesheets), t.unsuspend)) {
          var c = t.unsuspend;
          t.unsuspend = null, c()
        }
      }, (t.imgBytes > gf ? 50 : 800) + e);
      return t.unsuspend = l,
        function() {
          t.unsuspend = null, clearTimeout(n), clearTimeout(r)
        }
    } : null
  }

  function Jv(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) vf(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e()
      }
    }
  }

  function _s() {
    this.count--, Jv(this)
  }

  function IT() {
    this.imgCount--, Jv(this)
  }
  var _f = null;

  function vf(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, _f = new Map, e.forEach(PT, t), _f = null, _s.call(t))
  }

  function PT(t, e) {
    if (!(e.state.loading & 4)) {
      var l = _f.get(t);
      if (l) var n = l.get(null);
      else {
        l = new Map, _f.set(t, l);
        for (var r = t.querySelectorAll("link[data-precedence],style[data-precedence]"), c = 0; c < r.length; c++) {
          var m = r[c];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (l.set(m.dataset.precedence, m), n = m)
        }
        n && l.set(null, n)
      }
      r = e.instance, m = r.getAttribute("data-precedence"), c = l.get(m) || n, c === n && l.set(null, r), l.set(m, r), this.count++, n = _s.bind(this), r.addEventListener("load", n), r.addEventListener("error", n), c ? c.parentNode.insertBefore(r, c.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(r, t.firstChild)), e.state.loading |= 4
    }
  }
  var ar = {
    $$typeof: mt,
    Provider: null,
    Consumer: null,
    _currentValue: Ot,
    _currentValue2: Ot,
    _threadCount: 0
  };

  function $T(t, e, l, n, r, c, m, p, E) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = il(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = il(0), this.hiddenUpdates = il(null), this.identifierPrefix = n, this.onUncaughtError = r, this.onCaughtError = c, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.transitionTypes = null, this.incompleteTransitions = new Map
  }

  function kv(t, e, l, n, r, c, m, p, E, D, Y, V) {
    return t = new $T(t, e, l, m, E, D, Y, V, p), e = 1, c === !0 && (e |= 24), c = jl(3, null, null, e), t.current = c, c.stateNode = t, e = Xo(), e.refCount++, t.pooledCache = e, e.refCount++, c.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, Zo(c), t
  }

  function Fv(t) {
    return t ? (t = Du, t) : Du
  }

  function Wv(t, e, l, n, r, c) {
    r = Fv(r), n.context === null ? n.context = r : n.pendingContext = r, n = Pi(e), n.payload = {
      element: l
    }, c = c === void 0 ? null : c, c !== null && (n.callback = c), l = $i(t, n, e), l !== null && (Gl(l, t, e), Jr(l, t, e))
  }

  function Iv(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e
    }
  }

  function Ad(t, e) {
    Iv(t, e), (t = t.alternate) && Iv(t, e)
  }

  function Pv(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ba(t, 67108864);
      e !== null && Gl(e, t, 67108864), Ad(t, 67108864)
    }
  }

  function $v(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = fn();
      e = Gi(e);
      var l = Ba(t, e);
      l !== null && Gl(l, t, e), Ad(t, e)
    }
  }
  var ur = !0;

  function tb(t, e, l, n) {
    var r = nt.T;
    nt.T = null;
    var c = ct.p;
    try {
      ct.p = 2, Nd(t, e, l, n)
    } finally {
      ct.p = c, nt.T = r
    }
  }

  function eb(t, e, l, n) {
    var r = nt.T;
    nt.T = null;
    var c = ct.p;
    try {
      ct.p = 8, Nd(t, e, l, n)
    } finally {
      ct.p = c, nt.T = r
    }
  }

  function Nd(t, e, l, n) {
    if (ur) {
      var r = Md(n);
      if (r === null) cd(t, e, n, pf, l), ep(t, n);
      else if (nb(r, t, e, l, n)) n.stopPropagation();
      else if (ep(t, n), e & 4 && -1 < lb.indexOf(t)) {
        for (; r !== null;) {
          var c = Su(r);
          if (c !== null) switch (c.tag) {
            case 3:
              if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                var m = me(c.pendingLanes);
                if (m !== 0) {
                  var p = c;
                  for (p.pendingLanes |= 2, p.entangledLanes |= 2; m;) {
                    var E = 1 << 31 - P(m);
                    p.entanglements[1] |= E, m &= ~E
                  }
                  si(c), (Kt & 6) === 0 && (lf = gt() + 500, cs(0))
                }
              }
              break;
            case 31:
            case 13:
              p = Ba(c, 2), p !== null && Gl(p, c, 2), uf(), Ad(c, 2)
          }
          if (c = Md(n), c === null && cd(t, e, n, pf, l), c === r) break;
          r = c
        }
        r !== null && n.stopPropagation()
      } else cd(t, e, n, null, l)
    }
  }

  function Md(t) {
    return t = mo(t), Cd(t)
  }
  var pf = null;

  function Cd(t) {
    if (pf = null, t = wa(t), t !== null) {
      var e = f(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = h(e), t !== null) return t;
          t = null
        } else if (l === 31) {
          if (t = d(e), t !== null) return t;
          t = null
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null
        } else e !== t && (t = null)
      }
    }
    return pf = t, null
  }

  function tp(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (pi()) {
          case Yl:
            return 2;
          case Bl:
            return 8;
          case ml:
          case yi:
            return 32;
          case Si:
            return 268435456;
          default:
            return 32
        }
      default:
        return 32
    }
  }
  var Dd = !1,
    oa = null,
    ha = null,
    da = null,
    vs = new Map,
    ps = new Map,
    ma = [],
    lb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

  function ep(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        oa = null;
        break;
      case "dragenter":
      case "dragleave":
        ha = null;
        break;
      case "mouseover":
      case "mouseout":
        da = null;
        break;
      case "pointerover":
      case "pointerout":
        vs.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ps.delete(e.pointerId)
    }
  }

  function ys(t, e, l, n, r, c) {
    return t === null || t.nativeEvent !== c ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: c,
      targetContainers: [r]
    }, e !== null && (e = Su(e), e !== null && Pv(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, r !== null && e.indexOf(r) === -1 && e.push(r), t)
  }

  function nb(t, e, l, n, r) {
    switch (e) {
      case "focusin":
        return oa = ys(oa, t, e, l, n, r), !0;
      case "dragenter":
        return ha = ys(ha, t, e, l, n, r), !0;
      case "mouseover":
        return da = ys(da, t, e, l, n, r), !0;
      case "pointerover":
        var c = r.pointerId;
        return vs.set(c, ys(vs.get(c) || null, t, e, l, n, r)), !0;
      case "gotpointercapture":
        return c = r.pointerId, ps.set(c, ys(ps.get(c) || null, t, e, l, n, r)), !0
    }
    return !1
  }

  function lp(t) {
    var e = wa(t.target);
    if (e !== null) {
      var l = f(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, en(t.priority, function() {
              $v(l)
            });
            return
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, en(t.priority, function() {
              $v(l)
            });
            return
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return
        }
      }
    }
    t.blockedOn = null
  }

  function yf(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = Md(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(l.type, l);
        ho = n, l.target.dispatchEvent(n), ho = null
      } else return e = Su(l), e !== null && Pv(e), t.blockedOn = l, !1;
      e.shift()
    }
    return !0
  }

  function np(t, e, l) {
    yf(t) && l.delete(e)
  }

  function ib() {
    Dd = !1, oa !== null && yf(oa) && (oa = null), ha !== null && yf(ha) && (ha = null), da !== null && yf(da) && (da = null), vs.forEach(np), ps.forEach(np)
  }

  function Sf(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Dd || (Dd = !0, o.unstable_scheduleCallback(o.unstable_NormalPriority, ib)))
  }
  var Tf = null;

  function ip(t) {
    Tf !== t && (Tf = t, o.unstable_scheduleCallback(o.unstable_NormalPriority, function() {
      Tf === t && (Tf = null);
      for (var e = 0; e < t.length; e += 3) {
        var l = t[e],
          n = t[e + 1],
          r = t[e + 2];
        if (typeof n != "function") {
          if (Cd(n || l) === null) continue;
          break
        }
        var c = Su(l);
        c !== null && (t.splice(e, 3), e -= 3, hh(c, {
          pending: !0,
          data: r,
          method: l.method,
          action: n
        }, n, r))
      }
    }))
  }

  function rr(t) {
    function e(E) {
      return Sf(E, t)
    }
    oa !== null && Sf(oa, t), ha !== null && Sf(ha, t), da !== null && Sf(da, t), vs.forEach(e), ps.forEach(e);
    for (var l = 0; l < ma.length; l++) {
      var n = ma[l];
      n.blockedOn === t && (n.blockedOn = null)
    }
    for (; 0 < ma.length && (l = ma[0], l.blockedOn === null);) lp(l), l.blockedOn === null && ma.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var r = l[n],
          c = l[n + 1],
          m = r[je] || null;
        if (typeof c == "function") m || ip(l);
        else if (m) {
          var p = null;
          if (c && c.hasAttribute("formAction")) {
            if (r = c, m = c[je] || null) p = m.formAction;
            else if (Cd(r) !== null) continue
          } else p = m.action;
          typeof p == "function" ? l[n + 1] = p : (l.splice(n, 3), n -= 3), ip(l)
        }
      }
  }

  function ap() {
    function t(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(m) {
            return r = m
          })
        },
        focusReset: "manual",
        scroll: "manual"
      })
    }

    function e() {
      r !== null && (r(), r = null), n || setTimeout(l, 20)
    }

    function l() {
      if (!n && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        })
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        r = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100),
        function() {
          n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), r !== null && (r(), r = null)
        }
    }
  }

  function Rd(t) {
    this._internalRoot = t
  }
  bf.prototype.render = Rd.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(a(409));
    var l = e.current,
      n = fn();
    Wv(l, n, t, e, null, null)
  }, bf.prototype.unmount = Rd.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Wv(t.current, 2, null, t, null, null), uf(), e[al] = null
    }
  };

  function bf(t) {
    this._internalRoot = t
  }
  bf.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Oe();
      t = {
        blockedOn: null,
        target: t,
        priority: e
      };
      for (var l = 0; l < ma.length && e !== 0 && e < ma[l].priority; l++);
      ma.splice(l, 0, t), l === 0 && lp(t)
    }
  };
  var up = i.version;
  if (up !== "19.3.0") throw Error(a(527, up, "19.3.0"));
  ct.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0) throw typeof t.render == "function" ? Error(a(188)) : (t = Object.keys(t).join(","), Error(a(268, t)));
    return t = v(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t
  };
  var ab = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: nt,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ef = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ef.isDisabled && Ef.supportsFiber) try {
      St = Ef.inject(ab), st = Ef
    } catch {}
  }
  return Ts.createRoot = function(t, e) {
    if (!s(t)) throw Error(a(299));
    var l = !1,
      n = "",
      r = Fg,
      c = Wg,
      m = Ig;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (r = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (m = e.onRecoverableError)), e = kv(t, 1, !1, null, null, l, n, null, r, c, m, ap), t[al] = e.current, sd(t), new Rd(e)
  }, Ts.hydrateRoot = function(t, e, l) {
    if (!s(t)) throw Error(a(299));
    var n = !1,
      r = "",
      c = Fg,
      m = Wg,
      p = Ig,
      E = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (r = l.identifierPrefix), l.onUncaughtError !== void 0 && (c = l.onUncaughtError), l.onCaughtError !== void 0 && (m = l.onCaughtError), l.onRecoverableError !== void 0 && (p = l.onRecoverableError), l.formState !== void 0 && (E = l.formState)), e = kv(t, 1, !0, e, l ?? null, n, r, E, c, m, p, ap), e.context = Fv(null), l = e.current, n = fn(), n = Gi(n), r = Pi(n), r.callback = null, $i(l, r, n), l = n, e.current.lanes = l, gl(e, l), si(e), t[al] = e.current, sd(t), new bf(e)
  }, Ts.version = "19.3.0", Ts
}
var _p;

function gb() {
  if (_p) return Hd.exports;
  _p = 1;

  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)
    } catch (i) {
      console.error(i)
    }
  }
  return o(), Hd.exports = mb(), Hd.exports
}
var _b = gb(),
  vp = "1.3.26";

function ly(o, i, u) {
  return Math.max(o, Math.min(i, u))
}

function vb(o, i, u) {
  return (1 - u) * o + u * i
}

function pb(o, i, u, a) {
  return vb(o, i, 1 - Math.exp(-u * a))
}

function yb(o, i) {
  return (o % i + i) % i
}
var Sb = class {
  isRunning = !1;
  value = 0;
  from = 0;
  to = 0;
  currentTime = 0;
  lerp;
  duration;
  easing;
  onUpdate;
  advance(o) {
    if (!this.isRunning) return;
    let i = !1;
    if (this.duration && this.easing) {
      this.currentTime += o;
      const u = ly(0, this.currentTime / this.duration, 1);
      i = u >= 1;
      const a = i ? 1 : this.easing(u);
      this.value = this.from + (this.to - this.from) * a
    } else this.lerp ? (this.value = pb(this.value, this.to, this.lerp * 60, o), Math.round(this.value) === Math.round(this.to) && (this.value = this.to, i = !0)) : (this.value = this.to, i = !0);
    i && this.stop(), this.onUpdate?.(this.value, i)
  }
  stop() {
    this.isRunning = !1
  }
  fromTo(o, i, {
    lerp: u,
    duration: a,
    easing: s,
    onStart: f,
    onUpdate: h
  }) {
    this.from = this.value = o, this.to = i, this.lerp = u, this.duration = a, this.easing = s, this.currentTime = 0, this.isRunning = !0, f?.(), this.onUpdate = h
  }
};

function Tb(o, i) {
  let u;
  return function(...a) {
    clearTimeout(u), u = setTimeout(() => {
      u = void 0, o.apply(this, a)
    }, i)
  }
}
var bb = class {
    width = 0;
    height = 0;
    scrollHeight = 0;
    scrollWidth = 0;
    debouncedResize;
    wrapperResizeObserver;
    contentResizeObserver;
    constructor(o, i, {
      autoResize: u = !0,
      debounce: a = 250
    } = {}) {
      this.wrapper = o, this.content = i, u && (this.debouncedResize = Tb(this.resize, a), this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize()
    }
    destroy() {
      this.wrapperResizeObserver?.disconnect(), this.contentResizeObserver?.disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize)
    }
    resize = () => {
      this.onWrapperResize(), this.onContentResize()
    };
    onWrapperResize = () => {
      this.wrapper instanceof Window ? (this.width = window.innerWidth, this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight)
    };
    onContentResize = () => {
      this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth)
    };
    get limit() {
      return {
        x: this.scrollWidth - this.width,
        y: this.scrollHeight - this.height
      }
    }
  },
  ny = class {
    events = {};
    emit(o, ...i) {
      const u = this.events[o] || [];
      for (let a = 0, s = u.length; a < s; a++) u[a]?.(...i)
    }
    on(o, i) {
      return this.events[o] ? this.events[o].push(i) : this.events[o] = [i], () => {
        this.events[o] = this.events[o]?.filter(u => i !== u)
      }
    }
    off(o, i) {
      this.events[o] = this.events[o]?.filter(u => i !== u)
    }
    destroy() {
      this.events = {}
    }
  };
const Eb = 100 / 6,
  _a = {
    passive: !1
  };

function pp(o, i) {
  return o === 1 ? Eb : o === 2 ? i : 1
}
var xb = class {
  touchStart = {
    x: 0,
    y: 0
  };
  lastDelta = {
    x: 0,
    y: 0
  };
  window = {
    width: 0,
    height: 0
  };
  emitter = new ny;
  constructor(o, i = {
    wheelMultiplier: 1,
    touchMultiplier: 1
  }) {
    this.element = o, this.options = i, window.addEventListener("resize", this.onWindowResize), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, _a), this.element.addEventListener("touchstart", this.onTouchStart, _a), this.element.addEventListener("touchmove", this.onTouchMove, _a), this.element.addEventListener("touchend", this.onTouchEnd, _a)
  }
  on(o, i) {
    return this.emitter.on(o, i)
  }
  destroy() {
    this.emitter.destroy(), window.removeEventListener("resize", this.onWindowResize), this.element.removeEventListener("wheel", this.onWheel, _a), this.element.removeEventListener("touchstart", this.onTouchStart, _a), this.element.removeEventListener("touchmove", this.onTouchMove, _a), this.element.removeEventListener("touchend", this.onTouchEnd, _a)
  }
  onTouchStart = o => {
    const {
      clientX: i,
      clientY: u
    } = o.targetTouches ? o.targetTouches[0] : o;
    this.touchStart.x = i, this.touchStart.y = u, this.lastDelta = {
      x: 0,
      y: 0
    }, this.emitter.emit("scroll", {
      deltaX: 0,
      deltaY: 0,
      event: o
    })
  };
  onTouchMove = o => {
    const {
      clientX: i,
      clientY: u
    } = o.targetTouches ? o.targetTouches[0] : o, a = -(i - this.touchStart.x) * this.options.touchMultiplier, s = -(u - this.touchStart.y) * this.options.touchMultiplier;
    this.touchStart.x = i, this.touchStart.y = u, this.lastDelta = {
      x: a,
      y: s
    }, this.emitter.emit("scroll", {
      deltaX: a,
      deltaY: s,
      event: o
    })
  };
  onTouchEnd = o => {
    this.emitter.emit("scroll", {
      deltaX: this.lastDelta.x,
      deltaY: this.lastDelta.y,
      event: o
    })
  };
  onWheel = o => {
    let {
      deltaX: i,
      deltaY: u,
      deltaMode: a
    } = o;
    const s = pp(a, this.window.width),
      f = pp(a, this.window.height);
    i *= s, u *= f, i *= this.options.wheelMultiplier, u *= this.options.wheelMultiplier, this.emitter.emit("scroll", {
      deltaX: i,
      deltaY: u,
      event: o
    })
  };
  onWindowResize = () => {
    this.window = {
      width: window.innerWidth,
      height: window.innerHeight
    }
  }
};
const yp = o => Math.min(1, 1.001 - 2 ** (-10 * o));
var Ob = class {
  _isScrolling = !1;
  _isStopped = !1;
  _isLocked = !1;
  _preventNextNativeScrollEvent = !1;
  _resetVelocityTimeout = null;
  _rafId = null;
  _isDraggingSelection = !1;
  reducedMotionMediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  isTouching;
  isIos;
  time = 0;
  userData = {};
  lastVelocity = 0;
  velocity = 0;
  direction = 0;
  options;
  targetScroll;
  animatedScroll;
  animate = new Sb;
  emitter = new ny;
  dimensions;
  virtualScroll;
  constructor({
    wrapper: o = window,
    content: i = document.documentElement,
    eventsTarget: u = o,
    smoothWheel: a = !0,
    syncTouch: s = !1,
    syncTouchLerp: f = .075,
    touchInertiaExponent: h = 1.7,
    duration: d,
    easing: g,
    lerp: v = .1,
    infinite: _ = !1,
    orientation: y = "vertical",
    gestureOrientation: S = y === "horizontal" ? "both" : "vertical",
    touchMultiplier: T = 1,
    wheelMultiplier: x = 1,
    autoResize: b = !0,
    prevent: N,
    virtualScroll: q,
    overscroll: j = !0,
    autoRaf: Q = !1,
    anchors: L = !1,
    autoToggle: X = !1,
    allowNestedScroll: W = !1,
    __experimental__naiveDimensions: U = !1,
    naiveDimensions: Z = U,
    stopInertiaOnNavigate: F = !1,
    respectReducedMotion: J = !0
  } = {}) {
    window.lenisVersion = vp, window.lenis || (window.lenis = {}), window.lenis.version = vp, y === "horizontal" && (window.lenis.horizontal = !0), s === !0 && (window.lenis.touch = !0), this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent), (!o || o === document.documentElement) && (o = window), typeof d == "number" && typeof g != "function" ? g = yp : typeof g == "function" && typeof d != "number" && (d = 1), this.options = {
      wrapper: o,
      content: i,
      eventsTarget: u,
      smoothWheel: a,
      syncTouch: s,
      syncTouchLerp: f,
      touchInertiaExponent: h,
      duration: d,
      easing: g,
      lerp: v,
      infinite: _,
      gestureOrientation: S,
      orientation: y,
      touchMultiplier: T,
      wheelMultiplier: x,
      autoResize: b,
      prevent: N,
      virtualScroll: q,
      overscroll: j,
      autoRaf: Q,
      anchors: L,
      autoToggle: X,
      allowNestedScroll: W,
      naiveDimensions: Z,
      stopInertiaOnNavigate: F,
      respectReducedMotion: J
    }, this.dimensions = new bb(o, i, {
      autoResize: b
    }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener("scroll", this.onNativeScroll), this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
      capture: !0
    }), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener("click", this.onClick), this.options.wrapper.addEventListener("pointerdown", this.onPointerDown), this.virtualScroll = new xb(u, {
      touchMultiplier: T,
      wheelMultiplier: x
    }), this.virtualScroll.on("scroll", this.onVirtualScroll), this.options.autoToggle && (this.checkOverflow(), this.rootElement.addEventListener("transitionend", this.onTransitionEnd)), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
  }
  destroy() {
    this.emitter.destroy(), this.options.wrapper.removeEventListener("scroll", this.onNativeScroll), this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
      capture: !0
    }), this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener("click", this.onClick), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this._rafId && cancelAnimationFrame(this._rafId)
  }
  on(o, i) {
    return this.emitter.on(o, i)
  }
  off(o, i) {
    return this.emitter.off(o, i)
  }
  onScrollEnd = o => {
    o instanceof CustomEvent || (this.isScrolling === "smooth" || this.isScrolling === !1) && o.stopPropagation()
  };
  dispatchScrollendEvent = () => {
    this.options.wrapper.dispatchEvent(new CustomEvent("scrollend", {
      bubbles: this.options.wrapper === window,
      detail: {
        lenisScrollEnd: !0
      }
    }))
  };
  get overflow() {
    const o = this.isHorizontal ? "overflow-x" : "overflow-y";
    return getComputedStyle(this.rootElement)[o]
  }
  checkOverflow() {
    ["hidden", "clip"].includes(this.overflow) ? this.internalStop() : this.internalStart()
  }
  onTransitionEnd = o => {
    o.propertyName?.includes("overflow") && o.target === this.rootElement && this.checkOverflow()
  };
  setScroll(o) {
    this.isHorizontal ? this.options.wrapper.scrollTo({
      left: o,
      behavior: "instant"
    }) : this.options.wrapper.scrollTo({
      top: o,
      behavior: "instant"
    })
  }
  onClick = o => {
    const i = o.composedPath().filter(a => a instanceof HTMLAnchorElement && a.href).map(a => new URL(a.href)),
      u = new URL(window.location.href);
    if (this.options.anchors) {
      const a = i.find(s => u.host === s.host && u.pathname === s.pathname && s.hash);
      if (a) {
        const s = typeof this.options.anchors == "object" && this.options.anchors ? this.options.anchors : void 0,
          f = decodeURIComponent(a.hash);
        this.scrollTo(f, s);
        return
      }
    }
    if (this.options.stopInertiaOnNavigate && i.some(a => u.host === a.host && u.pathname !== a.pathname)) {
      this.reset();
      return
    }
  };
  onPointerDown = o => {
    o.button === 1 && this.reset()
  };
  isTouchOnSelectionHandle(o) {
    const i = window.getSelection();
    if (!i || i.isCollapsed || i.rangeCount === 0) return !1;
    const u = o.targetTouches[0] ?? o.changedTouches[0];
    if (!u) return !1;
    const a = i.getRangeAt(0).getClientRects();
    if (a.length === 0) return !1;
    const s = a[0],
      f = a[a.length - 1],
      h = 40,
      d = Math.hypot(u.clientX - s.left, u.clientY - s.top) <= h,
      g = Math.hypot(u.clientX - f.right, u.clientY - f.bottom) <= h;
    return d || g
  }
  onVirtualScroll = o => {
    if (typeof this.options.virtualScroll == "function" && this.options.virtualScroll(o) === !1) return;
    const {
      deltaX: i,
      deltaY: u,
      event: a
    } = o;
    if (this.emitter.emit("virtual-scroll", {
        deltaX: i,
        deltaY: u,
        event: a
      }), a.ctrlKey || a.lenisStopPropagation) return;
    const s = a.type.includes("touch"),
      f = a.type.includes("wheel");
    if (s && this.isIos && (a.type === "touchstart" && (this._isDraggingSelection = this.isTouchOnSelectionHandle(a)), this._isDraggingSelection)) {
      a.type === "touchend" && (this._isDraggingSelection = !1);
      return
    }
    this.isTouching = a.type === "touchstart" || a.type === "touchmove";
    const h = i === 0 && u === 0;
    if (this.options.syncTouch && s && a.type === "touchstart" && h && !this.isStopped && !this.isLocked) {
      this.reset();
      return
    }
    const d = this.options.gestureOrientation === "vertical" && u === 0 || this.options.gestureOrientation === "horizontal" && i === 0;
    if (h || d) return;
    let g = a.composedPath();
    g = g.slice(0, g.indexOf(this.rootElement));
    const v = this.options.prevent,
      _ = Math.abs(i) >= Math.abs(u) ? "horizontal" : "vertical";
    if (g.find(x => x instanceof HTMLElement && (typeof v == "function" && v?.(x) || x.hasAttribute?.("data-lenis-prevent") || _ === "vertical" && x.hasAttribute?.("data-lenis-prevent-vertical") || _ === "horizontal" && x.hasAttribute?.("data-lenis-prevent-horizontal") || s && x.hasAttribute?.("data-lenis-prevent-touch") || f && x.hasAttribute?.("data-lenis-prevent-wheel") || this.options.allowNestedScroll && this.hasNestedScroll(x, {
        deltaX: i,
        deltaY: u
      })))) return;
    if (this.isStopped || this.isLocked) {
      a.cancelable && a.preventDefault();
      return
    }
    if (!(this.options.syncTouch && s || this.options.smoothWheel && f)) {
      this.isScrolling = "native", this.animate.stop(), a.lenisStopPropagation = !0;
      return
    }
    let y = u;
    this.options.gestureOrientation === "both" ? y = Math.abs(u) > Math.abs(i) ? u : i : this.options.gestureOrientation === "horizontal" && (y = i), (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && u > 0 || this.animatedScroll === this.limit && u < 0)) && (a.lenisStopPropagation = !0), a.cancelable && a.preventDefault();
    const S = s && this.options.syncTouch,
      T = s && a.type === "touchend";
    T && (y = Math.sign(y) * Math.abs(this.velocity) ** this.options.touchInertiaExponent), this.scrollTo(this.targetScroll + y, {
      programmatic: !1,
      ...S ? {
        lerp: T ? this.options.syncTouchLerp : 1
      } : {
        lerp: this.options.lerp,
        duration: this.options.duration,
        easing: this.options.easing
      }
    })
  };
  resize() {
    this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit()
  }
  emit() {
    this.emitter.emit("scroll", this)
  }
  onNativeScroll = () => {
    if (this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this._preventNextNativeScrollEvent) {
      this._preventNextNativeScrollEvent = !1;
      return
    }
    if (this.isScrolling === !1 || this.isScrolling === "native") {
      const o = this.animatedScroll;
      this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - o, this.direction = Math.sign(this.animatedScroll - o), this.isStopped || (this.isScrolling = "native"), this.emit(), this.velocity !== 0 && (this._resetVelocityTimeout = setTimeout(() => {
        this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = !1, this.emit()
      }, 400))
    }
  };
  reset() {
    this.isLocked = !1, this.isScrolling = !1, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop()
  }
  start() {
    if (this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.removeProperty("overflow");
        return
      }
      this.internalStart()
    }
  }
  internalStart() {
    this.isStopped && (this.reset(), this.isStopped = !1, this.emit())
  }
  stop() {
    if (!this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.setProperty("overflow", "clip");
        return
      }
      this.internalStop()
    }
  }
  internalStop() {
    this.isStopped || (this.reset(), this.isStopped = !0, this.emit())
  }
  raf = o => {
    const i = o - (this.time || o);
    this.time = o, this.animate.advance(i * .001), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
  };
  scrollTo(o, {
    offset: i = 0,
    immediate: u = !1,
    lock: a = !1,
    programmatic: s = !0,
    lerp: f = s ? this.options.lerp : void 0,
    duration: h = s ? this.options.duration : void 0,
    easing: d = s ? this.options.easing : void 0,
    onStart: g,
    onComplete: v,
    force: _ = !1,
    userData: y
  } = {}) {
    if (this.prefersReducedMotion && (s ? u = !0 : (f = 1, h = void 0, d = void 0)), (this.isStopped || this.isLocked) && !_) return;
    let S = o,
      T = i;
    if (typeof S == "string" && ["top", "left", "start", "#"].includes(S)) S = 0;
    else if (typeof S == "string" && ["bottom", "right", "end"].includes(S)) S = this.limit;
    else {
      let x = null;
      if (typeof S == "string" ? (x = S.startsWith("#") ? document.getElementById(S.slice(1)) : document.querySelector(S), x || (S === "#top" ? S = 0 : console.warn("Lenis: Target not found", S))) : S instanceof HTMLElement && S?.nodeType && (x = S), x) {
        if (this.options.wrapper !== window) {
          const L = this.rootElement.getBoundingClientRect();
          T -= this.isHorizontal ? L.left : L.top
        }
        const b = x.getBoundingClientRect(),
          N = getComputedStyle(x),
          q = this.isHorizontal ? Number.parseFloat(N.scrollMarginLeft) : Number.parseFloat(N.scrollMarginTop),
          j = getComputedStyle(this.rootElement),
          Q = this.isHorizontal ? Number.parseFloat(j.scrollPaddingLeft) : Number.parseFloat(j.scrollPaddingTop);
        S = (this.isHorizontal ? b.left : b.top) + this.animatedScroll - (Number.isNaN(q) ? 0 : q) - (Number.isNaN(Q) ? 0 : Q)
      }
    }
    if (typeof S == "number") {
      if (S += T, this.options.infinite) {
        if (s) {
          this.targetScroll = this.animatedScroll = this.scroll;
          const x = S - this.animatedScroll;
          x > this.limit / 2 ? S -= this.limit : x < -this.limit / 2 && (S += this.limit)
        }
      } else S = ly(0, S, this.limit);
      if (S === this.targetScroll) {
        g?.(this), v?.(this);
        return
      }
      if (this.userData = y ?? {}, u) {
        this.animatedScroll = this.targetScroll = S, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), v?.(this), this.userData = {}, requestAnimationFrame(() => {
          this.dispatchScrollendEvent()
        });
        return
      }
      s || (this.targetScroll = S), typeof h == "number" && typeof d != "function" ? d = yp : typeof d == "function" && typeof h != "number" && (h = 1), this.animate.fromTo(this.animatedScroll, S, {
        duration: h,
        easing: d,
        lerp: f,
        onStart: () => {
          a && (this.isLocked = !0), this.isScrolling = "smooth", g?.(this)
        },
        onUpdate: (x, b) => {
          this.isScrolling = "smooth", this.lastVelocity = this.velocity, this.velocity = x - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = x, this.setScroll(this.scroll), s && (this.targetScroll = x), b || this.emit(), b && (this.reset(), this.emit(), v?.(this), this.userData = {}, requestAnimationFrame(() => {
            this.dispatchScrollendEvent()
          }), this.preventNextNativeScrollEvent())
        }
      })
    }
  }
  preventNextNativeScrollEvent() {
    this._preventNextNativeScrollEvent = !0, requestAnimationFrame(() => {
      this._preventNextNativeScrollEvent = !1
    })
  }
  hasNestedScroll(o, {
    deltaX: i,
    deltaY: u
  }) {
    const a = Date.now();
    o._lenis || (o._lenis = {});
    const s = o._lenis;
    let f, h, d, g, v, _, y, S, T, x;
    if (a - (s.time ?? 0) > 2e3) {
      s.time = Date.now();
      const W = window.getComputedStyle(o);
      if (s.computedStyle = W, f = ["auto", "overlay", "scroll"].includes(W.overflowX), h = ["auto", "overlay", "scroll"].includes(W.overflowY), v = ["auto"].includes(W.overscrollBehaviorX), _ = ["auto"].includes(W.overscrollBehaviorY), s.hasOverflowX = f, s.hasOverflowY = h, !(f || h)) return !1;
      y = o.scrollWidth, S = o.scrollHeight, T = o.clientWidth, x = o.clientHeight, d = y > T, g = S > x, s.isScrollableX = d, s.isScrollableY = g, s.scrollWidth = y, s.scrollHeight = S, s.clientWidth = T, s.clientHeight = x, s.hasOverscrollBehaviorX = v, s.hasOverscrollBehaviorY = _
    } else d = s.isScrollableX, g = s.isScrollableY, f = s.hasOverflowX, h = s.hasOverflowY, y = s.scrollWidth, S = s.scrollHeight, T = s.clientWidth, x = s.clientHeight, v = s.hasOverscrollBehaviorX, _ = s.hasOverscrollBehaviorY;
    if (!(f && d || h && g)) return !1;
    const b = Math.abs(i) >= Math.abs(u) ? "horizontal" : "vertical";
    let N, q, j, Q, L, X;
    if (b === "horizontal") N = Math.round(o.scrollLeft), q = y - T, j = i, Q = f, L = d, X = v;
    else if (b === "vertical") N = Math.round(o.scrollTop), q = S - x, j = u, Q = h, L = g, X = _;
    else return !1;
    return !X && (N >= q || N <= 0) ? !0 : (j > 0 ? N < q : N > 0) && Q && L
  }
  get rootElement() {
    return this.options.wrapper === window ? document.documentElement : this.options.wrapper
  }
  get limit() {
    return this.options.naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"]
  }
  get isHorizontal() {
    return this.options.orientation === "horizontal"
  }
  get actualScroll() {
    const o = this.options.wrapper;
    return this.isHorizontal ? o.scrollX ?? o.scrollLeft : o.scrollY ?? o.scrollTop
  }
  get scroll() {
    return this.options.infinite ? yb(this.animatedScroll, this.limit) : this.animatedScroll
  }
  get progress() {
    return this.limit === 0 ? 1 : this.scroll / this.limit
  }
  get isScrolling() {
    return this._isScrolling
  }
  set isScrolling(o) {
    this._isScrolling !== o && (this._isScrolling = o, this.updateClassName())
  }
  get isStopped() {
    return this._isStopped
  }
  set isStopped(o) {
    this._isStopped !== o && (this._isStopped = o, this.updateClassName())
  }
  get isLocked() {
    return this._isLocked
  }
  set isLocked(o) {
    this._isLocked !== o && (this._isLocked = o, this.updateClassName())
  }
  get isSmooth() {
    return this.isScrolling === "smooth"
  }
  get prefersReducedMotion() {
    return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches
  }
  get className() {
    let o = "lenis";
    return this.options.autoToggle && (o += " lenis-autoToggle"), this.isStopped && (o += " lenis-stopped"), this.isLocked && (o += " lenis-locked"), this.isScrolling && (o += " lenis-scrolling"), this.isScrolling === "smooth" && (o += " lenis-smooth"), o
  }
  updateClassName() {
    this.cleanUpClassName(), this.className.split(" ").forEach(o => {
      this.rootElement.classList.add(o)
    })
  }
  cleanUpClassName() {
    for (const o of Array.from(this.rootElement.classList))(o === "lenis" || o.startsWith("lenis-")) && this.rootElement.classList.remove(o)
  }
};

function Hi(o) {
  if (o === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return o
}

function iy(o, i) {
  o.prototype = Object.create(i.prototype), o.prototype.constructor = o, o.__proto__ = i
}
var Tn = {
    autoSleep: 120,
    force3D: "auto",
    nullTargetWarn: 1,
    units: {
      lineHeight: ""
    }
  },
  Qs = {
    duration: .5,
    overwrite: !1,
    delay: 0
  },
  x0, dl, ve, Yn = 1e8,
  ae = 1 / Yn,
  $d = Math.PI * 2,
  zb = $d / 4,
  Ab = 0,
  ay = Math.sqrt,
  Nb = Math.cos,
  Mb = Math.sin,
  nl = function(i) {
    return typeof i == "string"
  },
  Ne = function(i) {
    return typeof i == "function"
  },
  qi = function(i) {
    return typeof i == "number"
  },
  O0 = function(i) {
    return typeof i > "u"
  },
  gi = function(i) {
    return typeof i == "object"
  },
  Zl = function(i) {
    return i !== !1
  },
  z0 = function() {
    return typeof window < "u"
  },
  xf = function(i) {
    return Ne(i) || nl(i)
  },
  uy = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {},
  Tl = Array.isArray,
  Cb = /random\([^)]+\)/g,
  Db = /,\s*/g,
  Sp = /(?:-?\.?\d|\.)+/gi,
  ry = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  mr = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  Ld = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  sy = /[+-]=-?[.\d]+/,
  Rb = /[^,'"\[\]\s]+/gi,
  wb = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  Te, ci, t0, A0, bn = {},
  Kf = {},
  cy, fy = function(i) {
    return (Kf = xr(i, bn)) && Fl
  },
  N0 = function(i, u) {
    return console.warn("Invalid property", i, "set to", u, "Missing plugin? gsap.registerPlugin()")
  },
  Zs = function(i, u) {
    return !u && console.warn(i)
  },
  oy = function(i, u) {
    return i && (bn[i] = u) && Kf && (Kf[i] = u) || bn
  },
  Ks = function() {
    return 0
  },
  Ub = {
    suppressEvents: !0,
    isStart: !0,
    kill: !1
  },
  Bf = {
    suppressEvents: !0,
    kill: !1
  },
  Hb = {
    suppressEvents: !0
  },
  M0 = {},
  Ea = [],
  e0 = {},
  hy, mn = {},
  qd = {},
  Tp = 30,
  jf = [],
  C0 = "",
  D0 = function(i) {
    var u = i[0],
      a, s;
    if (gi(u) || Ne(u) || (i = [i]), !(a = (u._gsap || {}).harness)) {
      for (s = jf.length; s-- && !jf[s].targetTest(u););
      a = jf[s]
    }
    for (s = i.length; s--;) i[s] && (i[s]._gsap || (i[s]._gsap = new Uy(i[s], a))) || i.splice(s, 1);
    return i
  },
  su = function(i) {
    return i._gsap || D0(Bn(i))[0]._gsap
  },
  dy = function(i, u, a) {
    return (a = i[u]) && Ne(a) ? i[u]() : O0(a) && i.getAttribute && i.getAttribute(u) || a
  },
  Kl = function(i, u) {
    return (i = i.split(",")).forEach(u) || i
  },
  Re = function(i) {
    return Math.round(i * 1e5) / 1e5 || 0
  },
  Se = function(i) {
    return Math.round(i * 1e7) / 1e7 || 0
  },
  vr = function(i, u) {
    var a = u.charAt(0),
      s = parseFloat(u.substr(2));
    return i = parseFloat(i), a === "+" ? i + s : a === "-" ? i - s : a === "*" ? i * s : i / s
  },
  Yb = function(i, u) {
    for (var a = u.length, s = 0; i.indexOf(u[s]) < 0 && ++s < a;);
    return s < a
  },
  Jf = function() {
    var i = Ea.length,
      u = Ea.slice(0),
      a, s;
    for (e0 = {}, Ea.length = 0, a = 0; a < i; a++) s = u[a], s && s._lazy && (s.render(s._lazy[0], s._lazy[1], !0)._lazy = 0)
  },
  R0 = function(i) {
    return !!(i._initted || i._startAt || i.add)
  },
  my = function(i, u, a, s) {
    Ea.length && !dl && Jf(), i.render(u, a, !!(dl && u < 0 && R0(i))), Ea.length && !dl && Jf()
  },
  gy = function(i) {
    var u = parseFloat(i);
    return (u || u === 0) && (i + "").match(Rb).length < 2 ? u : nl(i) ? i.trim() : i
  },
  _y = function(i) {
    return i
  },
  En = function(i, u) {
    for (var a in u) a in i || (i[a] = u[a]);
    return i
  },
  Bb = function(i) {
    return function(u, a) {
      for (var s in a) s in u || s === "duration" && i || s === "ease" || (u[s] = a[s])
    }
  },
  xr = function(i, u) {
    for (var a in u) i[a] = u[a];
    return i
  },
  bp = function o(i, u) {
    for (var a in u) a !== "__proto__" && a !== "constructor" && a !== "prototype" && (i[a] = gi(u[a]) ? o(i[a] || (i[a] = {}), u[a]) : u[a]);
    return i
  },
  kf = function(i, u) {
    var a = {},
      s;
    for (s in i) s in u || (a[s] = i[s]);
    return a
  },
  Rs = function(i) {
    var u = i.parent || Te,
      a = i.keyframes ? Bb(Tl(i.keyframes)) : En;
    if (Zl(i.inherit))
      for (; u;) a(i, u.vars.defaults), u = u.parent || u._dp;
    return i
  },
  jb = function(i, u) {
    for (var a = i.length, s = a === u.length; s && a-- && i[a] === u[a];);
    return a < 0
  },
  vy = function(i, u, a, s, f) {
    var h = i[s],
      d;
    if (f)
      for (d = u[f]; h && h[f] > d;) h = h._prev;
    return h ? (u._next = h._next, h._next = u) : (u._next = i[a], i[a] = u), u._next ? u._next._prev = u : i[s] = u, u._prev = h, u.parent = u._dp = i, u
  },
  no = function(i, u, a, s) {
    a === void 0 && (a = "_first"), s === void 0 && (s = "_last");
    var f = u._prev,
      h = u._next;
    f ? f._next = h : i[a] === u && (i[a] = h), h ? h._prev = f : i[s] === u && (i[s] = f), u._next = u._prev = u.parent = null
  },
  za = function(i, u) {
    i.parent && (!u || i.parent.autoRemoveChildren) && i.parent.remove && i.parent.remove(i), i._act = 0
  },
  cu = function(i, u) {
    if (i && (!u || u._end > i._dur || u._start < 0))
      for (var a = i; a;) a._dirty = 1, a = a.parent;
    return i
  },
  Lb = function(i) {
    for (var u = i.parent; u && u.parent;) u._dirty = 1, u.totalDuration(), u = u.parent;
    return i
  },
  l0 = function(i, u, a, s) {
    return i._startAt && (dl ? i._startAt.revert(Bf) : i.vars.immediateRender && !i.vars.autoRevert || i._startAt.render(u, !0, s))
  },
  qb = function o(i) {
    return !i || i._ts && o(i.parent)
  },
  Ep = function(i) {
    return i._repeat ? Or(i._tTime, i = i.duration() + i._rDelay) * i : 0
  },
  Or = function(i, u) {
    var a = Math.floor(i = Se(i / u));
    return i && a === i ? a - 1 : a
  },
  Ff = function(i, u) {
    return (i - u._start) * u._ts + (u._ts >= 0 ? 0 : u._dirty ? u.totalDuration() : u._tDur)
  },
  io = function(i) {
    return i._end = Se(i._start + (i._tDur / Math.abs(i._ts || i._rts || ae) || 0))
  },
  ao = function(i, u) {
    var a = i._dp;
    return a && a.smoothChildTiming && i._ts && (i._start = Se(a._time - (i._ts > 0 ? u / i._ts : ((i._dirty ? i.totalDuration() : i._tDur) - u) / -i._ts)), io(i), a._dirty || cu(a, i)), i
  },
  py = function(i, u) {
    var a;
    if ((u._time || !u._dur && u._initted || u._start < i._time && (u._dur || !u.add)) && (a = Ff(i.rawTime(), u), (!u._dur || tc(0, u.totalDuration(), a) - u._tTime > ae) && u.render(a, !0)), cu(i, u)._dp && i._initted && i._time >= i._dur && i._ts) {
      if (i._dur < i.duration())
        for (a = i; a._dp;) a.rawTime() >= 0 && a.totalTime(a._tTime), a = a._dp;
      i._zTime = -ae
    }
  },
  oi = function(i, u, a, s) {
    return u.parent && za(u), u._start = Se((qi(a) ? a : a || i !== Te ? wn(i, a, u) : i._time) + u._delay), u._end = Se(u._start + (u.totalDuration() / Math.abs(u.timeScale()) || 0)), vy(i, u, "_first", "_last", i._sort ? "_start" : 0), n0(u) || (i._recent = u), s || py(i, u), i._ts < 0 && ao(i, i._tTime), i
  },
  yy = function(i, u) {
    return (bn.ScrollTrigger || N0("scrollTrigger", u)) && bn.ScrollTrigger.create(u, i)
  },
  Sy = function(i, u, a, s, f) {
    if (U0(i, u, f), !i._initted) return 1;
    if (!a && i._pt && !dl && (i._dur && i.vars.lazy !== !1 || !i._dur && i.vars.lazy) && hy !== _n.frame) return Ea.push(i), i._lazy = [f, s], 1
  },
  Xb = function o(i) {
    var u = i.parent;
    return u && u._ts && u._initted && !u._lock && (u.rawTime() < 0 || o(u))
  },
  n0 = function(i) {
    var u = i.data;
    return u === "isFromStart" || u === "isStart"
  },
  Gb = function(i, u, a, s) {
    var f = i.ratio,
      h = u < 0 || !u && (!i._start && Xb(i) && !(!i._initted && n0(i)) || (i._ts < 0 || i._dp._ts < 0) && !n0(i)) ? 0 : 1,
      d = i._rDelay,
      g = 0,
      v, _, y;
    if (d && i._repeat && (g = tc(0, i._tDur, u), _ = Or(g, d), i._yoyo && _ & 1 && (h = 1 - h), _ !== Or(i._tTime, d) && (f = 1 - h, i.vars.repeatRefresh && i._initted && i.invalidate())), h !== f || dl || s || i._zTime === ae || !u && i._zTime) {
      if (!i._initted && Sy(i, u, s, a, g)) return;
      for (y = i._zTime, i._zTime = u || (a ? ae : 0), a || (a = u && !y), i.ratio = h, i._from && (h = 1 - h), i._time = 0, i._tTime = g, v = i._pt; v;) v.r(h, v.d), v = v._next;
      u < 0 && l0(i, u, a, !0), i._onUpdate && !a && pn(i, "onUpdate"), g && i._repeat && !a && i.parent && pn(i, "onRepeat"), (u >= i._tDur || u < 0) && i.ratio === h && (h && za(i, 1), !a && !dl && (pn(i, h ? "onComplete" : "onReverseComplete", !0), i._prom && i._prom()))
    } else i._zTime || (i._zTime = u)
  },
  Vb = function(i, u, a) {
    var s;
    if (a > u)
      for (s = i._first; s && s._start <= a;) {
        if (s.data === "isPause" && s._start > u) return s;
        s = s._next
      } else
        for (s = i._last; s && s._start >= a;) {
          if (s.data === "isPause" && s._start < u) return s;
          s = s._prev
        }
  },
  zr = function(i, u, a, s) {
    var f = i._repeat,
      h = Se(u) || 0,
      d = i._tTime / i._tDur;
    return d && !s && (i._time *= h / i._dur), i._dur = h, i._tDur = f ? f < 0 ? 1e10 : Se(h * (f + 1) + i._rDelay * f) : h, d > 0 && !s && ao(i, i._tTime = i._tDur * d), i.parent && io(i), a || cu(i.parent, i), i
  },
  xp = function(i) {
    return i instanceof Ql ? cu(i) : zr(i, i._dur)
  },
  Qb = {
    _start: 0,
    endTime: Ks,
    totalDuration: Ks
  },
  wn = function o(i, u, a) {
    var s = i.labels,
      f = i._recent || Qb,
      h = i.duration() >= Yn ? f.endTime(!1) : i._dur,
      d, g, v;
    return nl(u) && (isNaN(u) || u in s) ? (g = u.charAt(0), v = u.substr(-1) === "%", d = u.indexOf("="), g === "<" || g === ">" ? (d >= 0 && (u = u.replace(/=/, "")), (g === "<" ? f._start : f.endTime(f._repeat >= 0)) + (parseFloat(u.substr(1)) || 0) * (v ? (d < 0 ? f : a).totalDuration() / 100 : 1)) : d < 0 ? (u in s || (s[u] = h), s[u]) : (g = parseFloat(u.charAt(d - 1) + u.substr(d + 1)), v && a && (g = g / 100 * (Tl(a) ? a[0] : a).totalDuration()), d > 1 ? o(i, u.substr(0, d - 1), a) + g : h + g)) : u == null ? h : +u
  },
  ws = function(i, u, a) {
    var s = qi(u[1]),
      f = (s ? 2 : 1) + (i < 2 ? 0 : 1),
      h = u[f],
      d, g;
    if (s && (h.duration = u[1]), h.parent = a, i) {
      for (d = h, g = a; g && !("immediateRender" in d);) d = g.vars.defaults || {}, g = Zl(g.vars.inherit) && g.parent;
      h.immediateRender = Zl(d.immediateRender), i < 2 ? h.runBackwards = 1 : h.startAt = u[f - 1]
    }
    return new Qe(u[0], h, u[f + 1])
  },
  Ca = function(i, u) {
    return i || i === 0 ? u(i) : u
  },
  tc = function(i, u, a) {
    return a < i ? i : a > u ? u : a
  },
  yl = function(i, u) {
    return !nl(i) || !(u = wb.exec(i)) ? "" : u[1]
  },
  Zb = function(i, u, a) {
    return Ca(a, function(s) {
      return tc(i, u, s)
    })
  },
  i0 = [].slice,
  Ty = function(i, u) {
    return i && gi(i) && "length" in i && (!u && !i.length || i.length - 1 in i && gi(i[0])) && !i.nodeType && i !== ci
  },
  Kb = function(i, u, a) {
    return a === void 0 && (a = []), i.forEach(function(s) {
      var f;
      return nl(s) && !u || Ty(s, 1) ? (f = a).push.apply(f, Bn(s)) : a.push(s)
    }) || a
  },
  Bn = function(i, u, a) {
    return ve && !u && ve.selector ? ve.selector(i) : nl(i) && !a && (t0 || !Ar()) ? i0.call((u || A0).querySelectorAll(i), 0) : Tl(i) ? Kb(i, a) : Ty(i) ? i0.call(i, 0) : i ? [i] : []
  },
  a0 = function(i) {
    return i = Bn(i)[0] || Zs("Invalid scope") || {},
      function(u) {
        var a = i.current || i.nativeElement || i;
        return Bn(u, a.querySelectorAll ? a : a === i ? Zs("Invalid scope") || A0.createElement("div") : i)
      }
  },
  by = function(i) {
    return i.sort(function() {
      return .5 - Math.random()
    })
  },
  Ey = function(i) {
    if (Ne(i)) return i;
    var u = gi(i) ? i : {
        each: i
      },
      a = fu(u.ease),
      s = u.from || 0,
      f = parseFloat(u.base) || 0,
      h = {},
      d = s > 0 && s < 1,
      g = isNaN(s) || d,
      v = u.axis,
      _ = s,
      y = s;
    return nl(s) ? _ = y = {
        center: .5,
        edges: .5,
        end: 1
      } [s] || 0 : !d && g && (_ = s[0], y = s[1]),
      function(S, T, x) {
        var b = (x || u).length,
          N = h[b],
          q, j, Q, L, X, W, U, Z, F;
        if (!N) {
          if (F = u.grid === "auto" ? 0 : (u.grid || [1, Yn])[1], !F) {
            for (U = -Yn; U < (U = x[F++].getBoundingClientRect().left) && F < b;);
            F < b && F--
          }
          for (N = h[b] = [], q = g ? Math.min(F, b) * _ - .5 : s % F, j = F === Yn ? 0 : g ? b * y / F - .5 : s / F | 0, U = 0, Z = Yn, W = 0; W < b; W++) Q = W % F - q, L = j - (W / F | 0), N[W] = X = v ? Math.abs(v === "y" ? L : Q) : ay(Q * Q + L * L), X > U && (U = X), X < Z && (Z = X);
          s === "random" && by(N), N.max = U - Z, N.min = Z, N.v = b = (parseFloat(u.amount) || parseFloat(u.each) * (F > b ? b - 1 : v ? v === "y" ? b / F : F : Math.max(F, b / F)) || 0) * (s === "edges" ? -1 : 1), N.b = b < 0 ? f - b : f, N.u = yl(u.amount || u.each) || 0, a = a && b < 0 ? a2(a) : a
        }
        return b = (N[S] - N.min) / N.max || 0, Se(N.b + (a ? a(b) : b) * N.v) + N.u
      }
  },
  u0 = function(i) {
    var u = Math.pow(10, ((i + "").split(".")[1] || "").length);
    return function(a) {
      var s = Se(Math.round(parseFloat(a) / i) * i * u);
      return (s - s % 1) / u + (qi(a) ? 0 : yl(a))
    }
  },
  xy = function(i, u) {
    var a = Tl(i),
      s, f;
    return !a && gi(i) && (s = a = i.radius || Yn, i.values ? (i = Bn(i.values), (f = !qi(i[0])) && (s *= s)) : i = u0(i.increment)), Ca(u, a ? Ne(i) ? function(h) {
      return f = i(h), Math.abs(f - h) <= s ? f : h
    } : function(h) {
      for (var d = parseFloat(f ? h.x : h), g = parseFloat(f ? h.y : 0), v = Yn, _ = 0, y = i.length, S, T; y--;) f ? (S = i[y].x - d, T = i[y].y - g, S = S * S + T * T) : S = Math.abs(i[y] - d), S < v && (v = S, _ = y);
      return _ = !s || v <= s ? i[_] : h, f || _ === h || qi(h) ? _ : _ + yl(h)
    } : u0(i))
  },
  Oy = function(i, u, a, s) {
    return Ca(Tl(i) ? !u : a === !0 ? !!(a = 0) : !s, function() {
      return Tl(i) ? i[~~(Math.random() * i.length)] : (a = a || 1e-5) && (s = a < 1 ? Math.pow(10, (a + "").length - 2) : 1) && Math.floor(Math.round((i - a / 2 + Math.random() * (u - i + a * .99)) / a) * a * s) / s
    })
  },
  Jb = function() {
    for (var i = arguments.length, u = new Array(i), a = 0; a < i; a++) u[a] = arguments[a];
    return function(s) {
      return u.reduce(function(f, h) {
        return h(f)
      }, s)
    }
  },
  kb = function(i, u) {
    return function(a) {
      return i(parseFloat(a)) + (u || yl(a))
    }
  },
  Fb = function(i, u, a) {
    return Ay(i, u, 0, 1, a)
  },
  zy = function(i, u, a) {
    return Ca(a, function(s) {
      return i[~~u(s)]
    })
  },
  Wb = function o(i, u, a) {
    var s = u - i;
    return Tl(i) ? zy(i, o(0, i.length), u) : Ca(a, function(f) {
      return (s + (f - i) % s) % s + i
    })
  },
  Ib = function o(i, u, a) {
    var s = u - i,
      f = s * 2;
    return Tl(i) ? zy(i, o(0, i.length - 1), u) : Ca(a, function(h) {
      return h = (f + (h - i) % f) % f || 0, i + (h > s ? f - h : h)
    })
  },
  Js = function(i) {
    return i.replace(Cb, function(u) {
      var a = u.indexOf("[") + 1,
        s = u.substring(a || 7, a ? u.indexOf("]") : u.length - 1).split(Db);
      return Oy(a ? s : +s[0], a ? 0 : +s[1], +s[2] || 1e-5)
    })
  },
  Ay = function(i, u, a, s, f) {
    var h = u - i,
      d = s - a;
    return Ca(f, function(g) {
      return a + ((g - i) / h * d || 0)
    })
  },
  Pb = function o(i, u, a, s) {
    var f = isNaN(i + u) ? 0 : function(T) {
      return (1 - T) * i + T * u
    };
    if (!f) {
      var h = nl(i),
        d = {},
        g, v, _, y, S;
      if (a === !0 && (s = 1) && (a = null), h) i = {
        p: i
      }, u = {
        p: u
      };
      else if (Tl(i) && !Tl(u)) {
        for (_ = [], y = i.length, S = y - 2, v = 1; v < y; v++) _.push(o(i[v - 1], i[v]));
        y--, f = function(x) {
          x *= y;
          var b = Math.min(S, ~~x);
          return _[b](x - b)
        }, a = u
      } else s || (i = xr(Tl(i) ? [] : {}, i));
      if (!_) {
        for (g in u) w0.call(d, i, g, "get", u[g]);
        f = function(x) {
          return B0(x, d) || (h ? i.p : i)
        }
      }
    }
    return Ca(a, f)
  },
  Op = function(i, u, a) {
    var s = i.labels,
      f = Yn,
      h, d, g;
    for (h in s) d = s[h] - u, d < 0 == !!a && d && f > (d = Math.abs(d)) && (g = h, f = d);
    return g
  },
  pn = function(i, u, a) {
    var s = i.vars,
      f = s[u],
      h = ve,
      d = i._ctx,
      g, v, _;
    if (f) return g = s[u + "Params"], v = s.callbackScope || i, a && Ea.length && Jf(), d && (ve = d), _ = g ? f.apply(v, g) : f.call(v), ve = h, _
  },
  Os = function(i) {
    return za(i), i.scrollTrigger && i.scrollTrigger.kill(!!dl), i.progress() < 1 && pn(i, "onInterrupt"), i
  },
  gr, Ny = [],
  My = function(i) {
    if (i)
      if (i = !i.name && i.default || i, z0() || i.headless) {
        var u = i.name,
          a = Ne(i),
          s = u && !a && i.init ? function() {
            this._props = []
          } : i,
          f = {
            init: Ks,
            render: B0,
            add: w0,
            kill: g2,
            modifier: m2,
            rawVars: 0
          },
          h = {
            targetTest: 0,
            get: 0,
            getSetter: Y0,
            aliases: {},
            register: 0
          };
        if (Ar(), i !== s) {
          if (mn[u]) return;
          En(s, En(kf(i, f), h)), xr(s.prototype, xr(f, kf(i, h))), mn[s.prop = u] = s, i.targetTest && (jf.push(s), M0[u] = 1), u = (u === "css" ? "CSS" : u.charAt(0).toUpperCase() + u.substr(1)) + "Plugin"
        }
        oy(u, s), i.register && i.register(Fl, s, Jl)
      } else Ny.push(i)
  },
  ie = 255,
  zs = {
    aqua: [0, ie, ie],
    lime: [0, ie, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, ie],
    navy: [0, 0, 128],
    white: [ie, ie, ie],
    olive: [128, 128, 0],
    yellow: [ie, ie, 0],
    orange: [ie, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [ie, 0, 0],
    pink: [ie, 192, 203],
    cyan: [0, ie, ie],
    transparent: [ie, ie, ie, 0]
  },
  Xd = function(i, u, a) {
    return i += i < 0 ? 1 : i > 1 ? -1 : 0, (i * 6 < 1 ? u + (a - u) * i * 6 : i < .5 ? a : i * 3 < 2 ? u + (a - u) * (2 / 3 - i) * 6 : u) * ie + .5 | 0
  },
  Cy = function(i, u, a) {
    var s = i ? qi(i) ? [i >> 16, i >> 8 & ie, i & ie] : 0 : zs.black,
      f, h, d, g, v, _, y, S, T, x;
    if (!s) {
      if (i.substr(-1) === "," && (i = i.substr(0, i.length - 1)), zs[i]) s = zs[i];
      else if (i.charAt(0) === "#") {
        if (i.length < 6 && (f = i.charAt(1), h = i.charAt(2), d = i.charAt(3), i = "#" + f + f + h + h + d + d + (i.length === 5 ? i.charAt(4) + i.charAt(4) : "")), i.length === 9) return s = parseInt(i.substr(1, 6), 16), [s >> 16, s >> 8 & ie, s & ie, parseInt(i.substr(7), 16) / 255];
        i = parseInt(i.substr(1), 16), s = [i >> 16, i >> 8 & ie, i & ie]
      } else if (i.substr(0, 3) === "hsl") {
        if (s = x = i.match(Sp), !u) g = +s[0] % 360 / 360, v = +s[1] / 100, _ = +s[2] / 100, h = _ <= .5 ? _ * (v + 1) : _ + v - _ * v, f = _ * 2 - h, s.length > 3 && (s[3] *= 1), s[0] = Xd(g + 1 / 3, f, h), s[1] = Xd(g, f, h), s[2] = Xd(g - 1 / 3, f, h);
        else if (~i.indexOf("=")) return s = i.match(ry), a && s.length < 4 && (s[3] = 1), s
      } else s = i.match(Sp) || zs.transparent;
      s = s.map(Number)
    }
    return u && !x && (f = s[0] / ie, h = s[1] / ie, d = s[2] / ie, y = Math.max(f, h, d), S = Math.min(f, h, d), _ = (y + S) / 2, y === S ? g = v = 0 : (T = y - S, v = _ > .5 ? T / (2 - y - S) : T / (y + S), g = y === f ? (h - d) / T + (h < d ? 6 : 0) : y === h ? (d - f) / T + 2 : (f - h) / T + 4, g *= 60), s[0] = ~~(g + .5), s[1] = ~~(v * 100 + .5), s[2] = ~~(_ * 100 + .5)), a && s.length < 4 && (s[3] = 1), s
  },
  Dy = function(i) {
    var u = [],
      a = [],
      s = -1;
    return i.split(xa).forEach(function(f) {
      var h = f.match(mr) || [];
      u.push.apply(u, h), a.push(s += h.length + 1)
    }), u.c = a, u
  },
  zp = function(i, u, a) {
    var s = "",
      f = (i + s).match(xa),
      h = u ? "hsla(" : "rgba(",
      d = 0,
      g, v, _, y;
    if (!f) return i;
    if (f = f.map(function(S) {
        return (S = Cy(S, u, 1)) && h + (u ? S[0] + "," + S[1] + "%," + S[2] + "%," + S[3] : S.join(",")) + ")"
      }), a && (_ = Dy(i), g = a.c, g.join(s) !== _.c.join(s)))
      for (v = i.replace(xa, "1").split(mr), y = v.length - 1; d < y; d++) s += v[d] + (~g.indexOf(d) ? f.shift() || h + "0,0,0,0)" : (_.length ? _ : f.length ? f : a).shift());
    if (!v)
      for (v = i.split(xa), y = v.length - 1; d < y; d++) s += v[d] + f[d];
    return s + v[y]
  },
  xa = (function() {
    var o = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",
      i;
    for (i in zs) o += "|" + i + "\\b";
    return new RegExp(o + ")", "gi")
  })(),
  $b = /hsl[a]?\(/,
  Ry = function(i) {
    var u = i.join(" "),
      a;
    if (xa.lastIndex = 0, xa.test(u)) return a = $b.test(u), i[1] = zp(i[1], a), i[0] = zp(i[0], a, Dy(i[1])), !0
  },
  ks, _n = (function() {
    var o = Date.now,
      i = 500,
      u = 33,
      a = o(),
      s = a,
      f = 1e3 / 240,
      h = f,
      d = [],
      g, v, _, y, S, T, x = function b(N) {
        var q = o() - s,
          j = N === !0,
          Q, L, X, W;
        if ((q > i || q < 0) && (a += q - u), s += q, X = s - a, Q = X - h, (Q > 0 || j) && (W = ++y.frame, S = X - y.time * 1e3, y.time = X = X / 1e3, h += Q + (Q >= f ? 4 : f - Q), L = 1), j || (g = v(b)), L)
          for (T = 0; T < d.length; T++) d[T](X, S, W, N)
      };
    return y = {
      time: 0,
      frame: 0,
      tick: function() {
        x(!0)
      },
      deltaRatio: function(N) {
        return S / (1e3 / (N || 60))
      },
      wake: function() {
        cy && (!t0 && z0() && (ci = t0 = window, A0 = ci.document || {}, bn.gsap = Fl, (ci.gsapVersions || (ci.gsapVersions = [])).push(Fl.version), fy(Kf || ci.GreenSockGlobals || !ci.gsap && ci || {}), Ny.forEach(My)), _ = typeof requestAnimationFrame < "u" && requestAnimationFrame, g && y.sleep(), v = _ || function(N) {
          return setTimeout(N, h - y.time * 1e3 + 1 | 0)
        }, ks = 1, x(2))
      },
      sleep: function() {
        (_ ? cancelAnimationFrame : clearTimeout)(g), ks = 0, v = Ks
      },
      lagSmoothing: function(N, q) {
        i = N || 1 / 0, u = Math.min(q || 33, i)
      },
      fps: function(N) {
        f = 1e3 / (N || 240), h = y.time * 1e3 + f
      },
      add: function(N, q, j) {
        var Q = q ? function(L, X, W, U) {
          N(L, X, W, U), y.remove(Q)
        } : N;
        return y.remove(N), d[j ? "unshift" : "push"](Q), Ar(), Q
      },
      remove: function(N, q) {
        ~(q = d.indexOf(N)) && d.splice(q, 1) && T >= q && T--
      },
      _listeners: d
    }, y
  })(),
  Ar = function() {
    return !ks && _n.wake()
  },
  Gt = {},
  t2 = /^[\d.\-M][\d.\-,\s]/,
  e2 = /["']/g,
  l2 = function(i) {
    for (var u = {}, a = i.substr(1, i.length - 3).split(":"), s = a[0], f = 1, h = a.length, d, g, v; f < h; f++) g = a[f], d = f !== h - 1 ? g.lastIndexOf(",") : g.length, v = g.substr(0, d), u[s] = isNaN(v) ? v.replace(e2, "").trim() : +v, s = g.substr(d + 1).trim();
    return u
  },
  n2 = function(i) {
    var u = i.indexOf("(") + 1,
      a = i.indexOf(")"),
      s = i.indexOf("(", u);
    return i.substring(u, ~s && s < a ? i.indexOf(")", a + 1) : a)
  },
  i2 = function(i) {
    var u = (i + "").split("("),
      a = Gt[u[0]];
    return a && u.length > 1 && a.config ? a.config.apply(null, ~i.indexOf("{") ? [l2(u[1])] : n2(i).split(",").map(gy)) : Gt._CE && t2.test(i) ? Gt._CE("", i) : a
  },
  a2 = function(i) {
    return function(u) {
      return 1 - i(1 - u)
    }
  },
  fu = function(i, u) {
    return i && (Ne(i) ? i : Gt[i] || i2(i)) || u
  },
  pu = function(i, u, a, s) {
    a === void 0 && (a = function(g) {
      return 1 - u(1 - g)
    }), s === void 0 && (s = function(g) {
      return g < .5 ? u(g * 2) / 2 : 1 - u((1 - g) * 2) / 2
    });
    var f = {
        easeIn: u,
        easeOut: a,
        easeInOut: s
      },
      h;
    return Kl(i, function(d) {
      Gt[d] = bn[d] = f, Gt[h = d.toLowerCase()] = a;
      for (var g in f) Gt[h + (g === "easeIn" ? ".in" : g === "easeOut" ? ".out" : ".inOut")] = Gt[d + "." + g] = f[g]
    }), f
  },
  wy = function(i) {
    return function(u) {
      return u < .5 ? (1 - i(1 - u * 2)) / 2 : .5 + i((u - .5) * 2) / 2
    }
  },
  Gd = function o(i, u, a) {
    var s = u >= 1 ? u : 1,
      f = (a || (i ? .3 : .45)) / (u < 1 ? u : 1),
      h = f / $d * (Math.asin(1 / s) || 0),
      d = function(_) {
        return _ === 1 ? 1 : s * Math.pow(2, -10 * _) * Mb((_ - h) * f) + 1
      },
      g = i === "out" ? d : i === "in" ? function(v) {
        return 1 - d(1 - v)
      } : wy(d);
    return f = $d / f, g.config = function(v, _) {
      return o(i, v, _)
    }, g
  },
  Vd = function o(i, u) {
    u === void 0 && (u = 1.70158);
    var a = function(h) {
        return h ? --h * h * ((u + 1) * h + u) + 1 : 0
      },
      s = i === "out" ? a : i === "in" ? function(f) {
        return 1 - a(1 - f)
      } : wy(a);
    return s.config = function(f) {
      return o(i, f)
    }, s
  };
Kl("Linear,Quad,Cubic,Quart,Quint,Strong", function(o, i) {
  var u = i < 5 ? i + 1 : i;
  pu(o + ",Power" + (u - 1), i ? function(a) {
    return Math.pow(a, u)
  } : function(a) {
    return a
  }, function(a) {
    return 1 - Math.pow(1 - a, u)
  }, function(a) {
    return a < .5 ? Math.pow(a * 2, u) / 2 : 1 - Math.pow((1 - a) * 2, u) / 2
  })
});
Gt.Linear.easeNone = Gt.none = Gt.Linear.easeIn;
pu("Elastic", Gd("in"), Gd("out"), Gd());
(function(o, i) {
  var u = 1 / i,
    a = 2 * u,
    s = 2.5 * u,
    f = function(d) {
      return d < u ? o * d * d : d < a ? o * Math.pow(d - 1.5 / i, 2) + .75 : d < s ? o * (d -= 2.25 / i) * d + .9375 : o * Math.pow(d - 2.625 / i, 2) + .984375
    };
  pu("Bounce", function(h) {
    return 1 - f(1 - h)
  }, f)
})(7.5625, 2.75);
pu("Expo", function(o) {
  return Math.pow(2, 10 * (o - 1)) * o + o * o * o * o * o * o * (1 - o)
});
pu("Circ", function(o) {
  return -(ay(1 - o * o) - 1)
});
pu("Sine", function(o) {
  return o === 1 ? 1 : -Nb(o * zb) + 1
});
pu("Back", Vd("in"), Vd("out"), Vd());
Gt.SteppedEase = Gt.steps = bn.SteppedEase = {
  config: function(i, u) {
    i === void 0 && (i = 1);
    var a = 1 / i,
      s = i + (u ? 0 : 1),
      f = u ? 1 : 0,
      h = 1 - ae;
    return function(d) {
      return ((s * tc(0, h, d) | 0) + f) * a
    }
  }
};
Qs.ease = Gt["quad.out"];
Kl("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(o) {
  return C0 += o + "," + o + "Params,"
});
var Uy = function(i, u) {
    this.id = Ab++, i._gsap = this, this.target = i, this.harness = u, this.get = u ? u.get : dy, this.set = u ? u.getSetter : Y0
  },
  Fs = (function() {
    function o(u) {
      this.vars = u, this._delay = +u.delay || 0, (this._repeat = u.repeat === 1 / 0 ? -2 : u.repeat || 0) && (this._rDelay = u.repeatDelay || 0, this._yoyo = !!u.yoyo || !!u.yoyoEase), this._ts = 1, zr(this, +u.duration, 1, 1), this.data = u.data, ve && (this._ctx = ve, ve.data.push(this)), ks || _n.wake()
    }
    var i = o.prototype;
    return i.delay = function(a) {
      return a || a === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + a - this._delay), this._delay = a, this) : this._delay
    }, i.duration = function(a) {
      return arguments.length ? this.totalDuration(this._repeat > 0 ? a + (a + this._rDelay) * this._repeat : a) : this.totalDuration() && this._dur
    }, i.totalDuration = function(a) {
      return arguments.length ? (this._dirty = 0, zr(this, this._repeat < 0 ? a : (a - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur
    }, i.totalTime = function(a, s) {
      if (Ar(), !arguments.length) return this._tTime;
      var f = this._dp;
      if (f && f.smoothChildTiming && this._ts) {
        for (ao(this, a), !f._dp || f.parent || py(f, this); f && f.parent;) f.parent._time !== f._start + (f._ts >= 0 ? f._tTime / f._ts : (f.totalDuration() - f._tTime) / -f._ts) && f.totalTime(f._tTime, !0), f = f.parent;
        !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && a < this._tDur || this._ts < 0 && a > 0 || !this._tDur && !a) && oi(this._dp, this, this._start - this._delay)
      }
      return (this._tTime !== a || !this._dur && !s || this._initted && Math.abs(this._zTime) === ae || !this._initted && this._dur && a || !a && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = a), my(this, a, s)), this
    }, i.time = function(a, s) {
      return arguments.length ? this.totalTime(Math.min(this.totalDuration(), a + Ep(this)) % (this._dur + this._rDelay) || (a ? this._dur : 0), s) : this._time
    }, i.totalProgress = function(a, s) {
      return arguments.length ? this.totalTime(this.totalDuration() * a, s) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0
    }, i.progress = function(a, s) {
      return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - a : a) + Ep(this), s) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0
    }, i.iteration = function(a, s) {
      var f = this.duration() + this._rDelay;
      return arguments.length ? this.totalTime(this._time + (a - 1) * f, s) : this._repeat ? Or(this._tTime, f) + 1 : 1
    }, i.timeScale = function(a, s) {
      if (!arguments.length) return this._rts === -ae ? 0 : this._rts;
      if (this._rts === a) return this;
      var f = this.parent && this._ts ? Ff(this.parent._time, this) : this._tTime;
      return this._rts = +a || 0, this._ts = this._ps || a === -ae ? 0 : this._rts, this.totalTime(tc(-Math.abs(this._delay), this.totalDuration(), f), s !== !1), io(this), Lb(this)
    }, i.paused = function(a) {
      return arguments.length ? (this._ps !== a && (this._ps = a, a ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0) : (Ar(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== ae && (this._tTime -= ae)))), this) : this._ps
    }, i.startTime = function(a) {
      if (arguments.length) {
        this._start = Se(a);
        var s = this.parent || this._dp;
        return s && (s._sort || !this.parent) && oi(s, this, this._start - this._delay), this
      }
      return this._start
    }, i.endTime = function(a) {
      return this._start + (Zl(a) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
    }, i.rawTime = function(a) {
      var s = this.parent || this._dp;
      return s ? a && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Ff(s.rawTime(a), this) : this._tTime : this._tTime
    }, i.revert = function(a) {
      a === void 0 && (a = Hb);
      var s = dl;
      return dl = a, R0(this) && (this.timeline && this.timeline.revert(a), this.totalTime(-.01, a.suppressEvents)), this.data !== "nested" && a.kill !== !1 && this.kill(), dl = s, this
    }, i.globalTime = function(a) {
      for (var s = this, f = arguments.length ? a : s.rawTime(); s;) f = s._start + f / (Math.abs(s._ts) || 1), s = s._dp;
      return !this.parent && this._sat ? this._sat.globalTime(a) : f
    }, i.repeat = function(a) {
      return arguments.length ? (this._repeat = a === 1 / 0 ? -2 : a, xp(this)) : this._repeat === -2 ? 1 / 0 : this._repeat
    }, i.repeatDelay = function(a) {
      if (arguments.length) {
        var s = this._time;
        return this._rDelay = a, xp(this), s ? this.time(s) : this
      }
      return this._rDelay
    }, i.yoyo = function(a) {
      return arguments.length ? (this._yoyo = a, this) : this._yoyo
    }, i.seek = function(a, s) {
      return this.totalTime(wn(this, a), Zl(s))
    }, i.restart = function(a, s) {
      return this.play().totalTime(a ? -this._delay : 0, Zl(s)), this._dur || (this._zTime = -ae), this
    }, i.play = function(a, s) {
      return a != null && this.seek(a, s), this.reversed(!1).paused(!1)
    }, i.reverse = function(a, s) {
      return a != null && this.seek(a || this.totalDuration(), s), this.reversed(!0).paused(!1)
    }, i.pause = function(a, s) {
      return a != null && this.seek(a, s), this.paused(!0)
    }, i.resume = function() {
      return this.paused(!1)
    }, i.reversed = function(a) {
      return arguments.length ? (!!a !== this.reversed() && this.timeScale(-this._rts || (a ? -ae : 0)), this) : this._rts < 0
    }, i.invalidate = function() {
      return this._initted = this._act = 0, this._zTime = -ae, this
    }, i.isActive = function() {
      var a = this.parent || this._dp,
        s = this._start,
        f;
      return !!(!a || this._ts && this._initted && a.isActive() && (f = a.rawTime(!0)) >= s && f < this.endTime(!0) - ae)
    }, i.eventCallback = function(a, s, f) {
      var h = this.vars;
      return arguments.length > 1 ? (s ? (h[a] = s, f && (h[a + "Params"] = f), a === "onUpdate" && (this._onUpdate = s)) : delete h[a], this) : h[a]
    }, i.then = function(a) {
      var s = this,
        f = s._prom;
      return new Promise(function(h) {
        var d = Ne(a) ? a : _y,
          g = function() {
            var _ = s.then;
            s.then = null, f && f(), Ne(d) && (d = d(s)) && (d.then || d === s) && (s.then = _), h(d), s.then = _
          };
        s._initted && s.totalProgress() === 1 && s._ts >= 0 || !s._tTime && s._ts < 0 ? g() : s._prom = g
      })
    }, i.kill = function() {
      Os(this)
    }, o
  })();
En(Fs.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -ae,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Ql = (function(o) {
  iy(i, o);

  function i(a, s) {
    var f;
    return a === void 0 && (a = {}), f = o.call(this, a) || this, f.labels = {}, f.smoothChildTiming = !!a.smoothChildTiming, f.autoRemoveChildren = !!a.autoRemoveChildren, f._sort = Zl(a.sortChildren), Te && oi(a.parent || Te, Hi(f), s), a.reversed && f.reverse(), a.paused && f.paused(!0), a.scrollTrigger && yy(Hi(f), a.scrollTrigger), f
  }
  var u = i.prototype;
  return u.to = function(s, f, h) {
    return ws(0, arguments, this), this
  }, u.from = function(s, f, h) {
    return ws(1, arguments, this), this
  }, u.fromTo = function(s, f, h, d) {
    return ws(2, arguments, this), this
  }, u.set = function(s, f, h) {
    return f.duration = 0, f.parent = this, Rs(f).repeatDelay || (f.repeat = 0), f.immediateRender = !!f.immediateRender, new Qe(s, f, wn(this, h), 1), this
  }, u.call = function(s, f, h) {
    return oi(this, Qe.delayedCall(0, s, f), h)
  }, u.staggerTo = function(s, f, h, d, g, v, _) {
    return h.duration = f, h.stagger = h.stagger || d, h.onComplete = v, h.onCompleteParams = _, h.parent = this, new Qe(s, h, wn(this, g)), this
  }, u.staggerFrom = function(s, f, h, d, g, v, _) {
    return h.runBackwards = 1, Rs(h).immediateRender = Zl(h.immediateRender), this.staggerTo(s, f, h, d, g, v, _)
  }, u.staggerFromTo = function(s, f, h, d, g, v, _, y) {
    return d.startAt = h, Rs(d).immediateRender = Zl(d.immediateRender), this.staggerTo(s, f, d, g, v, _, y)
  }, u.render = function(s, f, h) {
    var d = this._time,
      g = this._dirty ? this.totalDuration() : this._tDur,
      v = this._dur,
      _ = s <= 0 ? 0 : Se(s),
      y = this._zTime < 0 != s < 0 && (this._initted || !v),
      S, T, x, b, N, q, j, Q, L, X, W, U;
    if (this !== Te && _ > g && s >= 0 && (_ = g), _ !== this._tTime || h || y) {
      if (d !== this._time && v && (_ += this._time - d, s += this._time - d), S = _, L = this._start, Q = this._ts, q = !Q, y && (v || (d = this._zTime), (s || !f) && (this._zTime = s)), this._repeat) {
        if (W = this._yoyo, N = v + this._rDelay, this._repeat < -1 && s < 0) return this.totalTime(N * 100 + s, f, h);
        if (S = Se(_ % N), _ === g ? (b = this._repeat, S = v) : (X = Se(_ / N), b = ~~X, b && b === X && (S = v, b--), S > v && (S = v)), X = Or(this._tTime, N), !d && this._tTime && X !== b && this._tTime - X * N - this._dur <= 0 && (X = b), W && b & 1 && (S = v - S, U = 1), b !== X && !this._lock) {
          var Z = W && X & 1,
            F = Z === (W && b & 1);
          if (b < X && (Z = !Z), d = Z ? 0 : _ % v ? v : _, this._lock = 1, this.render(d || (U ? 0 : Se(b * N)), f, !v)._lock = 0, this._tTime = _, !f && this.parent && pn(this, "onRepeat"), this.vars.repeatRefresh && !U && (this.invalidate()._lock = 1, X = b), d && d !== this._time || q !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) return this;
          if (v = this._dur, g = this._tDur, F && (this._lock = 2, d = Z ? v : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !U && this.invalidate()), this._lock = 0, !this._ts && !q) return this
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (j = Vb(this, Se(d), Se(S)), j && (_ -= S - (S = j._start))), this._tTime = _, this._time = S, this._act = !!Q, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = s, d = 0), !d && _ && v && !f && !X && (pn(this, "onStart"), this._tTime !== _)) return this;
      if (S >= d && s >= 0)
        for (T = this._first; T;) {
          if (x = T._next, (T._act || S >= T._start) && T._ts && j !== T) {
            if (T.parent !== this) return this.render(s, f, h);
            if (T.render(T._ts > 0 ? (S - T._start) * T._ts : (T._dirty ? T.totalDuration() : T._tDur) + (S - T._start) * T._ts, f, h), S !== this._time || !this._ts && !q) {
              j = 0, x && (_ += this._zTime = -ae);
              break
            }
          }
          T = x
        } else {
          T = this._last;
          for (var J = s < 0 ? s : S; T;) {
            if (x = T._prev, (T._act || J <= T._end) && T._ts && j !== T) {
              if (T.parent !== this) return this.render(s, f, h);
              if (T.render(T._ts > 0 ? (J - T._start) * T._ts : (T._dirty ? T.totalDuration() : T._tDur) + (J - T._start) * T._ts, f, h || dl && R0(T)), S !== this._time || !this._ts && !q) {
                j = 0, x && (_ += this._zTime = J ? -ae : ae);
                break
              }
            }
            T = x
          }
        }
      if (j && !f && (this.pause(), j.render(S >= d ? 0 : -ae)._zTime = S >= d ? 1 : -1, this._ts)) return this._start = L, io(this), this.render(s, f, h);
      this._onUpdate && !f && pn(this, "onUpdate", !0), (_ === g && this._tTime >= this.totalDuration() || !_ && d) && (L === this._start || Math.abs(Q) !== Math.abs(this._ts)) && (this._lock || ((s || !v) && (_ === g && this._ts > 0 || !_ && this._ts < 0) && za(this, 1), !f && !(s < 0 && !d) && (_ || d || !g) && (pn(this, _ === g && s >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(_ < g && this.timeScale() > 0) && this._prom())))
    }
    return this
  }, u.add = function(s, f) {
    var h = this;
    if (qi(f) || (f = wn(this, f, s)), !(s instanceof Fs)) {
      if (Tl(s)) return s.forEach(function(d) {
        return h.add(d, f)
      }), this;
      if (nl(s)) return this.addLabel(s, f);
      if (Ne(s)) s = Qe.delayedCall(0, s);
      else return this
    }
    return this !== s ? oi(this, s, f) : this
  }, u.getChildren = function(s, f, h, d) {
    s === void 0 && (s = !0), f === void 0 && (f = !0), h === void 0 && (h = !0), d === void 0 && (d = -Yn);
    for (var g = [], v = this._first; v;) v._start >= d && (v instanceof Qe ? f && g.push(v) : (h && g.push(v), s && g.push.apply(g, v.getChildren(!0, f, h)))), v = v._next;
    return g
  }, u.getById = function(s) {
    for (var f = this.getChildren(1, 1, 1), h = f.length; h--;)
      if (f[h].vars.id === s) return f[h]
  }, u.remove = function(s) {
    return nl(s) ? this.removeLabel(s) : Ne(s) ? this.killTweensOf(s) : (s.parent === this && no(this, s), s === this._recent && (this._recent = this._last), cu(this))
  }, u.totalTime = function(s, f) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Se(_n.time - (this._ts > 0 ? s / this._ts : (this.totalDuration() - s) / -this._ts))), o.prototype.totalTime.call(this, s, f), this._forcing = 0, this) : this._tTime
  }, u.addLabel = function(s, f) {
    return this.labels[s] = wn(this, f), this
  }, u.removeLabel = function(s) {
    return delete this.labels[s], this
  }, u.addPause = function(s, f, h) {
    var d = Qe.delayedCall(0, f || Ks, h);
    return d.data = "isPause", this._hasPause = 1, oi(this, d, wn(this, s))
  }, u.removePause = function(s) {
    var f = this._first;
    for (s = wn(this, s); f;) f._start === s && f.data === "isPause" && za(f), f = f._next
  }, u.killTweensOf = function(s, f, h) {
    for (var d = this.getTweensOf(s, h), g = d.length; g--;) pa !== d[g] && d[g].kill(s, f);
    return this
  }, u.getTweensOf = function(s, f) {
    for (var h = [], d = Bn(s), g = this._first, v = qi(f), _; g;) g instanceof Qe ? Yb(g._targets, d) && (v ? (!pa || g._initted && g._ts) && g.globalTime(0) <= f && g.globalTime(g.totalDuration()) > f : !f || g.isActive()) && h.push(g) : (_ = g.getTweensOf(d, f)).length && h.push.apply(h, _), g = g._next;
    return h
  }, u.tweenTo = function(s, f) {
    f = f || {};
    var h = this,
      d = wn(h, s),
      g = f,
      v = g.startAt,
      _ = g.onStart,
      y = g.onStartParams,
      S = g.immediateRender,
      T, x = Qe.to(h, En({
        ease: f.ease || "none",
        lazy: !1,
        immediateRender: !1,
        time: d,
        overwrite: "auto",
        duration: f.duration || Math.abs((d - (v && "time" in v ? v.time : h._time)) / h.timeScale()) || ae,
        onStart: function() {
          if (h.pause(), !T) {
            var N = f.duration || Math.abs((d - (v && "time" in v ? v.time : h._time)) / h.timeScale());
            x._dur !== N && zr(x, N, 0, 1).render(x._time, !0, !0), T = 1
          }
          _ && _.apply(x, y || [])
        }
      }, f));
    return S ? x.render(0) : x
  }, u.tweenFromTo = function(s, f, h) {
    return this.tweenTo(f, En({
      startAt: {
        time: wn(this, s)
      }
    }, h))
  }, u.recent = function() {
    return this._recent
  }, u.nextLabel = function(s) {
    return s === void 0 && (s = this._time), Op(this, wn(this, s))
  }, u.previousLabel = function(s) {
    return s === void 0 && (s = this._time), Op(this, wn(this, s), 1)
  }, u.currentLabel = function(s) {
    return arguments.length ? this.seek(s, !0) : this.previousLabel(this._time + ae)
  }, u.shiftChildren = function(s, f, h) {
    h === void 0 && (h = 0);
    var d = this._first,
      g = this.labels,
      v;
    for (s = Se(s); d;) d._start >= h && (d._start += s, d._end += s), d = d._next;
    if (f)
      for (v in g) g[v] >= h && (g[v] += s);
    return cu(this)
  }, u.invalidate = function(s) {
    var f = this._first;
    for (this._lock = 0; f;) f.invalidate(s), f = f._next;
    return o.prototype.invalidate.call(this, s)
  }, u.clear = function(s) {
    s === void 0 && (s = !0);
    for (var f = this._first, h; f;) h = f._next, this.remove(f), f = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), s && (this.labels = {}), cu(this)
  }, u.totalDuration = function(s) {
    var f = 0,
      h = this,
      d = h._last,
      g = Yn,
      v, _, y;
    if (arguments.length) return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -s : s));
    if (h._dirty) {
      for (y = h.parent; d;) v = d._prev, d._dirty && d.totalDuration(), _ = d._start, _ > g && h._sort && d._ts && !h._lock ? (h._lock = 1, oi(h, d, _ - d._delay, 1)._lock = 0) : g = _, _ < 0 && d._ts && (f -= _, (!y && !h._dp || y && y.smoothChildTiming) && (h._start += Se(_ / h._ts), h._time -= _, h._tTime -= _), h.shiftChildren(-_, !1, -1 / 0), g = 0), d._end > f && d._ts && (f = d._end), d = v;
      zr(h, h === Te && h._time > f ? h._time : f, 1, 1), h._dirty = 0
    }
    return h._tDur
  }, i.updateRoot = function(s) {
    if (Te._ts && (my(Te, Ff(s, Te)), hy = _n.frame), _n.frame >= Tp) {
      Tp += Tn.autoSleep || 120;
      var f = Te._first;
      if ((!f || !f._ts) && Tn.autoSleep && _n._listeners.length < 2) {
        for (; f && !f._ts;) f = f._next;
        f || _n.sleep()
      }
    }
  }, i
})(Fs);
En(Ql.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var u2 = function(i, u, a, s, f, h, d) {
    var g = new Jl(this._pt, i, u, 0, 1, qy, null, f),
      v = 0,
      _ = 0,
      y, S, T, x, b, N, q, j;
    for (g.b = a, g.e = s, a += "", s += "", (q = ~s.indexOf("random(")) && (s = Js(s)), h && (j = [a, s], h(j, i, u), a = j[0], s = j[1]), S = a.match(Ld) || []; y = Ld.exec(s);) x = y[0], b = s.substring(v, y.index), T ? T = (T + 1) % 5 : b.substr(-5) === "rgba(" && (T = 1), x !== S[_++] && (N = parseFloat(S[_ - 1]) || 0, g._pt = {
      _next: g._pt,
      p: b || _ === 1 ? b : ",",
      s: N,
      c: x.charAt(1) === "=" ? vr(N, x) - N : parseFloat(x) - N,
      m: T && T < 4 ? Math.round : 0
    }, v = Ld.lastIndex);
    return g.c = v < s.length ? s.substring(v, s.length) : "", g.fp = d, (sy.test(s) || q) && (g.e = 0), this._pt = g, g
  },
  w0 = function(i, u, a, s, f, h, d, g, v, _) {
    Ne(s) && (s = s(f || 0, i, h));
    var y = i[u],
      S = a !== "get" ? a : Ne(y) ? v ? i[u.indexOf("set") || !Ne(i["get" + u.substr(3)]) ? u : "get" + u.substr(3)](v) : i[u]() : y,
      T = Ne(y) ? v ? o2 : jy : H0,
      x;
    if (nl(s) && (~s.indexOf("random(") && (s = Js(s)), s.charAt(1) === "=" && (x = vr(S, s) + (yl(S) || 0), (x || x === 0) && (s = x))), !_ || S !== s || r0) return !isNaN(S * s) && s !== "" ? (x = new Jl(this._pt, i, u, +S || 0, s - (S || 0), typeof y == "boolean" ? d2 : Ly, 0, T), v && (x.fp = v), d && x.modifier(d, this, i), this._pt = x) : (!y && !(u in i) && N0(u, s), u2.call(this, i, u, S, s, T, g || Tn.stringFilter, v))
  },
  r2 = function(i, u, a, s, f) {
    if (Ne(i) && (i = Us(i, f, u, a, s)), !gi(i) || i.style && i.nodeType || Tl(i) || uy(i)) return nl(i) ? Us(i, f, u, a, s) : i;
    var h = {},
      d;
    for (d in i) h[d] = Us(i[d], f, u, a, s);
    return h
  },
  Hy = function(i, u, a, s, f, h) {
    var d, g, v, _;
    if (mn[i] && (d = new mn[i]).init(f, d.rawVars ? u[i] : r2(u[i], s, f, h, a), a, s, h) !== !1 && (a._pt = g = new Jl(a._pt, f, i, 0, 1, d.render, d, 0, d.priority), a !== gr))
      for (v = a._ptLookup[a._targets.indexOf(f)], _ = d._props.length; _--;) v[d._props[_]] = g;
    return d
  },
  pa, r0, U0 = function o(i, u, a) {
    var s = i.vars,
      f = s.ease,
      h = s.startAt,
      d = s.immediateRender,
      g = s.lazy,
      v = s.onUpdate,
      _ = s.runBackwards,
      y = s.yoyoEase,
      S = s.keyframes,
      T = s.autoRevert,
      x = i._dur,
      b = i._startAt,
      N = i._targets,
      q = i.parent,
      j = q && q.data === "nested" ? q.vars.targets : N,
      Q = i._overwrite === "auto" && !x0,
      L = i.timeline,
      X = s.easeReverse || y,
      W, U, Z, F, J, dt, $, xt, _t, mt, k, I, tt;
    if (L && (!S || !f) && (f = "none"), i._ease = fu(f, Qs.ease), i._rEase = X && (fu(X) || i._ease), i._from = !L && !!s.runBackwards, i._from && (i.ratio = 1), !L || S && !s.stagger) {
      if (xt = N[0] ? su(N[0]).harness : 0, I = xt && s[xt.prop], W = kf(s, M0), b && (b._zTime < 0 && b.progress(1), u < 0 && _ && d && !T ? b.render(-1, !0) : b.revert(_ && x ? Bf : Ub), b._lazy = 0), h) {
        if (za(i._startAt = Qe.set(N, En({
            data: "isStart",
            overwrite: !1,
            parent: q,
            immediateRender: !0,
            lazy: !b && Zl(g),
            startAt: null,
            delay: 0,
            onUpdate: v && function() {
              return pn(i, "onUpdate")
            },
            stagger: 0
          }, h))), i._startAt._dp = 0, i._startAt._sat = i, u < 0 && (dl || !d && !T) && i._startAt.revert(Bf), d && x && u <= 0 && a <= 0) {
          u && (i._zTime = u);
          return
        }
      } else if (_ && x && !b) {
        if (u && (d = !1), Z = En({
            overwrite: !1,
            data: "isFromStart",
            lazy: d && !b && Zl(g),
            immediateRender: d,
            stagger: 0,
            parent: q
          }, W), I && (Z[xt.prop] = I), za(i._startAt = Qe.set(N, Z)), i._startAt._dp = 0, i._startAt._sat = i, u < 0 && (dl ? i._startAt.revert(Bf) : i._startAt.render(-1, !0)), i._zTime = u, !d) o(i._startAt, ae, ae);
        else if (!u) return
      }
      for (i._pt = i._ptCache = 0, g = x && Zl(g) || g && !x, U = 0; U < N.length; U++) {
        if (J = N[U], $ = J._gsap || D0(N)[U]._gsap, i._ptLookup[U] = mt = {}, e0[$.id] && Ea.length && Jf(), k = j === N ? U : j.indexOf(J), xt && (_t = new xt).init(J, I || W, i, k, j) !== !1 && (i._pt = F = new Jl(i._pt, J, _t.name, 0, 1, _t.render, _t, 0, _t.priority), _t._props.forEach(function(ot) {
            mt[ot] = F
          }), _t.priority && (dt = 1)), !xt || I)
          for (Z in W) mn[Z] && (_t = Hy(Z, W, i, k, J, j)) ? _t.priority && (dt = 1) : mt[Z] = F = w0.call(i, J, Z, "get", W[Z], k, j, 0, s.stringFilter);
        i._op && i._op[U] && i.kill(J, i._op[U]), Q && i._pt && (pa = i, Te.killTweensOf(J, mt, i.globalTime(u)), tt = !i.parent, pa = 0), i._pt && g && (e0[$.id] = 1)
      }
      dt && Xy(i), i._onInit && i._onInit(i)
    }
    i._onUpdate = v, i._initted = (!i._op || i._pt) && !tt, S && u <= 0 && L.render(Yn, !0, !0)
  },
  s2 = function(i, u, a, s, f, h, d, g) {
    var v = (i._pt && i._ptCache || (i._ptCache = {}))[u],
      _, y, S, T;
    if (!v)
      for (v = i._ptCache[u] = [], S = i._ptLookup, T = i._targets.length; T--;) {
        if (_ = S[T][u], _ && _.d && _.d._pt)
          for (_ = _.d._pt; _ && _.p !== u && _.fp !== u;) _ = _._next;
        if (!_) return r0 = 1, i.vars[u] = "+=0", U0(i, d), r0 = 0, g ? Zs(u + " not eligible for reset. Try splitting into individual properties") : 1;
        v.push(_)
      }
    for (T = v.length; T--;) y = v[T], _ = y._pt || y, _.s = (s || s === 0) && !f ? s : _.s + (s || 0) + h * _.c, _.c = a - _.s, y.e && (y.e = Re(a) + yl(y.e)), y.b && (y.b = _.s + yl(y.b))
  },
  c2 = function(i, u) {
    var a = i[0] ? su(i[0]).harness : 0,
      s = a && a.aliases,
      f, h, d, g;
    if (!s) return u;
    f = xr({}, u);
    for (h in s)
      if (h in f)
        for (g = s[h].split(","), d = g.length; d--;) f[g[d]] = f[h];
    return f
  },
  f2 = function(i, u, a, s) {
    var f = u.ease || s || "power1.inOut",
      h, d;
    if (Tl(u)) d = a[i] || (a[i] = []), u.forEach(function(g, v) {
      return d.push({
        t: v / (u.length - 1) * 100,
        v: g,
        e: f
      })
    });
    else
      for (h in u) d = a[h] || (a[h] = []), h === "ease" || d.push({
        t: parseFloat(i),
        v: u[h],
        e: f
      })
  },
  Us = function(i, u, a, s, f) {
    return Ne(i) ? i.call(u, a, s, f) : nl(i) && ~i.indexOf("random(") ? Js(i) : i
  },
  Yy = C0 + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",
  By = {};
Kl(Yy + ",id,stagger,delay,duration,paused,scrollTrigger", function(o) {
  return By[o] = 1
});
var Qe = (function(o) {
  iy(i, o);

  function i(a, s, f, h) {
    var d;
    typeof s == "number" && (f.duration = s, s = f, f = null), d = o.call(this, h ? s : Rs(s)) || this;
    var g = d.vars,
      v = g.duration,
      _ = g.delay,
      y = g.immediateRender,
      S = g.stagger,
      T = g.overwrite,
      x = g.keyframes,
      b = g.defaults,
      N = g.scrollTrigger,
      q = s.parent || Te,
      j = (Tl(a) || uy(a) ? qi(a[0]) : "length" in s) ? [a] : Bn(a),
      Q, L, X, W, U, Z, F, J;
    if (d._targets = j.length ? D0(j) : Zs("GSAP target " + a + " not found. https://gsap.com", !Tn.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = T, x || S || xf(v) || xf(_)) {
      s = d.vars;
      var dt = s.easeReverse || s.yoyoEase;
      if (Q = d.timeline = new Ql({
          data: "nested",
          defaults: b || {},
          targets: q && q.data === "nested" ? q.vars.targets : j
        }), Q.kill(), Q.parent = Q._dp = Hi(d), Q._start = 0, S || xf(v) || xf(_)) {
        if (W = j.length, F = S && Ey(S), gi(S))
          for (U in S) ~Yy.indexOf(U) && (J || (J = {}), J[U] = S[U]);
        for (L = 0; L < W; L++) X = kf(s, By), X.stagger = 0, dt && (X.easeReverse = dt), J && xr(X, J), Z = j[L], X.duration = +Us(v, Hi(d), L, Z, j), X.delay = (+Us(_, Hi(d), L, Z, j) || 0) - d._delay, !S && W === 1 && X.delay && (d._delay = _ = X.delay, d._start += _, X.delay = 0), Q.to(Z, X, F ? F(L, Z, j) : 0), Q._ease = Gt.none;
        Q.duration() ? v = _ = 0 : d.timeline = 0
      } else if (x) {
        Rs(En(Q.vars.defaults, {
          ease: "none"
        })), Q._ease = fu(x.ease || s.ease || "none");
        var $ = 0,
          xt, _t, mt;
        if (Tl(x)) x.forEach(function(k) {
          return Q.to(j, k, ">")
        }), Q.duration();
        else {
          X = {};
          for (U in x) U === "ease" || U === "easeEach" || f2(U, x[U], X, x.easeEach);
          for (U in X)
            for (xt = X[U].sort(function(k, I) {
                return k.t - I.t
              }), $ = 0, L = 0; L < xt.length; L++) _t = xt[L], mt = {
              ease: _t.e,
              duration: (_t.t - (L ? xt[L - 1].t : 0)) / 100 * v
            }, mt[U] = _t.v, Q.to(j, mt, $), $ += mt.duration;
          Q.duration() < v && Q.to({}, {
            duration: v - Q.duration()
          })
        }
      }
      v || d.duration(v = Q.duration())
    } else d.timeline = 0;
    return T === !0 && !x0 && (pa = Hi(d), Te.killTweensOf(j), pa = 0), oi(q, Hi(d), f), s.reversed && d.reverse(), s.paused && d.paused(!0), (y || !v && !x && d._start === Se(q._time) && Zl(y) && qb(Hi(d)) && q.data !== "nested") && (d._tTime = -ae, d.render(Math.max(0, -_) || 0)), N && yy(Hi(d), N), d
  }
  var u = i.prototype;
  return u.render = function(s, f, h) {
    var d = this._time,
      g = this._tDur,
      v = this._dur,
      _ = s < 0,
      y = s > g - ae && !_ ? g : s < ae ? 0 : s,
      S, T, x, b, N, q, j, Q;
    if (!v) Gb(this, s, f, h);
    else if (y !== this._tTime || !s || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== _ || this._lazy) {
      if (S = y, Q = this.timeline, this._repeat) {
        if (b = v + this._rDelay, this._repeat < -1 && _) return this.totalTime(b * 100 + s, f, h);
        if (S = Se(y % b), y === g ? (x = this._repeat, S = v) : (N = Se(y / b), x = ~~N, x && x === N ? (S = v, x--) : S > v && (S = v)), q = this._yoyo && x & 1, q && (S = v - S), N = Or(this._tTime, b), S === d && !h && this._initted && x === N) return this._tTime = y, this;
        x !== N && this.vars.repeatRefresh && !q && !this._lock && S !== b && this._initted && (this._lock = h = 1, this.render(Se(b * x), !0).invalidate()._lock = 0)
      }
      if (!this._initted) {
        if (Sy(this, _ ? s : S, h, f, y)) return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && x !== N)) return this;
        if (v !== this._dur) return this.render(s, f, h)
      }
      if (this._rEase) {
        var L = S < d;
        if (L !== this._inv) {
          var X = L ? d : v - d;
          this._inv = L, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = X ? (L ? -1 : 1) / X : 0, this._invScale = L ? -this.ratio : 1 - this.ratio, this._invEase = L ? this._rEase : this._ease
        }
        this.ratio = j = this._invRatio + this._invScale * this._invEase((S - this._invTime) * this._invRecip)
      } else this.ratio = j = this._ease(S / v);
      if (this._from && (this.ratio = j = 1 - j), this._tTime = y, this._time = S, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && y && !f && !N && (pn(this, "onStart"), this._tTime !== y)) return this;
      for (T = this._pt; T;) T.r(j, T.d), T = T._next;
      Q && Q.render(s < 0 ? s : Q._dur * Q._ease(S / this._dur), f, h) || this._startAt && (this._zTime = s), this._onUpdate && !f && (_ && l0(this, s, f, h), pn(this, "onUpdate")), this._repeat && x !== N && this.vars.onRepeat && !f && this.parent && pn(this, "onRepeat"), (y === this._tDur || !y) && this._tTime === y && (_ && !this._onUpdate && l0(this, s, !0, !0), (s || !v) && (y === this._tDur && this._ts > 0 || !y && this._ts < 0) && za(this, 1), !f && !(_ && !d) && (y || d || q) && (pn(this, y === g ? "onComplete" : "onReverseComplete", !0), this._prom && !(y < g && this.timeScale() > 0) && this._prom()))
    }
    return this
  }, u.targets = function() {
    return this._targets
  }, u.invalidate = function(s) {
    return (!s || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(s), o.prototype.invalidate.call(this, s)
  }, u.resetTo = function(s, f, h, d, g) {
    ks || _n.wake(), this._ts || this.play();
    var v = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
      _;
    return this._initted || U0(this, v), _ = this._ease(v / this._dur), s2(this, s, f, h, d, _, v, g) ? this.resetTo(s, f, h, d, 1) : (ao(this, 0), this.parent || vy(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0))
  }, u.kill = function(s, f) {
    if (f === void 0 && (f = "all"), !s && (!f || f === "all")) return this._lazy = this._pt = 0, this.parent ? Os(this) : this.scrollTrigger && this.scrollTrigger.kill(!!dl), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(s, f, pa && pa.vars.overwrite !== !0)._first || Os(this), this.parent && h !== this.timeline.totalDuration() && zr(this, this._dur * this.timeline._tDur / h, 0, 1), this
    }
    var d = this._targets,
      g = s ? Bn(s) : d,
      v = this._ptLookup,
      _ = this._pt,
      y, S, T, x, b, N, q;
    if ((!f || f === "all") && jb(d, g)) return f === "all" && (this._pt = 0), Os(this);
    for (y = this._op = this._op || [], f !== "all" && (nl(f) && (b = {}, Kl(f, function(j) {
        return b[j] = 1
      }), f = b), f = c2(d, f)), q = d.length; q--;)
      if (~g.indexOf(d[q])) {
        S = v[q], f === "all" ? (y[q] = f, x = S, T = {}) : (T = y[q] = y[q] || {}, x = f);
        for (b in x) N = S && S[b], N && ((!("kill" in N.d) || N.d.kill(b) === !0) && no(this, N, "_pt"), delete S[b]), T !== "all" && (T[b] = 1)
      } return this._initted && !this._pt && _ && Os(this), this
  }, i.to = function(s, f) {
    return new i(s, f, arguments[2])
  }, i.from = function(s, f) {
    return ws(1, arguments)
  }, i.delayedCall = function(s, f, h, d) {
    return new i(f, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: s,
      onComplete: f,
      onReverseComplete: f,
      onCompleteParams: h,
      onReverseCompleteParams: h,
      callbackScope: d
    })
  }, i.fromTo = function(s, f, h) {
    return ws(2, arguments)
  }, i.set = function(s, f) {
    return f.duration = 0, f.repeatDelay || (f.repeat = 0), new i(s, f)
  }, i.killTweensOf = function(s, f, h) {
    return Te.killTweensOf(s, f, h)
  }, i
})(Fs);
En(Qe.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Kl("staggerTo,staggerFrom,staggerFromTo", function(o) {
  Qe[o] = function() {
    var i = new Ql,
      u = i0.call(arguments, 0);
    return u.splice(o === "staggerFromTo" ? 5 : 4, 0, 0), i[o].apply(i, u)
  }
});
var H0 = function(i, u, a) {
    return i[u] = a
  },
  jy = function(i, u, a) {
    return i[u](a)
  },
  o2 = function(i, u, a, s) {
    return i[u](s.fp, a)
  },
  h2 = function(i, u, a) {
    return i.setAttribute(u, a)
  },
  Y0 = function(i, u) {
    return Ne(i[u]) ? jy : O0(i[u]) && i.setAttribute ? h2 : H0
  },
  Ly = function(i, u) {
    return u.set(u.t, u.p, Math.round((u.s + u.c * i) * 1e6) / 1e6, u)
  },
  d2 = function(i, u) {
    return u.set(u.t, u.p, !!(u.s + u.c * i), u)
  },
  qy = function(i, u) {
    var a = u._pt,
      s = "";
    if (!i && u.b) s = u.b;
    else if (i === 1 && u.e) s = u.e;
    else {
      for (; a;) s = a.p + (a.m ? a.m(a.s + a.c * i) : Math.round((a.s + a.c * i) * 1e4) / 1e4) + s, a = a._next;
      s += u.c
    }
    u.set(u.t, u.p, s, u)
  },
  B0 = function(i, u) {
    for (var a = u._pt; a;) a.r(i, a.d), a = a._next
  },
  m2 = function(i, u, a, s) {
    for (var f = this._pt, h; f;) h = f._next, f.p === s && f.modifier(i, u, a), f = h
  },
  g2 = function(i) {
    for (var u = this._pt, a, s; u;) s = u._next, u.p === i && !u.op || u.op === i ? no(this, u, "_pt") : u.dep || (a = 1), u = s;
    return !a
  },
  _2 = function(i, u, a, s) {
    s.mSet(i, u, s.m.call(s.tween, a, s.mt), s)
  },
  Xy = function(i) {
    for (var u = i._pt, a, s, f, h; u;) {
      for (a = u._next, s = f; s && s.pr > u.pr;) s = s._next;
      (u._prev = s ? s._prev : h) ? u._prev._next = u: f = u, (u._next = s) ? s._prev = u : h = u, u = a
    }
    i._pt = f
  },
  Jl = (function() {
    function o(u, a, s, f, h, d, g, v, _) {
      this.t = a, this.s = f, this.c = h, this.p = s, this.r = d || Ly, this.d = g || this, this.set = v || H0, this.pr = _ || 0, this._next = u, u && (u._prev = this)
    }
    var i = o.prototype;
    return i.modifier = function(a, s, f) {
      this.mSet = this.mSet || this.set, this.set = _2, this.m = a, this.mt = f, this.tween = s
    }, o
  })();
Kl(C0 + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(o) {
  return M0[o] = 1
});
bn.TweenMax = bn.TweenLite = Qe;
bn.TimelineLite = bn.TimelineMax = Ql;
Te = new Ql({
  sortChildren: !1,
  defaults: Qs,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
Tn.stringFilter = Ry;
var ou = [],
  Lf = {},
  v2 = [],
  Ap = 0,
  p2 = 0,
  Qd = function(i) {
    return (Lf[i] || v2).map(function(u) {
      return u()
    })
  },
  s0 = function() {
    var i = Date.now(),
      u = [];
    i - Ap > 2 && (Qd("matchMediaInit"), ou.forEach(function(a) {
      var s = a.queries,
        f = a.conditions,
        h, d, g, v;
      for (d in s) h = ci.matchMedia(s[d]).matches, h && (g = 1), h !== f[d] && (f[d] = h, v = 1);
      v && (a.revert(), g && u.push(a))
    }), Qd("matchMediaRevert"), u.forEach(function(a) {
      return a.onMatch(a, function(s) {
        return a.add(null, s)
      })
    }), Ap = i, Qd("matchMedia"))
  },
  Gy = (function() {
    function o(u, a) {
      this.selector = a && a0(a), this.data = [], this._r = [], this.isReverted = !1, this.id = p2++, u && this.add(u)
    }
    var i = o.prototype;
    return i.add = function(a, s, f) {
      Ne(a) && (f = s, s = a, a = Ne);
      var h = this,
        d = function() {
          var v = ve,
            _ = h.selector,
            y;
          return v && v !== h && v.data.push(h), f && (h.selector = a0(f)), ve = h, y = s.apply(h, arguments), Ne(y) && h._r.push(y), ve = v, h.selector = _, h.isReverted = !1, y
        };
      return h.last = d, a === Ne ? d(h, function(g) {
        return h.add(null, g)
      }) : a ? h[a] = d : d
    }, i.ignore = function(a) {
      var s = ve;
      ve = null, a(this), ve = s
    }, i.getTweens = function() {
      var a = [];
      return this.data.forEach(function(s) {
        return s instanceof o ? a.push.apply(a, s.getTweens()) : s instanceof Qe && !(s.parent && s.parent.data === "nested") && a.push(s)
      }), a
    }, i.clear = function() {
      this._r.length = this.data.length = 0
    }, i.kill = function(a, s) {
      var f = this;
      if (a ? (function() {
          for (var d = f.getTweens(), g = f.data.length, v; g--;) v = f.data[g], v.data === "isFlip" && (v.revert(), v.getChildren(!0, !0, !1).forEach(function(_) {
            return d.splice(d.indexOf(_), 1)
          }));
          for (d.map(function(_) {
              return {
                g: _._dur || _._delay || _._sat && !_._sat.vars.immediateRender ? _.globalTime(0) : -1 / 0,
                t: _
              }
            }).sort(function(_, y) {
              return y.g - _.g || -1 / 0
            }).forEach(function(_) {
              return _.t.revert(a)
            }), g = f.data.length; g--;) v = f.data[g], v instanceof Ql ? v.data !== "nested" && (v.scrollTrigger && v.scrollTrigger.revert(), v.kill()) : !(v instanceof Qe) && v.revert && v.revert(a);
          f._r.forEach(function(_) {
            return _(a, f)
          }), f.isReverted = !0
        })() : this.data.forEach(function(d) {
          return d.kill && d.kill()
        }), this.clear(), s)
        for (var h = ou.length; h--;) ou[h].id === this.id && ou.splice(h, 1)
    }, i.revert = function(a) {
      this.kill(a || {})
    }, o
  })(),
  y2 = (function() {
    function o(u) {
      this.contexts = [], this.scope = u, ve && ve.data.push(this)
    }
    var i = o.prototype;
    return i.add = function(a, s, f) {
      gi(a) || (a = {
        matches: a
      });
      var h = new Gy(0, f || this.scope),
        d = h.conditions = {},
        g, v, _;
      ve && !h.selector && (h.selector = ve.selector), this.contexts.push(h), s = h.add("onMatch", s), h.queries = a;
      for (v in a) v === "all" ? _ = 1 : (g = ci.matchMedia(a[v]), g && (ou.indexOf(h) < 0 && ou.push(h), (d[v] = g.matches) && (_ = 1), g.addListener ? g.addListener(s0) : g.addEventListener("change", s0)));
      return _ && s(h, function(y) {
        return h.add(null, y)
      }), this
    }, i.revert = function(a) {
      this.kill(a || {})
    }, i.kill = function(a) {
      this.contexts.forEach(function(s) {
        return s.kill(a, !0)
      })
    }, o
  })(),
  Wf = {
    registerPlugin: function() {
      for (var i = arguments.length, u = new Array(i), a = 0; a < i; a++) u[a] = arguments[a];
      u.forEach(function(s) {
        return My(s)
      })
    },
    timeline: function(i) {
      return new Ql(i)
    },
    getTweensOf: function(i, u) {
      return Te.getTweensOf(i, u)
    },
    getProperty: function(i, u, a, s) {
      nl(i) && (i = Bn(i)[0]);
      var f = su(i || {}).get,
        h = a ? _y : gy;
      return a === "native" && (a = ""), i && (u ? h((mn[u] && mn[u].get || f)(i, u, a, s)) : function(d, g, v) {
        return h((mn[d] && mn[d].get || f)(i, d, g, v))
      })
    },
    quickSetter: function(i, u, a) {
      if (i = Bn(i), i.length > 1) {
        var s = i.map(function(_) {
            return Fl.quickSetter(_, u, a)
          }),
          f = s.length;
        return function(_) {
          for (var y = f; y--;) s[y](_)
        }
      }
      i = i[0] || {};
      var h = mn[u],
        d = su(i),
        g = d.harness && (d.harness.aliases || {})[u] || u,
        v = h ? function(_) {
          var y = new h;
          gr._pt = 0, y.init(i, a ? _ + a : _, gr, 0, [i]), y.render(1, y), gr._pt && B0(1, gr)
        } : d.set(i, g);
      return h ? v : function(_) {
        return v(i, g, a ? _ + a : _, d, 1)
      }
    },
    quickTo: function(i, u, a) {
      var s, f = Fl.to(i, En((s = {}, s[u] = "+=0.1", s.paused = !0, s.stagger = 0, s), a || {})),
        h = function(g, v, _) {
          return f.resetTo(u, g, v, _)
        };
      return h.tween = f, h
    },
    isTweening: function(i) {
      return Te.getTweensOf(i, !0).length > 0
    },
    defaults: function(i) {
      return i && i.ease && (i.ease = fu(i.ease, Qs.ease)), bp(Qs, i || {})
    },
    config: function(i) {
      return bp(Tn, i || {})
    },
    registerEffect: function(i) {
      var u = i.name,
        a = i.effect,
        s = i.plugins,
        f = i.defaults,
        h = i.extendTimeline;
      (s || "").split(",").forEach(function(d) {
        return d && !mn[d] && !bn[d] && Zs(u + " effect requires " + d + " plugin.")
      }), qd[u] = function(d, g, v) {
        return a(Bn(d), En(g || {}, f), v)
      }, h && (Ql.prototype[u] = function(d, g, v) {
        return this.add(qd[u](d, gi(g) ? g : (v = g) && {}, this), v)
      })
    },
    registerEase: function(i, u) {
      Gt[i] = fu(u)
    },
    parseEase: function(i, u) {
      return arguments.length ? fu(i, u) : Gt
    },
    getById: function(i) {
      return Te.getById(i)
    },
    exportRoot: function(i, u) {
      i === void 0 && (i = {});
      var a = new Ql(i),
        s, f;
      for (a.smoothChildTiming = Zl(i.smoothChildTiming), Te.remove(a), a._dp = 0, a._time = a._tTime = Te._time, s = Te._first; s;) f = s._next, (u || !(!s._dur && s instanceof Qe && s.vars.onComplete === s._targets[0])) && oi(a, s, s._start - s._delay), s = f;
      return oi(Te, a, 0), a
    },
    context: function(i, u) {
      return i ? new Gy(i, u) : ve
    },
    matchMedia: function(i) {
      return new y2(i)
    },
    matchMediaRefresh: function() {
      return ou.forEach(function(i) {
        var u = i.conditions,
          a, s;
        for (s in u) u[s] && (u[s] = !1, a = 1);
        a && i.revert()
      }) || s0()
    },
    addEventListener: function(i, u) {
      var a = Lf[i] || (Lf[i] = []);
      ~a.indexOf(u) || a.push(u)
    },
    removeEventListener: function(i, u) {
      var a = Lf[i],
        s = a && a.indexOf(u);
      s >= 0 && a.splice(s, 1)
    },
    utils: {
      wrap: Wb,
      wrapYoyo: Ib,
      distribute: Ey,
      random: Oy,
      snap: xy,
      normalize: Fb,
      getUnit: yl,
      clamp: Zb,
      splitColor: Cy,
      toArray: Bn,
      selector: a0,
      mapRange: Ay,
      pipe: Jb,
      unitize: kb,
      interpolate: Pb,
      shuffle: by
    },
    install: fy,
    effects: qd,
    ticker: _n,
    updateRoot: Ql.updateRoot,
    plugins: mn,
    globalTimeline: Te,
    core: {
      PropTween: Jl,
      globals: oy,
      Tween: Qe,
      Timeline: Ql,
      Animation: Fs,
      getCache: su,
      _removeLinkedListItem: no,
      reverting: function() {
        return dl
      },
      context: function(i) {
        return i && ve && (ve.data.push(i), i._ctx = ve), ve
      },
      suppressOverwrites: function(i) {
        return x0 = i
      }
    }
  };
Kl("to,from,fromTo,delayedCall,set,killTweensOf", function(o) {
  return Wf[o] = Qe[o]
});
_n.add(Ql.updateRoot);
gr = Wf.to({}, {
  duration: 0
});
var S2 = function(i, u) {
    for (var a = i._pt; a && a.p !== u && a.op !== u && a.fp !== u;) a = a._next;
    return a
  },
  T2 = function(i, u) {
    var a = i._targets,
      s, f, h;
    for (s in u)
      for (f = a.length; f--;) h = i._ptLookup[f][s], h && (h = h.d) && (h._pt && (h = S2(h, s)), h && h.modifier && h.modifier(u[s], i, a[f], s))
  },
  Zd = function(i, u) {
    return {
      name: i,
      headless: 1,
      rawVars: 1,
      init: function(s, f, h) {
        h._onInit = function(d) {
          var g, v;
          if (nl(f) && (g = {}, Kl(f, function(_) {
              return g[_] = 1
            }), f = g), u) {
            g = {};
            for (v in f) g[v] = u(f[v]);
            f = g
          }
          T2(d, f)
        }
      }
    }
  },
  Fl = Wf.registerPlugin({
    name: "attr",
    init: function(i, u, a, s, f) {
      var h, d, g;
      this.tween = a;
      for (h in u) g = i.getAttribute(h) || "", d = this.add(i, "setAttribute", (g || 0) + "", u[h], s, f, 0, 0, h), d.op = h, d.b = g, this._props.push(h)
    },
    render: function(i, u) {
      for (var a = u._pt; a;) dl ? a.set(a.t, a.p, a.b, a) : a.r(i, a.d), a = a._next
    }
  }, {
    name: "endArray",
    headless: 1,
    init: function(i, u) {
      for (var a = u.length; a--;) this.add(i, a, i[a] || 0, u[a], 0, 0, 0, 0, 0, 1)
    }
  }, Zd("roundProps", u0), Zd("modifiers"), Zd("snap", xy)) || Wf;
Qe.version = Ql.version = Fl.version = "3.15.0";
cy = 1;
z0() && Ar();
Gt.Power0;
Gt.Power1;
Gt.Power2;
Gt.Power3;
Gt.Power4;
Gt.Linear;
Gt.Quad;
Gt.Cubic;
Gt.Quart;
Gt.Quint;
Gt.Strong;
Gt.Elastic;
Gt.Back;
Gt.SteppedEase;
Gt.Bounce;
Gt.Sine;
Gt.Expo;
Gt.Circ;
var Np, ya, pr, j0, uu, Mp, L0, b2 = function() {
    return typeof window < "u"
  },
  Xi = {},
  nu = 180 / Math.PI,
  yr = Math.PI / 180,
  sr = Math.atan2,
  Cp = 1e8,
  q0 = /([A-Z])/g,
  E2 = /(left|right|width|margin|padding|x)/i,
  x2 = /[\s,\(]\S/,
  hi = {
    autoAlpha: "opacity,visibility",
    scale: "scaleX,scaleY",
    alpha: "opacity"
  },
  c0 = function(i, u) {
    return u.set(u.t, u.p, Math.round((u.s + u.c * i) * 1e4) / 1e4 + u.u, u)
  },
  O2 = function(i, u) {
    return u.set(u.t, u.p, i === 1 ? u.e : Math.round((u.s + u.c * i) * 1e4) / 1e4 + u.u, u)
  },
  z2 = function(i, u) {
    return u.set(u.t, u.p, i ? Math.round((u.s + u.c * i) * 1e4) / 1e4 + u.u : u.b, u)
  },
  A2 = function(i, u) {
    return u.set(u.t, u.p, i === 1 ? u.e : i ? Math.round((u.s + u.c * i) * 1e4) / 1e4 + u.u : u.b, u)
  },
  N2 = function(i, u) {
    var a = u.s + u.c * i;
    u.set(u.t, u.p, ~~(a + (a < 0 ? -.5 : .5)) + u.u, u)
  },
  Vy = function(i, u) {
    return u.set(u.t, u.p, i ? u.e : u.b, u)
  },
  Qy = function(i, u) {
    return u.set(u.t, u.p, i !== 1 ? u.b : u.e, u)
  },
  M2 = function(i, u, a) {
    return i.style[u] = a
  },
  C2 = function(i, u, a) {
    return i.style.setProperty(u, a)
  },
  D2 = function(i, u, a) {
    return i._gsap[u] = a
  },
  R2 = function(i, u, a) {
    return i._gsap.scaleX = i._gsap.scaleY = a
  },
  w2 = function(i, u, a, s, f) {
    var h = i._gsap;
    h.scaleX = h.scaleY = a, h.renderTransform(f, h)
  },
  U2 = function(i, u, a, s, f) {
    var h = i._gsap;
    h[u] = a, h.renderTransform(f, h)
  },
  be = "transform",
  kl = be + "Origin",
  H2 = function o(i, u) {
    var a = this,
      s = this.target,
      f = s.style,
      h = s._gsap;
    if (i in Xi && f) {
      if (this.tfm = this.tfm || {}, i !== "transform") i = hi[i] || i, ~i.indexOf(",") ? i.split(",").forEach(function(d) {
        return a.tfm[d] = Yi(s, d)
      }) : this.tfm[i] = h.x ? h[i] : Yi(s, i), i === kl && (this.tfm.zOrigin = h.zOrigin);
      else return hi.transform.split(",").forEach(function(d) {
        return o.call(a, d, u)
      });
      if (this.props.indexOf(be) >= 0) return;
      h.svg && (this.svgo = s.getAttribute("data-svg-origin"), this.props.push(kl, u, "")), i = be
    }(f || u) && this.props.push(i, u, f[i])
  },
  Zy = function(i) {
    i.translate && (i.removeProperty("translate"), i.removeProperty("scale"), i.removeProperty("rotate"))
  },
  Y2 = function() {
    var i = this.props,
      u = this.target,
      a = u.style,
      s = u._gsap,
      f, h;
    for (f = 0; f < i.length; f += 3) i[f + 1] ? i[f + 1] === 2 ? u[i[f]](i[f + 2]) : u[i[f]] = i[f + 2] : i[f + 2] ? a[i[f]] = i[f + 2] : a.removeProperty(i[f].substr(0, 2) === "--" ? i[f] : i[f].replace(q0, "-$1").toLowerCase());
    if (this.tfm) {
      for (h in this.tfm) s[h] = this.tfm[h];
      s.svg && (s.renderTransform(), u.setAttribute("data-svg-origin", this.svgo || "")), f = L0(), (!f || !f.isStart) && !a[be] && (Zy(a), s.zOrigin && a[kl] && (a[kl] += " " + s.zOrigin + "px", s.zOrigin = 0, s.renderTransform()), s.uncache = 1)
    }
  },
  Ky = function(i, u) {
    var a = {
      target: i,
      props: [],
      revert: Y2,
      save: H2
    };
    return i._gsap || Fl.core.getCache(i), u && i.style && i.nodeType && u.split(",").forEach(function(s) {
      return a.save(s)
    }), a
  },
  Jy, f0 = function(i, u) {
    var a = ya.createElementNS ? ya.createElementNS((u || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), i) : ya.createElement(i);
    return a && a.style ? a : ya.createElement(i)
  },
  yn = function o(i, u, a) {
    var s = getComputedStyle(i);
    return s[u] || s.getPropertyValue(u.replace(q0, "-$1").toLowerCase()) || s.getPropertyValue(u) || !a && o(i, Nr(u) || u, 1) || ""
  },
  Dp = "O,Moz,ms,Ms,Webkit".split(","),
  Nr = function(i, u, a) {
    var s = u || uu,
      f = s.style,
      h = 5;
    if (i in f && !a) return i;
    for (i = i.charAt(0).toUpperCase() + i.substr(1); h-- && !(Dp[h] + i in f););
    return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? Dp[h] : "") + i
  },
  o0 = function() {
    b2() && window.document && (Np = window, ya = Np.document, pr = ya.documentElement, uu = f0("div") || {
      style: {}
    }, f0("div"), be = Nr(be), kl = be + "Origin", uu.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Jy = !!Nr("perspective"), L0 = Fl.core.reverting, j0 = 1)
  },
  Rp = function(i) {
    var u = i.ownerSVGElement,
      a = f0("svg", u && u.getAttribute("xmlns") || "http://www.w3.org/2000/svg"),
      s = i.cloneNode(!0),
      f;
    s.style.display = "block", a.appendChild(s), pr.appendChild(a);
    try {
      f = s.getBBox()
    } catch {}
    return a.removeChild(s), pr.removeChild(a), f
  },
  wp = function(i, u) {
    for (var a = u.length; a--;)
      if (i.hasAttribute(u[a])) return i.getAttribute(u[a])
  },
  ky = function(i) {
    var u, a;
    try {
      u = i.getBBox()
    } catch {
      u = Rp(i), a = 1
    }
    return u && (u.width || u.height) || a || (u = Rp(i)), u && !u.width && !u.x && !u.y ? {
      x: +wp(i, ["x", "cx", "x1"]) || 0,
      y: +wp(i, ["y", "cy", "y1"]) || 0,
      width: 0,
      height: 0
    } : u
  },
  Fy = function(i) {
    return !!(i.getCTM && (!i.parentNode || i.ownerSVGElement) && ky(i))
  },
  Aa = function(i, u) {
    if (u) {
      var a = i.style,
        s;
      u in Xi && u !== kl && (u = be), a.removeProperty ? (s = u.substr(0, 2), (s === "ms" || u.substr(0, 6) === "webkit") && (u = "-" + u), a.removeProperty(s === "--" ? u : u.replace(q0, "-$1").toLowerCase())) : a.removeAttribute(u)
    }
  },
  Sa = function(i, u, a, s, f, h) {
    var d = new Jl(i._pt, u, a, 0, 1, h ? Qy : Vy);
    return i._pt = d, d.b = s, d.e = f, i._props.push(a), d
  },
  Up = {
    deg: 1,
    rad: 1,
    turn: 1
  },
  B2 = {
    grid: 1,
    flex: 1
  },
  Na = function o(i, u, a, s) {
    var f = parseFloat(a) || 0,
      h = (a + "").trim().substr((f + "").length) || "px",
      d = uu.style,
      g = E2.test(u),
      v = i.tagName.toLowerCase() === "svg",
      _ = (v ? "client" : "offset") + (g ? "Width" : "Height"),
      y = 100,
      S = s === "px",
      T = s === "%",
      x, b, N, q;
    if (s === h || !f || Up[s] || Up[h]) return f;
    if (h !== "px" && !S && (f = o(i, u, a, "px")), q = i.getCTM && Fy(i), (T || h === "%") && (Xi[u] || ~u.indexOf("adius"))) return x = q ? i.getBBox()[g ? "width" : "height"] : i[_], Re(T ? f / x * y : f / 100 * x);
    if (d[g ? "width" : "height"] = y + (S ? h : s), b = s !== "rem" && ~u.indexOf("adius") || s === "em" && i.appendChild && !v ? i : i.parentNode, q && (b = (i.ownerSVGElement || {}).parentNode), (!b || b === ya || !b.appendChild) && (b = ya.body), N = b._gsap, N && T && N.width && g && N.time === _n.time && !N.uncache) return Re(f / N.width * y);
    if (T && (u === "height" || u === "width")) {
      var j = i.style[u];
      i.style[u] = y + s, x = i[_], j ? i.style[u] = j : Aa(i, u)
    } else(T || h === "%") && !B2[yn(b, "display")] && (d.position = yn(i, "position")), b === i && (d.position = "static"), b.appendChild(uu), x = uu[_], b.removeChild(uu), d.position = "absolute";
    return g && T && (N = su(b), N.time = _n.time, N.width = b[_]), Re(S ? x * f / y : x && f ? y / x * f : 0)
  },
  Yi = function(i, u, a, s) {
    var f;
    return j0 || o0(), u in hi && u !== "transform" && (u = hi[u], ~u.indexOf(",") && (u = u.split(",")[0])), Xi[u] && u !== "transform" ? (f = Is(i, s), f = u !== "transformOrigin" ? f[u] : f.svg ? f.origin : Pf(yn(i, kl)) + " " + f.zOrigin + "px") : (f = i.style[u], (!f || f === "auto" || s || ~(f + "").indexOf("calc(")) && (f = If[u] && If[u](i, u, a) || yn(i, u) || dy(i, u) || (u === "opacity" ? 1 : 0))), a && !~(f + "").trim().indexOf(" ") ? Na(i, u, f, a) + a : f
  },
  j2 = function(i, u, a, s) {
    if (!a || a === "none") {
      var f = Nr(u, i, 1),
        h = f && yn(i, f, 1);
      h && h !== a ? (u = f, a = h) : u === "borderColor" && (a = yn(i, "borderTopColor"))
    }
    var d = new Jl(this._pt, i.style, u, 0, 1, qy),
      g = 0,
      v = 0,
      _, y, S, T, x, b, N, q, j, Q, L, X;
    if (d.b = a, d.e = s, a += "", s += "", s.substring(0, 6) === "var(--" && (s = yn(i, s.substring(4, s.indexOf(")")))), s === "auto" && (b = i.style[u], i.style[u] = s, s = yn(i, u) || s, b ? i.style[u] = b : Aa(i, u)), _ = [a, s], Ry(_), a = _[0], s = _[1], S = a.match(mr) || [], X = s.match(mr) || [], X.length) {
      for (; y = mr.exec(s);) N = y[0], j = s.substring(g, y.index), x ? x = (x + 1) % 5 : (j.substr(-5) === "rgba(" || j.substr(-5) === "hsla(") && (x = 1), N !== (b = S[v++] || "") && (T = parseFloat(b) || 0, L = b.substr((T + "").length), N.charAt(1) === "=" && (N = vr(T, N) + L), q = parseFloat(N), Q = N.substr((q + "").length), g = mr.lastIndex - Q.length, Q || (Q = Q || Tn.units[u] || L, g === s.length && (s += Q, d.e += Q)), L !== Q && (T = Na(i, u, b, Q) || 0), d._pt = {
        _next: d._pt,
        p: j || v === 1 ? j : ",",
        s: T,
        c: q - T,
        m: x && x < 4 || u === "zIndex" ? Math.round : 0
      });
      d.c = g < s.length ? s.substring(g, s.length) : ""
    } else d.r = u === "display" && s === "none" ? Qy : Vy;
    return sy.test(s) && (d.e = 0), this._pt = d, d
  },
  Hp = {
    top: "0%",
    bottom: "100%",
    left: "0%",
    right: "100%",
    center: "50%"
  },
  L2 = function(i) {
    var u = i.split(" "),
      a = u[0],
      s = u[1] || "50%";
    return (a === "top" || a === "bottom" || s === "left" || s === "right") && (i = a, a = s, s = i), u[0] = Hp[a] || a, u[1] = Hp[s] || s, u.join(" ")
  },
  q2 = function(i, u) {
    if (u.tween && u.tween._time === u.tween._dur) {
      var a = u.t,
        s = a.style,
        f = u.u,
        h = a._gsap,
        d, g, v;
      if (f === "all" || f === !0) s.cssText = "", g = 1;
      else
        for (f = f.split(","), v = f.length; --v > -1;) d = f[v], Xi[d] && (g = 1, d = d === "transformOrigin" ? kl : be), Aa(a, d);
      g && (Aa(a, be), h && (h.svg && a.removeAttribute("transform"), s.scale = s.rotate = s.translate = "none", Is(a, 1), h.uncache = 1, Zy(s)))
    }
  },
  If = {
    clearProps: function(i, u, a, s, f) {
      if (f.data !== "isFromStart") {
        var h = i._pt = new Jl(i._pt, u, a, 0, 0, q2);
        return h.u = s, h.pr = -10, h.tween = f, i._props.push(a), 1
      }
    }
  },
  Ws = [1, 0, 0, 1, 0, 0],
  Wy = {},
  Iy = function(i) {
    return i === "matrix(1, 0, 0, 1, 0, 0)" || i === "none" || !i
  },
  Yp = function(i) {
    var u = yn(i, be);
    return Iy(u) ? Ws : u.substr(7).match(ry).map(Re)
  },
  X0 = function(i, u) {
    var a = i._gsap || su(i),
      s = i.style,
      f = Yp(i),
      h, d, g, v;
    return a.svg && i.getAttribute("transform") ? (g = i.transform.baseVal.consolidate().matrix, f = [g.a, g.b, g.c, g.d, g.e, g.f], f.join(",") === "1,0,0,1,0,0" ? Ws : f) : (f === Ws && !i.offsetParent && i !== pr && !a.svg && (g = s.display, s.display = "block", h = i.parentNode, (!h || !i.offsetParent && !i.getBoundingClientRect().width) && (v = 1, d = i.nextElementSibling, pr.appendChild(i)), f = Yp(i), g ? s.display = g : Aa(i, "display"), v && (d ? h.insertBefore(i, d) : h ? h.appendChild(i) : pr.removeChild(i))), u && f.length > 6 ? [f[0], f[1], f[4], f[5], f[12], f[13]] : f)
  },
  h0 = function(i, u, a, s, f, h) {
    var d = i._gsap,
      g = f || X0(i, !0),
      v = d.xOrigin || 0,
      _ = d.yOrigin || 0,
      y = d.xOffset || 0,
      S = d.yOffset || 0,
      T = g[0],
      x = g[1],
      b = g[2],
      N = g[3],
      q = g[4],
      j = g[5],
      Q = u.split(" "),
      L = parseFloat(Q[0]) || 0,
      X = parseFloat(Q[1]) || 0,
      W, U, Z, F;
    a ? g !== Ws && (U = T * N - x * b) && (Z = L * (N / U) + X * (-b / U) + (b * j - N * q) / U, F = L * (-x / U) + X * (T / U) - (T * j - x * q) / U, L = Z, X = F) : (W = ky(i), L = W.x + (~Q[0].indexOf("%") ? L / 100 * W.width : L), X = W.y + (~(Q[1] || Q[0]).indexOf("%") ? X / 100 * W.height : X)), s || s !== !1 && d.smooth ? (q = L - v, j = X - _, d.xOffset = y + (q * T + j * b) - q, d.yOffset = S + (q * x + j * N) - j) : d.xOffset = d.yOffset = 0, d.xOrigin = L, d.yOrigin = X, d.smooth = !!s, d.origin = u, d.originIsAbsolute = !!a, i.style[kl] = "0px 0px", h && (Sa(h, d, "xOrigin", v, L), Sa(h, d, "yOrigin", _, X), Sa(h, d, "xOffset", y, d.xOffset), Sa(h, d, "yOffset", S, d.yOffset)), i.setAttribute("data-svg-origin", L + " " + X)
  },
  Is = function(i, u) {
    var a = i._gsap || new Uy(i);
    if ("x" in a && !u && !a.uncache) return a;
    var s = i.style,
      f = a.scaleX < 0,
      h = "px",
      d = "deg",
      g = getComputedStyle(i),
      v = yn(i, kl) || "0",
      _, y, S, T, x, b, N, q, j, Q, L, X, W, U, Z, F, J, dt, $, xt, _t, mt, k, I, tt, ot, A, Bt, fe, Ze, O, K;
    return _ = y = S = b = N = q = j = Q = L = 0, T = x = 1, a.svg = !!(i.getCTM && Fy(i)), g.translate && ((g.translate !== "none" || g.scale !== "none" || g.rotate !== "none") && (s[be] = (g.translate !== "none" ? "translate3d(" + (g.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (g.rotate !== "none" ? "rotate(" + g.rotate + ") " : "") + (g.scale !== "none" ? "scale(" + g.scale.split(" ").join(",") + ") " : "") + (g[be] !== "none" ? g[be] : "")), s.scale = s.rotate = s.translate = "none"), U = X0(i, a.svg), a.svg && (a.uncache ? (tt = i.getBBox(), v = a.xOrigin - tt.x + "px " + (a.yOrigin - tt.y) + "px", I = "") : I = !u && i.getAttribute("data-svg-origin"), h0(i, I || v, !!I || a.originIsAbsolute, a.smooth !== !1, U)), X = a.xOrigin || 0, W = a.yOrigin || 0, U !== Ws && (dt = U[0], $ = U[1], xt = U[2], _t = U[3], _ = mt = U[4], y = k = U[5], U.length === 6 ? (T = Math.sqrt(dt * dt + $ * $), x = Math.sqrt(_t * _t + xt * xt), b = dt || $ ? sr($, dt) * nu : 0, j = xt || _t ? sr(xt, _t) * nu + b : 0, j && (x *= Math.abs(Math.cos(j * yr))), a.svg && (_ -= X - (X * dt + W * xt), y -= W - (X * $ + W * _t))) : (K = U[6], Ze = U[7], A = U[8], Bt = U[9], fe = U[10], O = U[11], _ = U[12], y = U[13], S = U[14], Z = sr(K, fe), N = Z * nu, Z && (F = Math.cos(-Z), J = Math.sin(-Z), I = mt * F + A * J, tt = k * F + Bt * J, ot = K * F + fe * J, A = mt * -J + A * F, Bt = k * -J + Bt * F, fe = K * -J + fe * F, O = Ze * -J + O * F, mt = I, k = tt, K = ot), Z = sr(-xt, fe), q = Z * nu, Z && (F = Math.cos(-Z), J = Math.sin(-Z), I = dt * F - A * J, tt = $ * F - Bt * J, ot = xt * F - fe * J, O = _t * J + O * F, dt = I, $ = tt, xt = ot), Z = sr($, dt), b = Z * nu, Z && (F = Math.cos(Z), J = Math.sin(Z), I = dt * F + $ * J, tt = mt * F + k * J, $ = $ * F - dt * J, k = k * F - mt * J, dt = I, mt = tt), N && Math.abs(N) + Math.abs(b) > 359.9 && (N = b = 0, q = 180 - q), T = Re(Math.sqrt(dt * dt + $ * $ + xt * xt)), x = Re(Math.sqrt(k * k + K * K)), Z = sr(mt, k), j = Math.abs(Z) > 2e-4 ? Z * nu : 0, L = O ? 1 / (O < 0 ? -O : O) : 0), a.svg && (I = i.getAttribute("transform"), a.forceCSS = i.setAttribute("transform", "") || !Iy(yn(i, be)), I && i.setAttribute("transform", I))), Math.abs(j) > 90 && Math.abs(j) < 270 && (f ? (T *= -1, j += b <= 0 ? 180 : -180, b += b <= 0 ? 180 : -180) : (x *= -1, j += j <= 0 ? 180 : -180)), u = u || a.uncache, a.x = _ - ((a.xPercent = _ && (!u && a.xPercent || (Math.round(i.offsetWidth / 2) === Math.round(-_) ? -50 : 0))) ? i.offsetWidth * a.xPercent / 100 : 0) + h, a.y = y - ((a.yPercent = y && (!u && a.yPercent || (Math.round(i.offsetHeight / 2) === Math.round(-y) ? -50 : 0))) ? i.offsetHeight * a.yPercent / 100 : 0) + h, a.z = S + h, a.scaleX = Re(T), a.scaleY = Re(x), a.rotation = Re(b) + d, a.rotationX = Re(N) + d, a.rotationY = Re(q) + d, a.skewX = j + d, a.skewY = Q + d, a.transformPerspective = L + h, (a.zOrigin = parseFloat(v.split(" ")[2]) || !u && a.zOrigin || 0) && (s[kl] = Pf(v)), a.xOffset = a.yOffset = 0, a.force3D = Tn.force3D, a.renderTransform = a.svg ? G2 : Jy ? Py : X2, a.uncache = 0, a
  },
  Pf = function(i) {
    return (i = i.split(" "))[0] + " " + i[1]
  },
  Kd = function(i, u, a) {
    var s = yl(u);
    return Re(parseFloat(u) + parseFloat(Na(i, "x", a + "px", s))) + s
  },
  X2 = function(i, u) {
    u.z = "0px", u.rotationY = u.rotationX = "0deg", u.force3D = 0, Py(i, u)
  },
  eu = "0deg",
  bs = "0px",
  lu = ") ",
  Py = function(i, u) {
    var a = u || this,
      s = a.xPercent,
      f = a.yPercent,
      h = a.x,
      d = a.y,
      g = a.z,
      v = a.rotation,
      _ = a.rotationY,
      y = a.rotationX,
      S = a.skewX,
      T = a.skewY,
      x = a.scaleX,
      b = a.scaleY,
      N = a.transformPerspective,
      q = a.force3D,
      j = a.target,
      Q = a.zOrigin,
      L = "",
      X = q === "auto" && i && i !== 1 || q === !0;
    if (Q && (y !== eu || _ !== eu)) {
      var W = parseFloat(_) * yr,
        U = Math.sin(W),
        Z = Math.cos(W),
        F;
      W = parseFloat(y) * yr, F = Math.cos(W), h = Kd(j, h, U * F * -Q), d = Kd(j, d, -Math.sin(W) * -Q), g = Kd(j, g, Z * F * -Q + Q)
    }
    N !== bs && (L += "perspective(" + N + lu), (s || f) && (L += "translate(" + s + "%, " + f + "%) "), (X || h !== bs || d !== bs || g !== bs) && (L += g !== bs || X ? "translate3d(" + h + ", " + d + ", " + g + ") " : "translate(" + h + ", " + d + lu), v !== eu && (L += "rotate(" + v + lu), _ !== eu && (L += "rotateY(" + _ + lu), y !== eu && (L += "rotateX(" + y + lu), (S !== eu || T !== eu) && (L += "skew(" + S + ", " + T + lu), (x !== 1 || b !== 1) && (L += "scale(" + x + ", " + b + lu), j.style[be] = L || "translate(0, 0)"
  },
  G2 = function(i, u) {
    var a = u || this,
      s = a.xPercent,
      f = a.yPercent,
      h = a.x,
      d = a.y,
      g = a.rotation,
      v = a.skewX,
      _ = a.skewY,
      y = a.scaleX,
      S = a.scaleY,
      T = a.target,
      x = a.xOrigin,
      b = a.yOrigin,
      N = a.xOffset,
      q = a.yOffset,
      j = a.forceCSS,
      Q = parseFloat(h),
      L = parseFloat(d),
      X, W, U, Z, F;
    g = parseFloat(g), v = parseFloat(v), _ = parseFloat(_), _ && (_ = parseFloat(_), v += _, g += _), g || v ? (g *= yr, v *= yr, X = Math.cos(g) * y, W = Math.sin(g) * y, U = Math.sin(g - v) * -S, Z = Math.cos(g - v) * S, v && (_ *= yr, F = Math.tan(v - _), F = Math.sqrt(1 + F * F), U *= F, Z *= F, _ && (F = Math.tan(_), F = Math.sqrt(1 + F * F), X *= F, W *= F)), X = Re(X), W = Re(W), U = Re(U), Z = Re(Z)) : (X = y, Z = S, W = U = 0), (Q && !~(h + "").indexOf("px") || L && !~(d + "").indexOf("px")) && (Q = Na(T, "x", h, "px"), L = Na(T, "y", d, "px")), (x || b || N || q) && (Q = Re(Q + x - (x * X + b * U) + N), L = Re(L + b - (x * W + b * Z) + q)), (s || f) && (F = T.getBBox(), Q = Re(Q + s / 100 * F.width), L = Re(L + f / 100 * F.height)), F = "matrix(" + X + "," + W + "," + U + "," + Z + "," + Q + "," + L + ")", T.setAttribute("transform", F), j && (T.style[be] = F)
  },
  V2 = function(i, u, a, s, f) {
    var h = 360,
      d = nl(f),
      g = parseFloat(f) * (d && ~f.indexOf("rad") ? nu : 1),
      v = g - s,
      _ = s + v + "deg",
      y, S;
    return d && (y = f.split("_")[1], y === "short" && (v %= h, v !== v % (h / 2) && (v += v < 0 ? h : -h)), y === "cw" && v < 0 ? v = (v + h * Cp) % h - ~~(v / h) * h : y === "ccw" && v > 0 && (v = (v - h * Cp) % h - ~~(v / h) * h)), i._pt = S = new Jl(i._pt, u, a, s, v, O2), S.e = _, S.u = "deg", i._props.push(a), S
  },
  Bp = function(i, u) {
    for (var a in u) i[a] = u[a];
    return i
  },
  Q2 = function(i, u, a) {
    var s = Bp({}, a._gsap),
      f = "perspective,force3D,transformOrigin,svgOrigin",
      h = a.style,
      d, g, v, _, y, S, T, x;
    s.svg ? (v = a.getAttribute("transform"), a.setAttribute("transform", ""), h[be] = u, d = Is(a, 1), Aa(a, be), a.setAttribute("transform", v)) : (v = getComputedStyle(a)[be], h[be] = u, d = Is(a, 1), h[be] = v);
    for (g in Xi) v = s[g], _ = d[g], v !== _ && f.indexOf(g) < 0 && (T = yl(v), x = yl(_), y = T !== x ? Na(a, g, v, x) : parseFloat(v), S = parseFloat(_), i._pt = new Jl(i._pt, d, g, y, S - y, c0), i._pt.u = x || 0, i._props.push(g));
    Bp(d, s)
  };
Kl("padding,margin,Width,Radius", function(o, i) {
  var u = "Top",
    a = "Right",
    s = "Bottom",
    f = "Left",
    h = (i < 3 ? [u, a, s, f] : [u + f, u + a, s + a, s + f]).map(function(d) {
      return i < 2 ? o + d : "border" + d + o
    });
  If[i > 1 ? "border" + o : o] = function(d, g, v, _, y) {
    var S, T;
    if (arguments.length < 4) return S = h.map(function(x) {
      return Yi(d, x, v)
    }), T = S.join(" "), T.split(S[0]).length === 5 ? S[0] : T;
    S = (_ + "").split(" "), T = {}, h.forEach(function(x, b) {
      return T[x] = S[b] = S[b] || S[(b - 1) / 2 | 0]
    }), d.init(g, T, y)
  }
});
var $y = {
  name: "css",
  register: o0,
  targetTest: function(i) {
    return i.style && i.nodeType
  },
  init: function(i, u, a, s, f) {
    var h = this._props,
      d = i.style,
      g = a.vars.startAt,
      v, _, y, S, T, x, b, N, q, j, Q, L, X, W, U, Z, F;
    j0 || o0(), this.styles = this.styles || Ky(i), Z = this.styles.props, this.tween = a;
    for (b in u)
      if (b !== "autoRound" && (_ = u[b], !(mn[b] && Hy(b, u, a, s, i, f)))) {
        if (T = typeof _, x = If[b], T === "function" && (_ = _.call(a, s, i, f), T = typeof _), T === "string" && ~_.indexOf("random(") && (_ = Js(_)), x) x(this, i, b, _, a) && (U = 1);
        else if (b.substr(0, 2) === "--") v = (getComputedStyle(i).getPropertyValue(b) + "").trim(), _ += "", xa.lastIndex = 0, xa.test(v) || (N = yl(v), q = yl(_), q ? N !== q && (v = Na(i, b, v, q) + q) : N && (_ += N)), this.add(d, "setProperty", v, _, s, f, 0, 0, b), h.push(b), Z.push(b, 0, d[b]);
        else if (T !== "undefined") {
          if (g && b in g ? (v = typeof g[b] == "function" ? g[b].call(a, s, i, f) : g[b], nl(v) && ~v.indexOf("random(") && (v = Js(v)), yl(v + "") || v === "auto" || (v += Tn.units[b] || yl(Yi(i, b)) || ""), (v + "").charAt(1) === "=" && (v = Yi(i, b))) : v = Yi(i, b), S = parseFloat(v), j = T === "string" && _.charAt(1) === "=" && _.substr(0, 2), j && (_ = _.substr(2)), y = parseFloat(_), b in hi && (b === "autoAlpha" && (S === 1 && Yi(i, "visibility") === "hidden" && y && (S = 0), Z.push("visibility", 0, d.visibility), Sa(this, d, "visibility", S ? "inherit" : "hidden", y ? "inherit" : "hidden", !y)), b !== "scale" && b !== "transform" && (b = hi[b], ~b.indexOf(",") && (b = b.split(",")[0]))), Q = b in Xi, Q) {
            if (this.styles.save(b), F = _, T === "string" && _.substring(0, 6) === "var(--") {
              if (_ = yn(i, _.substring(4, _.indexOf(")"))), _.substring(0, 5) === "calc(") {
                var J = i.style.perspective;
                i.style.perspective = _, _ = yn(i, "perspective"), J ? i.style.perspective = J : Aa(i, "perspective")
              }
              y = parseFloat(_)
            }
            if (L || (X = i._gsap, X.renderTransform && !u.parseTransform || Is(i, u.parseTransform), W = u.smoothOrigin !== !1 && X.smooth, L = this._pt = new Jl(this._pt, d, be, 0, 1, X.renderTransform, X, 0, -1), L.dep = 1), b === "scale") this._pt = new Jl(this._pt, X, "scaleY", X.scaleY, (j ? vr(X.scaleY, j + y) : y) - X.scaleY || 0, c0), this._pt.u = 0, h.push("scaleY", b), b += "X";
            else if (b === "transformOrigin") {
              Z.push(kl, 0, d[kl]), _ = L2(_), X.svg ? h0(i, _, 0, W, 0, this) : (q = parseFloat(_.split(" ")[2]) || 0, q !== X.zOrigin && Sa(this, X, "zOrigin", X.zOrigin, q), Sa(this, d, b, Pf(v), Pf(_)));
              continue
            } else if (b === "svgOrigin") {
              h0(i, _, 1, W, 0, this);
              continue
            } else if (b in Wy) {
              V2(this, X, b, S, j ? vr(S, j + _) : _);
              continue
            } else if (b === "smoothOrigin") {
              Sa(this, X, "smooth", X.smooth, _);
              continue
            } else if (b === "force3D") {
              X[b] = _;
              continue
            } else if (b === "transform") {
              Q2(this, _, i);
              continue
            }
          } else b in d || (b = Nr(b) || b);
          if (Q || (y || y === 0) && (S || S === 0) && !x2.test(_) && b in d) N = (v + "").substr((S + "").length), y || (y = 0), q = yl(_) || (b in Tn.units ? Tn.units[b] : N), N !== q && (S = Na(i, b, v, q)), this._pt = new Jl(this._pt, Q ? X : d, b, S, (j ? vr(S, j + y) : y) - S, !Q && (q === "px" || b === "zIndex") && u.autoRound !== !1 ? N2 : c0), this._pt.u = q || 0, Q && F !== _ ? (this._pt.b = v, this._pt.e = F, this._pt.r = A2) : N !== q && q !== "%" && (this._pt.b = v, this._pt.r = z2);
          else if (b in d) j2.call(this, i, b, v, j ? j + _ : _);
          else if (b in i) this.add(i, b, v || i[b], j ? j + _ : _, s, f);
          else if (b !== "parseTransform") {
            N0(b, _);
            continue
          }
          Q || (b in d ? Z.push(b, 0, d[b]) : typeof i[b] == "function" ? Z.push(b, 2, i[b]()) : Z.push(b, 1, v || i[b])), h.push(b)
        }
      } U && Xy(this)
  },
  render: function(i, u) {
    if (u.tween._time || !L0())
      for (var a = u._pt; a;) a.r(i, a.d), a = a._next;
    else u.styles.revert()
  },
  get: Yi,
  aliases: hi,
  getSetter: function(i, u, a) {
    var s = hi[u];
    return s && s.indexOf(",") < 0 && (u = s), u in Xi && u !== kl && (i._gsap.x || Yi(i, "x")) ? a && Mp === a ? u === "scale" ? R2 : D2 : (Mp = a || {}) && (u === "scale" ? w2 : U2) : i.style && !O0(i.style[u]) ? M2 : ~u.indexOf("-") ? C2 : Y0(i, u)
  },
  core: {
    _removeProperty: Aa,
    _getMatrix: X0
  }
};
Fl.utils.checkPrefix = Nr;
Fl.core.getStyleSaver = Ky;
(function(o, i, u, a) {
  var s = Kl(o + "," + i + "," + u, function(f) {
    Xi[f] = 1
  });
  Kl(i, function(f) {
    Tn.units[f] = "deg", Wy[f] = 1
  }), hi[s[13]] = o + "," + i, Kl(a, function(f) {
    var h = f.split(":");
    hi[h[1]] = s[h[0]]
  })
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Kl("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(o) {
  Tn.units[o] = "px"
});
Fl.registerPlugin($y);
var _e = Fl.registerPlugin($y) || Fl;
_e.core.Tween;

function Z2(o, i) {
  for (var u = 0; u < i.length; u++) {
    var a = i[u];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(o, a.key, a)
  }
}

function K2(o, i, u) {
  return i && Z2(o.prototype, i), o
}
var hl, qf, vn, Ta, ba, Sr, t1, iu, Tr, e1, ji, Kn, l1, n1 = function() {
    return hl || typeof window < "u" && (hl = window.gsap) && hl.registerPlugin && hl
  },
  i1 = 1,
  _r = [],
  Ht = [],
  mi = [],
  Hs = Date.now,
  d0 = function(i, u) {
    return u
  },
  J2 = function() {
    var i = Tr.core,
      u = i.bridge || {},
      a = i._scrollers,
      s = i._proxies;
    a.push.apply(a, Ht), s.push.apply(s, mi), Ht = a, mi = s, d0 = function(h, d) {
      return u[h](d)
    }
  },
  Oa = function(i, u) {
    return ~mi.indexOf(i) && mi[mi.indexOf(i) + 1][u]
  },
  Ys = function(i) {
    return !!~e1.indexOf(i)
  },
  Al = function(i, u, a, s, f) {
    return i.addEventListener(u, a, {
      passive: s !== !1,
      capture: !!f
    })
  },
  zl = function(i, u, a, s) {
    return i.removeEventListener(u, a, !!s)
  },
  Of = "scrollLeft",
  zf = "scrollTop",
  m0 = function() {
    return ji && ji.isPressed || Ht.cache++
  },
  $f = function(i, u) {
    var a = function s(f) {
      if (f || f === 0) {
        i1 && (vn.history.scrollRestoration = "manual");
        var h = ji && ji.isPressed;
        f = s.v = Math.round(f) || (ji && ji.iOS ? 1 : 0), i(f), s.cacheID = Ht.cache, h && d0("ss", f)
      } else(u || Ht.cache !== s.cacheID || d0("ref")) && (s.cacheID = Ht.cache, s.v = i());
      return s.v + s.offset
    };
    return a.offset = 0, i && a
  },
  Dl = {
    s: Of,
    p: "left",
    p2: "Left",
    os: "right",
    os2: "Right",
    d: "width",
    d2: "Width",
    a: "x",
    sc: $f(function(o) {
      return arguments.length ? vn.scrollTo(o, We.sc()) : vn.pageXOffset || Ta[Of] || ba[Of] || Sr[Of] || 0
    })
  },
  We = {
    s: zf,
    p: "top",
    p2: "Top",
    os: "bottom",
    os2: "Bottom",
    d: "height",
    d2: "Height",
    a: "y",
    op: Dl,
    sc: $f(function(o) {
      return arguments.length ? vn.scrollTo(Dl.sc(), o) : vn.pageYOffset || Ta[zf] || ba[zf] || Sr[zf] || 0
    })
  },
  Vl = function(i, u) {
    return (u && u._ctx && u._ctx.selector || hl.utils.toArray)(i)[0] || (typeof i == "string" && hl.config().nullTargetWarn !== !1 ? console.warn("Element not found:", i) : null)
  },
  k2 = function(i, u) {
    for (var a = u.length; a--;)
      if (u[a] === i || u[a].contains(i)) return !0;
    return !1
  },
  Ma = function(i, u) {
    var a = u.s,
      s = u.sc;
    Ys(i) && (i = Ta.scrollingElement || ba);
    var f = Ht.indexOf(i),
      h = s === We.sc ? 1 : 2;
    !~f && (f = Ht.push(i) - 1), Ht[f + h] || Al(i, "scroll", m0);
    var d = Ht[f + h],
      g = d || (Ht[f + h] = $f(Oa(i, a), !0) || (Ys(i) ? s : $f(function(v) {
        return arguments.length ? i[a] = v : i[a]
      })));
    return g.target = i, d || (g.smooth = hl.getProperty(i, "scrollBehavior") === "smooth"), g
  },
  g0 = function(i, u, a) {
    var s = i,
      f = i,
      h = Hs(),
      d = h,
      g = u || 50,
      v = Math.max(500, g * 3),
      _ = function(x, b) {
        var N = Hs();
        b || N - h > g ? (f = s, s = x, d = h, h = N) : a ? s += x : s = f + (x - f) / (N - d) * (h - d)
      },
      y = function() {
        f = s = a ? 0 : s, d = h = 0
      },
      S = function(x) {
        var b = d,
          N = f,
          q = Hs();
        return (x || x === 0) && x !== s && _(x), h === d || q - d > v ? 0 : (s + (a ? N : -N)) / ((a ? q : h) - b) * 1e3
      };
    return {
      update: _,
      reset: y,
      getVelocity: S
    }
  },
  Es = function(i, u) {
    return u && !i._gsapAllow && i.cancelable !== !1 && i.preventDefault(), i.changedTouches ? i.changedTouches[0] : i
  },
  jp = function(i) {
    var u = Math.max.apply(Math, i),
      a = Math.min.apply(Math, i);
    return Math.abs(u) >= Math.abs(a) ? u : a
  },
  a1 = function() {
    Tr = hl.core.globals().ScrollTrigger, Tr && Tr.core && J2()
  },
  u1 = function(i) {
    return hl = i || n1(), !qf && hl && typeof document < "u" && document.body && (vn = window, Ta = document, ba = Ta.documentElement, Sr = Ta.body, e1 = [vn, Ta, ba, Sr], hl.utils.clamp, l1 = hl.core.context || function() {}, iu = "onpointerenter" in Sr ? "pointer" : "mouse", t1 = we.isTouch = vn.matchMedia && vn.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in vn || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, Kn = we.eventTypes = ("ontouchstart" in ba ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in ba ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
      return i1 = 0
    }, 500), qf = 1), Tr || a1(), qf
  };
Dl.op = We;
Ht.cache = 0;
var we = (function() {
  function o(u) {
    this.init(u)
  }
  var i = o.prototype;
  return i.init = function(a) {
    qf || u1(hl) || console.warn("Please gsap.registerPlugin(Observer)"), Tr || a1();
    var s = a.tolerance,
      f = a.dragMinimum,
      h = a.type,
      d = a.target,
      g = a.lineHeight,
      v = a.debounce,
      _ = a.preventDefault,
      y = a.onStop,
      S = a.onStopDelay,
      T = a.ignore,
      x = a.wheelSpeed,
      b = a.event,
      N = a.onDragStart,
      q = a.onDragEnd,
      j = a.onDrag,
      Q = a.onPress,
      L = a.onRelease,
      X = a.onRight,
      W = a.onLeft,
      U = a.onUp,
      Z = a.onDown,
      F = a.onChangeX,
      J = a.onChangeY,
      dt = a.onChange,
      $ = a.onToggleX,
      xt = a.onToggleY,
      _t = a.onHover,
      mt = a.onHoverEnd,
      k = a.onMove,
      I = a.ignoreCheck,
      tt = a.isNormalizer,
      ot = a.onGestureStart,
      A = a.onGestureEnd,
      Bt = a.onWheel,
      fe = a.onEnable,
      Ze = a.onDisable,
      O = a.onClick,
      K = a.scrollSpeed,
      it = a.capture,
      lt = a.allowClicks,
      pt = a.lockAxis,
      yt = a.onLockAxis;
    this.target = d = Vl(d) || ba, this.vars = a, T && (T = hl.utils.toArray(T)), s = s || 1e-9, f = f || 0, x = x || 1, K = K || 1, h = h || "wheel,touch,pointer", v = v !== !1, g || (g = parseFloat(vn.getComputedStyle(Sr).lineHeight) || 22);
    var Nt, nt, ct, Ot, oe, Me, de, B = this,
      Mt = 0,
      Ue = 0,
      Rl = a.passive || !_ && a.passive !== !1,
      Zt = Ma(d, Dl),
      wl = Ma(d, We),
      Wl = Zt(),
      Ul = wl(),
      Ee = ~h.indexOf("touch") && !~h.indexOf("pointer") && Kn[0] === "pointerdown",
      Il = Ys(d),
      he = d.ownerDocument || Ta,
      Hl = [0, 0, 0],
      Ce = [0, 0, 0],
      Pl = 0,
      _i = function() {
        return Pl = Hs()
      },
      xe = function(st, Ct) {
        return (B.event = st) && T && k2(st.target, T) || Ct && Ee && st.pointerType !== "touch" || I && I(st, Ct)
      },
      Da = function() {
        B._vx.reset(), B._vy.reset(), nt.pause(), y && y(B)
      },
      $l = function() {
        var st = B.deltaX = jp(Hl),
          Ct = B.deltaY = jp(Ce),
          P = Math.abs(st) >= s,
          bt = Math.abs(Ct) >= s;
        dt && (P || bt) && dt(B, st, Ct, Hl, Ce), P && (X && B.deltaX > 0 && X(B), W && B.deltaX < 0 && W(B), F && F(B), $ && B.deltaX < 0 != Mt < 0 && $(B), Mt = B.deltaX, Hl[0] = Hl[1] = Hl[2] = 0), bt && (Z && B.deltaY > 0 && Z(B), U && B.deltaY < 0 && U(B), J && J(B), xt && B.deltaY < 0 != Ue < 0 && xt(B), Ue = B.deltaY, Ce[0] = Ce[1] = Ce[2] = 0), (Ot || ct) && (k && k(B), ct && (N && ct === 1 && N(B), j && j(B), ct = 0), Ot = !1), Me && !(Me = !1) && yt && yt(B), oe && (Bt(B), oe = !1), Nt = 0
      },
      Jn = function(st, Ct, P) {
        Hl[P] += st, Ce[P] += Ct, B._vx.update(st), B._vy.update(Ct), v ? Nt || (Nt = requestAnimationFrame($l)) : $l()
      },
      kn = function(st, Ct) {
        pt && !de && (B.axis = de = Math.abs(st) > Math.abs(Ct) ? "x" : "y", Me = !0), de !== "y" && (Hl[2] += st, B._vx.update(st, !0)), de !== "x" && (Ce[2] += Ct, B._vy.update(Ct, !0)), v ? Nt || (Nt = requestAnimationFrame($l)) : $l()
      },
      Fn = function(st) {
        if (!xe(st, 1)) {
          st = Es(st, _);
          var Ct = st.clientX,
            P = st.clientY,
            bt = Ct - B.x,
            ht = P - B.y,
            Et = B.isDragging;
          B.x = Ct, B.y = P, (Et || (bt || ht) && (Math.abs(B.startX - Ct) >= f || Math.abs(B.startY - P) >= f)) && (ct || (ct = Et ? 2 : 1), Et || (B.isDragging = !0), kn(bt, ht))
        }
      },
      vi = B.onPress = function(St) {
        xe(St, 1) || St && St.button || (B.axis = de = null, nt.pause(), B.isPressed = !0, St = Es(St), Mt = Ue = 0, B.startX = B.x = St.clientX, B.startY = B.y = St.clientY, B._vx.reset(), B._vy.reset(), Al(tt ? d : he, Kn[1], Fn, Rl, !0), B.deltaX = B.deltaY = 0, Q && Q(B))
      },
      gt = B.onRelease = function(St) {
        if (!xe(St, 1)) {
          zl(tt ? d : he, Kn[1], Fn, !0);
          var st = !isNaN(B.y - B.startY),
            Ct = B.isDragging,
            P = Ct && (Math.abs(B.x - B.startX) > 3 || Math.abs(B.y - B.startY) > 3),
            bt = Es(St);
          !P && st && (B._vx.reset(), B._vy.reset(), _ && lt && hl.delayedCall(.08, function() {
            if (Hs() - Pl > 300 && !St.defaultPrevented) {
              if (St.target.click) St.target.click();
              else if (he.createEvent) {
                var ht = he.createEvent("MouseEvents");
                ht.initMouseEvent("click", !0, !0, vn, 1, bt.screenX, bt.screenY, bt.clientX, bt.clientY, !1, !1, !1, !1, 0, null), St.target.dispatchEvent(ht)
              }
            }
          })), B.isDragging = B.isGesturing = B.isPressed = !1, y && Ct && !tt && nt.restart(!0), ct && $l(), q && Ct && q(B), L && L(B, P)
        }
      },
      pi = function(st) {
        return st.touches && st.touches.length > 1 && (B.isGesturing = !0) && ot(st, B.isDragging)
      },
      Yl = function() {
        return (B.isGesturing = !1) || A(B)
      },
      Bl = function(st) {
        if (!xe(st)) {
          var Ct = Zt(),
            P = wl();
          Jn((Ct - Wl) * K, (P - Ul) * K, 1), Wl = Ct, Ul = P, y && nt.restart(!0)
        }
      },
      ml = function(st) {
        if (!xe(st)) {
          st = Es(st, _), Bt && (oe = !0);
          var Ct = (st.deltaMode === 1 ? g : st.deltaMode === 2 ? vn.innerHeight : 1) * x;
          Jn(st.deltaX * Ct, st.deltaY * Ct, 0), y && !tt && nt.restart(!0)
        }
      },
      yi = function(st) {
        if (!xe(st)) {
          var Ct = st.clientX,
            P = st.clientY,
            bt = Ct - B.x,
            ht = P - B.y;
          B.x = Ct, B.y = P, Ot = !0, y && nt.restart(!0), (bt || ht) && kn(bt, ht)
        }
      },
      Si = function(st) {
        B.event = st, _t(B)
      },
      Ln = function(st) {
        B.event = st, mt(B)
      },
      Ra = function(st) {
        return xe(st) || Es(st, _) && O(B)
      };
    nt = B._dc = hl.delayedCall(S || .25, Da).pause(), B.deltaX = B.deltaY = 0, B._vx = g0(0, 50, !0), B._vy = g0(0, 50, !0), B.scrollX = Zt, B.scrollY = wl, B.isDragging = B.isGesturing = B.isPressed = !1, l1(this), B.enable = function(St) {
      return B.isEnabled || (Al(Il ? he : d, "scroll", m0), h.indexOf("scroll") >= 0 && Al(Il ? he : d, "scroll", Bl, Rl, it), h.indexOf("wheel") >= 0 && Al(d, "wheel", ml, Rl, it), (h.indexOf("touch") >= 0 && t1 || h.indexOf("pointer") >= 0) && (Al(d, Kn[0], vi, Rl, it), Al(he, Kn[2], gt), Al(he, Kn[3], gt), lt && Al(d, "click", _i, !0, !0), O && Al(d, "click", Ra), ot && Al(he, "gesturestart", pi), A && Al(he, "gestureend", Yl), _t && Al(d, iu + "enter", Si), mt && Al(d, iu + "leave", Ln), k && Al(d, iu + "move", yi)), B.isEnabled = !0, B.isDragging = B.isGesturing = B.isPressed = Ot = ct = !1, B._vx.reset(), B._vy.reset(), Wl = Zt(), Ul = wl(), St && St.type && vi(St), fe && fe(B)), B
    }, B.disable = function() {
      B.isEnabled && (_r.filter(function(St) {
        return St !== B && Ys(St.target)
      }).length || zl(Il ? he : d, "scroll", m0), B.isPressed && (B._vx.reset(), B._vy.reset(), zl(tt ? d : he, Kn[1], Fn, !0)), zl(Il ? he : d, "scroll", Bl, it), zl(d, "wheel", ml, it), zl(d, Kn[0], vi, it), zl(he, Kn[2], gt), zl(he, Kn[3], gt), zl(d, "click", _i, !0), zl(d, "click", Ra), zl(he, "gesturestart", pi), zl(he, "gestureend", Yl), zl(d, iu + "enter", Si), zl(d, iu + "leave", Ln), zl(d, iu + "move", yi), B.isEnabled = B.isPressed = B.isDragging = !1, Ze && Ze(B))
    }, B.kill = B.revert = function() {
      B.disable();
      var St = _r.indexOf(B);
      St >= 0 && _r.splice(St, 1), ji === B && (ji = 0)
    }, _r.push(B), tt && Ys(d) && (ji = B), B.enable(b)
  }, K2(o, [{
    key: "velocityX",
    get: function() {
      return this._vx.getVelocity()
    }
  }, {
    key: "velocityY",
    get: function() {
      return this._vy.getVelocity()
    }
  }]), o
})();
we.version = "3.15.0";
we.create = function(o) {
  return new we(o)
};
we.register = u1;
we.getAll = function() {
  return _r.slice()
};
we.getById = function(o) {
  return _r.filter(function(i) {
    return i.vars.id === o
  })[0]
};
n1() && hl.registerPlugin(we);
var ut, hr, Ut, te, gn, Wt, G0, to, Ps, Bs, As, Af, vl, uo, _0, Ml, Lp, qp, dr, r1, Jd, s1, Nl, v0, c1, f1, va, p0, V0, br, Q0, js, y0, kd, Nf = 1,
  pl = Date.now,
  Fd = pl(),
  jn = 0,
  Ns = 0,
  Xp = function(i, u, a) {
    var s = dn(i) && (i.substr(0, 6) === "clamp(" || i.indexOf("max") > -1);
    return a["_" + u + "Clamp"] = s, s ? i.substr(6, i.length - 7) : i
  },
  Gp = function(i, u) {
    return u && (!dn(i) || i.substr(0, 6) !== "clamp(") ? "clamp(" + i + ")" : i
  },
  F2 = function o() {
    return Ns && requestAnimationFrame(o)
  },
  Vp = function() {
    return uo = 1
  },
  Qp = function() {
    return uo = 0
  },
  fi = function(i) {
    return i
  },
  Ms = function(i) {
    return Math.round(i * 1e5) / 1e5 || 0
  },
  o1 = function() {
    return typeof window < "u"
  },
  h1 = function() {
    return ut || o1() && (ut = window.gsap) && ut.registerPlugin && ut
  },
  gu = function(i) {
    return !!~G0.indexOf(i)
  },
  d1 = function(i) {
    return (i === "Height" ? Q0 : Ut["inner" + i]) || gn["client" + i] || Wt["client" + i]
  },
  m1 = function(i) {
    return Oa(i, "getBoundingClientRect") || (gu(i) ? function() {
      return Zf.width = Ut.innerWidth, Zf.height = Q0, Zf
    } : function() {
      return Bi(i)
    })
  },
  W2 = function(i, u, a) {
    var s = a.d,
      f = a.d2,
      h = a.a;
    return (h = Oa(i, "getBoundingClientRect")) ? function() {
      return h()[s]
    } : function() {
      return (u ? d1(f) : i["client" + f]) || 0
    }
  },
  I2 = function(i, u) {
    return !u || ~mi.indexOf(i) ? m1(i) : function() {
      return Zf
    }
  },
  di = function(i, u) {
    var a = u.s,
      s = u.d2,
      f = u.d,
      h = u.a;
    return Math.max(0, (a = "scroll" + s) && (h = Oa(i, a)) ? h() - m1(i)()[f] : gu(i) ? (gn[a] || Wt[a]) - d1(s) : i[a] - i["offset" + s])
  },
  Mf = function(i, u) {
    for (var a = 0; a < dr.length; a += 3)(!u || ~u.indexOf(dr[a + 1])) && i(dr[a], dr[a + 1], dr[a + 2])
  },
  dn = function(i) {
    return typeof i == "string"
  },
  Sl = function(i) {
    return typeof i == "function"
  },
  Cs = function(i) {
    return typeof i == "number"
  },
  au = function(i) {
    return typeof i == "object"
  },
  xs = function(i, u, a) {
    return i && i.progress(u ? 0 : 1) && a && i.pause()
  },
  cr = function(i, u, a) {
    if (i.enabled) {
      var s = i._ctx ? i._ctx.add(function() {
        return u(i, a)
      }) : u(i, a);
      s && s.totalTime && (i.callbackAnimation = s)
    }
  },
  fr = Math.abs,
  g1 = "left",
  _1 = "top",
  Z0 = "right",
  K0 = "bottom",
  hu = "width",
  du = "height",
  Ls = "Right",
  qs = "Left",
  Xs = "Top",
  Gs = "Bottom",
  Ve = "padding",
  Un = "margin",
  Mr = "Width",
  J0 = "Height",
  Fe = "px",
  Hn = function(i) {
    return Ut.getComputedStyle(i.nodeType === Node.DOCUMENT_NODE ? i.scrollingElement : i)
  },
  P2 = function(i) {
    var u = Hn(i).position;
    i.style.position = u === "absolute" || u === "fixed" ? u : "relative"
  },
  Zp = function(i, u) {
    for (var a in u) a in i || (i[a] = u[a]);
    return i
  },
  Bi = function(i, u) {
    var a = u && Hn(i)[_0] !== "matrix(1, 0, 0, 1, 0, 0)" && ut.to(i, {
        x: 0,
        y: 0,
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0
      }).progress(1),
      s = i.getBoundingClientRect ? i.getBoundingClientRect() : i.scrollingElement.getBoundingClientRect();
    return a && a.progress(0).kill(), s
  },
  eo = function(i, u) {
    var a = u.d2;
    return i["offset" + a] || i["client" + a] || 0
  },
  v1 = function(i) {
    var u = [],
      a = i.labels,
      s = i.duration(),
      f;
    for (f in a) u.push(a[f] / s);
    return u
  },
  $2 = function(i) {
    return function(u) {
      return ut.utils.snap(v1(i), u)
    }
  },
  k0 = function(i) {
    var u = ut.utils.snap(i),
      a = Array.isArray(i) && i.slice(0).sort(function(s, f) {
        return s - f
      });
    return a ? function(s, f, h) {
      h === void 0 && (h = .001);
      var d;
      if (!f) return u(s);
      if (f > 0) {
        for (s -= h, d = 0; d < a.length; d++)
          if (a[d] >= s) return a[d];
        return a[d - 1]
      } else
        for (d = a.length, s += h; d--;)
          if (a[d] <= s) return a[d];
      return a[0]
    } : function(s, f, h) {
      h === void 0 && (h = .001);
      var d = u(s);
      return !f || Math.abs(d - s) < h || d - s < 0 == f < 0 ? d : u(f < 0 ? s - i : s + i)
    }
  },
  tE = function(i) {
    return function(u, a) {
      return k0(v1(i))(u, a.direction)
    }
  },
  Cf = function(i, u, a, s) {
    return a.split(",").forEach(function(f) {
      return i(u, f, s)
    })
  },
  ll = function(i, u, a, s, f) {
    return i.addEventListener(u, a, {
      passive: !s,
      capture: !!f
    })
  },
  el = function(i, u, a, s) {
    return i.removeEventListener(u, a, !!s)
  },
  Df = function(i, u, a) {
    a = a && a.wheelHandler, a && (i(u, "wheel", a), i(u, "touchmove", a))
  },
  Kp = {
    startColor: "green",
    endColor: "red",
    indent: 0,
    fontSize: "16px",
    fontWeight: "normal"
  },
  Rf = {
    toggleActions: "play",
    anticipatePin: 0
  },
  lo = {
    top: 0,
    left: 0,
    center: .5,
    bottom: 1,
    right: 1
  },
  Xf = function(i, u) {
    if (dn(i)) {
      var a = i.indexOf("="),
        s = ~a ? +(i.charAt(a - 1) + 1) * parseFloat(i.substr(a + 1)) : 0;
      ~a && (i.indexOf("%") > a && (s *= u / 100), i = i.substr(0, a - 1)), i = s + (i in lo ? lo[i] * u : ~i.indexOf("%") ? parseFloat(i) * u / 100 : parseFloat(i) || 0)
    }
    return i
  },
  wf = function(i, u, a, s, f, h, d, g) {
    var v = f.startColor,
      _ = f.endColor,
      y = f.fontSize,
      S = f.indent,
      T = f.fontWeight,
      x = te.createElement("div"),
      b = gu(a) || Oa(a, "pinType") === "fixed",
      N = i.indexOf("scroller") !== -1,
      q = b ? Wt : a.tagName === "IFRAME" ? a.contentDocument.body : a,
      j = i.indexOf("start") !== -1,
      Q = j ? v : _,
      L = "border-color:" + Q + ";font-size:" + y + ";color:" + Q + ";font-weight:" + T + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
    return L += "position:" + ((N || g) && b ? "fixed;" : "absolute;"), (N || g || !b) && (L += (s === We ? Z0 : K0) + ":" + (h + parseFloat(S)) + "px;"), d && (L += "box-sizing:border-box;text-align:left;width:" + d.offsetWidth + "px;"), x._isStart = j, x.setAttribute("class", "gsap-marker-" + i + (u ? " marker-" + u : "")), x.style.cssText = L, x.innerText = u || u === 0 ? i + "-" + u : i, q.children[0] ? q.insertBefore(x, q.children[0]) : q.appendChild(x), x._offset = x["offset" + s.op.d2], Gf(x, 0, s, j), x
  },
  Gf = function(i, u, a, s) {
    var f = {
        display: "block"
      },
      h = a[s ? "os2" : "p2"],
      d = a[s ? "p2" : "os2"];
    i._isFlipped = s, f[a.a + "Percent"] = s ? -100 : 0, f[a.a] = s ? "1px" : 0, f["border" + h + Mr] = 1, f["border" + d + Mr] = 0, f[a.p] = u + "px", ut.set(i, f)
  },
  wt = [],
  S0 = {},
  $s, Jp = function() {
    return pl() - jn > 34 && ($s || ($s = requestAnimationFrame(Li)))
  },
  or = function() {
    (!Nl || !Nl.isPressed || Nl.startX > Wt.clientWidth) && (Ht.cache++, Nl ? $s || ($s = requestAnimationFrame(Li)) : Li(), jn || vu("scrollStart"), jn = pl())
  },
  Wd = function() {
    f1 = Ut.innerWidth, c1 = Ut.innerHeight
  },
  Ds = function(i) {
    Ht.cache++, (i === !0 || !vl && !s1 && !te.fullscreenElement && !te.webkitFullscreenElement && (!v0 || f1 !== Ut.innerWidth || Math.abs(Ut.innerHeight - c1) > Ut.innerHeight * .25)) && to.restart(!0)
  },
  _u = {},
  eE = [],
  p1 = function o() {
    return el(Yt, "scrollEnd", o) || ru(!0)
  },
  vu = function(i) {
    return _u[i] && _u[i].map(function(u) {
      return u()
    }) || eE
  },
  hn = [],
  y1 = function(i) {
    for (var u = 0; u < hn.length; u += 5)(!i || hn[u + 4] && hn[u + 4].query === i) && (hn[u].style.cssText = hn[u + 1], hn[u].getBBox && hn[u].setAttribute("transform", hn[u + 2] || ""), hn[u + 3].uncache = 1)
  },
  S1 = function() {
    return Ht.forEach(function(i) {
      return Sl(i) && ++i.cacheID && (i.rec = i())
    })
  },
  F0 = function(i, u) {
    var a;
    for (Ml = 0; Ml < wt.length; Ml++) a = wt[Ml], a && (!u || a._ctx === u) && (i ? a.kill(1) : a.revert(!0, !0));
    js = !0, u && y1(u), u || vu("revert")
  },
  T1 = function(i, u) {
    Ht.cache++, (u || !Cl) && Ht.forEach(function(a) {
      return Sl(a) && a.cacheID++ && (a.rec = 0)
    }), dn(i) && (Ut.history.scrollRestoration = V0 = i)
  },
  Cl, mu = 0,
  kp, lE = function() {
    if (kp !== mu) {
      var i = kp = mu;
      requestAnimationFrame(function() {
        return i === mu && ru(!0)
      })
    }
  },
  b1 = function() {
    Wt.appendChild(br), Q0 = !Nl && br.offsetHeight || Ut.innerHeight, Wt.removeChild(br)
  },
  Fp = function(i) {
    return Ps(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(u) {
      return u.style.display = i ? "none" : "block"
    })
  },
  ru = function(i, u) {
    if (gn = te.documentElement, Wt = te.body, G0 = [Ut, te, gn, Wt], jn && !i && !js) {
      ll(Yt, "scrollEnd", p1);
      return
    }
    b1(), Cl = Yt.isRefreshing = !0, js || S1();
    var a = vu("refreshInit");
    r1 && Yt.sort(), u || F0(), Ht.forEach(function(s) {
      Sl(s) && (s.smooth && (s.target.style.scrollBehavior = "auto"), s(0))
    }), wt.slice(0).forEach(function(s) {
      return s.refresh()
    }), js = !1, wt.forEach(function(s) {
      if (s._subPinOffset && s.pin) {
        var f = s.vars.horizontal ? "offsetWidth" : "offsetHeight",
          h = s.pin[f];
        s.revert(!0, 1), s.adjustPinSpacing(s.pin[f] - h), s.refresh()
      }
    }), y0 = 1, Fp(!0), wt.forEach(function(s) {
      var f = di(s.scroller, s._dir),
        h = s.vars.end === "max" || s._endClamp && s.end > f,
        d = s._startClamp && s.start >= f;
      (h || d) && s.setPositions(d ? f - 1 : s.start, h ? Math.max(d ? f : s.start + 1, f) : s.end, !0)
    }), Fp(!1), y0 = 0, a.forEach(function(s) {
      return s && s.render && s.render(-1)
    }), Ht.forEach(function(s) {
      Sl(s) && (s.smooth && requestAnimationFrame(function() {
        return s.target.style.scrollBehavior = "smooth"
      }), s.rec && s(s.rec))
    }), T1(V0, 1), to.pause(), mu++, Cl = 2, Li(2), wt.forEach(function(s) {
      return Sl(s.vars.onRefresh) && s.vars.onRefresh(s)
    }), Cl = Yt.isRefreshing = !1, vu("refresh")
  },
  T0 = 0,
  Vf = 1,
  Vs, Li = function(i) {
    if (i === 2 || !Cl && !js) {
      Yt.isUpdating = !0, Vs && Vs.update(0);
      var u = wt.length,
        a = pl(),
        s = a - Fd >= 50,
        f = u && wt[0].scroll();
      if (Vf = T0 > f ? -1 : 1, Cl || (T0 = f), s && (jn && !uo && a - jn > 200 && (jn = 0, vu("scrollEnd")), As = Fd, Fd = a), Vf < 0) {
        for (Ml = u; Ml-- > 0;) wt[Ml] && wt[Ml].update(0, s);
        Vf = 1
      } else
        for (Ml = 0; Ml < u; Ml++) wt[Ml] && wt[Ml].update(0, s);
      Yt.isUpdating = !1
    }
    $s = 0
  },
  b0 = [g1, _1, K0, Z0, Un + Gs, Un + Ls, Un + Xs, Un + qs, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"],
  Qf = b0.concat([hu, du, "boxSizing", "max" + Mr, "max" + J0, "position", Un, Ve, Ve + Xs, Ve + Ls, Ve + Gs, Ve + qs]),
  nE = function(i, u, a) {
    Er(a);
    var s = i._gsap;
    if (s.spacerIsNative) Er(s.spacerState);
    else if (i._gsap.swappedIn) {
      var f = u.parentNode;
      f && (f.insertBefore(i, u), f.removeChild(u))
    }
    i._gsap.swappedIn = !1
  },
  Id = function(i, u, a, s) {
    if (!i._gsap.swappedIn) {
      for (var f = b0.length, h = u.style, d = i.style, g; f--;) g = b0[f], h[g] = a[g];
      h.position = a.position === "absolute" ? "absolute" : "relative", a.display === "inline" && (h.display = "inline-block"), d[K0] = d[Z0] = "auto", h.flexBasis = a.flexBasis || "auto", h.overflow = "visible", h.boxSizing = "border-box", h[hu] = eo(i, Dl) + Fe, h[du] = eo(i, We) + Fe, h[Ve] = d[Un] = d[_1] = d[g1] = "0", Er(s), d[hu] = d["max" + Mr] = a[hu], d[du] = d["max" + J0] = a[du], d[Ve] = a[Ve], i.parentNode !== u && (i.parentNode.insertBefore(u, i), u.appendChild(i)), i._gsap.swappedIn = !0
    }
  },
  iE = /([A-Z])/g,
  Er = function(i) {
    if (i) {
      var u = i.t.style,
        a = i.length,
        s = 0,
        f, h;
      for ((i.t._gsap || ut.core.getCache(i.t)).uncache = 1; s < a; s += 2) h = i[s + 1], f = i[s], h ? u[f] = h : u[f] && u.removeProperty(f.replace(iE, "-$1").toLowerCase())
    }
  },
  Uf = function(i) {
    for (var u = Qf.length, a = i.style, s = [], f = 0; f < u; f++) s.push(Qf[f], a[Qf[f]]);
    return s.t = i, s
  },
  aE = function(i, u, a) {
    for (var s = [], f = i.length, h = a ? 8 : 0, d; h < f; h += 2) d = i[h], s.push(d, d in u ? u[d] : i[h + 1]);
    return s.t = i.t, s
  },
  Zf = {
    left: 0,
    top: 0
  },
  Wp = function(i, u, a, s, f, h, d, g, v, _, y, S, T, x) {
    Sl(i) && (i = i(g)), dn(i) && i.substr(0, 3) === "max" && (i = S + (i.charAt(4) === "=" ? Xf("0" + i.substr(3), a) : 0));
    var b = T ? T.time() : 0,
      N, q, j;
    if (T && T.seek(0), isNaN(i) || (i = +i), Cs(i)) T && (i = ut.utils.mapRange(T.scrollTrigger.start, T.scrollTrigger.end, 0, S, i)), d && Gf(d, a, s, !0);
    else {
      Sl(u) && (u = u(g));
      var Q = (i || "0").split(" "),
        L, X, W, U;
      j = Vl(u, g) || Wt, L = Bi(j) || {}, (!L || !L.left && !L.top) && Hn(j).display === "none" && (U = j.style.display, j.style.display = "block", L = Bi(j), U ? j.style.display = U : j.style.removeProperty("display")), X = Xf(Q[0], L[s.d]), W = Xf(Q[1] || "0", a), i = L[s.p] - v[s.p] - _ + X + f - W, d && Gf(d, W, s, a - W < 20 || d._isStart && W > 20), a -= a - W
    }
    if (x && (g[x] = i || -.001, i < 0 && (i = 0)), h) {
      var Z = i + a,
        F = h._isStart;
      N = "scroll" + s.d2, Gf(h, Z, s, F && Z > 20 || !F && (y ? Math.max(Wt[N], gn[N]) : h.parentNode[N]) <= Z + 1), y && (v = Bi(d), y && (h.style[s.op.p] = v[s.op.p] - s.op.m - h._offset + Fe))
    }
    return T && j && (N = Bi(j), T.seek(S), q = Bi(j), T._caScrollDist = N[s.p] - q[s.p], i = i / T._caScrollDist * S), T && T.seek(b), T ? i : Math.round(i)
  },
  uE = /(webkit|moz|length|cssText|inset)/i,
  Ip = function(i, u, a, s) {
    if (i.parentNode !== u) {
      var f = i.style,
        h, d;
      if (u === Wt) {
        i._stOrig = f.cssText, d = Hn(i);
        for (h in d) !+h && !uE.test(h) && d[h] && typeof f[h] == "string" && h !== "0" && (f[h] = d[h]);
        f.top = a, f.left = s
      } else f.cssText = i._stOrig;
      ut.core.getCache(i).uncache = 1, u.appendChild(i)
    }
  },
  E1 = function(i, u, a) {
    var s = u,
      f = s;
    return function(h) {
      var d = Math.round(i());
      return d !== s && d !== f && Math.abs(d - s) > 3 && Math.abs(d - f) > 3 && (h = d, a && a()), f = s, s = Math.round(h), s
    }
  },
  Hf = function(i, u, a) {
    var s = {};
    s[u.p] = "+=" + a, ut.set(i, s)
  },
  Pp = function(i, u) {
    var a = Ma(i, u),
      s = "_scroll" + u.p2,
      f = function h(d, g, v, _, y) {
        var S = h.tween,
          T = g.onComplete,
          x = {};
        v = v || a();
        var b = E1(a, v, function() {
          S.kill(), h.tween = 0
        });
        return y = _ && y || 0, _ = _ || d - v, S && S.kill(), g[s] = d, g.inherit = !1, g.modifiers = x, x[s] = function() {
          return b(v + _ * S.ratio + y * S.ratio * S.ratio)
        }, g.onUpdate = function() {
          Ht.cache++, h.tween && Li()
        }, g.onComplete = function() {
          h.tween = 0, T && T.call(S)
        }, S = h.tween = ut.to(i, g), S
      };
    return i[s] = a, a.wheelHandler = function() {
      return f.tween && f.tween.kill() && (f.tween = 0)
    }, ll(i, "wheel", a.wheelHandler), Yt.isTouch && ll(i, "touchmove", a.wheelHandler), f
  },
  Yt = (function() {
    function o(u, a) {
      hr || o.register(ut) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), p0(this), this.init(u, a)
    }
    var i = o.prototype;
    return i.init = function(a, s) {
      if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Ns) {
        this.update = this.refresh = this.kill = fi;
        return
      }
      a = Zp(dn(a) || Cs(a) || a.nodeType ? {
        trigger: a
      } : a, Rf);
      var f = a,
        h = f.onUpdate,
        d = f.toggleClass,
        g = f.id,
        v = f.onToggle,
        _ = f.onRefresh,
        y = f.scrub,
        S = f.trigger,
        T = f.pin,
        x = f.pinSpacing,
        b = f.invalidateOnRefresh,
        N = f.anticipatePin,
        q = f.onScrubComplete,
        j = f.onSnapComplete,
        Q = f.once,
        L = f.snap,
        X = f.pinReparent,
        W = f.pinSpacer,
        U = f.containerAnimation,
        Z = f.fastScrollEnd,
        F = f.preventOverlaps,
        J = a.horizontal || a.containerAnimation && a.horizontal !== !1 ? Dl : We,
        dt = !y && y !== 0,
        $ = Vl(a.scroller || Ut),
        xt = ut.core.getCache($),
        _t = gu($),
        mt = ("pinType" in a ? a.pinType : Oa($, "pinType") || _t && "fixed") === "fixed",
        k = [a.onEnter, a.onLeave, a.onEnterBack, a.onLeaveBack],
        I = dt && a.toggleActions.split(" "),
        tt = "markers" in a ? a.markers : Rf.markers,
        ot = _t ? 0 : parseFloat(Hn($)["border" + J.p2 + Mr]) || 0,
        A = this,
        Bt = a.onRefreshInit && function() {
          return a.onRefreshInit(A)
        },
        fe = W2($, _t, J),
        Ze = I2($, _t),
        O = 0,
        K = 0,
        it = 0,
        lt = Ma($, J),
        pt, yt, Nt, nt, ct, Ot, oe, Me, de, B, Mt, Ue, Rl, Zt, wl, Wl, Ul, Ee, Il, he, Hl, Ce, Pl, _i, xe, Da, $l, Jn, kn, Fn, vi, gt, pi, Yl, Bl, ml, yi, Si, Ln;
      if (A._startClamp = A._endClamp = !1, A._dir = J, N *= 45, A.scroller = $, A.scroll = U ? U.time.bind(U) : lt, nt = lt(), A.vars = a, s = s || a.animation, "refreshPriority" in a && (r1 = 1, a.refreshPriority === -9999 && (Vs = A)), xt.tweenScroll = xt.tweenScroll || {
          top: Pp($, We),
          left: Pp($, Dl)
        }, A.tweenTo = pt = xt.tweenScroll[J.p], A.scrubDuration = function(P) {
          pi = Cs(P) && P, pi ? gt ? gt.duration(P) : gt = ut.to(s, {
            ease: "expo",
            totalProgress: "+=0",
            inherit: !1,
            duration: pi,
            paused: !0,
            onComplete: function() {
              return q && q(A)
            }
          }) : (gt && gt.progress(1).kill(), gt = 0)
        }, s && (s.vars.lazy = !1, s._initted && !A.isReverted || s.vars.immediateRender !== !1 && a.immediateRender !== !1 && s.duration() && s.render(0, !0, !0), A.animation = s.pause(), s.scrollTrigger = A, A.scrubDuration(y), Fn = 0, g || (g = s.vars.id)), L && ((!au(L) || L.push) && (L = {
          snapTo: L
        }), "scrollBehavior" in Wt.style && ut.set(_t ? [Wt, gn] : $, {
          scrollBehavior: "auto"
        }), Ht.forEach(function(P) {
          return Sl(P) && P.target === (_t ? te.scrollingElement || gn : $) && (P.smooth = !1)
        }), Nt = Sl(L.snapTo) ? L.snapTo : L.snapTo === "labels" ? $2(s) : L.snapTo === "labelsDirectional" ? tE(s) : L.directional !== !1 ? function(P, bt) {
          return k0(L.snapTo)(P, pl() - K < 500 ? 0 : bt.direction)
        } : ut.utils.snap(L.snapTo), Yl = L.duration || {
          min: .1,
          max: 2
        }, Yl = au(Yl) ? Bs(Yl.min, Yl.max) : Bs(Yl, Yl), Bl = ut.delayedCall(L.delay || pi / 2 || .1, function() {
          var P = lt(),
            bt = pl() - K < 500,
            ht = pt.tween;
          if ((bt || Math.abs(A.getVelocity()) < 10) && !ht && !uo && O !== P) {
            var Et = (P - Ot) / Zt,
              pe = s && !dt ? s.totalProgress() : Et,
              Dt = bt ? 0 : (pe - vi) / (pl() - As) * 1e3 || 0,
              ue = ut.utils.clamp(-Et, 1 - Et, fr(Dt / 2) * Dt / .185),
              me = Et + (L.inertia === !1 ? 0 : ue),
              le, Jt, kt = L,
              tn = kt.onStart,
              re = kt.onInterrupt,
              il = kt.onComplete;
            if (le = Nt(me, A), Cs(le) || (le = me), Jt = Math.max(0, Math.round(Ot + le * Zt)), P <= oe && P >= Ot && Jt !== P) {
              if (ht && !ht._initted && ht.data <= fr(Jt - P)) return;
              L.inertia === !1 && (ue = le - Et), pt(Jt, {
                duration: Yl(fr(Math.max(fr(me - pe), fr(le - pe)) * .185 / Dt / .05 || 0)),
                ease: L.ease || "power3",
                data: fr(Jt - P),
                onInterrupt: function() {
                  return Bl.restart(!0) && re && cr(A, re)
                },
                onComplete: function() {
                  A.update(), O = lt(), s && !dt && (gt ? gt.resetTo("totalProgress", le, s._tTime / s._tDur) : s.progress(le)), Fn = vi = s && !dt ? s.totalProgress() : A.progress, j && j(A), il && cr(A, il)
                }
              }, P, ue * Zt, Jt - P - ue * Zt), tn && cr(A, tn, pt.tween)
            }
          } else A.isActive && O !== P && Bl.restart(!0)
        }).pause()), g && (S0[g] = A), S = A.trigger = Vl(S || T !== !0 && T), Ln = S && S._gsap && S._gsap.stRevert, Ln && (Ln = Ln(A)), T = T === !0 ? S : Vl(T), dn(d) && (d = {
          targets: S,
          className: d
        }), T && (x === !1 || x === Un || (x = !x && T.parentNode && T.parentNode.style && Hn(T.parentNode).display === "flex" ? !1 : Ve), A.pin = T, yt = ut.core.getCache(T), yt.spacer ? wl = yt.pinState : (W && (W = Vl(W), W && !W.nodeType && (W = W.current || W.nativeElement), yt.spacerIsNative = !!W, W && (yt.spacerState = Uf(W))), yt.spacer = Ee = W || te.createElement("div"), Ee.classList.add("pin-spacer"), g && Ee.classList.add("pin-spacer-" + g), yt.pinState = wl = Uf(T)), a.force3D !== !1 && ut.set(T, {
          force3D: !0
        }), A.spacer = Ee = yt.spacer, kn = Hn(T), _i = kn[x + J.os2], he = ut.getProperty(T), Hl = ut.quickSetter(T, J.a, Fe), Id(T, Ee, kn), Ul = Uf(T)), tt) {
        Ue = au(tt) ? Zp(tt, Kp) : Kp, B = wf("scroller-start", g, $, J, Ue, 0), Mt = wf("scroller-end", g, $, J, Ue, 0, B), Il = B["offset" + J.op.d2];
        var Ra = Vl(Oa($, "content") || $);
        Me = this.markerStart = wf("start", g, Ra, J, Ue, Il, 0, U), de = this.markerEnd = wf("end", g, Ra, J, Ue, Il, 0, U), U && (Si = ut.quickSetter([Me, de], J.a, Fe)), !mt && !(mi.length && Oa($, "fixedMarkers") === !0) && (P2(_t ? Wt : $), ut.set([B, Mt], {
          force3D: !0
        }), Da = ut.quickSetter(B, J.a, Fe), Jn = ut.quickSetter(Mt, J.a, Fe))
      }
      if (U) {
        var St = U.vars.onUpdate,
          st = U.vars.onUpdateParams;
        U.eventCallback("onUpdate", function() {
          A.update(0, 0, 1), St && St.apply(U, st || [])
        })
      }
      if (A.previous = function() {
          return wt[wt.indexOf(A) - 1]
        }, A.next = function() {
          return wt[wt.indexOf(A) + 1]
        }, A.revert = function(P, bt) {
          if (!bt) return A.kill(!0);
          var ht = P !== !1 || !A.enabled,
            Et = vl;
          ht !== A.isReverted && (ht && (ml = Math.max(lt(), A.scroll.rec || 0), it = A.progress, yi = s && s.progress()), Me && [Me, de, B, Mt].forEach(function(pe) {
            return pe.style.display = ht ? "none" : "block"
          }), ht && (vl = A, A.update(ht)), T && (!X || !A.isActive) && (ht ? nE(T, Ee, wl) : Id(T, Ee, Hn(T), xe)), ht || A.update(ht), vl = Et, A.isReverted = ht)
        }, A.refresh = function(P, bt, ht, Et) {
          if (!((vl || !A.enabled) && !bt)) {
            if (T && P && jn) {
              ll(o, "scrollEnd", p1);
              return
            }!Cl && Bt && Bt(A), vl = A, pt.tween && !ht && (pt.tween.kill(), pt.tween = 0), gt && gt.pause(), b && s && (s.revert({
              kill: !1
            }).invalidate(), s.getChildren ? s.getChildren(!0, !0, !1).forEach(function(In) {
              return In.vars.immediateRender && In.render(0, !0, !0)
            }) : s.vars.immediateRender && s.render(0, !0, !0)), A.isReverted || A.revert(!0, !0), A._subPinOffset = !1;
            var pe = fe(),
              Dt = Ze(),
              ue = U ? U.duration() : di($, J),
              me = Zt <= .01 || !Zt,
              le = 0,
              Jt = Et || 0,
              kt = au(ht) ? ht.end : a.end,
              tn = a.endTrigger || S,
              re = au(ht) ? ht.start : a.start || (a.start === 0 || !S ? 0 : T ? "0 0" : "0 100%"),
              il = A.pinnedContainer = a.pinnedContainer && Vl(a.pinnedContainer, A),
              gl = S && Math.max(0, wt.indexOf(A)) || 0,
              Ke = gl,
              He, Je, Wn, Gi, Ye, Oe, en, ln, Be, je, al, Vi, yu;
            for (tt && au(ht) && (Vi = ut.getProperty(B, J.p), yu = ut.getProperty(Mt, J.p)); Ke-- > 0;) Oe = wt[Ke], Oe.end || Oe.refresh(0, 1) || (vl = A), en = Oe.pin, en && (en === S || en === T || en === il) && !Oe.isReverted && (je || (je = []), je.unshift(Oe), Oe.revert(!0, !0)), Oe !== wt[Ke] && (gl--, Ke--);
            for (Sl(re) && (re = re(A)), re = Xp(re, "start", A), Ot = Wp(re, S, pe, J, lt(), Me, B, A, Dt, ot, mt, ue, U, A._startClamp && "_startClamp") || (T ? -.001 : 0), Sl(kt) && (kt = kt(A)), dn(kt) && !kt.indexOf("+=") && (~kt.indexOf(" ") ? kt = (dn(re) ? re.split(" ")[0] : "") + kt : (le = Xf(kt.substr(2), pe), kt = dn(re) ? re : (U ? ut.utils.mapRange(0, U.duration(), U.scrollTrigger.start, U.scrollTrigger.end, Ot) : Ot) + le, tn = S)), kt = Xp(kt, "end", A), oe = Math.max(Ot, Wp(kt || (tn ? "100% 0" : ue), tn, pe, J, lt() + le, de, Mt, A, Dt, ot, mt, ue, U, A._endClamp && "_endClamp")) || -.001, le = 0, Ke = gl; Ke--;) Oe = wt[Ke] || {}, en = Oe.pin, en && Oe.start - Oe._pinPush <= Ot && !U && Oe.end > 0 && (He = Oe.end - (A._startClamp ? Math.max(0, Oe.start) : Oe.start), (en === S && Oe.start - Oe._pinPush < Ot || en === il) && isNaN(re) && (le += He * (1 - Oe.progress)), en === T && (Jt += He));
            if (Ot += le, oe += le, A._startClamp && (A._startClamp += le), A._endClamp && !Cl && (A._endClamp = oe || -.001, oe = Math.min(oe, di($, J))), Zt = oe - Ot || (Ot -= .01) && .001, me && (it = ut.utils.clamp(0, 1, ut.utils.normalize(Ot, oe, ml))), A._pinPush = Jt, Me && le && (He = {}, He[J.a] = "+=" + le, il && (He[J.p] = "-=" + lt()), ut.set([Me, de], He)), T && !(y0 && A.end >= di($, J))) He = Hn(T), Gi = J === We, Wn = lt(), Ce = parseFloat(he(J.a)) + Jt, !ue && oe > 1 && (al = (_t ? te.scrollingElement || gn : $).style, al = {
              style: al,
              value: al["overflow" + J.a.toUpperCase()]
            }, _t && Hn(Wt)["overflow" + J.a.toUpperCase()] !== "scroll" && (al.style["overflow" + J.a.toUpperCase()] = "scroll")), Id(T, Ee, He), Ul = Uf(T), Je = Bi(T, !0), ln = mt && Ma($, Gi ? Dl : We)(), x ? (xe = [x + J.os2, Zt + Jt + Fe], xe.t = Ee, Ke = x === Ve ? eo(T, J) + Zt + Jt : 0, Ke && (xe.push(J.d, Ke + Fe), Ee.style.flexBasis !== "auto" && (Ee.style.flexBasis = Ke + Fe)), Er(xe), il && wt.forEach(function(In) {
              In.pin === il && In.vars.pinSpacing !== !1 && (In._subPinOffset = !0)
            }), mt && lt(ml)) : (Ke = eo(T, J), Ke && Ee.style.flexBasis !== "auto" && (Ee.style.flexBasis = Ke + Fe)), mt && (Ye = {
              top: Je.top + (Gi ? Wn - Ot : ln) + Fe,
              left: Je.left + (Gi ? ln : Wn - Ot) + Fe,
              boxSizing: "border-box",
              position: "fixed"
            }, Ye[hu] = Ye["max" + Mr] = Math.ceil(Je.width) + Fe, Ye[du] = Ye["max" + J0] = Math.ceil(Je.height) + Fe, Ye[Un] = Ye[Un + Xs] = Ye[Un + Ls] = Ye[Un + Gs] = Ye[Un + qs] = "0", Ye[Ve] = He[Ve], Ye[Ve + Xs] = He[Ve + Xs], Ye[Ve + Ls] = He[Ve + Ls], Ye[Ve + Gs] = He[Ve + Gs], Ye[Ve + qs] = He[Ve + qs], Wl = aE(wl, Ye, X), Cl && lt(0)), s ? (Be = s._initted, Jd(1), s.render(s.duration(), !0, !0), Pl = he(J.a) - Ce + Zt + Jt, $l = Math.abs(Zt - Pl) > 1, mt && $l && Wl.splice(Wl.length - 2, 2), s.render(0, !0, !0), Be || s.invalidate(!0), s.parent || s.totalTime(s.totalTime()), Jd(0)) : Pl = Zt, al && (al.value ? al.style["overflow" + J.a.toUpperCase()] = al.value : al.style.removeProperty("overflow-" + J.a));
            else if (S && lt() && !U)
              for (Je = S.parentNode; Je && Je !== Wt;) Je._pinOffset && (Ot -= Je._pinOffset, oe -= Je._pinOffset), Je = Je.parentNode;
            je && je.forEach(function(In) {
              return In.revert(!1, !0)
            }), A.start = Ot, A.end = oe, nt = ct = Cl ? ml : lt(), !U && !Cl && (nt < ml && lt(ml), A.scroll.rec = 0), A.revert(!1, !0), K = pl(), Bl && (O = -1, Bl.restart(!0)), vl = 0, s && dt && (s._initted || yi) && s.progress() !== yi && s.progress(yi || 0, !0).render(s.time(), !0, !0), (me || it !== A.progress || U || b || s && !s._initted) && (s && !dt && (s._initted || it || s.vars.immediateRender !== !1) && s.totalProgress(U && Ot < -.001 && !it ? ut.utils.normalize(Ot, oe, 0) : it, !0), A.progress = me || (nt - Ot) / Zt === it ? 0 : it), T && x && (Ee._pinOffset = Math.round(A.progress * Pl)), gt && gt.invalidate(), isNaN(Vi) || (Vi -= ut.getProperty(B, J.p), yu -= ut.getProperty(Mt, J.p), Hf(B, J, Vi), Hf(Me, J, Vi - (Et || 0)), Hf(Mt, J, yu), Hf(de, J, yu - (Et || 0))), me && !Cl && A.update(), _ && !Cl && !Rl && (Rl = !0, _(A), Rl = !1)
          }
        }, A.getVelocity = function() {
          return (lt() - ct) / (pl() - As) * 1e3 || 0
        }, A.endAnimation = function() {
          xs(A.callbackAnimation), s && (gt ? gt.progress(1) : s.paused() ? dt || xs(s, A.direction < 0, 1) : xs(s, s.reversed()))
        }, A.labelToScroll = function(P) {
          return s && s.labels && (Ot || A.refresh() || Ot) + s.labels[P] / s.duration() * Zt || 0
        }, A.getTrailing = function(P) {
          var bt = wt.indexOf(A),
            ht = A.direction > 0 ? wt.slice(0, bt).reverse() : wt.slice(bt + 1);
          return (dn(P) ? ht.filter(function(Et) {
            return Et.vars.preventOverlaps === P
          }) : ht).filter(function(Et) {
            return A.direction > 0 ? Et.end <= Ot : Et.start >= oe
          })
        }, A.update = function(P, bt, ht) {
          if (!(U && !ht && !P)) {
            var Et = Cl === !0 ? ml : A.scroll(),
              pe = P ? 0 : (Et - Ot) / Zt,
              Dt = pe < 0 ? 0 : pe > 1 ? 1 : pe || 0,
              ue = A.progress,
              me, le, Jt, kt, tn, re, il, gl;
            if (bt && (ct = nt, nt = U ? lt() : Et, L && (vi = Fn, Fn = s && !dt ? s.totalProgress() : Dt)), N && T && !vl && !Nf && jn && (!Dt && Ot < Et + (Et - ct) / (pl() - As) * N ? Dt = 1e-4 : Dt === 1 && oe > Et + (Et - ct) / (pl() - As) * N && (Dt = .9999)), Dt !== ue && A.enabled) {
              if (me = A.isActive = !!Dt && Dt < 1, le = !!ue && ue < 1, re = me !== le, tn = re || !!Dt != !!ue, A.direction = Dt > ue ? 1 : -1, A.progress = Dt, tn && !vl && (Jt = Dt && !ue ? 0 : Dt === 1 ? 1 : ue === 1 ? 2 : 3, dt && (kt = !re && I[Jt + 1] !== "none" && I[Jt + 1] || I[Jt], gl = s && (kt === "complete" || kt === "reset" || kt in s))), F && (re || gl) && (gl || y || !s) && (Sl(F) ? F(A) : A.getTrailing(F).forEach(function(Wn) {
                  return Wn.endAnimation()
                })), dt || (gt && !vl && !Nf ? (gt._dp._time - gt._start !== gt._time && gt.render(gt._dp._time - gt._start), gt.resetTo ? gt.resetTo("totalProgress", Dt, s._tTime / s._tDur) : (gt.vars.totalProgress = Dt, gt.invalidate().restart())) : s && s.totalProgress(Dt, !!(vl && (K || P)))), T) {
                if (P && x && (Ee.style[x + J.os2] = _i), !mt) Hl(Ms(Ce + Pl * Dt));
                else if (tn) {
                  if (il = !P && Dt > ue && oe + 1 > Et && Et + 1 >= di($, J), X)
                    if (!P && (me || il)) {
                      var Ke = Bi(T, !0),
                        He = Et - Ot;
                      Ip(T, Wt, Ke.top + (J === We ? He : 0) + Fe, Ke.left + (J === We ? 0 : He) + Fe)
                    } else Ip(T, Ee);
                  Er(me || il ? Wl : Ul), $l && Dt < 1 && me || Hl(Ce + (Dt === 1 && !il ? Pl : 0))
                }
              }
              L && !pt.tween && !vl && !Nf && Bl.restart(!0), d && (re || Q && Dt && (Dt < 1 || !kd)) && Ps(d.targets).forEach(function(Wn) {
                return Wn.classList[me || Q ? "add" : "remove"](d.className)
              }), h && !dt && !P && h(A), tn && !vl ? (dt && (gl && (kt === "complete" ? s.pause().totalProgress(1) : kt === "reset" ? s.restart(!0).pause() : kt === "restart" ? s.restart(!0) : s[kt]()), h && h(A)), (re || !kd) && (v && re && cr(A, v), k[Jt] && cr(A, k[Jt]), Q && (Dt === 1 ? A.kill(!1, 1) : k[Jt] = 0), re || (Jt = Dt === 1 ? 1 : 3, k[Jt] && cr(A, k[Jt]))), Z && !me && Math.abs(A.getVelocity()) > (Cs(Z) ? Z : 2500) && (xs(A.callbackAnimation), gt ? gt.progress(1) : xs(s, kt === "reverse" ? 1 : !Dt, 1))) : dt && h && !vl && h(A)
            }
            if (Jn) {
              var Je = U ? Et / U.duration() * (U._caScrollDist || 0) : Et;
              Da(Je + (B._isFlipped ? 1 : 0)), Jn(Je)
            }
            Si && Si(-Et / U.duration() * (U._caScrollDist || 0))
          }
        }, A.enable = function(P, bt) {
          A.enabled || (A.enabled = !0, ll($, "resize", Ds), _t || ll($, "scroll", or), Bt && ll(o, "refreshInit", Bt), P !== !1 && (A.progress = it = 0, nt = ct = O = lt()), bt !== !1 && A.refresh())
        }, A.getTween = function(P) {
          return P && pt ? pt.tween : gt
        }, A.setPositions = function(P, bt, ht, Et) {
          if (U) {
            var pe = U.scrollTrigger,
              Dt = U.duration(),
              ue = pe.end - pe.start;
            P = pe.start + ue * P / Dt, bt = pe.start + ue * bt / Dt
          }
          A.refresh(!1, !1, {
            start: Gp(P, ht && !!A._startClamp),
            end: Gp(bt, ht && !!A._endClamp)
          }, Et), A.update()
        }, A.adjustPinSpacing = function(P) {
          if (xe && P) {
            var bt = xe.indexOf(J.d) + 1;
            xe[bt] = parseFloat(xe[bt]) + P + Fe, xe[1] = parseFloat(xe[1]) + P + Fe, Er(xe)
          }
        }, A.disable = function(P, bt) {
          if (P !== !1 && A.revert(!0, !0), A.enabled && (A.enabled = A.isActive = !1, bt || gt && gt.pause(), ml = 0, yt && (yt.uncache = 1), Bt && el(o, "refreshInit", Bt), Bl && (Bl.pause(), pt.tween && pt.tween.kill() && (pt.tween = 0)), !_t)) {
            for (var ht = wt.length; ht--;)
              if (wt[ht].scroller === $ && wt[ht] !== A) return;
            el($, "resize", Ds), _t || el($, "scroll", or)
          }
        }, A.kill = function(P, bt) {
          A.disable(P, bt), gt && !bt && gt.kill(), g && delete S0[g];
          var ht = wt.indexOf(A);
          ht >= 0 && wt.splice(ht, 1), ht === Ml && Vf > 0 && Ml--, ht = 0, wt.forEach(function(Et) {
            return Et.scroller === A.scroller && (ht = 1)
          }), ht || Cl || (A.scroll.rec = 0), s && (s.scrollTrigger = null, P && s.revert({
            kill: !1
          }), bt || s.kill()), Me && [Me, de, B, Mt].forEach(function(Et) {
            return Et.parentNode && Et.parentNode.removeChild(Et)
          }), Vs === A && (Vs = 0), T && (yt && (yt.uncache = 1), ht = 0, wt.forEach(function(Et) {
            return Et.pin === T && ht++
          }), ht || (yt.spacer = 0)), a.onKill && a.onKill(A)
        }, wt.push(A), A.enable(!1, !1), Ln && Ln(A), s && s.add && !Zt) {
        var Ct = A.update;
        A.update = function() {
          A.update = Ct, Ht.cache++, Ot || oe || A.refresh()
        }, ut.delayedCall(.01, A.update), Zt = .01, Ot = oe = 0
      } else A.refresh();
      T && lE()
    }, o.register = function(a) {
      return hr || (ut = a || h1(), o1() && window.document && o.enable(), hr = Ns), hr
    }, o.defaults = function(a) {
      if (a)
        for (var s in a) Rf[s] = a[s];
      return Rf
    }, o.disable = function(a, s) {
      Ns = 0, wt.forEach(function(h) {
        return h[s ? "kill" : "disable"](a)
      }), el(Ut, "wheel", or), el(te, "scroll", or), clearInterval(Af), el(te, "touchcancel", fi), el(Wt, "touchstart", fi), Cf(el, te, "pointerdown,touchstart,mousedown", Vp), Cf(el, te, "pointerup,touchend,mouseup", Qp), to.kill(), Mf(el);
      for (var f = 0; f < Ht.length; f += 3) Df(el, Ht[f], Ht[f + 1]), Df(el, Ht[f], Ht[f + 2])
    }, o.enable = function() {
      if (Ut = window, te = document, gn = te.documentElement, Wt = te.body, ut) {
        if (Ps = ut.utils.toArray, Bs = ut.utils.clamp, p0 = ut.core.context || fi, Jd = ut.core.suppressOverwrites || fi, V0 = Ut.history.scrollRestoration || "auto", T0 = Ut.pageYOffset || 0, ut.core.globals("ScrollTrigger", o), Wt) {
          Ns = 1, br = document.createElement("div"), br.style.height = "100vh", br.style.position = "absolute", b1(), F2(), we.register(ut), o.isTouch = we.isTouch, va = we.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), v0 = we.isTouch === 1, ll(Ut, "wheel", or), G0 = [Ut, te, gn, Wt], ut.matchMedia ? (o.matchMedia = function(_) {
            var y = ut.matchMedia(),
              S;
            for (S in _) y.add(S, _[S]);
            return y
          }, ut.addEventListener("matchMediaInit", function() {
            S1(), F0()
          }), ut.addEventListener("matchMediaRevert", function() {
            return y1()
          }), ut.addEventListener("matchMedia", function() {
            ru(0, 1), vu("matchMedia")
          }), ut.matchMedia().add("(orientation: portrait)", function() {
            return Wd(), Wd
          })) : console.warn("Requires GSAP 3.11.0 or later"), Wd(), ll(te, "scroll", or);
          var a = Wt.hasAttribute("style"),
            s = Wt.style,
            f = s.borderTopStyle,
            h = ut.core.Animation.prototype,
            d, g;
          for (h.revert || Object.defineProperty(h, "revert", {
              value: function() {
                return this.time(-.01, !0)
              }
            }), s.borderTopStyle = "solid", d = Bi(Wt), We.m = Math.round(d.top + We.sc()) || 0, Dl.m = Math.round(d.left + Dl.sc()) || 0, f ? s.borderTopStyle = f : s.removeProperty("border-top-style"), a || (Wt.setAttribute("style", ""), Wt.removeAttribute("style")), Af = setInterval(Jp, 250), ut.delayedCall(.5, function() {
              return Nf = 0
            }), ll(te, "touchcancel", fi), ll(Wt, "touchstart", fi), Cf(ll, te, "pointerdown,touchstart,mousedown", Vp), Cf(ll, te, "pointerup,touchend,mouseup", Qp), _0 = ut.utils.checkPrefix("transform"), Qf.push(_0), hr = pl(), to = ut.delayedCall(.2, ru).pause(), dr = [te, "visibilitychange", function() {
              var _ = Ut.innerWidth,
                y = Ut.innerHeight;
              te.hidden ? (Lp = _, qp = y) : (Lp !== _ || qp !== y) && Ds()
            }, te, "DOMContentLoaded", ru, Ut, "load", ru, Ut, "resize", Ds], Mf(ll), wt.forEach(function(_) {
              return _.enable(0, 1)
            }), g = 0; g < Ht.length; g += 3) Df(el, Ht[g], Ht[g + 1]), Df(el, Ht[g], Ht[g + 2])
        } else if (te) {
          var v = function _() {
            o.enable(), te.removeEventListener("DOMContentLoaded", _)
          };
          te.addEventListener("DOMContentLoaded", v)
        }
      }
    }, o.config = function(a) {
      "limitCallbacks" in a && (kd = !!a.limitCallbacks);
      var s = a.syncInterval;
      s && clearInterval(Af) || (Af = s) && setInterval(Jp, s), "ignoreMobileResize" in a && (v0 = o.isTouch === 1 && a.ignoreMobileResize), "autoRefreshEvents" in a && (Mf(el) || Mf(ll, a.autoRefreshEvents || "none"), s1 = (a.autoRefreshEvents + "").indexOf("resize") === -1)
    }, o.scrollerProxy = function(a, s) {
      var f = Vl(a),
        h = Ht.indexOf(f),
        d = gu(f);
      ~h && Ht.splice(h, d ? 6 : 2), s && (d ? mi.unshift(Ut, s, Wt, s, gn, s) : mi.unshift(f, s))
    }, o.clearMatchMedia = function(a) {
      wt.forEach(function(s) {
        return s._ctx && s._ctx.query === a && s._ctx.kill(!0, !0)
      })
    }, o.isInViewport = function(a, s, f) {
      var h = (dn(a) ? Vl(a) : a).getBoundingClientRect(),
        d = h[f ? hu : du] * s || 0;
      return f ? h.right - d > 0 && h.left + d < Ut.innerWidth : h.bottom - d > 0 && h.top + d < Ut.innerHeight
    }, o.positionInViewport = function(a, s, f) {
      dn(a) && (a = Vl(a));
      var h = a.getBoundingClientRect(),
        d = h[f ? hu : du],
        g = s == null ? d / 2 : s in lo ? lo[s] * d : ~s.indexOf("%") ? parseFloat(s) * d / 100 : parseFloat(s) || 0;
      return f ? (h.left + g) / Ut.innerWidth : (h.top + g) / Ut.innerHeight
    }, o.killAll = function(a) {
      if (wt.slice(0).forEach(function(f) {
          return f.vars.id !== "ScrollSmoother" && f.kill()
        }), a !== !0) {
        var s = _u.killAll || [];
        _u = {}, s.forEach(function(f) {
          return f()
        })
      }
    }, o
  })();
Yt.version = "3.15.0";
Yt.saveStyles = function(o) {
  return o ? Ps(o).forEach(function(i) {
    if (i && i.style) {
      var u = hn.indexOf(i);
      u >= 0 && hn.splice(u, 5), hn.push(i, i.style.cssText, i.getBBox && i.getAttribute("transform"), ut.core.getCache(i), p0())
    }
  }) : hn
};
Yt.revert = function(o, i) {
  return F0(!o, i)
};
Yt.create = function(o, i) {
  return new Yt(o, i)
};
Yt.refresh = function(o) {
  return o ? Ds(!0) : (hr || Yt.register()) && ru(!0)
};
Yt.update = function(o) {
  return ++Ht.cache && Li(o === !0 ? 2 : 0)
};
Yt.clearScrollMemory = T1;
Yt.maxScroll = function(o, i) {
  return di(o, i ? Dl : We)
};
Yt.getScrollFunc = function(o, i) {
  return Ma(Vl(o), i ? Dl : We)
};
Yt.getById = function(o) {
  return S0[o]
};
Yt.getAll = function() {
  return wt.filter(function(o) {
    return o.vars.id !== "ScrollSmoother"
  })
};
Yt.isScrolling = function() {
  return !!jn
};
Yt.snapDirectional = k0;
Yt.addEventListener = function(o, i) {
  var u = _u[o] || (_u[o] = []);
  ~u.indexOf(i) || u.push(i)
};
Yt.removeEventListener = function(o, i) {
  var u = _u[o],
    a = u && u.indexOf(i);
  a >= 0 && u.splice(a, 1)
};
Yt.batch = function(o, i) {
  var u = [],
    a = {},
    s = i.interval || .016,
    f = i.batchMax || 1e9,
    h = function(v, _) {
      var y = [],
        S = [],
        T = ut.delayedCall(s, function() {
          _(y, S), y = [], S = []
        }).pause();
      return function(x) {
        y.length || T.restart(!0), y.push(x.trigger), S.push(x), f <= y.length && T.progress(1)
      }
    },
    d;
  for (d in i) a[d] = d.substr(0, 2) === "on" && Sl(i[d]) && d !== "onRefreshInit" ? h(d, i[d]) : i[d];
  return Sl(f) && (f = f(), ll(Yt, "refresh", function() {
    return f = i.batchMax()
  })), Ps(o).forEach(function(g) {
    var v = {};
    for (d in a) v[d] = a[d];
    v.trigger = g, u.push(Yt.create(v))
  }), u
};
var $p = function(i, u, a, s) {
    return u > s ? i(s) : u < 0 && i(0), a > s ? (s - u) / (a - u) : a < 0 ? u / (u - a) : 1
  },
  Pd = function o(i, u) {
    u === !0 ? i.style.removeProperty("touch-action") : i.style.touchAction = u === !0 ? "auto" : u ? "pan-" + u + (we.isTouch ? " pinch-zoom" : "") : "none", i === gn && o(Wt, u)
  },
  Yf = {
    auto: 1,
    scroll: 1
  },
  rE = function(i) {
    var u = i.event,
      a = i.target,
      s = i.axis,
      f = (u.changedTouches ? u.changedTouches[0] : u).target,
      h = f._gsap || ut.core.getCache(f),
      d = pl(),
      g;
    if (!h._isScrollT || d - h._isScrollT > 2e3) {
      for (; f && f !== Wt && (f.scrollHeight <= f.clientHeight && f.scrollWidth <= f.clientWidth || !(Yf[(g = Hn(f)).overflowY] || Yf[g.overflowX]));) f = f.parentNode;
      h._isScroll = f && f !== a && !gu(f) && (Yf[(g = Hn(f)).overflowY] || Yf[g.overflowX]), h._isScrollT = d
    }(h._isScroll || s === "x") && (u.stopPropagation(), u._gsapAllow = !0)
  },
  x1 = function(i, u, a, s) {
    return we.create({
      target: i,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: u,
      onWheel: s = s && rE,
      onPress: s,
      onDrag: s,
      onScroll: s,
      onEnable: function() {
        return a && ll(te, we.eventTypes[0], ey, !1, !0)
      },
      onDisable: function() {
        return el(te, we.eventTypes[0], ey, !0)
      }
    })
  },
  sE = /(input|label|select|textarea)/i,
  ty, ey = function(i) {
    var u = sE.test(i.target.tagName);
    (u || ty) && (i._gsapAllow = !0, ty = u)
  },
  cE = function(i) {
    au(i) || (i = {}), i.preventDefault = i.isNormalizer = i.allowClicks = !0, i.type || (i.type = "wheel,touch"), i.debounce = !!i.debounce, i.id = i.id || "normalizer";
    var u = i,
      a = u.normalizeScrollX,
      s = u.momentum,
      f = u.allowNestedScroll,
      h = u.onRelease,
      d, g, v = Vl(i.target) || gn,
      _ = ut.core.globals().ScrollSmoother,
      y = _ && _.get(),
      S = va && (i.content && Vl(i.content) || y && i.content !== !1 && !y.smooth() && y.content()),
      T = Ma(v, We),
      x = Ma(v, Dl),
      b = 1,
      N = (we.isTouch && Ut.visualViewport ? Ut.visualViewport.scale * Ut.visualViewport.width : Ut.outerWidth) / Ut.innerWidth,
      q = 0,
      j = Sl(s) ? function() {
        return s(d)
      } : function() {
        return s || 2.8
      },
      Q, L, X = x1(v, i.type, !0, f),
      W = function() {
        return L = !1
      },
      U = fi,
      Z = fi,
      F = function() {
        g = di(v, We), Z = Bs(va ? 1 : 0, g), a && (U = Bs(0, di(v, Dl))), Q = mu
      },
      J = function() {
        S._gsap.y = Ms(parseFloat(S._gsap.y) + T.offset) + "px", S.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(S._gsap.y) + ", 0, 1)", T.offset = T.cacheID = 0
      },
      dt = function() {
        if (L) {
          requestAnimationFrame(W);
          var tt = Ms(d.deltaY / 2),
            ot = Z(T.v - tt);
          if (S && ot !== T.v + T.offset) {
            T.offset = ot - T.v;
            var A = Ms((parseFloat(S && S._gsap.y) || 0) - T.offset);
            S.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + A + ", 0, 1)", S._gsap.y = A + "px", T.cacheID = Ht.cache, Li()
          }
          return !0
        }
        T.offset && J(), L = !0
      },
      $, xt, _t, mt, k = function() {
        F(), $.isActive() && $.vars.scrollY > g && (T() > g ? $.progress(1) && T(g) : $.resetTo("scrollY", g))
      };
    return S && ut.set(S, {
      y: "+=0"
    }), i.ignoreCheck = function(I) {
      return va && I.type === "touchmove" && dt() || b > 1.05 && I.type !== "touchstart" || d.isGesturing || I.touches && I.touches.length > 1
    }, i.onPress = function() {
      L = !1;
      var I = b;
      b = Ms((Ut.visualViewport && Ut.visualViewport.scale || 1) / N), $.pause(), I !== b && Pd(v, b > 1.01 ? !0 : a ? !1 : "x"), xt = x(), _t = T(), F(), Q = mu
    }, i.onRelease = i.onGestureStart = function(I, tt) {
      if (T.offset && J(), !tt) mt.restart(!0);
      else {
        Ht.cache++;
        var ot = j(),
          A, Bt;
        a && (A = x(), Bt = A + ot * .05 * -I.velocityX / .227, ot *= $p(x, A, Bt, di(v, Dl)), $.vars.scrollX = U(Bt)), A = T(), Bt = A + ot * .05 * -I.velocityY / .227, ot *= $p(T, A, Bt, di(v, We)), $.vars.scrollY = Z(Bt), $.invalidate().duration(ot).play(.01), (va && $.vars.scrollY >= g || A >= g - 1) && ut.to({}, {
          onUpdate: k,
          duration: ot
        })
      }
      h && h(I)
    }, i.onWheel = function() {
      $._ts && $.pause(), pl() - q > 1e3 && (Q = 0, q = pl())
    }, i.onChange = function(I, tt, ot, A, Bt) {
      if (mu !== Q && F(), tt && a && x(U(A[2] === tt ? xt + (I.startX - I.x) : x() + tt - A[1])), ot) {
        T.offset && J();
        var fe = Bt[2] === ot,
          Ze = fe ? _t + I.startY - I.y : T() + ot - Bt[1],
          O = Z(Ze);
        fe && Ze !== O && (_t += O - Ze), T(O)
      }(ot || tt) && Li()
    }, i.onEnable = function() {
      Pd(v, a ? !1 : "x"), Yt.addEventListener("refresh", k), ll(Ut, "resize", k), T.smooth && (T.target.style.scrollBehavior = "auto", T.smooth = x.smooth = !1), X.enable()
    }, i.onDisable = function() {
      Pd(v, !0), el(Ut, "resize", k), Yt.removeEventListener("refresh", k), X.kill()
    }, i.lockAxis = i.lockAxis !== !1, d = new we(i), d.iOS = va, va && !T() && T(1), va && ut.ticker.add(fi), mt = d._dc, $ = ut.to(d, {
      ease: "power4",
      paused: !0,
      inherit: !1,
      scrollX: a ? "+=0.1" : "+=0",
      scrollY: "+=0.1",
      modifiers: {
        scrollY: E1(T, T(), function() {
          return $.pause()
        })
      },
      onUpdate: Li,
      onComplete: mt.vars.onComplete
    }), d
  };
Yt.sort = function(o) {
  if (Sl(o)) return wt.sort(o);
  var i = Ut.pageYOffset || 0;
  return Yt.getAll().forEach(function(u) {
    return u._sortY = u.trigger ? i + u.trigger.getBoundingClientRect().top : u.start + Ut.innerHeight
  }), wt.sort(o || function(u, a) {
    return (u.vars.refreshPriority || 0) * -1e6 + (u.vars.containerAnimation ? 1e6 : u._sortY) - ((a.vars.containerAnimation ? 1e6 : a._sortY) + (a.vars.refreshPriority || 0) * -1e6)
  })
};
Yt.observe = function(o) {
  return new we(o)
};
Yt.normalizeScroll = function(o) {
  if (typeof o > "u") return Nl;
  if (o === !0 && Nl) return Nl.enable();
  if (o === !1) {
    Nl && Nl.kill(), Nl = o;
    return
  }
  var i = o instanceof we ? o : cE(o);
  return Nl && Nl.target === i.target && Nl.kill(), gu(i.target) && (Nl = i), i
};
Yt.core = {
  _getVelocityProp: g0,
  _inputObserver: x1,
  _scrollers: Ht,
  _proxies: mi,
  bridge: {
    ss: function() {
      jn || vu("scrollStart"), jn = pl()
    },
    ref: function() {
      return vl
    }
  }
};
h1() && ut.registerPlugin(Yt);
const fE = [{
    company: "HeilmWater Studios",
    role: "Game Designer",
    period: "Jun 2024 — Aug 2024",
    image: "/assets/experience-heilmwater.png",
    color: "#f07c39",
    eyebrow: "WORLD BUILDING · SYSTEMS DESIGN",
    summary: "Designed playable systems and player-first experiences for game production.",
    points: ["Translated creative direction into mechanics, levels, and clear design documentation.", "Worked across art and engineering to iterate on moment-to-moment gameplay."],
    stack: ["Game Design", "Level Design", "Prototyping"]
  }, {
    company: "Solytics Partners",
    role: "Data Science Intern",
    period: "May 2025 — Sep 2025",
    image: "/assets/experience-solytics.png",
    color: "#60a5fa",
    eyebrow: "ENTITY INTELLIGENCE · ML INFRA",
    summary: "Built entity matching systems and production APIs for high-volume data workflows.",
    points: ["Combined PyTorch models, phonetic matching, and fuzzy signals into a robust identity pipeline.", "Shipped services with Django, FastAPI, Redis, and Jenkins for repeatable delivery."],
    stack: ["PyTorch", "FastAPI", "Redis", "Jenkins"]
  }, {
    company: "Blue Enigma",
    role: "AI & ML Engineer",
    period: "May 2026 — Present",
    image: "/assets/experience-blue-enigma.png",
    color: "#65e7ff",
    eyebrow: "AGENTIC AI · PRICING INTELLIGENCE",
    summary: "Building production AI systems for hotel operations, booking calls, pricing, and financial workflows.",
    points: ["Voice agent: worked on a WebRTC and Pipecat hotel calling flow with speech recognition and booking tool calls. Designed memory around caller intent, backend state, and what the agent had confirmed aloud.", "Tested stay changes, language switching, tool-call races, and booking recovery; tracked open questions around idempotency and retaining booking references for amendments.", "AHOS: designed PMS watchers, a mother router, and specialist suggestion bots for arrivals, rooms, housekeeping, and other hotel operations, with attention to stale state and duplicate events.", "Dynamic pricing: reworked the hybrid architecture, prepared booking and occupancy signals, trained and validated models, and deployed scheduled inference with price guardrails.", "Maintained production ML pipelines and CI/CD with Jenkins and Docker; also worked on an AI accounting intelligence service and supporting product services."],
    stack: ["Python", "WebRTC", "Pipecat", "LLMs", "MLOps", "Jenkins", "Docker"]
  }],
  oE = [{
    index: "01",
    title: "Multimodal Continual Diagnosis",
    tag: "RESEARCH · HEALTH AI",
    description: "A continual-learning diagnostic system that fuses medical image and clinical signals while resisting catastrophic forgetting.",
    accent: "#d9d9d9",
    href: "https://github.com/LazyBeaver007"
  }, {
    index: "02",
    title: "HIVEMIND",
    tag: "RAG · KNOWLEDGE GRAPHS",
    description: "A graph-grounded retrieval system that connects fragmented knowledge into traceable, context-aware answers.",
    accent: "#e9c8c8",
    href: "https://github.com/LazyBeaver007"
  }, {
    index: "03",
    title: "Federated Continual Learning",
    tag: "PRIVACY · DISTRIBUTED ML",
    description: "A decentralized learning framework for evolving data streams, designed to learn without centralizing sensitive data.",
    accent: "#cab1e6",
    href: "https://github.com/LazyBeaver007"
  }, {
    index: "04",
    title: "BlueTrack",
    tag: "MLOPS · OBSERVABILITY",
    description: "A lightweight experiment tracker for comparing runs, preserving model context, and moving strong candidates toward production.",
    accent: "#cff6f5",
    href: "https://github.com/LazyBeaver007"
  }];
_e.registerPlugin(Yt);
const hE = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["contact", "Contact"]
];

function ro({
  index: o,
  label: i,
  color: u
}) {
  return R.jsxs("div", {
    className: "scene-portal",
    style: {
      "--portal-color": u
    },
    "aria-hidden": "true",
    children: [R.jsx("span", {
      children: o
    }), R.jsx("i", {}), R.jsx("b", {
      children: i
    }), R.jsx("div", {
      className: "transition-wipe"
    })]
  })
}

function dE() {
  return R.jsxs("div", {
    className: "world-progress",
    "aria-hidden": "true",
    children: [R.jsx("span", {
      children: "SCROLL"
    }), R.jsx("div", {
      children: R.jsx("i", {})
    }), R.jsx("b", {
      children: "04"
    })]
  })
}

function mE({
  onDone: o
}) {
  const [i, u] = Sn.useState(0);
  return Sn.useEffect(() => {
    const a = performance.now(),
      s = f => {
        const h = Math.min(1, (f - a) / 1200);
        u(Math.round((1 - Math.pow(1 - h, 3)) * 100)), h < 1 ? requestAnimationFrame(s) : window.setTimeout(o, 240)
      };
    requestAnimationFrame(s)
  }, [o]), R.jsxs("div", {
    className: "loader",
    "aria-live": "polite",
    children: [R.jsxs("div", {
      className: "loader-mark",
      children: ["LB", R.jsx("span", {
        children: "•"
      }), "AI"]
    }), R.jsx("div", {
      className: "loader-line",
      children: R.jsx("i", {
        style: {
          width: `${i}%`
        }
      })
    }), R.jsxs("div", {
      className: "loader-meta",
      children: [R.jsx("span", {
        children: "INITIALIZING WORLD"
      }), R.jsx("b", {
        children: String(i).padStart(3, "0")
      })]
    })]
  })
}

function gE() {
  const o = Sn.useRef(null),
    i = Sn.useRef(null);
  return Sn.useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const u = s => {
        _e.to(o.current, {
          x: s.clientX,
          y: s.clientY,
          duration: .08
        }), _e.to(i.current, {
          x: s.clientX,
          y: s.clientY,
          duration: .35,
          ease: "power3.out"
        })
      },
      a = s => {
        const f = s.target.closest("a, button, .experience-card");
        i.current?.classList.toggle("is-active", !!f)
      };
    return window.addEventListener("mousemove", u), window.addEventListener("mouseover", a), () => {
      window.removeEventListener("mousemove", u), window.removeEventListener("mouseover", a)
    }
  }, []), R.jsxs(R.Fragment, {
    children: [R.jsx("div", {
      className: "cursor-dot",
      ref: o
    }), R.jsx("div", {
      className: "cursor-ring",
      ref: i
    })]
  })
}

function _E() {
  const [o, i] = Sn.useState("home");
  return Sn.useEffect(() => {
    const u = document.querySelectorAll("[data-section]"),
      a = new IntersectionObserver(s => {
        s.forEach(f => f.isIntersecting && i(f.target.dataset.section || "home"))
      }, {
        threshold: .45
      });
    return u.forEach(s => a.observe(s)), () => a.disconnect()
  }, []), R.jsxs("header", {
    className: "nav-shell",
    children: [R.jsxs("a", {
      href: "#home",
      className: "monogram",
      "aria-label": "Go home",
      children: ["A", R.jsx("span", {
        children: "H"
      })]
    }), R.jsx("nav", {
      "aria-label": "Primary navigation",
      children: hE.map(([u, a]) => R.jsx("a", {
        className: o === u ? "active" : "",
        href: `#${u}`,
        children: a
      }, u))
    }), R.jsxs("a", {
      href: "mailto:adityaharshit26@outlook.com",
      className: "available",
      children: [R.jsx("i", {}), "AVAILABLE FOR IDEAS"]
    })]
  })
}

function vE() {
  return R.jsxs("section", {
    id: "home",
    "data-section": "home",
    className: "scene hero",
    children: [R.jsx("img", {
      className: "scene-bg parallax-bg",
      src: "/assets/hero-bg.png",
      alt: "Mountain landscape from the original portfolio design"
    }), R.jsx("div", {
      className: "hero-wash"
    }), R.jsx("img", {
      className: "hero-accent",
      src: "/assets/hero-accent.svg",
      alt: ""
    }), R.jsxs("div", {
      className: "hero-copy",
      children: [R.jsxs("p", {
        className: "kicker reveal",
        children: ["AI & ML ENGINEER ", R.jsx("span", {
          children: "·"
        }), " PRODUCT BUILDER"]
      }), R.jsxs("h1", {
        className: "hero-title",
        "aria-label": "Hey you, you're finally awake",
        children: [R.jsx("span", {
          children: "HEY YOU,"
        }), R.jsx("span", {
          children: "YOU’RE FINALLY"
        }), R.jsx("span", {
          children: "AWAKE"
        })]
      }), R.jsxs("div", {
        className: "hero-foot reveal",
        children: [R.jsx("p", {
          children: "I build intelligent systems that escape the notebook and survive the real world."
        }), R.jsxs("a", {
          href: "#about",
          children: ["ENTER THE STORY ", R.jsx("b", {
            children: "↓"
          })]
        })]
      })]
    }), R.jsx("img", {
      className: "hero-character parallax-figure",
      src: "/assets/hero-character.png",
      alt: "Fantasy character from the original Figma artwork"
    }), R.jsxs("div", {
      className: "chapter-index",
      children: [R.jsx("span", {
        children: "CHAPTER"
      }), R.jsx("b", {
        children: "00"
      })]
    })]
  })
}

function pE() {
  const o = [
    ["2026", "AI & ML Engineer", "Building production AI systems at Blue Enigma."],
    ["2025", "Data Science", "Moved entity intelligence from experiments into services."],
    ["2024", "Game Design", "Built worlds, mechanics, and Arcanum at IIIT Ranchi."]
  ];
  return R.jsxs("section", {
    id: "about",
    "data-section": "about",
    className: "scene about",
    children: [R.jsx(ro, {
      index: "01",
      label: "ORIGIN",
      color: "#eab560"
    }), R.jsx("img", {
      className: "scene-bg",
      src: "/assets/about-bg.png",
      alt: "Dark fantasy environment from the original Figma design"
    }), R.jsx("div", {
      className: "about-vignette"
    }), R.jsx("img", {
      className: "about-dandelion",
      src: "/assets/about-dandelion.png",
      alt: "Dandelion character artwork from the original design"
    }), R.jsx("img", {
      className: "about-zoltan",
      src: "/assets/about-zoltan.png",
      alt: "Zoltan character artwork from the original design"
    }), R.jsxs("div", {
      className: "boxed-title",
      "aria-label": "About me",
      children: [R.jsx("span", {
        children: "ABOUT"
      }), R.jsx("span", {
        children: "ME"
      })]
    }), R.jsxs("div", {
      className: "about-content",
      children: [R.jsx("p", {
        className: "section-kicker",
        children: "THE PLAYER BEHIND THE SYSTEMS"
      }), R.jsxs("h2", {
        children: ["Hello, I’m Aditya.", R.jsx("br", {}), R.jsx("em", {
          children: "You can call me LazyBeaver."
        })]
      }), R.jsx("p", {
        className: "about-lede",
        children: "B.Tech in Computer Science with a Data Science & AI specialization from IIIT Ranchi. I work where research, product engineering, and story-driven design meet."
      }), R.jsx("div", {
        className: "timeline",
        children: o.map(([i, u, a]) => R.jsxs("article", {
          className: "timeline-row reveal-row",
          children: [R.jsx("time", {
            children: i
          }), R.jsx("i", {}), R.jsxs("div", {
            children: [R.jsx("h3", {
              children: u
            }), R.jsx("p", {
              children: a
            })]
          })]
        }, i))
      })]
    }), R.jsxs("div", {
      className: "chapter-index",
      children: [R.jsx("span", {
        children: "CHAPTER"
      }), R.jsx("b", {
        children: "01"
      })]
    })]
  })
}

function yE({
  item: o,
  close: i
}) {
  return Sn.useEffect(() => {
    const u = a => a.key === "Escape" && i();
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u)
  }, [i]), R.jsx("div", {
    className: "modal-backdrop",
    onMouseDown: u => u.target === u.currentTarget && i(),
    children: R.jsxs("article", {
      className: "experience-modal",
      style: {
        "--card-accent": o.color
      },
      children: [R.jsx("button", {
        className: "modal-close",
        onClick: i,
        "aria-label": "Close experience details",
        children: "×"
      }), R.jsx("div", {
        className: "modal-image",
        children: R.jsx("img", {
          src: o.image,
          alt: `${o.company} card artwork`
        })
      }), R.jsxs("div", {
        className: "modal-copy",
        children: [R.jsx("p", {
          className: "section-kicker",
          children: o.eyebrow
        }), R.jsx("h2", {
          children: o.company
        }), R.jsxs("div", {
          className: "modal-role",
          children: [R.jsx("span", {
            children: o.role
          }), R.jsx("time", {
            children: o.period
          })]
        }), R.jsx("p", {
          className: "modal-summary",
          children: o.summary
        }), R.jsx("ul", {
          children: o.points.map(u => R.jsx("li", {
            children: u
          }, u))
        }), R.jsx("div", {
          className: "chip-row",
          children: o.stack.map(u => R.jsx("span", {
            children: u
          }, u))
        })]
      })]
    })
  })
}

function SE() {
  const [o, i] = Sn.useState(null);
  return R.jsxs("section", {
    id: "experience",
    "data-section": "experience",
    className: "scene experience",
    children: [R.jsx(ro, {
      index: "02",
      label: "FIELD NOTES",
      color: "#ff3131"
    }), R.jsx("img", {
      className: "experience-ornament top",
      src: "/assets/experience-ornament-top.png",
      alt: ""
    }), R.jsx("img", {
      className: "experience-ornament left",
      src: "/assets/experience-ornament-left.png",
      alt: ""
    }), R.jsx("img", {
      className: "experience-dragon",
      src: "/assets/experience-dragon.png",
      alt: "Dragon artwork from the original design"
    }), R.jsxs("div", {
      className: "experience-heading",
      children: [R.jsx("p", {
        className: "section-kicker",
        children: "SELECT A MEMORY"
      }), R.jsx("h2", {
        children: "EXPERIENCE"
      })]
    }), R.jsx("div", {
      className: "experience-grid",
      children: fE.map((u, a) => R.jsxs("button", {
        className: "experience-card",
        onClick: () => i(u),
        onPointerMove: s => {
          const f = s.currentTarget.getBoundingClientRect();
          s.currentTarget.style.setProperty("--mx", `${s.clientX-f.left}px`), s.currentTarget.style.setProperty("--my", `${s.clientY-f.top}px`)
        },
        style: {
          "--card-accent": u.color,
          "--card-i": a
        },
        children: [R.jsx("img", {
          src: u.image,
          alt: `${u.company} original card artwork`
        }), R.jsxs("span", {
          className: "card-number",
          children: ["0", a + 1]
        }), R.jsxs("span", {
          className: "card-meta",
          children: [R.jsx("small", {
            children: u.role
          }), R.jsx("strong", {
            children: u.company
          }), R.jsx("em", {
            children: "OPEN CASE ↗"
          })]
        })]
      }, u.company))
    }), R.jsx("p", {
      className: "experience-hint",
      children: "Tap a card to inspect the work"
    }), R.jsxs("div", {
      className: "chapter-index",
      children: [R.jsx("span", {
        children: "CHAPTER"
      }), R.jsx("b", {
        children: "02"
      })]
    }), o && R.jsx(yE, {
      item: o,
      close: () => i(null)
    })]
  })
}

function TE() {
  return R.jsxs("section", {
    id: "projects",
    "data-section": "projects",
    className: "scene projects",
    children: [R.jsx(ro, {
      index: "03",
      label: "BUILDS",
      color: "#66d919"
    }), R.jsx("img", {
      className: "scene-bg",
      src: "/assets/projects-bg.png",
      alt: "Post-apocalyptic landscape from the original design"
    }), R.jsx("div", {
      className: "projects-wash"
    }), R.jsxs("div", {
      className: "projects-heading",
      children: [R.jsx("p", {
        className: "section-kicker",
        children: "SELECTED BUILDS"
      }), R.jsx("h2", {
        children: "PROJECTS"
      })]
    }), R.jsx("div", {
      className: "projects-grid",
      children: oE.map((o, i) => R.jsxs("a", {
        href: o.href,
        target: "_blank",
        rel: "noreferrer",
        className: "project-card",
        style: {
          "--project-accent": o.accent,
          "--project-i": i
        },
        children: [R.jsxs("div", {
          className: "project-top",
          children: [R.jsx("span", {
            children: o.index
          }), R.jsx("b", {
            children: "↗"
          })]
        }), R.jsxs("div", {
          children: [R.jsx("small", {
            children: o.tag
          }), R.jsx("h3", {
            children: o.title
          }), R.jsx("p", {
            children: o.description
          })]
        }), R.jsx("span", {
          className: "project-action",
          children: "VIEW REPOSITORY"
        })]
      }, o.title))
    }), R.jsx("img", {
      className: "projects-armor",
      src: "/assets/projects-armor.png",
      alt: "Power armor artwork from the original Figma design"
    }), R.jsxs("div", {
      className: "chapter-index",
      children: [R.jsx("span", {
        children: "CHAPTER"
      }), R.jsx("b", {
        children: "03"
      })]
    })]
  })
}

function bE() {
  const o = [{
    label: "LinkedIn",
    note: "PROFESSIONAL LOG",
    icon: "/assets/contact-linkedin.png",
    href: "https://www.linkedin.com/in/aditya-harshit-a62023248/"
  }, {
    label: "GitHub",
    note: "BUILD ARCHIVE",
    icon: "/assets/contact-github.png",
    href: "https://github.com/LazyBeaver007"
  }, {
    label: "Outlook",
    note: "DIRECT CHANNEL",
    icon: "/assets/contact-outlook.png",
    href: "mailto:adityaharshit26@outlook.com"
  }];
  return R.jsxs("footer", {
    id: "contact",
    "data-section": "contact",
    className: "scene contact",
    children: [R.jsx(ro, {
      index: "04",
      label: "TRANSMISSION",
      color: "#ff00b7"
    }), R.jsx("div", {
      className: "contact-art art-one",
      children: R.jsx("img", {
        src: "/assets/contact-scene-1.png",
        alt: "Sci-fi scene from the original Figma design"
      })
    }), R.jsx("div", {
      className: "contact-art art-two",
      children: R.jsx("img", {
        src: "/assets/contact-scene-2.png",
        alt: "Sci-fi city scene from the original Figma design"
      })
    }), R.jsxs("div", {
      className: "contact-copy",
      children: [R.jsx("p", {
        className: "section-kicker",
        children: "OPEN A CHANNEL"
      }), R.jsxs("h2", {
        children: ["LET’S BUILD", R.jsx("br", {}), R.jsx("em", {
          children: "SOMETHING"
        }), R.jsx("br", {}), "UNFORGETTABLE."]
      }), R.jsx("p", {
        children: "Have a hard AI problem, a strange product idea, or a world worth building?"
      }), R.jsxs("a", {
        className: "email-link",
        href: "mailto:adityaharshit26@outlook.com",
        children: ["adityaharshit26@outlook.com ", R.jsx("b", {
          children: "↗"
        })]
      })]
    }), R.jsx("div", {
      className: "contact-links",
      children: o.map(i => R.jsxs("a", {
        href: i.href,
        target: i.href.startsWith("mailto") ? void 0 : "_blank",
        rel: "noreferrer",
        children: [R.jsx("img", {
          src: i.icon,
          alt: `${i.label} icon from the original design`
        }), R.jsxs("span", {
          children: [R.jsx("small", {
            children: i.note
          }), R.jsx("strong", {
            children: i.label
          })]
        }), R.jsx("b", {
          children: "↗"
        })]
      }, i.label))
    }), R.jsxs("div", {
      className: "contact-footer",
      children: [R.jsx("span", {
        children: "© 2026 ADITYA HARSHIT"
      }), R.jsx("span", {
        children: "DESIGNED IN FIGMA · BUILT WITH INTENT"
      }), R.jsx("a", {
        href: "#home",
        children: "BACK TO TOP ↑"
      })]
    }), R.jsxs("div", {
      className: "chapter-index",
      children: [R.jsx("span", {
        children: "CHAPTER"
      }), R.jsx("b", {
        children: "04"
      })]
    })]
  })
}

function EE() {
  const [o, i] = Sn.useState(!1), u = Sn.useRef(null);
  return Sn.useEffect(() => {
    if (!o) return;
    const a = new Ob({
      duration: 1.15,
      smoothWheel: !0
    });
    a.on("scroll", Yt.update);
    const s = d => a.raf(d * 1e3),
      f = d => {
        const v = d.target.closest('a[href^="#"]')?.getAttribute("href");
        if (!v || v === "#") return;
        const _ = document.querySelector(v);
        _ && (d.preventDefault(), history.replaceState(null, "", v), a.scrollTo(_, {
          duration: 1.2
        }))
      };
    _e.ticker.add(s), _e.ticker.lagSmoothing(0), document.addEventListener("click", f);
    const h = _e.context(() => {
      _e.from(".hero-title span", {
        yPercent: 110,
        opacity: 0,
        stagger: .12,
        duration: 1.25,
        ease: "power4.out",
        delay: .1
      }), _e.from(".hero-character", {
        xPercent: 16,
        opacity: 0,
        duration: 1.6,
        ease: "power3.out"
      }), _e.from(".hero .reveal", {
        y: 24,
        opacity: 0,
        stagger: .15,
        delay: .65,
        duration: .9
      }), _e.utils.toArray(".scene").forEach(d => {
        const g = d.querySelector(".parallax-bg, .scene-bg");
        g && _e.to(g, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: d,
            start: "top bottom",
            end: "bottom top",
            scrub: !0
          }
        })
      }), _e.to(".world-progress i", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: .15
        }
      }), _e.utils.toArray(".transition-wipe").forEach(d => {
        const g = d.closest(".scene");
        _e.fromTo(d, {
          xPercent: -115
        }, {
          xPercent: 115,
          duration: 1.35,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: g,
            start: "top 92%",
            toggleActions: "play none none reverse"
          }
        })
      }), _e.utils.toArray(".scene-portal").forEach(d => {
        _e.from(d.querySelectorAll("span, i, b"), {
          y: 22,
          opacity: 0,
          stagger: .08,
          duration: .7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: d,
            start: "top 88%"
          }
        })
      }), _e.utils.toArray(".boxed-title, .about-content, .experience-heading, .projects-heading, .contact-copy").forEach(d => {
        _e.from(d, {
          y: 70,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: d,
            start: "top 82%",
            toggleActions: "play none none reverse"
          }
        })
      }), _e.from(".timeline-row", {
        x: 60,
        opacity: 0,
        stagger: .15,
        duration: .8,
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 75%"
        }
      }), _e.from(".experience-card", {
        y: 140,
        rotate: 4,
        opacity: 0,
        stagger: .15,
        duration: 1.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".experience-grid",
          start: "top 80%"
        }
      }), _e.from(".project-card", {
        y: 120,
        opacity: 0,
        stagger: .12,
        duration: 1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 82%"
        }
      }), _e.from(".contact-links a", {
        x: 100,
        opacity: 0,
        stagger: .12,
        duration: .9,
        scrollTrigger: {
          trigger: ".contact-links",
          start: "top 78%"
        }
      })
    }, u);
    return () => {
      h.revert(), _e.ticker.remove(s), document.removeEventListener("click", f), a.destroy()
    }
  }, [o]), R.jsxs("div", {
    ref: u,
    children: [!o && R.jsx(mE, {
      onDone: () => i(!0)
    }), o && R.jsxs(R.Fragment, {
      children: [R.jsx(gE, {}), R.jsx(_E, {}), R.jsx(dE, {}), R.jsxs("main", {
        children: [R.jsx(vE, {}), R.jsx(pE, {}), R.jsx(SE, {}), R.jsx(TE, {})]
      }), R.jsx(bE, {}), R.jsx("div", {
        className: "grain",
        "aria-hidden": "true"
      })]
    })]
  })
}
_b.createRoot(document.getElementById("root")).render(R.jsx(Sn.StrictMode, {
  children: R.jsx(EE, {})
}));
