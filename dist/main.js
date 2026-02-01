/*! For license information please see main.js.LICENSE.txt */
(() => {
  var e = {
      9669: (e, t, n) => {
        e.exports = n(1609);
      },
      5448: (e, t, n) => {
        "use strict";
        var r = n(4867),
          a = n(6026),
          s = n(4372),
          i = n(5327),
          o = n(4097),
          u = n(4109),
          d = n(7985),
          l = n(5061);
        e.exports = function (e) {
          return new Promise(function (t, n) {
            var c = e.data,
              _ = e.headers;
            r.isFormData(c) && delete _["Content-Type"];
            var m = new XMLHttpRequest();
            if (e.auth) {
              var h = e.auth.username || "",
                f = e.auth.password
                  ? unescape(encodeURIComponent(e.auth.password))
                  : "";
              _.Authorization = "Basic " + btoa(h + ":" + f);
            }
            var p = o(e.baseURL, e.url);
            if (
              (m.open(
                e.method.toUpperCase(),
                i(p, e.params, e.paramsSerializer),
                !0,
              ),
              (m.timeout = e.timeout),
              (m.onreadystatechange = function () {
                if (
                  m &&
                  4 === m.readyState &&
                  (0 !== m.status ||
                    (m.responseURL && 0 === m.responseURL.indexOf("file:")))
                ) {
                  var r =
                      "getAllResponseHeaders" in m
                        ? u(m.getAllResponseHeaders())
                        : null,
                    s = {
                      data:
                        e.responseType && "text" !== e.responseType
                          ? m.response
                          : m.responseText,
                      status: m.status,
                      statusText: m.statusText,
                      headers: r,
                      config: e,
                      request: m,
                    };
                  (a(t, n, s), (m = null));
                }
              }),
              (m.onabort = function () {
                m &&
                  (n(l("Request aborted", e, "ECONNABORTED", m)), (m = null));
              }),
              (m.onerror = function () {
                (n(l("Network Error", e, null, m)), (m = null));
              }),
              (m.ontimeout = function () {
                var t = "timeout of " + e.timeout + "ms exceeded";
                (e.timeoutErrorMessage && (t = e.timeoutErrorMessage),
                  n(l(t, e, "ECONNABORTED", m)),
                  (m = null));
              }),
              r.isStandardBrowserEnv())
            ) {
              var y =
                (e.withCredentials || d(p)) && e.xsrfCookieName
                  ? s.read(e.xsrfCookieName)
                  : void 0;
              y && (_[e.xsrfHeaderName] = y);
            }
            if (
              ("setRequestHeader" in m &&
                r.forEach(_, function (e, t) {
                  void 0 === c && "content-type" === t.toLowerCase()
                    ? delete _[t]
                    : m.setRequestHeader(t, e);
                }),
              r.isUndefined(e.withCredentials) ||
                (m.withCredentials = !!e.withCredentials),
              e.responseType)
            )
              try {
                m.responseType = e.responseType;
              } catch (t) {
                if ("json" !== e.responseType) throw t;
              }
            ("function" == typeof e.onDownloadProgress &&
              m.addEventListener("progress", e.onDownloadProgress),
              "function" == typeof e.onUploadProgress &&
                m.upload &&
                m.upload.addEventListener("progress", e.onUploadProgress),
              e.cancelToken &&
                e.cancelToken.promise.then(function (e) {
                  m && (m.abort(), n(e), (m = null));
                }),
              c || (c = null),
              m.send(c));
          });
        };
      },
      1609: (e, t, n) => {
        "use strict";
        var r = n(4867),
          a = n(1849),
          s = n(321),
          i = n(7185);
        function o(e) {
          var t = new s(e),
            n = a(s.prototype.request, t);
          return (r.extend(n, s.prototype, t), r.extend(n, t), n);
        }
        var u = o(n(5655));
        ((u.Axios = s),
          (u.create = function (e) {
            return o(i(u.defaults, e));
          }),
          (u.Cancel = n(5263)),
          (u.CancelToken = n(4972)),
          (u.isCancel = n(6502)),
          (u.all = function (e) {
            return Promise.all(e);
          }),
          (u.spread = n(8713)),
          (u.isAxiosError = n(6268)),
          (e.exports = u),
          (e.exports.default = u));
      },
      5263: (e) => {
        "use strict";
        function t(e) {
          this.message = e;
        }
        ((t.prototype.toString = function () {
          return "Cancel" + (this.message ? ": " + this.message : "");
        }),
          (t.prototype.__CANCEL__ = !0),
          (e.exports = t));
      },
      4972: (e, t, n) => {
        "use strict";
        var r = n(5263);
        function a(e) {
          if ("function" != typeof e)
            throw new TypeError("executor must be a function.");
          var t;
          this.promise = new Promise(function (e) {
            t = e;
          });
          var n = this;
          e(function (e) {
            n.reason || ((n.reason = new r(e)), t(n.reason));
          });
        }
        ((a.prototype.throwIfRequested = function () {
          if (this.reason) throw this.reason;
        }),
          (a.source = function () {
            var e;
            return {
              token: new a(function (t) {
                e = t;
              }),
              cancel: e,
            };
          }),
          (e.exports = a));
      },
      6502: (e) => {
        "use strict";
        e.exports = function (e) {
          return !(!e || !e.__CANCEL__);
        };
      },
      321: (e, t, n) => {
        "use strict";
        var r = n(4867),
          a = n(5327),
          s = n(782),
          i = n(3572),
          o = n(7185);
        function u(e) {
          ((this.defaults = e),
            (this.interceptors = { request: new s(), response: new s() }));
        }
        ((u.prototype.request = function (e) {
          ("string" == typeof e
            ? ((e = arguments[1] || {}).url = arguments[0])
            : (e = e || {}),
            (e = o(this.defaults, e)).method
              ? (e.method = e.method.toLowerCase())
              : this.defaults.method
                ? (e.method = this.defaults.method.toLowerCase())
                : (e.method = "get"));
          var t = [i, void 0],
            n = Promise.resolve(e);
          for (
            this.interceptors.request.forEach(function (e) {
              t.unshift(e.fulfilled, e.rejected);
            }),
              this.interceptors.response.forEach(function (e) {
                t.push(e.fulfilled, e.rejected);
              });
            t.length;
          )
            n = n.then(t.shift(), t.shift());
          return n;
        }),
          (u.prototype.getUri = function (e) {
            return (
              (e = o(this.defaults, e)),
              a(e.url, e.params, e.paramsSerializer).replace(/^\?/, "")
            );
          }),
          r.forEach(["delete", "get", "head", "options"], function (e) {
            u.prototype[e] = function (t, n) {
              return this.request(
                o(n || {}, { method: e, url: t, data: (n || {}).data }),
              );
            };
          }),
          r.forEach(["post", "put", "patch"], function (e) {
            u.prototype[e] = function (t, n, r) {
              return this.request(o(r || {}, { method: e, url: t, data: n }));
            };
          }),
          (e.exports = u));
      },
      782: (e, t, n) => {
        "use strict";
        var r = n(4867);
        function a() {
          this.handlers = [];
        }
        ((a.prototype.use = function (e, t) {
          return (
            this.handlers.push({ fulfilled: e, rejected: t }),
            this.handlers.length - 1
          );
        }),
          (a.prototype.eject = function (e) {
            this.handlers[e] && (this.handlers[e] = null);
          }),
          (a.prototype.forEach = function (e) {
            r.forEach(this.handlers, function (t) {
              null !== t && e(t);
            });
          }),
          (e.exports = a));
      },
      4097: (e, t, n) => {
        "use strict";
        var r = n(1793),
          a = n(7303);
        e.exports = function (e, t) {
          return e && !r(t) ? a(e, t) : t;
        };
      },
      5061: (e, t, n) => {
        "use strict";
        var r = n(481);
        e.exports = function (e, t, n, a, s) {
          var i = new Error(e);
          return r(i, t, n, a, s);
        };
      },
      3572: (e, t, n) => {
        "use strict";
        var r = n(4867),
          a = n(8527),
          s = n(6502),
          i = n(5655);
        function o(e) {
          e.cancelToken && e.cancelToken.throwIfRequested();
        }
        e.exports = function (e) {
          return (
            o(e),
            (e.headers = e.headers || {}),
            (e.data = a(e.data, e.headers, e.transformRequest)),
            (e.headers = r.merge(
              e.headers.common || {},
              e.headers[e.method] || {},
              e.headers,
            )),
            r.forEach(
              ["delete", "get", "head", "post", "put", "patch", "common"],
              function (t) {
                delete e.headers[t];
              },
            ),
            (e.adapter || i.adapter)(e).then(
              function (t) {
                return (
                  o(e),
                  (t.data = a(t.data, t.headers, e.transformResponse)),
                  t
                );
              },
              function (t) {
                return (
                  s(t) ||
                    (o(e),
                    t &&
                      t.response &&
                      (t.response.data = a(
                        t.response.data,
                        t.response.headers,
                        e.transformResponse,
                      ))),
                  Promise.reject(t)
                );
              },
            )
          );
        };
      },
      481: (e) => {
        "use strict";
        e.exports = function (e, t, n, r, a) {
          return (
            (e.config = t),
            n && (e.code = n),
            (e.request = r),
            (e.response = a),
            (e.isAxiosError = !0),
            (e.toJSON = function () {
              return {
                message: this.message,
                name: this.name,
                description: this.description,
                number: this.number,
                fileName: this.fileName,
                lineNumber: this.lineNumber,
                columnNumber: this.columnNumber,
                stack: this.stack,
                config: this.config,
                code: this.code,
              };
            }),
            e
          );
        };
      },
      7185: (e, t, n) => {
        "use strict";
        var r = n(4867);
        e.exports = function (e, t) {
          t = t || {};
          var n = {},
            a = ["url", "method", "data"],
            s = ["headers", "auth", "proxy", "params"],
            i = [
              "baseURL",
              "transformRequest",
              "transformResponse",
              "paramsSerializer",
              "timeout",
              "timeoutMessage",
              "withCredentials",
              "adapter",
              "responseType",
              "xsrfCookieName",
              "xsrfHeaderName",
              "onUploadProgress",
              "onDownloadProgress",
              "decompress",
              "maxContentLength",
              "maxBodyLength",
              "maxRedirects",
              "transport",
              "httpAgent",
              "httpsAgent",
              "cancelToken",
              "socketPath",
              "responseEncoding",
            ],
            o = ["validateStatus"];
          function u(e, t) {
            return r.isPlainObject(e) && r.isPlainObject(t)
              ? r.merge(e, t)
              : r.isPlainObject(t)
                ? r.merge({}, t)
                : r.isArray(t)
                  ? t.slice()
                  : t;
          }
          function d(a) {
            r.isUndefined(t[a])
              ? r.isUndefined(e[a]) || (n[a] = u(void 0, e[a]))
              : (n[a] = u(e[a], t[a]));
          }
          (r.forEach(a, function (e) {
            r.isUndefined(t[e]) || (n[e] = u(void 0, t[e]));
          }),
            r.forEach(s, d),
            r.forEach(i, function (a) {
              r.isUndefined(t[a])
                ? r.isUndefined(e[a]) || (n[a] = u(void 0, e[a]))
                : (n[a] = u(void 0, t[a]));
            }),
            r.forEach(o, function (r) {
              r in t
                ? (n[r] = u(e[r], t[r]))
                : r in e && (n[r] = u(void 0, e[r]));
            }));
          var l = a.concat(s).concat(i).concat(o),
            c = Object.keys(e)
              .concat(Object.keys(t))
              .filter(function (e) {
                return -1 === l.indexOf(e);
              });
          return (r.forEach(c, d), n);
        };
      },
      6026: (e, t, n) => {
        "use strict";
        var r = n(5061);
        e.exports = function (e, t, n) {
          var a = n.config.validateStatus;
          n.status && a && !a(n.status)
            ? t(
                r(
                  "Request failed with status code " + n.status,
                  n.config,
                  null,
                  n.request,
                  n,
                ),
              )
            : e(n);
        };
      },
      8527: (e, t, n) => {
        "use strict";
        var r = n(4867);
        e.exports = function (e, t, n) {
          return (
            r.forEach(n, function (n) {
              e = n(e, t);
            }),
            e
          );
        };
      },
      5655: (e, t, n) => {
        "use strict";
        var r = n(4867),
          a = n(6016),
          s = { "Content-Type": "application/x-www-form-urlencoded" };
        function i(e, t) {
          !r.isUndefined(e) &&
            r.isUndefined(e["Content-Type"]) &&
            (e["Content-Type"] = t);
        }
        var o,
          u = {
            adapter:
              (("undefined" != typeof XMLHttpRequest ||
                ("undefined" != typeof process &&
                  "[object process]" ===
                    Object.prototype.toString.call(process))) &&
                (o = n(5448)),
              o),
            transformRequest: [
              function (e, t) {
                return (
                  a(t, "Accept"),
                  a(t, "Content-Type"),
                  r.isFormData(e) ||
                  r.isArrayBuffer(e) ||
                  r.isBuffer(e) ||
                  r.isStream(e) ||
                  r.isFile(e) ||
                  r.isBlob(e)
                    ? e
                    : r.isArrayBufferView(e)
                      ? e.buffer
                      : r.isURLSearchParams(e)
                        ? (i(
                            t,
                            "application/x-www-form-urlencoded;charset=utf-8",
                          ),
                          e.toString())
                        : r.isObject(e)
                          ? (i(t, "application/json;charset=utf-8"),
                            JSON.stringify(e))
                          : e
                );
              },
            ],
            transformResponse: [
              function (e) {
                if ("string" == typeof e)
                  try {
                    e = JSON.parse(e);
                  } catch (e) {}
                return e;
              },
            ],
            timeout: 0,
            xsrfCookieName: "XSRF-TOKEN",
            xsrfHeaderName: "X-XSRF-TOKEN",
            maxContentLength: -1,
            maxBodyLength: -1,
            validateStatus: function (e) {
              return e >= 200 && e < 300;
            },
            headers: {
              common: { Accept: "application/json, text/plain, */*" },
            },
          };
        (r.forEach(["delete", "get", "head"], function (e) {
          u.headers[e] = {};
        }),
          r.forEach(["post", "put", "patch"], function (e) {
            u.headers[e] = r.merge(s);
          }),
          (e.exports = u));
      },
      1849: (e) => {
        "use strict";
        e.exports = function (e, t) {
          return function () {
            for (var n = new Array(arguments.length), r = 0; r < n.length; r++)
              n[r] = arguments[r];
            return e.apply(t, n);
          };
        };
      },
      5327: (e, t, n) => {
        "use strict";
        var r = n(4867);
        function a(e) {
          return encodeURIComponent(e)
            .replace(/%3A/gi, ":")
            .replace(/%24/g, "$")
            .replace(/%2C/gi, ",")
            .replace(/%20/g, "+")
            .replace(/%5B/gi, "[")
            .replace(/%5D/gi, "]");
        }
        e.exports = function (e, t, n) {
          if (!t) return e;
          var s;
          if (n) s = n(t);
          else if (r.isURLSearchParams(t)) s = t.toString();
          else {
            var i = [];
            (r.forEach(t, function (e, t) {
              null != e &&
                (r.isArray(e) ? (t += "[]") : (e = [e]),
                r.forEach(e, function (e) {
                  (r.isDate(e)
                    ? (e = e.toISOString())
                    : r.isObject(e) && (e = JSON.stringify(e)),
                    i.push(a(t) + "=" + a(e)));
                }));
            }),
              (s = i.join("&")));
          }
          if (s) {
            var o = e.indexOf("#");
            (-1 !== o && (e = e.slice(0, o)),
              (e += (-1 === e.indexOf("?") ? "?" : "&") + s));
          }
          return e;
        };
      },
      7303: (e) => {
        "use strict";
        e.exports = function (e, t) {
          return t ? e.replace(/\/+$/, "") + "/" + t.replace(/^\/+/, "") : e;
        };
      },
      4372: (e, t, n) => {
        "use strict";
        var r = n(4867);
        e.exports = r.isStandardBrowserEnv()
          ? {
              write: function (e, t, n, a, s, i) {
                var o = [];
                (o.push(e + "=" + encodeURIComponent(t)),
                  r.isNumber(n) &&
                    o.push("expires=" + new Date(n).toGMTString()),
                  r.isString(a) && o.push("path=" + a),
                  r.isString(s) && o.push("domain=" + s),
                  !0 === i && o.push("secure"),
                  (document.cookie = o.join("; ")));
              },
              read: function (e) {
                var t = document.cookie.match(
                  new RegExp("(^|;\\s*)(" + e + ")=([^;]*)"),
                );
                return t ? decodeURIComponent(t[3]) : null;
              },
              remove: function (e) {
                this.write(e, "", Date.now() - 864e5);
              },
            }
          : {
              write: function () {},
              read: function () {
                return null;
              },
              remove: function () {},
            };
      },
      1793: (e) => {
        "use strict";
        e.exports = function (e) {
          return /^([a-z][a-z\d\+\-\.]*:)?\/\//i.test(e);
        };
      },
      6268: (e) => {
        "use strict";
        e.exports = function (e) {
          return "object" == typeof e && !0 === e.isAxiosError;
        };
      },
      7985: (e, t, n) => {
        "use strict";
        var r = n(4867);
        e.exports = r.isStandardBrowserEnv()
          ? (function () {
              var e,
                t = /(msie|trident)/i.test(navigator.userAgent),
                n = document.createElement("a");
              function a(e) {
                var r = e;
                return (
                  t && (n.setAttribute("href", r), (r = n.href)),
                  n.setAttribute("href", r),
                  {
                    href: n.href,
                    protocol: n.protocol ? n.protocol.replace(/:$/, "") : "",
                    host: n.host,
                    search: n.search ? n.search.replace(/^\?/, "") : "",
                    hash: n.hash ? n.hash.replace(/^#/, "") : "",
                    hostname: n.hostname,
                    port: n.port,
                    pathname:
                      "/" === n.pathname.charAt(0)
                        ? n.pathname
                        : "/" + n.pathname,
                  }
                );
              }
              return (
                (e = a(window.location.href)),
                function (t) {
                  var n = r.isString(t) ? a(t) : t;
                  return n.protocol === e.protocol && n.host === e.host;
                }
              );
            })()
          : function () {
              return !0;
            };
      },
      6016: (e, t, n) => {
        "use strict";
        var r = n(4867);
        e.exports = function (e, t) {
          r.forEach(e, function (n, r) {
            r !== t &&
              r.toUpperCase() === t.toUpperCase() &&
              ((e[t] = n), delete e[r]);
          });
        };
      },
      4109: (e, t, n) => {
        "use strict";
        var r = n(4867),
          a = [
            "age",
            "authorization",
            "content-length",
            "content-type",
            "etag",
            "expires",
            "from",
            "host",
            "if-modified-since",
            "if-unmodified-since",
            "last-modified",
            "location",
            "max-forwards",
            "proxy-authorization",
            "referer",
            "retry-after",
            "user-agent",
          ];
        e.exports = function (e) {
          var t,
            n,
            s,
            i = {};
          return e
            ? (r.forEach(e.split("\n"), function (e) {
                if (
                  ((s = e.indexOf(":")),
                  (t = r.trim(e.substr(0, s)).toLowerCase()),
                  (n = r.trim(e.substr(s + 1))),
                  t)
                ) {
                  if (i[t] && a.indexOf(t) >= 0) return;
                  i[t] =
                    "set-cookie" === t
                      ? (i[t] ? i[t] : []).concat([n])
                      : i[t]
                        ? i[t] + ", " + n
                        : n;
                }
              }),
              i)
            : i;
        };
      },
      8713: (e) => {
        "use strict";
        e.exports = function (e) {
          return function (t) {
            return e.apply(null, t);
          };
        };
      },
      4867: (e, t, n) => {
        "use strict";
        var r = n(1849),
          a = Object.prototype.toString;
        function s(e) {
          return "[object Array]" === a.call(e);
        }
        function i(e) {
          return void 0 === e;
        }
        function o(e) {
          return null !== e && "object" == typeof e;
        }
        function u(e) {
          if ("[object Object]" !== a.call(e)) return !1;
          var t = Object.getPrototypeOf(e);
          return null === t || t === Object.prototype;
        }
        function d(e) {
          return "[object Function]" === a.call(e);
        }
        function l(e, t) {
          if (null != e)
            if (("object" != typeof e && (e = [e]), s(e)))
              for (var n = 0, r = e.length; n < r; n++)
                t.call(null, e[n], n, e);
            else
              for (var a in e)
                Object.prototype.hasOwnProperty.call(e, a) &&
                  t.call(null, e[a], a, e);
        }
        e.exports = {
          isArray: s,
          isArrayBuffer: function (e) {
            return "[object ArrayBuffer]" === a.call(e);
          },
          isBuffer: function (e) {
            return (
              null !== e &&
              !i(e) &&
              null !== e.constructor &&
              !i(e.constructor) &&
              "function" == typeof e.constructor.isBuffer &&
              e.constructor.isBuffer(e)
            );
          },
          isFormData: function (e) {
            return "undefined" != typeof FormData && e instanceof FormData;
          },
          isArrayBufferView: function (e) {
            return "undefined" != typeof ArrayBuffer && ArrayBuffer.isView
              ? ArrayBuffer.isView(e)
              : e && e.buffer && e.buffer instanceof ArrayBuffer;
          },
          isString: function (e) {
            return "string" == typeof e;
          },
          isNumber: function (e) {
            return "number" == typeof e;
          },
          isObject: o,
          isPlainObject: u,
          isUndefined: i,
          isDate: function (e) {
            return "[object Date]" === a.call(e);
          },
          isFile: function (e) {
            return "[object File]" === a.call(e);
          },
          isBlob: function (e) {
            return "[object Blob]" === a.call(e);
          },
          isFunction: d,
          isStream: function (e) {
            return o(e) && d(e.pipe);
          },
          isURLSearchParams: function (e) {
            return (
              "undefined" != typeof URLSearchParams &&
              e instanceof URLSearchParams
            );
          },
          isStandardBrowserEnv: function () {
            return (
              ("undefined" == typeof navigator ||
                ("ReactNative" !== navigator.product &&
                  "NativeScript" !== navigator.product &&
                  "NS" !== navigator.product)) &&
              "undefined" != typeof window &&
              "undefined" != typeof document
            );
          },
          forEach: l,
          merge: function e() {
            var t = {};
            function n(n, r) {
              u(t[r]) && u(n)
                ? (t[r] = e(t[r], n))
                : u(n)
                  ? (t[r] = e({}, n))
                  : s(n)
                    ? (t[r] = n.slice())
                    : (t[r] = n);
            }
            for (var r = 0, a = arguments.length; r < a; r++)
              l(arguments[r], n);
            return t;
          },
          extend: function (e, t, n) {
            return (
              l(t, function (t, a) {
                e[a] = n && "function" == typeof t ? r(t, n) : t;
              }),
              e
            );
          },
          trim: function (e) {
            return e.replace(/^\s*/, "").replace(/\s*$/, "");
          },
          stripBOM: function (e) {
            return (65279 === e.charCodeAt(0) && (e = e.slice(1)), e);
          },
        };
      },
      9755: function (e, t) {
        var n;
        !(function (t, n) {
          "use strict";
          "object" == typeof e.exports
            ? (e.exports = t.document
                ? n(t, !0)
                : function (e) {
                    if (!e.document)
                      throw new Error(
                        "jQuery requires a window with a document",
                      );
                    return n(e);
                  })
            : n(t);
        })("undefined" != typeof window ? window : this, function (r, a) {
          "use strict";
          var s = [],
            i = Object.getPrototypeOf,
            o = s.slice,
            u = s.flat
              ? function (e) {
                  return s.flat.call(e);
                }
              : function (e) {
                  return s.concat.apply([], e);
                },
            d = s.push,
            l = s.indexOf,
            c = {},
            _ = c.toString,
            m = c.hasOwnProperty,
            h = m.toString,
            f = h.call(Object),
            p = {},
            y = function (e) {
              return (
                "function" == typeof e &&
                "number" != typeof e.nodeType &&
                "function" != typeof e.item
              );
            },
            M = function (e) {
              return null != e && e === e.window;
            },
            L = r.document,
            g = { type: !0, src: !0, nonce: !0, noModule: !0 };
          function Y(e, t, n) {
            var r,
              a,
              s = (n = n || L).createElement("script");
            if (((s.text = e), t))
              for (r in g)
                (a = t[r] || (t.getAttribute && t.getAttribute(r))) &&
                  s.setAttribute(r, a);
            n.head.appendChild(s).parentNode.removeChild(s);
          }
          function v(e) {
            return null == e
              ? e + ""
              : "object" == typeof e || "function" == typeof e
                ? c[_.call(e)] || "object"
                : typeof e;
          }
          var k = "3.6.0",
            w = function (e, t) {
              return new w.fn.init(e, t);
            };
          function D(e) {
            var t = !!e && "length" in e && e.length,
              n = v(e);
            return (
              !y(e) &&
              !M(e) &&
              ("array" === n ||
                0 === t ||
                ("number" == typeof t && t > 0 && t - 1 in e))
            );
          }
          ((w.fn = w.prototype =
            {
              jquery: k,
              constructor: w,
              length: 0,
              toArray: function () {
                return o.call(this);
              },
              get: function (e) {
                return null == e
                  ? o.call(this)
                  : e < 0
                    ? this[e + this.length]
                    : this[e];
              },
              pushStack: function (e) {
                var t = w.merge(this.constructor(), e);
                return ((t.prevObject = this), t);
              },
              each: function (e) {
                return w.each(this, e);
              },
              map: function (e) {
                return this.pushStack(
                  w.map(this, function (t, n) {
                    return e.call(t, n, t);
                  }),
                );
              },
              slice: function () {
                return this.pushStack(o.apply(this, arguments));
              },
              first: function () {
                return this.eq(0);
              },
              last: function () {
                return this.eq(-1);
              },
              even: function () {
                return this.pushStack(
                  w.grep(this, function (e, t) {
                    return (t + 1) % 2;
                  }),
                );
              },
              odd: function () {
                return this.pushStack(
                  w.grep(this, function (e, t) {
                    return t % 2;
                  }),
                );
              },
              eq: function (e) {
                var t = this.length,
                  n = +e + (e < 0 ? t : 0);
                return this.pushStack(n >= 0 && n < t ? [this[n]] : []);
              },
              end: function () {
                return this.prevObject || this.constructor();
              },
              push: d,
              sort: s.sort,
              splice: s.splice,
            }),
            (w.extend = w.fn.extend =
              function () {
                var e,
                  t,
                  n,
                  r,
                  a,
                  s,
                  i = arguments[0] || {},
                  o = 1,
                  u = arguments.length,
                  d = !1;
                for (
                  "boolean" == typeof i &&
                    ((d = i), (i = arguments[o] || {}), o++),
                    "object" == typeof i || y(i) || (i = {}),
                    o === u && ((i = this), o--);
                  o < u;
                  o++
                )
                  if (null != (e = arguments[o]))
                    for (t in e)
                      ((r = e[t]),
                        "__proto__" !== t &&
                          i !== r &&
                          (d &&
                          r &&
                          (w.isPlainObject(r) || (a = Array.isArray(r)))
                            ? ((n = i[t]),
                              (s =
                                a && !Array.isArray(n)
                                  ? []
                                  : a || w.isPlainObject(n)
                                    ? n
                                    : {}),
                              (a = !1),
                              (i[t] = w.extend(d, s, r)))
                            : void 0 !== r && (i[t] = r)));
                return i;
              }),
            w.extend({
              expando: "jQuery" + (k + Math.random()).replace(/\D/g, ""),
              isReady: !0,
              error: function (e) {
                throw new Error(e);
              },
              noop: function () {},
              isPlainObject: function (e) {
                var t, n;
                return !(
                  !e ||
                  "[object Object]" !== _.call(e) ||
                  ((t = i(e)) &&
                    ("function" !=
                      typeof (n = m.call(t, "constructor") && t.constructor) ||
                      h.call(n) !== f))
                );
              },
              isEmptyObject: function (e) {
                var t;
                for (t in e) return !1;
                return !0;
              },
              globalEval: function (e, t, n) {
                Y(e, { nonce: t && t.nonce }, n);
              },
              each: function (e, t) {
                var n,
                  r = 0;
                if (D(e))
                  for (
                    n = e.length;
                    r < n && !1 !== t.call(e[r], r, e[r]);
                    r++
                  );
                else for (r in e) if (!1 === t.call(e[r], r, e[r])) break;
                return e;
              },
              makeArray: function (e, t) {
                var n = t || [];
                return (
                  null != e &&
                    (D(Object(e))
                      ? w.merge(n, "string" == typeof e ? [e] : e)
                      : d.call(n, e)),
                  n
                );
              },
              inArray: function (e, t, n) {
                return null == t ? -1 : l.call(t, e, n);
              },
              merge: function (e, t) {
                for (var n = +t.length, r = 0, a = e.length; r < n; r++)
                  e[a++] = t[r];
                return ((e.length = a), e);
              },
              grep: function (e, t, n) {
                for (var r = [], a = 0, s = e.length, i = !n; a < s; a++)
                  !t(e[a], a) !== i && r.push(e[a]);
                return r;
              },
              map: function (e, t, n) {
                var r,
                  a,
                  s = 0,
                  i = [];
                if (D(e))
                  for (r = e.length; s < r; s++)
                    null != (a = t(e[s], s, n)) && i.push(a);
                else for (s in e) null != (a = t(e[s], s, n)) && i.push(a);
                return u(i);
              },
              guid: 1,
              support: p,
            }),
            "function" == typeof Symbol &&
              (w.fn[Symbol.iterator] = s[Symbol.iterator]),
            w.each(
              "Boolean Number String Function Array Date RegExp Object Error Symbol".split(
                " ",
              ),
              function (e, t) {
                c["[object " + t + "]"] = t.toLowerCase();
              },
            ));
          var b = (function (e) {
            var t,
              n,
              r,
              a,
              s,
              i,
              o,
              u,
              d,
              l,
              c,
              _,
              m,
              h,
              f,
              p,
              y,
              M,
              L,
              g = "sizzle" + 1 * new Date(),
              Y = e.document,
              v = 0,
              k = 0,
              w = ue(),
              D = ue(),
              b = ue(),
              T = ue(),
              S = function (e, t) {
                return (e === t && (c = !0), 0);
              },
              x = {}.hasOwnProperty,
              j = [],
              H = j.pop,
              O = j.push,
              P = j.push,
              E = j.slice,
              A = function (e, t) {
                for (var n = 0, r = e.length; n < r; n++)
                  if (e[n] === t) return n;
                return -1;
              },
              W =
                "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",
              C = "[\\x20\\t\\r\\n\\f]",
              F =
                "(?:\\\\[\\da-fA-F]{1,6}[\\x20\\t\\r\\n\\f]?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",
              N =
                "\\[[\\x20\\t\\r\\n\\f]*(" +
                F +
                ")(?:" +
                C +
                "*([*^$|!~]?=)" +
                C +
                "*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" +
                F +
                "))|)" +
                C +
                "*\\]",
              R =
                ":(" +
                F +
                ")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|" +
                N +
                ")*)|.*)\\)|)",
              z = new RegExp(C + "+", "g"),
              I = new RegExp(
                "^[\\x20\\t\\r\\n\\f]+|((?:^|[^\\\\])(?:\\\\.)*)[\\x20\\t\\r\\n\\f]+$",
                "g",
              ),
              q = new RegExp("^[\\x20\\t\\r\\n\\f]*,[\\x20\\t\\r\\n\\f]*"),
              J = new RegExp(
                "^[\\x20\\t\\r\\n\\f]*([>+~]|[\\x20\\t\\r\\n\\f])[\\x20\\t\\r\\n\\f]*",
              ),
              B = new RegExp(C + "|>"),
              U = new RegExp(R),
              K = new RegExp("^" + F + "$"),
              G = {
                ID: new RegExp("^#(" + F + ")"),
                CLASS: new RegExp("^\\.(" + F + ")"),
                TAG: new RegExp("^(" + F + "|[*])"),
                ATTR: new RegExp("^" + N),
                PSEUDO: new RegExp("^" + R),
                CHILD: new RegExp(
                  "^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
                  "i",
                ),
                bool: new RegExp("^(?:" + W + ")$", "i"),
                needsContext: new RegExp(
                  "^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
                  "i",
                ),
              },
              V = /HTML$/i,
              $ = /^(?:input|select|textarea|button)$/i,
              Z = /^h\d$/i,
              X = /^[^{]+\{\s*\[native \w/,
              Q = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
              ee = /[+~]/,
              te = new RegExp(
                "\\\\[\\da-fA-F]{1,6}[\\x20\\t\\r\\n\\f]?|\\\\([^\\r\\n\\f])",
                "g",
              ),
              ne = function (e, t) {
                var n = "0x" + e.slice(1) - 65536;
                return (
                  t ||
                  (n < 0
                    ? String.fromCharCode(n + 65536)
                    : String.fromCharCode(
                        (n >> 10) | 55296,
                        (1023 & n) | 56320,
                      ))
                );
              },
              re = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,
              ae = function (e, t) {
                return t
                  ? "\0" === e
                    ? "�"
                    : e.slice(0, -1) +
                      "\\" +
                      e.charCodeAt(e.length - 1).toString(16) +
                      " "
                  : "\\" + e;
              },
              se = function () {
                _();
              },
              ie = ge(
                function (e) {
                  return (
                    !0 === e.disabled && "fieldset" === e.nodeName.toLowerCase()
                  );
                },
                { dir: "parentNode", next: "legend" },
              );
            try {
              (P.apply((j = E.call(Y.childNodes)), Y.childNodes),
                j[Y.childNodes.length].nodeType);
            } catch (e) {
              P = {
                apply: j.length
                  ? function (e, t) {
                      O.apply(e, E.call(t));
                    }
                  : function (e, t) {
                      for (var n = e.length, r = 0; (e[n++] = t[r++]); );
                      e.length = n - 1;
                    },
              };
            }
            function oe(e, t, r, a) {
              var s,
                o,
                d,
                l,
                c,
                h,
                y,
                M = t && t.ownerDocument,
                Y = t ? t.nodeType : 9;
              if (
                ((r = r || []),
                "string" != typeof e || !e || (1 !== Y && 9 !== Y && 11 !== Y))
              )
                return r;
              if (!a && (_(t), (t = t || m), f)) {
                if (11 !== Y && (c = Q.exec(e)))
                  if ((s = c[1])) {
                    if (9 === Y) {
                      if (!(d = t.getElementById(s))) return r;
                      if (d.id === s) return (r.push(d), r);
                    } else if (
                      M &&
                      (d = M.getElementById(s)) &&
                      L(t, d) &&
                      d.id === s
                    )
                      return (r.push(d), r);
                  } else {
                    if (c[2]) return (P.apply(r, t.getElementsByTagName(e)), r);
                    if (
                      (s = c[3]) &&
                      n.getElementsByClassName &&
                      t.getElementsByClassName
                    )
                      return (P.apply(r, t.getElementsByClassName(s)), r);
                  }
                if (
                  n.qsa &&
                  !T[e + " "] &&
                  (!p || !p.test(e)) &&
                  (1 !== Y || "object" !== t.nodeName.toLowerCase())
                ) {
                  if (((y = e), (M = t), 1 === Y && (B.test(e) || J.test(e)))) {
                    for (
                      ((M = (ee.test(e) && ye(t.parentNode)) || t) === t &&
                        n.scope) ||
                        ((l = t.getAttribute("id"))
                          ? (l = l.replace(re, ae))
                          : t.setAttribute("id", (l = g))),
                        o = (h = i(e)).length;
                      o--;
                    )
                      h[o] = (l ? "#" + l : ":scope") + " " + Le(h[o]);
                    y = h.join(",");
                  }
                  try {
                    return (P.apply(r, M.querySelectorAll(y)), r);
                  } catch (t) {
                    T(e, !0);
                  } finally {
                    l === g && t.removeAttribute("id");
                  }
                }
              }
              return u(e.replace(I, "$1"), t, r, a);
            }
            function ue() {
              var e = [];
              return function t(n, a) {
                return (
                  e.push(n + " ") > r.cacheLength && delete t[e.shift()],
                  (t[n + " "] = a)
                );
              };
            }
            function de(e) {
              return ((e[g] = !0), e);
            }
            function le(e) {
              var t = m.createElement("fieldset");
              try {
                return !!e(t);
              } catch (e) {
                return !1;
              } finally {
                (t.parentNode && t.parentNode.removeChild(t), (t = null));
              }
            }
            function ce(e, t) {
              for (var n = e.split("|"), a = n.length; a--; )
                r.attrHandle[n[a]] = t;
            }
            function _e(e, t) {
              var n = t && e,
                r =
                  n &&
                  1 === e.nodeType &&
                  1 === t.nodeType &&
                  e.sourceIndex - t.sourceIndex;
              if (r) return r;
              if (n) for (; (n = n.nextSibling); ) if (n === t) return -1;
              return e ? 1 : -1;
            }
            function me(e) {
              return function (t) {
                return "input" === t.nodeName.toLowerCase() && t.type === e;
              };
            }
            function he(e) {
              return function (t) {
                var n = t.nodeName.toLowerCase();
                return ("input" === n || "button" === n) && t.type === e;
              };
            }
            function fe(e) {
              return function (t) {
                return "form" in t
                  ? t.parentNode && !1 === t.disabled
                    ? "label" in t
                      ? "label" in t.parentNode
                        ? t.parentNode.disabled === e
                        : t.disabled === e
                      : t.isDisabled === e ||
                        (t.isDisabled !== !e && ie(t) === e)
                    : t.disabled === e
                  : "label" in t && t.disabled === e;
              };
            }
            function pe(e) {
              return de(function (t) {
                return (
                  (t = +t),
                  de(function (n, r) {
                    for (var a, s = e([], n.length, t), i = s.length; i--; )
                      n[(a = s[i])] && (n[a] = !(r[a] = n[a]));
                  })
                );
              });
            }
            function ye(e) {
              return e && void 0 !== e.getElementsByTagName && e;
            }
            for (t in ((n = oe.support = {}),
            (s = oe.isXML =
              function (e) {
                var t = e && e.namespaceURI,
                  n = e && (e.ownerDocument || e).documentElement;
                return !V.test(t || (n && n.nodeName) || "HTML");
              }),
            (_ = oe.setDocument =
              function (e) {
                var t,
                  a,
                  i = e ? e.ownerDocument || e : Y;
                return i != m && 9 === i.nodeType && i.documentElement
                  ? ((h = (m = i).documentElement),
                    (f = !s(m)),
                    Y != m &&
                      (a = m.defaultView) &&
                      a.top !== a &&
                      (a.addEventListener
                        ? a.addEventListener("unload", se, !1)
                        : a.attachEvent && a.attachEvent("onunload", se)),
                    (n.scope = le(function (e) {
                      return (
                        h.appendChild(e).appendChild(m.createElement("div")),
                        void 0 !== e.querySelectorAll &&
                          !e.querySelectorAll(":scope fieldset div").length
                      );
                    })),
                    (n.attributes = le(function (e) {
                      return (
                        (e.className = "i"),
                        !e.getAttribute("className")
                      );
                    })),
                    (n.getElementsByTagName = le(function (e) {
                      return (
                        e.appendChild(m.createComment("")),
                        !e.getElementsByTagName("*").length
                      );
                    })),
                    (n.getElementsByClassName = X.test(
                      m.getElementsByClassName,
                    )),
                    (n.getById = le(function (e) {
                      return (
                        (h.appendChild(e).id = g),
                        !m.getElementsByName || !m.getElementsByName(g).length
                      );
                    })),
                    n.getById
                      ? ((r.filter.ID = function (e) {
                          var t = e.replace(te, ne);
                          return function (e) {
                            return e.getAttribute("id") === t;
                          };
                        }),
                        (r.find.ID = function (e, t) {
                          if (void 0 !== t.getElementById && f) {
                            var n = t.getElementById(e);
                            return n ? [n] : [];
                          }
                        }))
                      : ((r.filter.ID = function (e) {
                          var t = e.replace(te, ne);
                          return function (e) {
                            var n =
                              void 0 !== e.getAttributeNode &&
                              e.getAttributeNode("id");
                            return n && n.value === t;
                          };
                        }),
                        (r.find.ID = function (e, t) {
                          if (void 0 !== t.getElementById && f) {
                            var n,
                              r,
                              a,
                              s = t.getElementById(e);
                            if (s) {
                              if (
                                (n = s.getAttributeNode("id")) &&
                                n.value === e
                              )
                                return [s];
                              for (
                                a = t.getElementsByName(e), r = 0;
                                (s = a[r++]);
                              )
                                if (
                                  (n = s.getAttributeNode("id")) &&
                                  n.value === e
                                )
                                  return [s];
                            }
                            return [];
                          }
                        })),
                    (r.find.TAG = n.getElementsByTagName
                      ? function (e, t) {
                          return void 0 !== t.getElementsByTagName
                            ? t.getElementsByTagName(e)
                            : n.qsa
                              ? t.querySelectorAll(e)
                              : void 0;
                        }
                      : function (e, t) {
                          var n,
                            r = [],
                            a = 0,
                            s = t.getElementsByTagName(e);
                          if ("*" === e) {
                            for (; (n = s[a++]); )
                              1 === n.nodeType && r.push(n);
                            return r;
                          }
                          return s;
                        }),
                    (r.find.CLASS =
                      n.getElementsByClassName &&
                      function (e, t) {
                        if (void 0 !== t.getElementsByClassName && f)
                          return t.getElementsByClassName(e);
                      }),
                    (y = []),
                    (p = []),
                    (n.qsa = X.test(m.querySelectorAll)) &&
                      (le(function (e) {
                        var t;
                        ((h.appendChild(e).innerHTML =
                          "<a id='" +
                          g +
                          "'></a><select id='" +
                          g +
                          "-\r\\' msallowcapture=''><option selected=''></option></select>"),
                          e.querySelectorAll("[msallowcapture^='']").length &&
                            p.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")"),
                          e.querySelectorAll("[selected]").length ||
                            p.push(
                              "\\[[\\x20\\t\\r\\n\\f]*(?:value|" + W + ")",
                            ),
                          e.querySelectorAll("[id~=" + g + "-]").length ||
                            p.push("~="),
                          (t = m.createElement("input")).setAttribute(
                            "name",
                            "",
                          ),
                          e.appendChild(t),
                          e.querySelectorAll("[name='']").length ||
                            p.push(
                              "\\[[\\x20\\t\\r\\n\\f]*name[\\x20\\t\\r\\n\\f]*=[\\x20\\t\\r\\n\\f]*(?:''|\"\")",
                            ),
                          e.querySelectorAll(":checked").length ||
                            p.push(":checked"),
                          e.querySelectorAll("a#" + g + "+*").length ||
                            p.push(".#.+[+~]"),
                          e.querySelectorAll("\\\f"),
                          p.push("[\\r\\n\\f]"));
                      }),
                      le(function (e) {
                        e.innerHTML =
                          "<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
                        var t = m.createElement("input");
                        (t.setAttribute("type", "hidden"),
                          e.appendChild(t).setAttribute("name", "D"),
                          e.querySelectorAll("[name=d]").length &&
                            p.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?="),
                          2 !== e.querySelectorAll(":enabled").length &&
                            p.push(":enabled", ":disabled"),
                          (h.appendChild(e).disabled = !0),
                          2 !== e.querySelectorAll(":disabled").length &&
                            p.push(":enabled", ":disabled"),
                          e.querySelectorAll("*,:x"),
                          p.push(",.*:"));
                      })),
                    (n.matchesSelector = X.test(
                      (M =
                        h.matches ||
                        h.webkitMatchesSelector ||
                        h.mozMatchesSelector ||
                        h.oMatchesSelector ||
                        h.msMatchesSelector),
                    )) &&
                      le(function (e) {
                        ((n.disconnectedMatch = M.call(e, "*")),
                          M.call(e, "[s!='']:x"),
                          y.push("!=", R));
                      }),
                    (p = p.length && new RegExp(p.join("|"))),
                    (y = y.length && new RegExp(y.join("|"))),
                    (t = X.test(h.compareDocumentPosition)),
                    (L =
                      t || X.test(h.contains)
                        ? function (e, t) {
                            var n = 9 === e.nodeType ? e.documentElement : e,
                              r = t && t.parentNode;
                            return (
                              e === r ||
                              !(
                                !r ||
                                1 !== r.nodeType ||
                                !(n.contains
                                  ? n.contains(r)
                                  : e.compareDocumentPosition &&
                                    16 & e.compareDocumentPosition(r))
                              )
                            );
                          }
                        : function (e, t) {
                            if (t)
                              for (; (t = t.parentNode); )
                                if (t === e) return !0;
                            return !1;
                          }),
                    (S = t
                      ? function (e, t) {
                          if (e === t) return ((c = !0), 0);
                          var r =
                            !e.compareDocumentPosition -
                            !t.compareDocumentPosition;
                          return (
                            r ||
                            (1 &
                              (r =
                                (e.ownerDocument || e) == (t.ownerDocument || t)
                                  ? e.compareDocumentPosition(t)
                                  : 1) ||
                            (!n.sortDetached &&
                              t.compareDocumentPosition(e) === r)
                              ? e == m || (e.ownerDocument == Y && L(Y, e))
                                ? -1
                                : t == m || (t.ownerDocument == Y && L(Y, t))
                                  ? 1
                                  : l
                                    ? A(l, e) - A(l, t)
                                    : 0
                              : 4 & r
                                ? -1
                                : 1)
                          );
                        }
                      : function (e, t) {
                          if (e === t) return ((c = !0), 0);
                          var n,
                            r = 0,
                            a = e.parentNode,
                            s = t.parentNode,
                            i = [e],
                            o = [t];
                          if (!a || !s)
                            return e == m
                              ? -1
                              : t == m
                                ? 1
                                : a
                                  ? -1
                                  : s
                                    ? 1
                                    : l
                                      ? A(l, e) - A(l, t)
                                      : 0;
                          if (a === s) return _e(e, t);
                          for (n = e; (n = n.parentNode); ) i.unshift(n);
                          for (n = t; (n = n.parentNode); ) o.unshift(n);
                          for (; i[r] === o[r]; ) r++;
                          return r
                            ? _e(i[r], o[r])
                            : i[r] == Y
                              ? -1
                              : o[r] == Y
                                ? 1
                                : 0;
                        }),
                    m)
                  : m;
              }),
            (oe.matches = function (e, t) {
              return oe(e, null, null, t);
            }),
            (oe.matchesSelector = function (e, t) {
              if (
                (_(e),
                n.matchesSelector &&
                  f &&
                  !T[t + " "] &&
                  (!y || !y.test(t)) &&
                  (!p || !p.test(t)))
              )
                try {
                  var r = M.call(e, t);
                  if (
                    r ||
                    n.disconnectedMatch ||
                    (e.document && 11 !== e.document.nodeType)
                  )
                    return r;
                } catch (e) {
                  T(t, !0);
                }
              return oe(t, m, null, [e]).length > 0;
            }),
            (oe.contains = function (e, t) {
              return ((e.ownerDocument || e) != m && _(e), L(e, t));
            }),
            (oe.attr = function (e, t) {
              (e.ownerDocument || e) != m && _(e);
              var a = r.attrHandle[t.toLowerCase()],
                s =
                  a && x.call(r.attrHandle, t.toLowerCase())
                    ? a(e, t, !f)
                    : void 0;
              return void 0 !== s
                ? s
                : n.attributes || !f
                  ? e.getAttribute(t)
                  : (s = e.getAttributeNode(t)) && s.specified
                    ? s.value
                    : null;
            }),
            (oe.escape = function (e) {
              return (e + "").replace(re, ae);
            }),
            (oe.error = function (e) {
              throw new Error("Syntax error, unrecognized expression: " + e);
            }),
            (oe.uniqueSort = function (e) {
              var t,
                r = [],
                a = 0,
                s = 0;
              if (
                ((c = !n.detectDuplicates),
                (l = !n.sortStable && e.slice(0)),
                e.sort(S),
                c)
              ) {
                for (; (t = e[s++]); ) t === e[s] && (a = r.push(s));
                for (; a--; ) e.splice(r[a], 1);
              }
              return ((l = null), e);
            }),
            (a = oe.getText =
              function (e) {
                var t,
                  n = "",
                  r = 0,
                  s = e.nodeType;
                if (s) {
                  if (1 === s || 9 === s || 11 === s) {
                    if ("string" == typeof e.textContent) return e.textContent;
                    for (e = e.firstChild; e; e = e.nextSibling) n += a(e);
                  } else if (3 === s || 4 === s) return e.nodeValue;
                } else for (; (t = e[r++]); ) n += a(t);
                return n;
              }),
            ((r = oe.selectors =
              {
                cacheLength: 50,
                createPseudo: de,
                match: G,
                attrHandle: {},
                find: {},
                relative: {
                  ">": { dir: "parentNode", first: !0 },
                  " ": { dir: "parentNode" },
                  "+": { dir: "previousSibling", first: !0 },
                  "~": { dir: "previousSibling" },
                },
                preFilter: {
                  ATTR: function (e) {
                    return (
                      (e[1] = e[1].replace(te, ne)),
                      (e[3] = (e[3] || e[4] || e[5] || "").replace(te, ne)),
                      "~=" === e[2] && (e[3] = " " + e[3] + " "),
                      e.slice(0, 4)
                    );
                  },
                  CHILD: function (e) {
                    return (
                      (e[1] = e[1].toLowerCase()),
                      "nth" === e[1].slice(0, 3)
                        ? (e[3] || oe.error(e[0]),
                          (e[4] = +(e[4]
                            ? e[5] + (e[6] || 1)
                            : 2 * ("even" === e[3] || "odd" === e[3]))),
                          (e[5] = +(e[7] + e[8] || "odd" === e[3])))
                        : e[3] && oe.error(e[0]),
                      e
                    );
                  },
                  PSEUDO: function (e) {
                    var t,
                      n = !e[6] && e[2];
                    return G.CHILD.test(e[0])
                      ? null
                      : (e[3]
                          ? (e[2] = e[4] || e[5] || "")
                          : n &&
                            U.test(n) &&
                            (t = i(n, !0)) &&
                            (t = n.indexOf(")", n.length - t) - n.length) &&
                            ((e[0] = e[0].slice(0, t)), (e[2] = n.slice(0, t))),
                        e.slice(0, 3));
                  },
                },
                filter: {
                  TAG: function (e) {
                    var t = e.replace(te, ne).toLowerCase();
                    return "*" === e
                      ? function () {
                          return !0;
                        }
                      : function (e) {
                          return e.nodeName && e.nodeName.toLowerCase() === t;
                        };
                  },
                  CLASS: function (e) {
                    var t = w[e + " "];
                    return (
                      t ||
                      ((t = new RegExp(
                        "(^|[\\x20\\t\\r\\n\\f])" + e + "(" + C + "|$)",
                      )) &&
                        w(e, function (e) {
                          return t.test(
                            ("string" == typeof e.className && e.className) ||
                              (void 0 !== e.getAttribute &&
                                e.getAttribute("class")) ||
                              "",
                          );
                        }))
                    );
                  },
                  ATTR: function (e, t, n) {
                    return function (r) {
                      var a = oe.attr(r, e);
                      return null == a
                        ? "!=" === t
                        : !t ||
                            ((a += ""),
                            "=" === t
                              ? a === n
                              : "!=" === t
                                ? a !== n
                                : "^=" === t
                                  ? n && 0 === a.indexOf(n)
                                  : "*=" === t
                                    ? n && a.indexOf(n) > -1
                                    : "$=" === t
                                      ? n && a.slice(-n.length) === n
                                      : "~=" === t
                                        ? (
                                            " " +
                                            a.replace(z, " ") +
                                            " "
                                          ).indexOf(n) > -1
                                        : "|=" === t &&
                                          (a === n ||
                                            a.slice(0, n.length + 1) ===
                                              n + "-"));
                    };
                  },
                  CHILD: function (e, t, n, r, a) {
                    var s = "nth" !== e.slice(0, 3),
                      i = "last" !== e.slice(-4),
                      o = "of-type" === t;
                    return 1 === r && 0 === a
                      ? function (e) {
                          return !!e.parentNode;
                        }
                      : function (t, n, u) {
                          var d,
                            l,
                            c,
                            _,
                            m,
                            h,
                            f = s !== i ? "nextSibling" : "previousSibling",
                            p = t.parentNode,
                            y = o && t.nodeName.toLowerCase(),
                            M = !u && !o,
                            L = !1;
                          if (p) {
                            if (s) {
                              for (; f; ) {
                                for (_ = t; (_ = _[f]); )
                                  if (
                                    o
                                      ? _.nodeName.toLowerCase() === y
                                      : 1 === _.nodeType
                                  )
                                    return !1;
                                h = f = "only" === e && !h && "nextSibling";
                              }
                              return !0;
                            }
                            if (
                              ((h = [i ? p.firstChild : p.lastChild]), i && M)
                            ) {
                              for (
                                L =
                                  (m =
                                    (d =
                                      (l =
                                        (c = (_ = p)[g] || (_[g] = {}))[
                                          _.uniqueID
                                        ] || (c[_.uniqueID] = {}))[e] ||
                                      [])[0] === v && d[1]) && d[2],
                                  _ = m && p.childNodes[m];
                                (_ =
                                  (++m && _ && _[f]) || (L = m = 0) || h.pop());
                              )
                                if (1 === _.nodeType && ++L && _ === t) {
                                  l[e] = [v, m, L];
                                  break;
                                }
                            } else if (
                              (M &&
                                (L = m =
                                  (d =
                                    (l =
                                      (c = (_ = t)[g] || (_[g] = {}))[
                                        _.uniqueID
                                      ] || (c[_.uniqueID] = {}))[e] ||
                                    [])[0] === v && d[1]),
                              !1 === L)
                            )
                              for (
                                ;
                                (_ =
                                  (++m && _ && _[f]) ||
                                  (L = m = 0) ||
                                  h.pop()) &&
                                ((o
                                  ? _.nodeName.toLowerCase() !== y
                                  : 1 !== _.nodeType) ||
                                  !++L ||
                                  (M &&
                                    ((l =
                                      (c = _[g] || (_[g] = {}))[_.uniqueID] ||
                                      (c[_.uniqueID] = {}))[e] = [v, L]),
                                  _ !== t));
                              );
                            return (L -= a) === r || (L % r == 0 && L / r >= 0);
                          }
                        };
                  },
                  PSEUDO: function (e, t) {
                    var n,
                      a =
                        r.pseudos[e] ||
                        r.setFilters[e.toLowerCase()] ||
                        oe.error("unsupported pseudo: " + e);
                    return a[g]
                      ? a(t)
                      : a.length > 1
                        ? ((n = [e, e, "", t]),
                          r.setFilters.hasOwnProperty(e.toLowerCase())
                            ? de(function (e, n) {
                                for (var r, s = a(e, t), i = s.length; i--; )
                                  e[(r = A(e, s[i]))] = !(n[r] = s[i]);
                              })
                            : function (e) {
                                return a(e, 0, n);
                              })
                        : a;
                  },
                },
                pseudos: {
                  not: de(function (e) {
                    var t = [],
                      n = [],
                      r = o(e.replace(I, "$1"));
                    return r[g]
                      ? de(function (e, t, n, a) {
                          for (
                            var s, i = r(e, null, a, []), o = e.length;
                            o--;
                          )
                            (s = i[o]) && (e[o] = !(t[o] = s));
                        })
                      : function (e, a, s) {
                          return (
                            (t[0] = e),
                            r(t, null, s, n),
                            (t[0] = null),
                            !n.pop()
                          );
                        };
                  }),
                  has: de(function (e) {
                    return function (t) {
                      return oe(e, t).length > 0;
                    };
                  }),
                  contains: de(function (e) {
                    return (
                      (e = e.replace(te, ne)),
                      function (t) {
                        return (t.textContent || a(t)).indexOf(e) > -1;
                      }
                    );
                  }),
                  lang: de(function (e) {
                    return (
                      K.test(e || "") || oe.error("unsupported lang: " + e),
                      (e = e.replace(te, ne).toLowerCase()),
                      function (t) {
                        var n;
                        do {
                          if (
                            (n = f
                              ? t.lang
                              : t.getAttribute("xml:lang") ||
                                t.getAttribute("lang"))
                          )
                            return (
                              (n = n.toLowerCase()) === e ||
                              0 === n.indexOf(e + "-")
                            );
                        } while ((t = t.parentNode) && 1 === t.nodeType);
                        return !1;
                      }
                    );
                  }),
                  target: function (t) {
                    var n = e.location && e.location.hash;
                    return n && n.slice(1) === t.id;
                  },
                  root: function (e) {
                    return e === h;
                  },
                  focus: function (e) {
                    return (
                      e === m.activeElement &&
                      (!m.hasFocus || m.hasFocus()) &&
                      !!(e.type || e.href || ~e.tabIndex)
                    );
                  },
                  enabled: fe(!1),
                  disabled: fe(!0),
                  checked: function (e) {
                    var t = e.nodeName.toLowerCase();
                    return (
                      ("input" === t && !!e.checked) ||
                      ("option" === t && !!e.selected)
                    );
                  },
                  selected: function (e) {
                    return (
                      e.parentNode && e.parentNode.selectedIndex,
                      !0 === e.selected
                    );
                  },
                  empty: function (e) {
                    for (e = e.firstChild; e; e = e.nextSibling)
                      if (e.nodeType < 6) return !1;
                    return !0;
                  },
                  parent: function (e) {
                    return !r.pseudos.empty(e);
                  },
                  header: function (e) {
                    return Z.test(e.nodeName);
                  },
                  input: function (e) {
                    return $.test(e.nodeName);
                  },
                  button: function (e) {
                    var t = e.nodeName.toLowerCase();
                    return (
                      ("input" === t && "button" === e.type) || "button" === t
                    );
                  },
                  text: function (e) {
                    var t;
                    return (
                      "input" === e.nodeName.toLowerCase() &&
                      "text" === e.type &&
                      (null == (t = e.getAttribute("type")) ||
                        "text" === t.toLowerCase())
                    );
                  },
                  first: pe(function () {
                    return [0];
                  }),
                  last: pe(function (e, t) {
                    return [t - 1];
                  }),
                  eq: pe(function (e, t, n) {
                    return [n < 0 ? n + t : n];
                  }),
                  even: pe(function (e, t) {
                    for (var n = 0; n < t; n += 2) e.push(n);
                    return e;
                  }),
                  odd: pe(function (e, t) {
                    for (var n = 1; n < t; n += 2) e.push(n);
                    return e;
                  }),
                  lt: pe(function (e, t, n) {
                    for (var r = n < 0 ? n + t : n > t ? t : n; --r >= 0; )
                      e.push(r);
                    return e;
                  }),
                  gt: pe(function (e, t, n) {
                    for (var r = n < 0 ? n + t : n; ++r < t; ) e.push(r);
                    return e;
                  }),
                },
              }).pseudos.nth = r.pseudos.eq),
            { radio: !0, checkbox: !0, file: !0, password: !0, image: !0 }))
              r.pseudos[t] = me(t);
            for (t in { submit: !0, reset: !0 }) r.pseudos[t] = he(t);
            function Me() {}
            function Le(e) {
              for (var t = 0, n = e.length, r = ""; t < n; t++) r += e[t].value;
              return r;
            }
            function ge(e, t, n) {
              var r = t.dir,
                a = t.next,
                s = a || r,
                i = n && "parentNode" === s,
                o = k++;
              return t.first
                ? function (t, n, a) {
                    for (; (t = t[r]); )
                      if (1 === t.nodeType || i) return e(t, n, a);
                    return !1;
                  }
                : function (t, n, u) {
                    var d,
                      l,
                      c,
                      _ = [v, o];
                    if (u) {
                      for (; (t = t[r]); )
                        if ((1 === t.nodeType || i) && e(t, n, u)) return !0;
                    } else
                      for (; (t = t[r]); )
                        if (1 === t.nodeType || i)
                          if (
                            ((l =
                              (c = t[g] || (t[g] = {}))[t.uniqueID] ||
                              (c[t.uniqueID] = {})),
                            a && a === t.nodeName.toLowerCase())
                          )
                            t = t[r] || t;
                          else {
                            if ((d = l[s]) && d[0] === v && d[1] === o)
                              return (_[2] = d[2]);
                            if (((l[s] = _), (_[2] = e(t, n, u)))) return !0;
                          }
                    return !1;
                  };
            }
            function Ye(e) {
              return e.length > 1
                ? function (t, n, r) {
                    for (var a = e.length; a--; ) if (!e[a](t, n, r)) return !1;
                    return !0;
                  }
                : e[0];
            }
            function ve(e, t, n, r, a) {
              for (
                var s, i = [], o = 0, u = e.length, d = null != t;
                o < u;
                o++
              )
                (s = e[o]) &&
                  ((n && !n(s, r, a)) || (i.push(s), d && t.push(o)));
              return i;
            }
            function ke(e, t, n, r, a, s) {
              return (
                r && !r[g] && (r = ke(r)),
                a && !a[g] && (a = ke(a, s)),
                de(function (s, i, o, u) {
                  var d,
                    l,
                    c,
                    _ = [],
                    m = [],
                    h = i.length,
                    f =
                      s ||
                      (function (e, t, n) {
                        for (var r = 0, a = t.length; r < a; r++)
                          oe(e, t[r], n);
                        return n;
                      })(t || "*", o.nodeType ? [o] : o, []),
                    p = !e || (!s && t) ? f : ve(f, _, e, o, u),
                    y = n ? (a || (s ? e : h || r) ? [] : i) : p;
                  if ((n && n(p, y, o, u), r))
                    for (d = ve(y, m), r(d, [], o, u), l = d.length; l--; )
                      (c = d[l]) && (y[m[l]] = !(p[m[l]] = c));
                  if (s) {
                    if (a || e) {
                      if (a) {
                        for (d = [], l = y.length; l--; )
                          (c = y[l]) && d.push((p[l] = c));
                        a(null, (y = []), d, u);
                      }
                      for (l = y.length; l--; )
                        (c = y[l]) &&
                          (d = a ? A(s, c) : _[l]) > -1 &&
                          (s[d] = !(i[d] = c));
                    }
                  } else
                    ((y = ve(y === i ? y.splice(h, y.length) : y)),
                      a ? a(null, i, y, u) : P.apply(i, y));
                })
              );
            }
            function we(e) {
              for (
                var t,
                  n,
                  a,
                  s = e.length,
                  i = r.relative[e[0].type],
                  o = i || r.relative[" "],
                  u = i ? 1 : 0,
                  l = ge(
                    function (e) {
                      return e === t;
                    },
                    o,
                    !0,
                  ),
                  c = ge(
                    function (e) {
                      return A(t, e) > -1;
                    },
                    o,
                    !0,
                  ),
                  _ = [
                    function (e, n, r) {
                      var a =
                        (!i && (r || n !== d)) ||
                        ((t = n).nodeType ? l(e, n, r) : c(e, n, r));
                      return ((t = null), a);
                    },
                  ];
                u < s;
                u++
              )
                if ((n = r.relative[e[u].type])) _ = [ge(Ye(_), n)];
                else {
                  if ((n = r.filter[e[u].type].apply(null, e[u].matches))[g]) {
                    for (a = ++u; a < s && !r.relative[e[a].type]; a++);
                    return ke(
                      u > 1 && Ye(_),
                      u > 1 &&
                        Le(
                          e.slice(0, u - 1).concat({
                            value: " " === e[u - 2].type ? "*" : "",
                          }),
                        ).replace(I, "$1"),
                      n,
                      u < a && we(e.slice(u, a)),
                      a < s && we((e = e.slice(a))),
                      a < s && Le(e),
                    );
                  }
                  _.push(n);
                }
              return Ye(_);
            }
            return (
              (Me.prototype = r.filters = r.pseudos),
              (r.setFilters = new Me()),
              (i = oe.tokenize =
                function (e, t) {
                  var n,
                    a,
                    s,
                    i,
                    o,
                    u,
                    d,
                    l = D[e + " "];
                  if (l) return t ? 0 : l.slice(0);
                  for (o = e, u = [], d = r.preFilter; o; ) {
                    for (i in ((n && !(a = q.exec(o))) ||
                      (a && (o = o.slice(a[0].length) || o), u.push((s = []))),
                    (n = !1),
                    (a = J.exec(o)) &&
                      ((n = a.shift()),
                      s.push({ value: n, type: a[0].replace(I, " ") }),
                      (o = o.slice(n.length))),
                    r.filter))
                      !(a = G[i].exec(o)) ||
                        (d[i] && !(a = d[i](a))) ||
                        ((n = a.shift()),
                        s.push({ value: n, type: i, matches: a }),
                        (o = o.slice(n.length)));
                    if (!n) break;
                  }
                  return t ? o.length : o ? oe.error(e) : D(e, u).slice(0);
                }),
              (o = oe.compile =
                function (e, t) {
                  var n,
                    a = [],
                    s = [],
                    o = b[e + " "];
                  if (!o) {
                    for (t || (t = i(e)), n = t.length; n--; )
                      (o = we(t[n]))[g] ? a.push(o) : s.push(o);
                    (o = b(
                      e,
                      (function (e, t) {
                        var n = t.length > 0,
                          a = e.length > 0,
                          s = function (s, i, o, u, l) {
                            var c,
                              h,
                              p,
                              y = 0,
                              M = "0",
                              L = s && [],
                              g = [],
                              Y = d,
                              k = s || (a && r.find.TAG("*", l)),
                              w = (v += null == Y ? 1 : Math.random() || 0.1),
                              D = k.length;
                            for (
                              l && (d = i == m || i || l);
                              M !== D && null != (c = k[M]);
                              M++
                            ) {
                              if (a && c) {
                                for (
                                  h = 0,
                                    i ||
                                      c.ownerDocument == m ||
                                      (_(c), (o = !f));
                                  (p = e[h++]);
                                )
                                  if (p(c, i || m, o)) {
                                    u.push(c);
                                    break;
                                  }
                                l && (v = w);
                              }
                              n && ((c = !p && c) && y--, s && L.push(c));
                            }
                            if (((y += M), n && M !== y)) {
                              for (h = 0; (p = t[h++]); ) p(L, g, i, o);
                              if (s) {
                                if (y > 0)
                                  for (; M--; )
                                    L[M] || g[M] || (g[M] = H.call(u));
                                g = ve(g);
                              }
                              (P.apply(u, g),
                                l &&
                                  !s &&
                                  g.length > 0 &&
                                  y + t.length > 1 &&
                                  oe.uniqueSort(u));
                            }
                            return (l && ((v = w), (d = Y)), L);
                          };
                        return n ? de(s) : s;
                      })(s, a),
                    )).selector = e;
                  }
                  return o;
                }),
              (u = oe.select =
                function (e, t, n, a) {
                  var s,
                    u,
                    d,
                    l,
                    c,
                    _ = "function" == typeof e && e,
                    m = !a && i((e = _.selector || e));
                  if (((n = n || []), 1 === m.length)) {
                    if (
                      (u = m[0] = m[0].slice(0)).length > 2 &&
                      "ID" === (d = u[0]).type &&
                      9 === t.nodeType &&
                      f &&
                      r.relative[u[1].type]
                    ) {
                      if (
                        !(t = (r.find.ID(d.matches[0].replace(te, ne), t) ||
                          [])[0])
                      )
                        return n;
                      (_ && (t = t.parentNode),
                        (e = e.slice(u.shift().value.length)));
                    }
                    for (
                      s = G.needsContext.test(e) ? 0 : u.length;
                      s-- && ((d = u[s]), !r.relative[(l = d.type)]);
                    )
                      if (
                        (c = r.find[l]) &&
                        (a = c(
                          d.matches[0].replace(te, ne),
                          (ee.test(u[0].type) && ye(t.parentNode)) || t,
                        ))
                      ) {
                        if ((u.splice(s, 1), !(e = a.length && Le(u))))
                          return (P.apply(n, a), n);
                        break;
                      }
                  }
                  return (
                    (_ || o(e, m))(
                      a,
                      t,
                      !f,
                      n,
                      !t || (ee.test(e) && ye(t.parentNode)) || t,
                    ),
                    n
                  );
                }),
              (n.sortStable = g.split("").sort(S).join("") === g),
              (n.detectDuplicates = !!c),
              _(),
              (n.sortDetached = le(function (e) {
                return (
                  1 & e.compareDocumentPosition(m.createElement("fieldset"))
                );
              })),
              le(function (e) {
                return (
                  (e.innerHTML = "<a href='#'></a>"),
                  "#" === e.firstChild.getAttribute("href")
                );
              }) ||
                ce("type|href|height|width", function (e, t, n) {
                  if (!n)
                    return e.getAttribute(
                      t,
                      "type" === t.toLowerCase() ? 1 : 2,
                    );
                }),
              (n.attributes &&
                le(function (e) {
                  return (
                    (e.innerHTML = "<input/>"),
                    e.firstChild.setAttribute("value", ""),
                    "" === e.firstChild.getAttribute("value")
                  );
                })) ||
                ce("value", function (e, t, n) {
                  if (!n && "input" === e.nodeName.toLowerCase())
                    return e.defaultValue;
                }),
              le(function (e) {
                return null == e.getAttribute("disabled");
              }) ||
                ce(W, function (e, t, n) {
                  var r;
                  if (!n)
                    return !0 === e[t]
                      ? t.toLowerCase()
                      : (r = e.getAttributeNode(t)) && r.specified
                        ? r.value
                        : null;
                }),
              oe
            );
          })(r);
          ((w.find = b),
            (w.expr = b.selectors),
            (w.expr[":"] = w.expr.pseudos),
            (w.uniqueSort = w.unique = b.uniqueSort),
            (w.text = b.getText),
            (w.isXMLDoc = b.isXML),
            (w.contains = b.contains),
            (w.escapeSelector = b.escape));
          var T = function (e, t, n) {
              for (
                var r = [], a = void 0 !== n;
                (e = e[t]) && 9 !== e.nodeType;
              )
                if (1 === e.nodeType) {
                  if (a && w(e).is(n)) break;
                  r.push(e);
                }
              return r;
            },
            S = function (e, t) {
              for (var n = []; e; e = e.nextSibling)
                1 === e.nodeType && e !== t && n.push(e);
              return n;
            },
            x = w.expr.match.needsContext;
          function j(e, t) {
            return e.nodeName && e.nodeName.toLowerCase() === t.toLowerCase();
          }
          var H =
            /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
          function O(e, t, n) {
            return y(t)
              ? w.grep(e, function (e, r) {
                  return !!t.call(e, r, e) !== n;
                })
              : t.nodeType
                ? w.grep(e, function (e) {
                    return (e === t) !== n;
                  })
                : "string" != typeof t
                  ? w.grep(e, function (e) {
                      return l.call(t, e) > -1 !== n;
                    })
                  : w.filter(t, e, n);
          }
          ((w.filter = function (e, t, n) {
            var r = t[0];
            return (
              n && (e = ":not(" + e + ")"),
              1 === t.length && 1 === r.nodeType
                ? w.find.matchesSelector(r, e)
                  ? [r]
                  : []
                : w.find.matches(
                    e,
                    w.grep(t, function (e) {
                      return 1 === e.nodeType;
                    }),
                  )
            );
          }),
            w.fn.extend({
              find: function (e) {
                var t,
                  n,
                  r = this.length,
                  a = this;
                if ("string" != typeof e)
                  return this.pushStack(
                    w(e).filter(function () {
                      for (t = 0; t < r; t++)
                        if (w.contains(a[t], this)) return !0;
                    }),
                  );
                for (n = this.pushStack([]), t = 0; t < r; t++)
                  w.find(e, a[t], n);
                return r > 1 ? w.uniqueSort(n) : n;
              },
              filter: function (e) {
                return this.pushStack(O(this, e || [], !1));
              },
              not: function (e) {
                return this.pushStack(O(this, e || [], !0));
              },
              is: function (e) {
                return !!O(
                  this,
                  "string" == typeof e && x.test(e) ? w(e) : e || [],
                  !1,
                ).length;
              },
            }));
          var P,
            E = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
          (((w.fn.init = function (e, t, n) {
            var r, a;
            if (!e) return this;
            if (((n = n || P), "string" == typeof e)) {
              if (
                !(r =
                  "<" === e[0] && ">" === e[e.length - 1] && e.length >= 3
                    ? [null, e, null]
                    : E.exec(e)) ||
                (!r[1] && t)
              )
                return !t || t.jquery
                  ? (t || n).find(e)
                  : this.constructor(t).find(e);
              if (r[1]) {
                if (
                  ((t = t instanceof w ? t[0] : t),
                  w.merge(
                    this,
                    w.parseHTML(
                      r[1],
                      t && t.nodeType ? t.ownerDocument || t : L,
                      !0,
                    ),
                  ),
                  H.test(r[1]) && w.isPlainObject(t))
                )
                  for (r in t) y(this[r]) ? this[r](t[r]) : this.attr(r, t[r]);
                return this;
              }
              return (
                (a = L.getElementById(r[2])) &&
                  ((this[0] = a), (this.length = 1)),
                this
              );
            }
            return e.nodeType
              ? ((this[0] = e), (this.length = 1), this)
              : y(e)
                ? void 0 !== n.ready
                  ? n.ready(e)
                  : e(w)
                : w.makeArray(e, this);
          }).prototype = w.fn),
            (P = w(L)));
          var A = /^(?:parents|prev(?:Until|All))/,
            W = { children: !0, contents: !0, next: !0, prev: !0 };
          function C(e, t) {
            for (; (e = e[t]) && 1 !== e.nodeType; );
            return e;
          }
          (w.fn.extend({
            has: function (e) {
              var t = w(e, this),
                n = t.length;
              return this.filter(function () {
                for (var e = 0; e < n; e++)
                  if (w.contains(this, t[e])) return !0;
              });
            },
            closest: function (e, t) {
              var n,
                r = 0,
                a = this.length,
                s = [],
                i = "string" != typeof e && w(e);
              if (!x.test(e))
                for (; r < a; r++)
                  for (n = this[r]; n && n !== t; n = n.parentNode)
                    if (
                      n.nodeType < 11 &&
                      (i
                        ? i.index(n) > -1
                        : 1 === n.nodeType && w.find.matchesSelector(n, e))
                    ) {
                      s.push(n);
                      break;
                    }
              return this.pushStack(s.length > 1 ? w.uniqueSort(s) : s);
            },
            index: function (e) {
              return e
                ? "string" == typeof e
                  ? l.call(w(e), this[0])
                  : l.call(this, e.jquery ? e[0] : e)
                : this[0] && this[0].parentNode
                  ? this.first().prevAll().length
                  : -1;
            },
            add: function (e, t) {
              return this.pushStack(w.uniqueSort(w.merge(this.get(), w(e, t))));
            },
            addBack: function (e) {
              return this.add(
                null == e ? this.prevObject : this.prevObject.filter(e),
              );
            },
          }),
            w.each(
              {
                parent: function (e) {
                  var t = e.parentNode;
                  return t && 11 !== t.nodeType ? t : null;
                },
                parents: function (e) {
                  return T(e, "parentNode");
                },
                parentsUntil: function (e, t, n) {
                  return T(e, "parentNode", n);
                },
                next: function (e) {
                  return C(e, "nextSibling");
                },
                prev: function (e) {
                  return C(e, "previousSibling");
                },
                nextAll: function (e) {
                  return T(e, "nextSibling");
                },
                prevAll: function (e) {
                  return T(e, "previousSibling");
                },
                nextUntil: function (e, t, n) {
                  return T(e, "nextSibling", n);
                },
                prevUntil: function (e, t, n) {
                  return T(e, "previousSibling", n);
                },
                siblings: function (e) {
                  return S((e.parentNode || {}).firstChild, e);
                },
                children: function (e) {
                  return S(e.firstChild);
                },
                contents: function (e) {
                  return null != e.contentDocument && i(e.contentDocument)
                    ? e.contentDocument
                    : (j(e, "template") && (e = e.content || e),
                      w.merge([], e.childNodes));
                },
              },
              function (e, t) {
                w.fn[e] = function (n, r) {
                  var a = w.map(this, t, n);
                  return (
                    "Until" !== e.slice(-5) && (r = n),
                    r && "string" == typeof r && (a = w.filter(r, a)),
                    this.length > 1 &&
                      (W[e] || w.uniqueSort(a), A.test(e) && a.reverse()),
                    this.pushStack(a)
                  );
                };
              },
            ));
          var F = /[^\x20\t\r\n\f]+/g;
          function N(e) {
            return e;
          }
          function R(e) {
            throw e;
          }
          function z(e, t, n, r) {
            var a;
            try {
              e && y((a = e.promise))
                ? a.call(e).done(t).fail(n)
                : e && y((a = e.then))
                  ? a.call(e, t, n)
                  : t.apply(void 0, [e].slice(r));
            } catch (e) {
              n.apply(void 0, [e]);
            }
          }
          ((w.Callbacks = function (e) {
            e =
              "string" == typeof e
                ? (function (e) {
                    var t = {};
                    return (
                      w.each(e.match(F) || [], function (e, n) {
                        t[n] = !0;
                      }),
                      t
                    );
                  })(e)
                : w.extend({}, e);
            var t,
              n,
              r,
              a,
              s = [],
              i = [],
              o = -1,
              u = function () {
                for (a = a || e.once, r = t = !0; i.length; o = -1)
                  for (n = i.shift(); ++o < s.length; )
                    !1 === s[o].apply(n[0], n[1]) &&
                      e.stopOnFalse &&
                      ((o = s.length), (n = !1));
                (e.memory || (n = !1), (t = !1), a && (s = n ? [] : ""));
              },
              d = {
                add: function () {
                  return (
                    s &&
                      (n && !t && ((o = s.length - 1), i.push(n)),
                      (function t(n) {
                        w.each(n, function (n, r) {
                          y(r)
                            ? (e.unique && d.has(r)) || s.push(r)
                            : r && r.length && "string" !== v(r) && t(r);
                        });
                      })(arguments),
                      n && !t && u()),
                    this
                  );
                },
                remove: function () {
                  return (
                    w.each(arguments, function (e, t) {
                      for (var n; (n = w.inArray(t, s, n)) > -1; )
                        (s.splice(n, 1), n <= o && o--);
                    }),
                    this
                  );
                },
                has: function (e) {
                  return e ? w.inArray(e, s) > -1 : s.length > 0;
                },
                empty: function () {
                  return (s && (s = []), this);
                },
                disable: function () {
                  return ((a = i = []), (s = n = ""), this);
                },
                disabled: function () {
                  return !s;
                },
                lock: function () {
                  return ((a = i = []), n || t || (s = n = ""), this);
                },
                locked: function () {
                  return !!a;
                },
                fireWith: function (e, n) {
                  return (
                    a ||
                      ((n = [e, (n = n || []).slice ? n.slice() : n]),
                      i.push(n),
                      t || u()),
                    this
                  );
                },
                fire: function () {
                  return (d.fireWith(this, arguments), this);
                },
                fired: function () {
                  return !!r;
                },
              };
            return d;
          }),
            w.extend({
              Deferred: function (e) {
                var t = [
                    [
                      "notify",
                      "progress",
                      w.Callbacks("memory"),
                      w.Callbacks("memory"),
                      2,
                    ],
                    [
                      "resolve",
                      "done",
                      w.Callbacks("once memory"),
                      w.Callbacks("once memory"),
                      0,
                      "resolved",
                    ],
                    [
                      "reject",
                      "fail",
                      w.Callbacks("once memory"),
                      w.Callbacks("once memory"),
                      1,
                      "rejected",
                    ],
                  ],
                  n = "pending",
                  a = {
                    state: function () {
                      return n;
                    },
                    always: function () {
                      return (s.done(arguments).fail(arguments), this);
                    },
                    catch: function (e) {
                      return a.then(null, e);
                    },
                    pipe: function () {
                      var e = arguments;
                      return w
                        .Deferred(function (n) {
                          (w.each(t, function (t, r) {
                            var a = y(e[r[4]]) && e[r[4]];
                            s[r[1]](function () {
                              var e = a && a.apply(this, arguments);
                              e && y(e.promise)
                                ? e
                                    .promise()
                                    .progress(n.notify)
                                    .done(n.resolve)
                                    .fail(n.reject)
                                : n[r[0] + "With"](this, a ? [e] : arguments);
                            });
                          }),
                            (e = null));
                        })
                        .promise();
                    },
                    then: function (e, n, a) {
                      var s = 0;
                      function i(e, t, n, a) {
                        return function () {
                          var o = this,
                            u = arguments,
                            d = function () {
                              var r, d;
                              if (!(e < s)) {
                                if ((r = n.apply(o, u)) === t.promise())
                                  throw new TypeError(
                                    "Thenable self-resolution",
                                  );
                                ((d =
                                  r &&
                                  ("object" == typeof r ||
                                    "function" == typeof r) &&
                                  r.then),
                                  y(d)
                                    ? a
                                      ? d.call(r, i(s, t, N, a), i(s, t, R, a))
                                      : (s++,
                                        d.call(
                                          r,
                                          i(s, t, N, a),
                                          i(s, t, R, a),
                                          i(s, t, N, t.notifyWith),
                                        ))
                                    : (n !== N && ((o = void 0), (u = [r])),
                                      (a || t.resolveWith)(o, u)));
                              }
                            },
                            l = a
                              ? d
                              : function () {
                                  try {
                                    d();
                                  } catch (r) {
                                    (w.Deferred.exceptionHook &&
                                      w.Deferred.exceptionHook(r, l.stackTrace),
                                      e + 1 >= s &&
                                        (n !== R && ((o = void 0), (u = [r])),
                                        t.rejectWith(o, u)));
                                  }
                                };
                          e
                            ? l()
                            : (w.Deferred.getStackHook &&
                                (l.stackTrace = w.Deferred.getStackHook()),
                              r.setTimeout(l));
                        };
                      }
                      return w
                        .Deferred(function (r) {
                          (t[0][3].add(i(0, r, y(a) ? a : N, r.notifyWith)),
                            t[1][3].add(i(0, r, y(e) ? e : N)),
                            t[2][3].add(i(0, r, y(n) ? n : R)));
                        })
                        .promise();
                    },
                    promise: function (e) {
                      return null != e ? w.extend(e, a) : a;
                    },
                  },
                  s = {};
                return (
                  w.each(t, function (e, r) {
                    var i = r[2],
                      o = r[5];
                    ((a[r[1]] = i.add),
                      o &&
                        i.add(
                          function () {
                            n = o;
                          },
                          t[3 - e][2].disable,
                          t[3 - e][3].disable,
                          t[0][2].lock,
                          t[0][3].lock,
                        ),
                      i.add(r[3].fire),
                      (s[r[0]] = function () {
                        return (
                          s[r[0] + "With"](
                            this === s ? void 0 : this,
                            arguments,
                          ),
                          this
                        );
                      }),
                      (s[r[0] + "With"] = i.fireWith));
                  }),
                  a.promise(s),
                  e && e.call(s, s),
                  s
                );
              },
              when: function (e) {
                var t = arguments.length,
                  n = t,
                  r = Array(n),
                  a = o.call(arguments),
                  s = w.Deferred(),
                  i = function (e) {
                    return function (n) {
                      ((r[e] = this),
                        (a[e] = arguments.length > 1 ? o.call(arguments) : n),
                        --t || s.resolveWith(r, a));
                    };
                  };
                if (
                  t <= 1 &&
                  (z(e, s.done(i(n)).resolve, s.reject, !t),
                  "pending" === s.state() || y(a[n] && a[n].then))
                )
                  return s.then();
                for (; n--; ) z(a[n], i(n), s.reject);
                return s.promise();
              },
            }));
          var I = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
          ((w.Deferred.exceptionHook = function (e, t) {
            r.console &&
              r.console.warn &&
              e &&
              I.test(e.name) &&
              r.console.warn(
                "jQuery.Deferred exception: " + e.message,
                e.stack,
                t,
              );
          }),
            (w.readyException = function (e) {
              r.setTimeout(function () {
                throw e;
              });
            }));
          var q = w.Deferred();
          function J() {
            (L.removeEventListener("DOMContentLoaded", J),
              r.removeEventListener("load", J),
              w.ready());
          }
          ((w.fn.ready = function (e) {
            return (
              q.then(e).catch(function (e) {
                w.readyException(e);
              }),
              this
            );
          }),
            w.extend({
              isReady: !1,
              readyWait: 1,
              ready: function (e) {
                (!0 === e ? --w.readyWait : w.isReady) ||
                  ((w.isReady = !0),
                  (!0 !== e && --w.readyWait > 0) || q.resolveWith(L, [w]));
              },
            }),
            (w.ready.then = q.then),
            "complete" === L.readyState ||
            ("loading" !== L.readyState && !L.documentElement.doScroll)
              ? r.setTimeout(w.ready)
              : (L.addEventListener("DOMContentLoaded", J),
                r.addEventListener("load", J)));
          var B = function (e, t, n, r, a, s, i) {
              var o = 0,
                u = e.length,
                d = null == n;
              if ("object" === v(n))
                for (o in ((a = !0), n)) B(e, t, o, n[o], !0, s, i);
              else if (
                void 0 !== r &&
                ((a = !0),
                y(r) || (i = !0),
                d &&
                  (i
                    ? (t.call(e, r), (t = null))
                    : ((d = t),
                      (t = function (e, t, n) {
                        return d.call(w(e), n);
                      }))),
                t)
              )
                for (; o < u; o++)
                  t(e[o], n, i ? r : r.call(e[o], o, t(e[o], n)));
              return a ? e : d ? t.call(e) : u ? t(e[0], n) : s;
            },
            U = /^-ms-/,
            K = /-([a-z])/g;
          function G(e, t) {
            return t.toUpperCase();
          }
          function V(e) {
            return e.replace(U, "ms-").replace(K, G);
          }
          var $ = function (e) {
            return 1 === e.nodeType || 9 === e.nodeType || !+e.nodeType;
          };
          function Z() {
            this.expando = w.expando + Z.uid++;
          }
          ((Z.uid = 1),
            (Z.prototype = {
              cache: function (e) {
                var t = e[this.expando];
                return (
                  t ||
                    ((t = {}),
                    $(e) &&
                      (e.nodeType
                        ? (e[this.expando] = t)
                        : Object.defineProperty(e, this.expando, {
                            value: t,
                            configurable: !0,
                          }))),
                  t
                );
              },
              set: function (e, t, n) {
                var r,
                  a = this.cache(e);
                if ("string" == typeof t) a[V(t)] = n;
                else for (r in t) a[V(r)] = t[r];
                return a;
              },
              get: function (e, t) {
                return void 0 === t
                  ? this.cache(e)
                  : e[this.expando] && e[this.expando][V(t)];
              },
              access: function (e, t, n) {
                return void 0 === t ||
                  (t && "string" == typeof t && void 0 === n)
                  ? this.get(e, t)
                  : (this.set(e, t, n), void 0 !== n ? n : t);
              },
              remove: function (e, t) {
                var n,
                  r = e[this.expando];
                if (void 0 !== r) {
                  if (void 0 !== t) {
                    n = (t = Array.isArray(t)
                      ? t.map(V)
                      : (t = V(t)) in r
                        ? [t]
                        : t.match(F) || []).length;
                    for (; n--; ) delete r[t[n]];
                  }
                  (void 0 === t || w.isEmptyObject(r)) &&
                    (e.nodeType
                      ? (e[this.expando] = void 0)
                      : delete e[this.expando]);
                }
              },
              hasData: function (e) {
                var t = e[this.expando];
                return void 0 !== t && !w.isEmptyObject(t);
              },
            }));
          var X = new Z(),
            Q = new Z(),
            ee = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
            te = /[A-Z]/g;
          function ne(e, t, n) {
            var r;
            if (void 0 === n && 1 === e.nodeType)
              if (
                ((r = "data-" + t.replace(te, "-$&").toLowerCase()),
                "string" == typeof (n = e.getAttribute(r)))
              ) {
                try {
                  n = (function (e) {
                    return (
                      "true" === e ||
                      ("false" !== e &&
                        ("null" === e
                          ? null
                          : e === +e + ""
                            ? +e
                            : ee.test(e)
                              ? JSON.parse(e)
                              : e))
                    );
                  })(n);
                } catch (e) {}
                Q.set(e, t, n);
              } else n = void 0;
            return n;
          }
          (w.extend({
            hasData: function (e) {
              return Q.hasData(e) || X.hasData(e);
            },
            data: function (e, t, n) {
              return Q.access(e, t, n);
            },
            removeData: function (e, t) {
              Q.remove(e, t);
            },
            _data: function (e, t, n) {
              return X.access(e, t, n);
            },
            _removeData: function (e, t) {
              X.remove(e, t);
            },
          }),
            w.fn.extend({
              data: function (e, t) {
                var n,
                  r,
                  a,
                  s = this[0],
                  i = s && s.attributes;
                if (void 0 === e) {
                  if (
                    this.length &&
                    ((a = Q.get(s)),
                    1 === s.nodeType && !X.get(s, "hasDataAttrs"))
                  ) {
                    for (n = i.length; n--; )
                      i[n] &&
                        0 === (r = i[n].name).indexOf("data-") &&
                        ((r = V(r.slice(5))), ne(s, r, a[r]));
                    X.set(s, "hasDataAttrs", !0);
                  }
                  return a;
                }
                return "object" == typeof e
                  ? this.each(function () {
                      Q.set(this, e);
                    })
                  : B(
                      this,
                      function (t) {
                        var n;
                        if (s && void 0 === t)
                          return void 0 !== (n = Q.get(s, e)) ||
                            void 0 !== (n = ne(s, e))
                            ? n
                            : void 0;
                        this.each(function () {
                          Q.set(this, e, t);
                        });
                      },
                      null,
                      t,
                      arguments.length > 1,
                      null,
                      !0,
                    );
              },
              removeData: function (e) {
                return this.each(function () {
                  Q.remove(this, e);
                });
              },
            }),
            w.extend({
              queue: function (e, t, n) {
                var r;
                if (e)
                  return (
                    (t = (t || "fx") + "queue"),
                    (r = X.get(e, t)),
                    n &&
                      (!r || Array.isArray(n)
                        ? (r = X.access(e, t, w.makeArray(n)))
                        : r.push(n)),
                    r || []
                  );
              },
              dequeue: function (e, t) {
                t = t || "fx";
                var n = w.queue(e, t),
                  r = n.length,
                  a = n.shift(),
                  s = w._queueHooks(e, t);
                ("inprogress" === a && ((a = n.shift()), r--),
                  a &&
                    ("fx" === t && n.unshift("inprogress"),
                    delete s.stop,
                    a.call(
                      e,
                      function () {
                        w.dequeue(e, t);
                      },
                      s,
                    )),
                  !r && s && s.empty.fire());
              },
              _queueHooks: function (e, t) {
                var n = t + "queueHooks";
                return (
                  X.get(e, n) ||
                  X.access(e, n, {
                    empty: w.Callbacks("once memory").add(function () {
                      X.remove(e, [t + "queue", n]);
                    }),
                  })
                );
              },
            }),
            w.fn.extend({
              queue: function (e, t) {
                var n = 2;
                return (
                  "string" != typeof e && ((t = e), (e = "fx"), n--),
                  arguments.length < n
                    ? w.queue(this[0], e)
                    : void 0 === t
                      ? this
                      : this.each(function () {
                          var n = w.queue(this, e, t);
                          (w._queueHooks(this, e),
                            "fx" === e &&
                              "inprogress" !== n[0] &&
                              w.dequeue(this, e));
                        })
                );
              },
              dequeue: function (e) {
                return this.each(function () {
                  w.dequeue(this, e);
                });
              },
              clearQueue: function (e) {
                return this.queue(e || "fx", []);
              },
              promise: function (e, t) {
                var n,
                  r = 1,
                  a = w.Deferred(),
                  s = this,
                  i = this.length,
                  o = function () {
                    --r || a.resolveWith(s, [s]);
                  };
                for (
                  "string" != typeof e && ((t = e), (e = void 0)),
                    e = e || "fx";
                  i--;
                )
                  (n = X.get(s[i], e + "queueHooks")) &&
                    n.empty &&
                    (r++, n.empty.add(o));
                return (o(), a.promise(t));
              },
            }));
          var re = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,
            ae = new RegExp("^(?:([+-])=|)(" + re + ")([a-z%]*)$", "i"),
            se = ["Top", "Right", "Bottom", "Left"],
            ie = L.documentElement,
            oe = function (e) {
              return w.contains(e.ownerDocument, e);
            },
            ue = { composed: !0 };
          ie.getRootNode &&
            (oe = function (e) {
              return (
                w.contains(e.ownerDocument, e) ||
                e.getRootNode(ue) === e.ownerDocument
              );
            });
          var de = function (e, t) {
            return (
              "none" === (e = t || e).style.display ||
              ("" === e.style.display &&
                oe(e) &&
                "none" === w.css(e, "display"))
            );
          };
          function le(e, t, n, r) {
            var a,
              s,
              i = 20,
              o = r
                ? function () {
                    return r.cur();
                  }
                : function () {
                    return w.css(e, t, "");
                  },
              u = o(),
              d = (n && n[3]) || (w.cssNumber[t] ? "" : "px"),
              l =
                e.nodeType &&
                (w.cssNumber[t] || ("px" !== d && +u)) &&
                ae.exec(w.css(e, t));
            if (l && l[3] !== d) {
              for (u /= 2, d = d || l[3], l = +u || 1; i--; )
                (w.style(e, t, l + d),
                  (1 - s) * (1 - (s = o() / u || 0.5)) <= 0 && (i = 0),
                  (l /= s));
              ((l *= 2), w.style(e, t, l + d), (n = n || []));
            }
            return (
              n &&
                ((l = +l || +u || 0),
                (a = n[1] ? l + (n[1] + 1) * n[2] : +n[2]),
                r && ((r.unit = d), (r.start = l), (r.end = a))),
              a
            );
          }
          var ce = {};
          function _e(e) {
            var t,
              n = e.ownerDocument,
              r = e.nodeName,
              a = ce[r];
            return (
              a ||
              ((t = n.body.appendChild(n.createElement(r))),
              (a = w.css(t, "display")),
              t.parentNode.removeChild(t),
              "none" === a && (a = "block"),
              (ce[r] = a),
              a)
            );
          }
          function me(e, t) {
            for (var n, r, a = [], s = 0, i = e.length; s < i; s++)
              (r = e[s]).style &&
                ((n = r.style.display),
                t
                  ? ("none" === n &&
                      ((a[s] = X.get(r, "display") || null),
                      a[s] || (r.style.display = "")),
                    "" === r.style.display && de(r) && (a[s] = _e(r)))
                  : "none" !== n && ((a[s] = "none"), X.set(r, "display", n)));
            for (s = 0; s < i; s++) null != a[s] && (e[s].style.display = a[s]);
            return e;
          }
          w.fn.extend({
            show: function () {
              return me(this, !0);
            },
            hide: function () {
              return me(this);
            },
            toggle: function (e) {
              return "boolean" == typeof e
                ? e
                  ? this.show()
                  : this.hide()
                : this.each(function () {
                    de(this) ? w(this).show() : w(this).hide();
                  });
            },
          });
          var he,
            fe,
            pe = /^(?:checkbox|radio)$/i,
            ye = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i,
            Me = /^$|^module$|\/(?:java|ecma)script/i;
          ((he = L.createDocumentFragment().appendChild(
            L.createElement("div"),
          )),
            (fe = L.createElement("input")).setAttribute("type", "radio"),
            fe.setAttribute("checked", "checked"),
            fe.setAttribute("name", "t"),
            he.appendChild(fe),
            (p.checkClone = he.cloneNode(!0).cloneNode(!0).lastChild.checked),
            (he.innerHTML = "<textarea>x</textarea>"),
            (p.noCloneChecked = !!he.cloneNode(!0).lastChild.defaultValue),
            (he.innerHTML = "<option></option>"),
            (p.option = !!he.lastChild));
          var Le = {
            thead: [1, "<table>", "</table>"],
            col: [2, "<table><colgroup>", "</colgroup></table>"],
            tr: [2, "<table><tbody>", "</tbody></table>"],
            td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
            _default: [0, "", ""],
          };
          function ge(e, t) {
            var n;
            return (
              (n =
                void 0 !== e.getElementsByTagName
                  ? e.getElementsByTagName(t || "*")
                  : void 0 !== e.querySelectorAll
                    ? e.querySelectorAll(t || "*")
                    : []),
              void 0 === t || (t && j(e, t)) ? w.merge([e], n) : n
            );
          }
          function Ye(e, t) {
            for (var n = 0, r = e.length; n < r; n++)
              X.set(e[n], "globalEval", !t || X.get(t[n], "globalEval"));
          }
          ((Le.tbody = Le.tfoot = Le.colgroup = Le.caption = Le.thead),
            (Le.th = Le.td),
            p.option ||
              (Le.optgroup = Le.option =
                [1, "<select multiple='multiple'>", "</select>"]));
          var ve = /<|&#?\w+;/;
          function ke(e, t, n, r, a) {
            for (
              var s,
                i,
                o,
                u,
                d,
                l,
                c = t.createDocumentFragment(),
                _ = [],
                m = 0,
                h = e.length;
              m < h;
              m++
            )
              if ((s = e[m]) || 0 === s)
                if ("object" === v(s)) w.merge(_, s.nodeType ? [s] : s);
                else if (ve.test(s)) {
                  for (
                    i = i || c.appendChild(t.createElement("div")),
                      o = (ye.exec(s) || ["", ""])[1].toLowerCase(),
                      u = Le[o] || Le._default,
                      i.innerHTML = u[1] + w.htmlPrefilter(s) + u[2],
                      l = u[0];
                    l--;
                  )
                    i = i.lastChild;
                  (w.merge(_, i.childNodes),
                    ((i = c.firstChild).textContent = ""));
                } else _.push(t.createTextNode(s));
            for (c.textContent = "", m = 0; (s = _[m++]); )
              if (r && w.inArray(s, r) > -1) a && a.push(s);
              else if (
                ((d = oe(s)),
                (i = ge(c.appendChild(s), "script")),
                d && Ye(i),
                n)
              )
                for (l = 0; (s = i[l++]); ) Me.test(s.type || "") && n.push(s);
            return c;
          }
          var we = /^([^.]*)(?:\.(.+)|)/;
          function De() {
            return !0;
          }
          function be() {
            return !1;
          }
          function Te(e, t) {
            return (
              (e ===
                (function () {
                  try {
                    return L.activeElement;
                  } catch (e) {}
                })()) ==
              ("focus" === t)
            );
          }
          function Se(e, t, n, r, a, s) {
            var i, o;
            if ("object" == typeof t) {
              for (o in ("string" != typeof n && ((r = r || n), (n = void 0)),
              t))
                Se(e, o, n, r, t[o], s);
              return e;
            }
            if (
              (null == r && null == a
                ? ((a = n), (r = n = void 0))
                : null == a &&
                  ("string" == typeof n
                    ? ((a = r), (r = void 0))
                    : ((a = r), (r = n), (n = void 0))),
              !1 === a)
            )
              a = be;
            else if (!a) return e;
            return (
              1 === s &&
                ((i = a),
                ((a = function (e) {
                  return (w().off(e), i.apply(this, arguments));
                }).guid = i.guid || (i.guid = w.guid++))),
              e.each(function () {
                w.event.add(this, t, a, r, n);
              })
            );
          }
          function xe(e, t, n) {
            n
              ? (X.set(e, t, !1),
                w.event.add(e, t, {
                  namespace: !1,
                  handler: function (e) {
                    var r,
                      a,
                      s = X.get(this, t);
                    if (1 & e.isTrigger && this[t]) {
                      if (s.length)
                        (w.event.special[t] || {}).delegateType &&
                          e.stopPropagation();
                      else if (
                        ((s = o.call(arguments)),
                        X.set(this, t, s),
                        (r = n(this, t)),
                        this[t](),
                        s !== (a = X.get(this, t)) || r
                          ? X.set(this, t, !1)
                          : (a = {}),
                        s !== a)
                      )
                        return (
                          e.stopImmediatePropagation(),
                          e.preventDefault(),
                          a && a.value
                        );
                    } else
                      s.length &&
                        (X.set(this, t, {
                          value: w.event.trigger(
                            w.extend(s[0], w.Event.prototype),
                            s.slice(1),
                            this,
                          ),
                        }),
                        e.stopImmediatePropagation());
                  },
                }))
              : void 0 === X.get(e, t) && w.event.add(e, t, De);
          }
          ((w.event = {
            global: {},
            add: function (e, t, n, r, a) {
              var s,
                i,
                o,
                u,
                d,
                l,
                c,
                _,
                m,
                h,
                f,
                p = X.get(e);
              if ($(e))
                for (
                  n.handler && ((n = (s = n).handler), (a = s.selector)),
                    a && w.find.matchesSelector(ie, a),
                    n.guid || (n.guid = w.guid++),
                    (u = p.events) || (u = p.events = Object.create(null)),
                    (i = p.handle) ||
                      (i = p.handle =
                        function (t) {
                          return void 0 !== w && w.event.triggered !== t.type
                            ? w.event.dispatch.apply(e, arguments)
                            : void 0;
                        }),
                    d = (t = (t || "").match(F) || [""]).length;
                  d--;
                )
                  ((m = f = (o = we.exec(t[d]) || [])[1]),
                    (h = (o[2] || "").split(".").sort()),
                    m &&
                      ((c = w.event.special[m] || {}),
                      (m = (a ? c.delegateType : c.bindType) || m),
                      (c = w.event.special[m] || {}),
                      (l = w.extend(
                        {
                          type: m,
                          origType: f,
                          data: r,
                          handler: n,
                          guid: n.guid,
                          selector: a,
                          needsContext: a && w.expr.match.needsContext.test(a),
                          namespace: h.join("."),
                        },
                        s,
                      )),
                      (_ = u[m]) ||
                        (((_ = u[m] = []).delegateCount = 0),
                        (c.setup && !1 !== c.setup.call(e, r, h, i)) ||
                          (e.addEventListener && e.addEventListener(m, i))),
                      c.add &&
                        (c.add.call(e, l),
                        l.handler.guid || (l.handler.guid = n.guid)),
                      a ? _.splice(_.delegateCount++, 0, l) : _.push(l),
                      (w.event.global[m] = !0)));
            },
            remove: function (e, t, n, r, a) {
              var s,
                i,
                o,
                u,
                d,
                l,
                c,
                _,
                m,
                h,
                f,
                p = X.hasData(e) && X.get(e);
              if (p && (u = p.events)) {
                for (d = (t = (t || "").match(F) || [""]).length; d--; )
                  if (
                    ((m = f = (o = we.exec(t[d]) || [])[1]),
                    (h = (o[2] || "").split(".").sort()),
                    m)
                  ) {
                    for (
                      c = w.event.special[m] || {},
                        _ =
                          u[(m = (r ? c.delegateType : c.bindType) || m)] || [],
                        o =
                          o[2] &&
                          new RegExp(
                            "(^|\\.)" + h.join("\\.(?:.*\\.|)") + "(\\.|$)",
                          ),
                        i = s = _.length;
                      s--;
                    )
                      ((l = _[s]),
                        (!a && f !== l.origType) ||
                          (n && n.guid !== l.guid) ||
                          (o && !o.test(l.namespace)) ||
                          (r &&
                            r !== l.selector &&
                            ("**" !== r || !l.selector)) ||
                          (_.splice(s, 1),
                          l.selector && _.delegateCount--,
                          c.remove && c.remove.call(e, l)));
                    i &&
                      !_.length &&
                      ((c.teardown && !1 !== c.teardown.call(e, h, p.handle)) ||
                        w.removeEvent(e, m, p.handle),
                      delete u[m]);
                  } else for (m in u) w.event.remove(e, m + t[d], n, r, !0);
                w.isEmptyObject(u) && X.remove(e, "handle events");
              }
            },
            dispatch: function (e) {
              var t,
                n,
                r,
                a,
                s,
                i,
                o = new Array(arguments.length),
                u = w.event.fix(e),
                d =
                  (X.get(this, "events") || Object.create(null))[u.type] || [],
                l = w.event.special[u.type] || {};
              for (o[0] = u, t = 1; t < arguments.length; t++)
                o[t] = arguments[t];
              if (
                ((u.delegateTarget = this),
                !l.preDispatch || !1 !== l.preDispatch.call(this, u))
              ) {
                for (
                  i = w.event.handlers.call(this, u, d), t = 0;
                  (a = i[t++]) && !u.isPropagationStopped();
                )
                  for (
                    u.currentTarget = a.elem, n = 0;
                    (s = a.handlers[n++]) && !u.isImmediatePropagationStopped();
                  )
                    (u.rnamespace &&
                      !1 !== s.namespace &&
                      !u.rnamespace.test(s.namespace)) ||
                      ((u.handleObj = s),
                      (u.data = s.data),
                      void 0 !==
                        (r = (
                          (w.event.special[s.origType] || {}).handle ||
                          s.handler
                        ).apply(a.elem, o)) &&
                        !1 === (u.result = r) &&
                        (u.preventDefault(), u.stopPropagation()));
                return (
                  l.postDispatch && l.postDispatch.call(this, u),
                  u.result
                );
              }
            },
            handlers: function (e, t) {
              var n,
                r,
                a,
                s,
                i,
                o = [],
                u = t.delegateCount,
                d = e.target;
              if (u && d.nodeType && !("click" === e.type && e.button >= 1))
                for (; d !== this; d = d.parentNode || this)
                  if (
                    1 === d.nodeType &&
                    ("click" !== e.type || !0 !== d.disabled)
                  ) {
                    for (s = [], i = {}, n = 0; n < u; n++)
                      (void 0 === i[(a = (r = t[n]).selector + " ")] &&
                        (i[a] = r.needsContext
                          ? w(a, this).index(d) > -1
                          : w.find(a, this, null, [d]).length),
                        i[a] && s.push(r));
                    s.length && o.push({ elem: d, handlers: s });
                  }
              return (
                (d = this),
                u < t.length && o.push({ elem: d, handlers: t.slice(u) }),
                o
              );
            },
            addProp: function (e, t) {
              Object.defineProperty(w.Event.prototype, e, {
                enumerable: !0,
                configurable: !0,
                get: y(t)
                  ? function () {
                      if (this.originalEvent) return t(this.originalEvent);
                    }
                  : function () {
                      if (this.originalEvent) return this.originalEvent[e];
                    },
                set: function (t) {
                  Object.defineProperty(this, e, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: t,
                  });
                },
              });
            },
            fix: function (e) {
              return e[w.expando] ? e : new w.Event(e);
            },
            special: {
              load: { noBubble: !0 },
              click: {
                setup: function (e) {
                  var t = this || e;
                  return (
                    pe.test(t.type) &&
                      t.click &&
                      j(t, "input") &&
                      xe(t, "click", De),
                    !1
                  );
                },
                trigger: function (e) {
                  var t = this || e;
                  return (
                    pe.test(t.type) &&
                      t.click &&
                      j(t, "input") &&
                      xe(t, "click"),
                    !0
                  );
                },
                _default: function (e) {
                  var t = e.target;
                  return (
                    (pe.test(t.type) &&
                      t.click &&
                      j(t, "input") &&
                      X.get(t, "click")) ||
                    j(t, "a")
                  );
                },
              },
              beforeunload: {
                postDispatch: function (e) {
                  void 0 !== e.result &&
                    e.originalEvent &&
                    (e.originalEvent.returnValue = e.result);
                },
              },
            },
          }),
            (w.removeEvent = function (e, t, n) {
              e.removeEventListener && e.removeEventListener(t, n);
            }),
            (w.Event = function (e, t) {
              if (!(this instanceof w.Event)) return new w.Event(e, t);
              (e && e.type
                ? ((this.originalEvent = e),
                  (this.type = e.type),
                  (this.isDefaultPrevented =
                    e.defaultPrevented ||
                    (void 0 === e.defaultPrevented && !1 === e.returnValue)
                      ? De
                      : be),
                  (this.target =
                    e.target && 3 === e.target.nodeType
                      ? e.target.parentNode
                      : e.target),
                  (this.currentTarget = e.currentTarget),
                  (this.relatedTarget = e.relatedTarget))
                : (this.type = e),
                t && w.extend(this, t),
                (this.timeStamp = (e && e.timeStamp) || Date.now()),
                (this[w.expando] = !0));
            }),
            (w.Event.prototype = {
              constructor: w.Event,
              isDefaultPrevented: be,
              isPropagationStopped: be,
              isImmediatePropagationStopped: be,
              isSimulated: !1,
              preventDefault: function () {
                var e = this.originalEvent;
                ((this.isDefaultPrevented = De),
                  e && !this.isSimulated && e.preventDefault());
              },
              stopPropagation: function () {
                var e = this.originalEvent;
                ((this.isPropagationStopped = De),
                  e && !this.isSimulated && e.stopPropagation());
              },
              stopImmediatePropagation: function () {
                var e = this.originalEvent;
                ((this.isImmediatePropagationStopped = De),
                  e && !this.isSimulated && e.stopImmediatePropagation(),
                  this.stopPropagation());
              },
            }),
            w.each(
              {
                altKey: !0,
                bubbles: !0,
                cancelable: !0,
                changedTouches: !0,
                ctrlKey: !0,
                detail: !0,
                eventPhase: !0,
                metaKey: !0,
                pageX: !0,
                pageY: !0,
                shiftKey: !0,
                view: !0,
                char: !0,
                code: !0,
                charCode: !0,
                key: !0,
                keyCode: !0,
                button: !0,
                buttons: !0,
                clientX: !0,
                clientY: !0,
                offsetX: !0,
                offsetY: !0,
                pointerId: !0,
                pointerType: !0,
                screenX: !0,
                screenY: !0,
                targetTouches: !0,
                toElement: !0,
                touches: !0,
                which: !0,
              },
              w.event.addProp,
            ),
            w.each({ focus: "focusin", blur: "focusout" }, function (e, t) {
              w.event.special[e] = {
                setup: function () {
                  return (xe(this, e, Te), !1);
                },
                trigger: function () {
                  return (xe(this, e), !0);
                },
                _default: function () {
                  return !0;
                },
                delegateType: t,
              };
            }),
            w.each(
              {
                mouseenter: "mouseover",
                mouseleave: "mouseout",
                pointerenter: "pointerover",
                pointerleave: "pointerout",
              },
              function (e, t) {
                w.event.special[e] = {
                  delegateType: t,
                  bindType: t,
                  handle: function (e) {
                    var n,
                      r = this,
                      a = e.relatedTarget,
                      s = e.handleObj;
                    return (
                      (a && (a === r || w.contains(r, a))) ||
                        ((e.type = s.origType),
                        (n = s.handler.apply(this, arguments)),
                        (e.type = t)),
                      n
                    );
                  },
                };
              },
            ),
            w.fn.extend({
              on: function (e, t, n, r) {
                return Se(this, e, t, n, r);
              },
              one: function (e, t, n, r) {
                return Se(this, e, t, n, r, 1);
              },
              off: function (e, t, n) {
                var r, a;
                if (e && e.preventDefault && e.handleObj)
                  return (
                    (r = e.handleObj),
                    w(e.delegateTarget).off(
                      r.namespace ? r.origType + "." + r.namespace : r.origType,
                      r.selector,
                      r.handler,
                    ),
                    this
                  );
                if ("object" == typeof e) {
                  for (a in e) this.off(a, t, e[a]);
                  return this;
                }
                return (
                  (!1 !== t && "function" != typeof t) ||
                    ((n = t), (t = void 0)),
                  !1 === n && (n = be),
                  this.each(function () {
                    w.event.remove(this, e, n, t);
                  })
                );
              },
            }));
          var je = /<script|<style|<link/i,
            He = /checked\s*(?:[^=]|=\s*.checked.)/i,
            Oe = /^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
          function Pe(e, t) {
            return (
              (j(e, "table") &&
                j(11 !== t.nodeType ? t : t.firstChild, "tr") &&
                w(e).children("tbody")[0]) ||
              e
            );
          }
          function Ee(e) {
            return (
              (e.type = (null !== e.getAttribute("type")) + "/" + e.type),
              e
            );
          }
          function Ae(e) {
            return (
              "true/" === (e.type || "").slice(0, 5)
                ? (e.type = e.type.slice(5))
                : e.removeAttribute("type"),
              e
            );
          }
          function We(e, t) {
            var n, r, a, s, i, o;
            if (1 === t.nodeType) {
              if (X.hasData(e) && (o = X.get(e).events))
                for (a in (X.remove(t, "handle events"), o))
                  for (n = 0, r = o[a].length; n < r; n++)
                    w.event.add(t, a, o[a][n]);
              Q.hasData(e) &&
                ((s = Q.access(e)), (i = w.extend({}, s)), Q.set(t, i));
            }
          }
          function Ce(e, t) {
            var n = t.nodeName.toLowerCase();
            "input" === n && pe.test(e.type)
              ? (t.checked = e.checked)
              : ("input" !== n && "textarea" !== n) ||
                (t.defaultValue = e.defaultValue);
          }
          function Fe(e, t, n, r) {
            t = u(t);
            var a,
              s,
              i,
              o,
              d,
              l,
              c = 0,
              _ = e.length,
              m = _ - 1,
              h = t[0],
              f = y(h);
            if (
              f ||
              (_ > 1 && "string" == typeof h && !p.checkClone && He.test(h))
            )
              return e.each(function (a) {
                var s = e.eq(a);
                (f && (t[0] = h.call(this, a, s.html())), Fe(s, t, n, r));
              });
            if (
              _ &&
              ((s = (a = ke(t, e[0].ownerDocument, !1, e, r)).firstChild),
              1 === a.childNodes.length && (a = s),
              s || r)
            ) {
              for (o = (i = w.map(ge(a, "script"), Ee)).length; c < _; c++)
                ((d = a),
                  c !== m &&
                    ((d = w.clone(d, !0, !0)),
                    o && w.merge(i, ge(d, "script"))),
                  n.call(e[c], d, c));
              if (o)
                for (
                  l = i[i.length - 1].ownerDocument, w.map(i, Ae), c = 0;
                  c < o;
                  c++
                )
                  ((d = i[c]),
                    Me.test(d.type || "") &&
                      !X.access(d, "globalEval") &&
                      w.contains(l, d) &&
                      (d.src && "module" !== (d.type || "").toLowerCase()
                        ? w._evalUrl &&
                          !d.noModule &&
                          w._evalUrl(
                            d.src,
                            { nonce: d.nonce || d.getAttribute("nonce") },
                            l,
                          )
                        : Y(d.textContent.replace(Oe, ""), d, l)));
            }
            return e;
          }
          function Ne(e, t, n) {
            for (
              var r, a = t ? w.filter(t, e) : e, s = 0;
              null != (r = a[s]);
              s++
            )
              (n || 1 !== r.nodeType || w.cleanData(ge(r)),
                r.parentNode &&
                  (n && oe(r) && Ye(ge(r, "script")),
                  r.parentNode.removeChild(r)));
            return e;
          }
          (w.extend({
            htmlPrefilter: function (e) {
              return e;
            },
            clone: function (e, t, n) {
              var r,
                a,
                s,
                i,
                o = e.cloneNode(!0),
                u = oe(e);
              if (
                !(
                  p.noCloneChecked ||
                  (1 !== e.nodeType && 11 !== e.nodeType) ||
                  w.isXMLDoc(e)
                )
              )
                for (i = ge(o), r = 0, a = (s = ge(e)).length; r < a; r++)
                  Ce(s[r], i[r]);
              if (t)
                if (n)
                  for (
                    s = s || ge(e), i = i || ge(o), r = 0, a = s.length;
                    r < a;
                    r++
                  )
                    We(s[r], i[r]);
                else We(e, o);
              return (
                (i = ge(o, "script")).length > 0 &&
                  Ye(i, !u && ge(e, "script")),
                o
              );
            },
            cleanData: function (e) {
              for (
                var t, n, r, a = w.event.special, s = 0;
                void 0 !== (n = e[s]);
                s++
              )
                if ($(n)) {
                  if ((t = n[X.expando])) {
                    if (t.events)
                      for (r in t.events)
                        a[r]
                          ? w.event.remove(n, r)
                          : w.removeEvent(n, r, t.handle);
                    n[X.expando] = void 0;
                  }
                  n[Q.expando] && (n[Q.expando] = void 0);
                }
            },
          }),
            w.fn.extend({
              detach: function (e) {
                return Ne(this, e, !0);
              },
              remove: function (e) {
                return Ne(this, e);
              },
              text: function (e) {
                return B(
                  this,
                  function (e) {
                    return void 0 === e
                      ? w.text(this)
                      : this.empty().each(function () {
                          (1 !== this.nodeType &&
                            11 !== this.nodeType &&
                            9 !== this.nodeType) ||
                            (this.textContent = e);
                        });
                  },
                  null,
                  e,
                  arguments.length,
                );
              },
              append: function () {
                return Fe(this, arguments, function (e) {
                  (1 !== this.nodeType &&
                    11 !== this.nodeType &&
                    9 !== this.nodeType) ||
                    Pe(this, e).appendChild(e);
                });
              },
              prepend: function () {
                return Fe(this, arguments, function (e) {
                  if (
                    1 === this.nodeType ||
                    11 === this.nodeType ||
                    9 === this.nodeType
                  ) {
                    var t = Pe(this, e);
                    t.insertBefore(e, t.firstChild);
                  }
                });
              },
              before: function () {
                return Fe(this, arguments, function (e) {
                  this.parentNode && this.parentNode.insertBefore(e, this);
                });
              },
              after: function () {
                return Fe(this, arguments, function (e) {
                  this.parentNode &&
                    this.parentNode.insertBefore(e, this.nextSibling);
                });
              },
              empty: function () {
                for (var e, t = 0; null != (e = this[t]); t++)
                  1 === e.nodeType &&
                    (w.cleanData(ge(e, !1)), (e.textContent = ""));
                return this;
              },
              clone: function (e, t) {
                return (
                  (e = null != e && e),
                  (t = null == t ? e : t),
                  this.map(function () {
                    return w.clone(this, e, t);
                  })
                );
              },
              html: function (e) {
                return B(
                  this,
                  function (e) {
                    var t = this[0] || {},
                      n = 0,
                      r = this.length;
                    if (void 0 === e && 1 === t.nodeType) return t.innerHTML;
                    if (
                      "string" == typeof e &&
                      !je.test(e) &&
                      !Le[(ye.exec(e) || ["", ""])[1].toLowerCase()]
                    ) {
                      e = w.htmlPrefilter(e);
                      try {
                        for (; n < r; n++)
                          1 === (t = this[n] || {}).nodeType &&
                            (w.cleanData(ge(t, !1)), (t.innerHTML = e));
                        t = 0;
                      } catch (e) {}
                    }
                    t && this.empty().append(e);
                  },
                  null,
                  e,
                  arguments.length,
                );
              },
              replaceWith: function () {
                var e = [];
                return Fe(
                  this,
                  arguments,
                  function (t) {
                    var n = this.parentNode;
                    w.inArray(this, e) < 0 &&
                      (w.cleanData(ge(this)), n && n.replaceChild(t, this));
                  },
                  e,
                );
              },
            }),
            w.each(
              {
                appendTo: "append",
                prependTo: "prepend",
                insertBefore: "before",
                insertAfter: "after",
                replaceAll: "replaceWith",
              },
              function (e, t) {
                w.fn[e] = function (e) {
                  for (
                    var n, r = [], a = w(e), s = a.length - 1, i = 0;
                    i <= s;
                    i++
                  )
                    ((n = i === s ? this : this.clone(!0)),
                      w(a[i])[t](n),
                      d.apply(r, n.get()));
                  return this.pushStack(r);
                };
              },
            ));
          var Re = new RegExp("^(" + re + ")(?!px)[a-z%]+$", "i"),
            ze = function (e) {
              var t = e.ownerDocument.defaultView;
              return ((t && t.opener) || (t = r), t.getComputedStyle(e));
            },
            Ie = function (e, t, n) {
              var r,
                a,
                s = {};
              for (a in t) ((s[a] = e.style[a]), (e.style[a] = t[a]));
              for (a in ((r = n.call(e)), t)) e.style[a] = s[a];
              return r;
            },
            qe = new RegExp(se.join("|"), "i");
          function Je(e, t, n) {
            var r,
              a,
              s,
              i,
              o = e.style;
            return (
              (n = n || ze(e)) &&
                ("" !== (i = n.getPropertyValue(t) || n[t]) ||
                  oe(e) ||
                  (i = w.style(e, t)),
                !p.pixelBoxStyles() &&
                  Re.test(i) &&
                  qe.test(t) &&
                  ((r = o.width),
                  (a = o.minWidth),
                  (s = o.maxWidth),
                  (o.minWidth = o.maxWidth = o.width = i),
                  (i = n.width),
                  (o.width = r),
                  (o.minWidth = a),
                  (o.maxWidth = s))),
              void 0 !== i ? i + "" : i
            );
          }
          function Be(e, t) {
            return {
              get: function () {
                if (!e()) return (this.get = t).apply(this, arguments);
                delete this.get;
              },
            };
          }
          !(function () {
            function e() {
              if (l) {
                ((d.style.cssText =
                  "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0"),
                  (l.style.cssText =
                    "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%"),
                  ie.appendChild(d).appendChild(l));
                var e = r.getComputedStyle(l);
                ((n = "1%" !== e.top),
                  (u = 12 === t(e.marginLeft)),
                  (l.style.right = "60%"),
                  (i = 36 === t(e.right)),
                  (a = 36 === t(e.width)),
                  (l.style.position = "absolute"),
                  (s = 12 === t(l.offsetWidth / 3)),
                  ie.removeChild(d),
                  (l = null));
              }
            }
            function t(e) {
              return Math.round(parseFloat(e));
            }
            var n,
              a,
              s,
              i,
              o,
              u,
              d = L.createElement("div"),
              l = L.createElement("div");
            l.style &&
              ((l.style.backgroundClip = "content-box"),
              (l.cloneNode(!0).style.backgroundClip = ""),
              (p.clearCloneStyle = "content-box" === l.style.backgroundClip),
              w.extend(p, {
                boxSizingReliable: function () {
                  return (e(), a);
                },
                pixelBoxStyles: function () {
                  return (e(), i);
                },
                pixelPosition: function () {
                  return (e(), n);
                },
                reliableMarginLeft: function () {
                  return (e(), u);
                },
                scrollboxSize: function () {
                  return (e(), s);
                },
                reliableTrDimensions: function () {
                  var e, t, n, a;
                  return (
                    null == o &&
                      ((e = L.createElement("table")),
                      (t = L.createElement("tr")),
                      (n = L.createElement("div")),
                      (e.style.cssText =
                        "position:absolute;left:-11111px;border-collapse:separate"),
                      (t.style.cssText = "border:1px solid"),
                      (t.style.height = "1px"),
                      (n.style.height = "9px"),
                      (n.style.display = "block"),
                      ie.appendChild(e).appendChild(t).appendChild(n),
                      (a = r.getComputedStyle(t)),
                      (o =
                        parseInt(a.height, 10) +
                          parseInt(a.borderTopWidth, 10) +
                          parseInt(a.borderBottomWidth, 10) ===
                        t.offsetHeight),
                      ie.removeChild(e)),
                    o
                  );
                },
              }));
          })();
          var Ue = ["Webkit", "Moz", "ms"],
            Ke = L.createElement("div").style,
            Ge = {};
          function Ve(e) {
            return (
              w.cssProps[e] ||
              Ge[e] ||
              (e in Ke
                ? e
                : (Ge[e] =
                    (function (e) {
                      for (
                        var t = e[0].toUpperCase() + e.slice(1), n = Ue.length;
                        n--;
                      )
                        if ((e = Ue[n] + t) in Ke) return e;
                    })(e) || e))
            );
          }
          var $e = /^(none|table(?!-c[ea]).+)/,
            Ze = /^--/,
            Xe = {
              position: "absolute",
              visibility: "hidden",
              display: "block",
            },
            Qe = { letterSpacing: "0", fontWeight: "400" };
          function et(e, t, n) {
            var r = ae.exec(t);
            return r ? Math.max(0, r[2] - (n || 0)) + (r[3] || "px") : t;
          }
          function tt(e, t, n, r, a, s) {
            var i = "width" === t ? 1 : 0,
              o = 0,
              u = 0;
            if (n === (r ? "border" : "content")) return 0;
            for (; i < 4; i += 2)
              ("margin" === n && (u += w.css(e, n + se[i], !0, a)),
                r
                  ? ("content" === n &&
                      (u -= w.css(e, "padding" + se[i], !0, a)),
                    "margin" !== n &&
                      (u -= w.css(e, "border" + se[i] + "Width", !0, a)))
                  : ((u += w.css(e, "padding" + se[i], !0, a)),
                    "padding" !== n
                      ? (u += w.css(e, "border" + se[i] + "Width", !0, a))
                      : (o += w.css(e, "border" + se[i] + "Width", !0, a))));
            return (
              !r &&
                s >= 0 &&
                (u +=
                  Math.max(
                    0,
                    Math.ceil(
                      e["offset" + t[0].toUpperCase() + t.slice(1)] -
                        s -
                        u -
                        o -
                        0.5,
                    ),
                  ) || 0),
              u
            );
          }
          function nt(e, t, n) {
            var r = ze(e),
              a =
                (!p.boxSizingReliable() || n) &&
                "border-box" === w.css(e, "boxSizing", !1, r),
              s = a,
              i = Je(e, t, r),
              o = "offset" + t[0].toUpperCase() + t.slice(1);
            if (Re.test(i)) {
              if (!n) return i;
              i = "auto";
            }
            return (
              ((!p.boxSizingReliable() && a) ||
                (!p.reliableTrDimensions() && j(e, "tr")) ||
                "auto" === i ||
                (!parseFloat(i) && "inline" === w.css(e, "display", !1, r))) &&
                e.getClientRects().length &&
                ((a = "border-box" === w.css(e, "boxSizing", !1, r)),
                (s = o in e) && (i = e[o])),
              (i = parseFloat(i) || 0) +
                tt(e, t, n || (a ? "border" : "content"), s, r, i) +
                "px"
            );
          }
          function rt(e, t, n, r, a) {
            return new rt.prototype.init(e, t, n, r, a);
          }
          (w.extend({
            cssHooks: {
              opacity: {
                get: function (e, t) {
                  if (t) {
                    var n = Je(e, "opacity");
                    return "" === n ? "1" : n;
                  }
                },
              },
            },
            cssNumber: {
              animationIterationCount: !0,
              columnCount: !0,
              fillOpacity: !0,
              flexGrow: !0,
              flexShrink: !0,
              fontWeight: !0,
              gridArea: !0,
              gridColumn: !0,
              gridColumnEnd: !0,
              gridColumnStart: !0,
              gridRow: !0,
              gridRowEnd: !0,
              gridRowStart: !0,
              lineHeight: !0,
              opacity: !0,
              order: !0,
              orphans: !0,
              widows: !0,
              zIndex: !0,
              zoom: !0,
            },
            cssProps: {},
            style: function (e, t, n, r) {
              if (e && 3 !== e.nodeType && 8 !== e.nodeType && e.style) {
                var a,
                  s,
                  i,
                  o = V(t),
                  u = Ze.test(t),
                  d = e.style;
                if (
                  (u || (t = Ve(o)),
                  (i = w.cssHooks[t] || w.cssHooks[o]),
                  void 0 === n)
                )
                  return i && "get" in i && void 0 !== (a = i.get(e, !1, r))
                    ? a
                    : d[t];
                ("string" == (s = typeof n) &&
                  (a = ae.exec(n)) &&
                  a[1] &&
                  ((n = le(e, t, a)), (s = "number")),
                  null != n &&
                    n == n &&
                    ("number" !== s ||
                      u ||
                      (n += (a && a[3]) || (w.cssNumber[o] ? "" : "px")),
                    p.clearCloneStyle ||
                      "" !== n ||
                      0 !== t.indexOf("background") ||
                      (d[t] = "inherit"),
                    (i && "set" in i && void 0 === (n = i.set(e, n, r))) ||
                      (u ? d.setProperty(t, n) : (d[t] = n))));
              }
            },
            css: function (e, t, n, r) {
              var a,
                s,
                i,
                o = V(t);
              return (
                Ze.test(t) || (t = Ve(o)),
                (i = w.cssHooks[t] || w.cssHooks[o]) &&
                  "get" in i &&
                  (a = i.get(e, !0, n)),
                void 0 === a && (a = Je(e, t, r)),
                "normal" === a && t in Qe && (a = Qe[t]),
                "" === n || n
                  ? ((s = parseFloat(a)), !0 === n || isFinite(s) ? s || 0 : a)
                  : a
              );
            },
          }),
            w.each(["height", "width"], function (e, t) {
              w.cssHooks[t] = {
                get: function (e, n, r) {
                  if (n)
                    return !$e.test(w.css(e, "display")) ||
                      (e.getClientRects().length &&
                        e.getBoundingClientRect().width)
                      ? nt(e, t, r)
                      : Ie(e, Xe, function () {
                          return nt(e, t, r);
                        });
                },
                set: function (e, n, r) {
                  var a,
                    s = ze(e),
                    i = !p.scrollboxSize() && "absolute" === s.position,
                    o =
                      (i || r) && "border-box" === w.css(e, "boxSizing", !1, s),
                    u = r ? tt(e, t, r, o, s) : 0;
                  return (
                    o &&
                      i &&
                      (u -= Math.ceil(
                        e["offset" + t[0].toUpperCase() + t.slice(1)] -
                          parseFloat(s[t]) -
                          tt(e, t, "border", !1, s) -
                          0.5,
                      )),
                    u &&
                      (a = ae.exec(n)) &&
                      "px" !== (a[3] || "px") &&
                      ((e.style[t] = n), (n = w.css(e, t))),
                    et(0, n, u)
                  );
                },
              };
            }),
            (w.cssHooks.marginLeft = Be(p.reliableMarginLeft, function (e, t) {
              if (t)
                return (
                  (parseFloat(Je(e, "marginLeft")) ||
                    e.getBoundingClientRect().left -
                      Ie(e, { marginLeft: 0 }, function () {
                        return e.getBoundingClientRect().left;
                      })) + "px"
                );
            })),
            w.each(
              { margin: "", padding: "", border: "Width" },
              function (e, t) {
                ((w.cssHooks[e + t] = {
                  expand: function (n) {
                    for (
                      var r = 0,
                        a = {},
                        s = "string" == typeof n ? n.split(" ") : [n];
                      r < 4;
                      r++
                    )
                      a[e + se[r] + t] = s[r] || s[r - 2] || s[0];
                    return a;
                  },
                }),
                  "margin" !== e && (w.cssHooks[e + t].set = et));
              },
            ),
            w.fn.extend({
              css: function (e, t) {
                return B(
                  this,
                  function (e, t, n) {
                    var r,
                      a,
                      s = {},
                      i = 0;
                    if (Array.isArray(t)) {
                      for (r = ze(e), a = t.length; i < a; i++)
                        s[t[i]] = w.css(e, t[i], !1, r);
                      return s;
                    }
                    return void 0 !== n ? w.style(e, t, n) : w.css(e, t);
                  },
                  e,
                  t,
                  arguments.length > 1,
                );
              },
            }),
            (w.Tween = rt),
            (rt.prototype = {
              constructor: rt,
              init: function (e, t, n, r, a, s) {
                ((this.elem = e),
                  (this.prop = n),
                  (this.easing = a || w.easing._default),
                  (this.options = t),
                  (this.start = this.now = this.cur()),
                  (this.end = r),
                  (this.unit = s || (w.cssNumber[n] ? "" : "px")));
              },
              cur: function () {
                var e = rt.propHooks[this.prop];
                return e && e.get
                  ? e.get(this)
                  : rt.propHooks._default.get(this);
              },
              run: function (e) {
                var t,
                  n = rt.propHooks[this.prop];
                return (
                  this.options.duration
                    ? (this.pos = t =
                        w.easing[this.easing](
                          e,
                          this.options.duration * e,
                          0,
                          1,
                          this.options.duration,
                        ))
                    : (this.pos = t = e),
                  (this.now = (this.end - this.start) * t + this.start),
                  this.options.step &&
                    this.options.step.call(this.elem, this.now, this),
                  n && n.set ? n.set(this) : rt.propHooks._default.set(this),
                  this
                );
              },
            }),
            (rt.prototype.init.prototype = rt.prototype),
            (rt.propHooks = {
              _default: {
                get: function (e) {
                  var t;
                  return 1 !== e.elem.nodeType ||
                    (null != e.elem[e.prop] && null == e.elem.style[e.prop])
                    ? e.elem[e.prop]
                    : (t = w.css(e.elem, e.prop, "")) && "auto" !== t
                      ? t
                      : 0;
                },
                set: function (e) {
                  w.fx.step[e.prop]
                    ? w.fx.step[e.prop](e)
                    : 1 !== e.elem.nodeType ||
                        (!w.cssHooks[e.prop] &&
                          null == e.elem.style[Ve(e.prop)])
                      ? (e.elem[e.prop] = e.now)
                      : w.style(e.elem, e.prop, e.now + e.unit);
                },
              },
            }),
            (rt.propHooks.scrollTop = rt.propHooks.scrollLeft =
              {
                set: function (e) {
                  e.elem.nodeType &&
                    e.elem.parentNode &&
                    (e.elem[e.prop] = e.now);
                },
              }),
            (w.easing = {
              linear: function (e) {
                return e;
              },
              swing: function (e) {
                return 0.5 - Math.cos(e * Math.PI) / 2;
              },
              _default: "swing",
            }),
            (w.fx = rt.prototype.init),
            (w.fx.step = {}));
          var at,
            st,
            it = /^(?:toggle|show|hide)$/,
            ot = /queueHooks$/;
          function ut() {
            st &&
              (!1 === L.hidden && r.requestAnimationFrame
                ? r.requestAnimationFrame(ut)
                : r.setTimeout(ut, w.fx.interval),
              w.fx.tick());
          }
          function dt() {
            return (
              r.setTimeout(function () {
                at = void 0;
              }),
              (at = Date.now())
            );
          }
          function lt(e, t) {
            var n,
              r = 0,
              a = { height: e };
            for (t = t ? 1 : 0; r < 4; r += 2 - t)
              a["margin" + (n = se[r])] = a["padding" + n] = e;
            return (t && (a.opacity = a.width = e), a);
          }
          function ct(e, t, n) {
            for (
              var r,
                a = (_t.tweeners[t] || []).concat(_t.tweeners["*"]),
                s = 0,
                i = a.length;
              s < i;
              s++
            )
              if ((r = a[s].call(n, t, e))) return r;
          }
          function _t(e, t, n) {
            var r,
              a,
              s = 0,
              i = _t.prefilters.length,
              o = w.Deferred().always(function () {
                delete u.elem;
              }),
              u = function () {
                if (a) return !1;
                for (
                  var t = at || dt(),
                    n = Math.max(0, d.startTime + d.duration - t),
                    r = 1 - (n / d.duration || 0),
                    s = 0,
                    i = d.tweens.length;
                  s < i;
                  s++
                )
                  d.tweens[s].run(r);
                return (
                  o.notifyWith(e, [d, r, n]),
                  r < 1 && i
                    ? n
                    : (i || o.notifyWith(e, [d, 1, 0]),
                      o.resolveWith(e, [d]),
                      !1)
                );
              },
              d = o.promise({
                elem: e,
                props: w.extend({}, t),
                opts: w.extend(
                  !0,
                  { specialEasing: {}, easing: w.easing._default },
                  n,
                ),
                originalProperties: t,
                originalOptions: n,
                startTime: at || dt(),
                duration: n.duration,
                tweens: [],
                createTween: function (t, n) {
                  var r = w.Tween(
                    e,
                    d.opts,
                    t,
                    n,
                    d.opts.specialEasing[t] || d.opts.easing,
                  );
                  return (d.tweens.push(r), r);
                },
                stop: function (t) {
                  var n = 0,
                    r = t ? d.tweens.length : 0;
                  if (a) return this;
                  for (a = !0; n < r; n++) d.tweens[n].run(1);
                  return (
                    t
                      ? (o.notifyWith(e, [d, 1, 0]), o.resolveWith(e, [d, t]))
                      : o.rejectWith(e, [d, t]),
                    this
                  );
                },
              }),
              l = d.props;
            for (
              (function (e, t) {
                var n, r, a, s, i;
                for (n in e)
                  if (
                    ((a = t[(r = V(n))]),
                    (s = e[n]),
                    Array.isArray(s) && ((a = s[1]), (s = e[n] = s[0])),
                    n !== r && ((e[r] = s), delete e[n]),
                    (i = w.cssHooks[r]) && ("expand" in i))
                  )
                    for (n in ((s = i.expand(s)), delete e[r], s))
                      (n in e) || ((e[n] = s[n]), (t[n] = a));
                  else t[r] = a;
              })(l, d.opts.specialEasing);
              s < i;
              s++
            )
              if ((r = _t.prefilters[s].call(d, e, l, d.opts)))
                return (
                  y(r.stop) &&
                    (w._queueHooks(d.elem, d.opts.queue).stop = r.stop.bind(r)),
                  r
                );
            return (
              w.map(l, ct, d),
              y(d.opts.start) && d.opts.start.call(e, d),
              d
                .progress(d.opts.progress)
                .done(d.opts.done, d.opts.complete)
                .fail(d.opts.fail)
                .always(d.opts.always),
              w.fx.timer(
                w.extend(u, { elem: e, anim: d, queue: d.opts.queue }),
              ),
              d
            );
          }
          ((w.Animation = w.extend(_t, {
            tweeners: {
              "*": [
                function (e, t) {
                  var n = this.createTween(e, t);
                  return (le(n.elem, e, ae.exec(t), n), n);
                },
              ],
            },
            tweener: function (e, t) {
              y(e) ? ((t = e), (e = ["*"])) : (e = e.match(F));
              for (var n, r = 0, a = e.length; r < a; r++)
                ((n = e[r]),
                  (_t.tweeners[n] = _t.tweeners[n] || []),
                  _t.tweeners[n].unshift(t));
            },
            prefilters: [
              function (e, t, n) {
                var r,
                  a,
                  s,
                  i,
                  o,
                  u,
                  d,
                  l,
                  c = "width" in t || "height" in t,
                  _ = this,
                  m = {},
                  h = e.style,
                  f = e.nodeType && de(e),
                  p = X.get(e, "fxshow");
                for (r in (n.queue ||
                  (null == (i = w._queueHooks(e, "fx")).unqueued &&
                    ((i.unqueued = 0),
                    (o = i.empty.fire),
                    (i.empty.fire = function () {
                      i.unqueued || o();
                    })),
                  i.unqueued++,
                  _.always(function () {
                    _.always(function () {
                      (i.unqueued--, w.queue(e, "fx").length || i.empty.fire());
                    });
                  })),
                t))
                  if (((a = t[r]), it.test(a))) {
                    if (
                      (delete t[r],
                      (s = s || "toggle" === a),
                      a === (f ? "hide" : "show"))
                    ) {
                      if ("show" !== a || !p || void 0 === p[r]) continue;
                      f = !0;
                    }
                    m[r] = (p && p[r]) || w.style(e, r);
                  }
                if ((u = !w.isEmptyObject(t)) || !w.isEmptyObject(m))
                  for (r in (c &&
                    1 === e.nodeType &&
                    ((n.overflow = [h.overflow, h.overflowX, h.overflowY]),
                    null == (d = p && p.display) && (d = X.get(e, "display")),
                    "none" === (l = w.css(e, "display")) &&
                      (d
                        ? (l = d)
                        : (me([e], !0),
                          (d = e.style.display || d),
                          (l = w.css(e, "display")),
                          me([e]))),
                    ("inline" === l || ("inline-block" === l && null != d)) &&
                      "none" === w.css(e, "float") &&
                      (u ||
                        (_.done(function () {
                          h.display = d;
                        }),
                        null == d &&
                          ((l = h.display), (d = "none" === l ? "" : l))),
                      (h.display = "inline-block"))),
                  n.overflow &&
                    ((h.overflow = "hidden"),
                    _.always(function () {
                      ((h.overflow = n.overflow[0]),
                        (h.overflowX = n.overflow[1]),
                        (h.overflowY = n.overflow[2]));
                    })),
                  (u = !1),
                  m))
                    (u ||
                      (p
                        ? "hidden" in p && (f = p.hidden)
                        : (p = X.access(e, "fxshow", { display: d })),
                      s && (p.hidden = !f),
                      f && me([e], !0),
                      _.done(function () {
                        for (r in (f || me([e]), X.remove(e, "fxshow"), m))
                          w.style(e, r, m[r]);
                      })),
                      (u = ct(f ? p[r] : 0, r, _)),
                      r in p ||
                        ((p[r] = u.start),
                        f && ((u.end = u.start), (u.start = 0))));
              },
            ],
            prefilter: function (e, t) {
              t ? _t.prefilters.unshift(e) : _t.prefilters.push(e);
            },
          })),
            (w.speed = function (e, t, n) {
              var r =
                e && "object" == typeof e
                  ? w.extend({}, e)
                  : {
                      complete: n || (!n && t) || (y(e) && e),
                      duration: e,
                      easing: (n && t) || (t && !y(t) && t),
                    };
              return (
                w.fx.off
                  ? (r.duration = 0)
                  : "number" != typeof r.duration &&
                    (r.duration in w.fx.speeds
                      ? (r.duration = w.fx.speeds[r.duration])
                      : (r.duration = w.fx.speeds._default)),
                (null != r.queue && !0 !== r.queue) || (r.queue = "fx"),
                (r.old = r.complete),
                (r.complete = function () {
                  (y(r.old) && r.old.call(this),
                    r.queue && w.dequeue(this, r.queue));
                }),
                r
              );
            }),
            w.fn.extend({
              fadeTo: function (e, t, n, r) {
                return this.filter(de)
                  .css("opacity", 0)
                  .show()
                  .end()
                  .animate({ opacity: t }, e, n, r);
              },
              animate: function (e, t, n, r) {
                var a = w.isEmptyObject(e),
                  s = w.speed(t, n, r),
                  i = function () {
                    var t = _t(this, w.extend({}, e), s);
                    (a || X.get(this, "finish")) && t.stop(!0);
                  };
                return (
                  (i.finish = i),
                  a || !1 === s.queue ? this.each(i) : this.queue(s.queue, i)
                );
              },
              stop: function (e, t, n) {
                var r = function (e) {
                  var t = e.stop;
                  (delete e.stop, t(n));
                };
                return (
                  "string" != typeof e && ((n = t), (t = e), (e = void 0)),
                  t && this.queue(e || "fx", []),
                  this.each(function () {
                    var t = !0,
                      a = null != e && e + "queueHooks",
                      s = w.timers,
                      i = X.get(this);
                    if (a) i[a] && i[a].stop && r(i[a]);
                    else
                      for (a in i) i[a] && i[a].stop && ot.test(a) && r(i[a]);
                    for (a = s.length; a--; )
                      s[a].elem !== this ||
                        (null != e && s[a].queue !== e) ||
                        (s[a].anim.stop(n), (t = !1), s.splice(a, 1));
                    (!t && n) || w.dequeue(this, e);
                  })
                );
              },
              finish: function (e) {
                return (
                  !1 !== e && (e = e || "fx"),
                  this.each(function () {
                    var t,
                      n = X.get(this),
                      r = n[e + "queue"],
                      a = n[e + "queueHooks"],
                      s = w.timers,
                      i = r ? r.length : 0;
                    for (
                      n.finish = !0,
                        w.queue(this, e, []),
                        a && a.stop && a.stop.call(this, !0),
                        t = s.length;
                      t--;
                    )
                      s[t].elem === this &&
                        s[t].queue === e &&
                        (s[t].anim.stop(!0), s.splice(t, 1));
                    for (t = 0; t < i; t++)
                      r[t] && r[t].finish && r[t].finish.call(this);
                    delete n.finish;
                  })
                );
              },
            }),
            w.each(["toggle", "show", "hide"], function (e, t) {
              var n = w.fn[t];
              w.fn[t] = function (e, r, a) {
                return null == e || "boolean" == typeof e
                  ? n.apply(this, arguments)
                  : this.animate(lt(t, !0), e, r, a);
              };
            }),
            w.each(
              {
                slideDown: lt("show"),
                slideUp: lt("hide"),
                slideToggle: lt("toggle"),
                fadeIn: { opacity: "show" },
                fadeOut: { opacity: "hide" },
                fadeToggle: { opacity: "toggle" },
              },
              function (e, t) {
                w.fn[e] = function (e, n, r) {
                  return this.animate(t, e, n, r);
                };
              },
            ),
            (w.timers = []),
            (w.fx.tick = function () {
              var e,
                t = 0,
                n = w.timers;
              for (at = Date.now(); t < n.length; t++)
                (e = n[t])() || n[t] !== e || n.splice(t--, 1);
              (n.length || w.fx.stop(), (at = void 0));
            }),
            (w.fx.timer = function (e) {
              (w.timers.push(e), w.fx.start());
            }),
            (w.fx.interval = 13),
            (w.fx.start = function () {
              st || ((st = !0), ut());
            }),
            (w.fx.stop = function () {
              st = null;
            }),
            (w.fx.speeds = { slow: 600, fast: 200, _default: 400 }),
            (w.fn.delay = function (e, t) {
              return (
                (e = (w.fx && w.fx.speeds[e]) || e),
                (t = t || "fx"),
                this.queue(t, function (t, n) {
                  var a = r.setTimeout(t, e);
                  n.stop = function () {
                    r.clearTimeout(a);
                  };
                })
              );
            }),
            (function () {
              var e = L.createElement("input"),
                t = L.createElement("select").appendChild(
                  L.createElement("option"),
                );
              ((e.type = "checkbox"),
                (p.checkOn = "" !== e.value),
                (p.optSelected = t.selected),
                ((e = L.createElement("input")).value = "t"),
                (e.type = "radio"),
                (p.radioValue = "t" === e.value));
            })());
          var mt,
            ht = w.expr.attrHandle;
          (w.fn.extend({
            attr: function (e, t) {
              return B(this, w.attr, e, t, arguments.length > 1);
            },
            removeAttr: function (e) {
              return this.each(function () {
                w.removeAttr(this, e);
              });
            },
          }),
            w.extend({
              attr: function (e, t, n) {
                var r,
                  a,
                  s = e.nodeType;
                if (3 !== s && 8 !== s && 2 !== s)
                  return void 0 === e.getAttribute
                    ? w.prop(e, t, n)
                    : ((1 === s && w.isXMLDoc(e)) ||
                        (a =
                          w.attrHooks[t.toLowerCase()] ||
                          (w.expr.match.bool.test(t) ? mt : void 0)),
                      void 0 !== n
                        ? null === n
                          ? void w.removeAttr(e, t)
                          : a && "set" in a && void 0 !== (r = a.set(e, n, t))
                            ? r
                            : (e.setAttribute(t, n + ""), n)
                        : a && "get" in a && null !== (r = a.get(e, t))
                          ? r
                          : null == (r = w.find.attr(e, t))
                            ? void 0
                            : r);
              },
              attrHooks: {
                type: {
                  set: function (e, t) {
                    if (!p.radioValue && "radio" === t && j(e, "input")) {
                      var n = e.value;
                      return (e.setAttribute("type", t), n && (e.value = n), t);
                    }
                  },
                },
              },
              removeAttr: function (e, t) {
                var n,
                  r = 0,
                  a = t && t.match(F);
                if (a && 1 === e.nodeType)
                  for (; (n = a[r++]); ) e.removeAttribute(n);
              },
            }),
            (mt = {
              set: function (e, t, n) {
                return (
                  !1 === t ? w.removeAttr(e, n) : e.setAttribute(n, n),
                  n
                );
              },
            }),
            w.each(w.expr.match.bool.source.match(/\w+/g), function (e, t) {
              var n = ht[t] || w.find.attr;
              ht[t] = function (e, t, r) {
                var a,
                  s,
                  i = t.toLowerCase();
                return (
                  r ||
                    ((s = ht[i]),
                    (ht[i] = a),
                    (a = null != n(e, t, r) ? i : null),
                    (ht[i] = s)),
                  a
                );
              };
            }));
          var ft = /^(?:input|select|textarea|button)$/i,
            pt = /^(?:a|area)$/i;
          function yt(e) {
            return (e.match(F) || []).join(" ");
          }
          function Mt(e) {
            return (e.getAttribute && e.getAttribute("class")) || "";
          }
          function Lt(e) {
            return Array.isArray(e)
              ? e
              : ("string" == typeof e && e.match(F)) || [];
          }
          (w.fn.extend({
            prop: function (e, t) {
              return B(this, w.prop, e, t, arguments.length > 1);
            },
            removeProp: function (e) {
              return this.each(function () {
                delete this[w.propFix[e] || e];
              });
            },
          }),
            w.extend({
              prop: function (e, t, n) {
                var r,
                  a,
                  s = e.nodeType;
                if (3 !== s && 8 !== s && 2 !== s)
                  return (
                    (1 === s && w.isXMLDoc(e)) ||
                      ((t = w.propFix[t] || t), (a = w.propHooks[t])),
                    void 0 !== n
                      ? a && "set" in a && void 0 !== (r = a.set(e, n, t))
                        ? r
                        : (e[t] = n)
                      : a && "get" in a && null !== (r = a.get(e, t))
                        ? r
                        : e[t]
                  );
              },
              propHooks: {
                tabIndex: {
                  get: function (e) {
                    var t = w.find.attr(e, "tabindex");
                    return t
                      ? parseInt(t, 10)
                      : ft.test(e.nodeName) || (pt.test(e.nodeName) && e.href)
                        ? 0
                        : -1;
                  },
                },
              },
              propFix: { for: "htmlFor", class: "className" },
            }),
            p.optSelected ||
              (w.propHooks.selected = {
                get: function (e) {
                  var t = e.parentNode;
                  return (
                    t && t.parentNode && t.parentNode.selectedIndex,
                    null
                  );
                },
                set: function (e) {
                  var t = e.parentNode;
                  t &&
                    (t.selectedIndex,
                    t.parentNode && t.parentNode.selectedIndex);
                },
              }),
            w.each(
              [
                "tabIndex",
                "readOnly",
                "maxLength",
                "cellSpacing",
                "cellPadding",
                "rowSpan",
                "colSpan",
                "useMap",
                "frameBorder",
                "contentEditable",
              ],
              function () {
                w.propFix[this.toLowerCase()] = this;
              },
            ),
            w.fn.extend({
              addClass: function (e) {
                var t,
                  n,
                  r,
                  a,
                  s,
                  i,
                  o,
                  u = 0;
                if (y(e))
                  return this.each(function (t) {
                    w(this).addClass(e.call(this, t, Mt(this)));
                  });
                if ((t = Lt(e)).length)
                  for (; (n = this[u++]); )
                    if (
                      ((a = Mt(n)), (r = 1 === n.nodeType && " " + yt(a) + " "))
                    ) {
                      for (i = 0; (s = t[i++]); )
                        r.indexOf(" " + s + " ") < 0 && (r += s + " ");
                      a !== (o = yt(r)) && n.setAttribute("class", o);
                    }
                return this;
              },
              removeClass: function (e) {
                var t,
                  n,
                  r,
                  a,
                  s,
                  i,
                  o,
                  u = 0;
                if (y(e))
                  return this.each(function (t) {
                    w(this).removeClass(e.call(this, t, Mt(this)));
                  });
                if (!arguments.length) return this.attr("class", "");
                if ((t = Lt(e)).length)
                  for (; (n = this[u++]); )
                    if (
                      ((a = Mt(n)), (r = 1 === n.nodeType && " " + yt(a) + " "))
                    ) {
                      for (i = 0; (s = t[i++]); )
                        for (; r.indexOf(" " + s + " ") > -1; )
                          r = r.replace(" " + s + " ", " ");
                      a !== (o = yt(r)) && n.setAttribute("class", o);
                    }
                return this;
              },
              toggleClass: function (e, t) {
                var n = typeof e,
                  r = "string" === n || Array.isArray(e);
                return "boolean" == typeof t && r
                  ? t
                    ? this.addClass(e)
                    : this.removeClass(e)
                  : y(e)
                    ? this.each(function (n) {
                        w(this).toggleClass(e.call(this, n, Mt(this), t), t);
                      })
                    : this.each(function () {
                        var t, a, s, i;
                        if (r)
                          for (a = 0, s = w(this), i = Lt(e); (t = i[a++]); )
                            s.hasClass(t) ? s.removeClass(t) : s.addClass(t);
                        else
                          (void 0 !== e && "boolean" !== n) ||
                            ((t = Mt(this)) && X.set(this, "__className__", t),
                            this.setAttribute &&
                              this.setAttribute(
                                "class",
                                t || !1 === e
                                  ? ""
                                  : X.get(this, "__className__") || "",
                              ));
                      });
              },
              hasClass: function (e) {
                var t,
                  n,
                  r = 0;
                for (t = " " + e + " "; (n = this[r++]); )
                  if (
                    1 === n.nodeType &&
                    (" " + yt(Mt(n)) + " ").indexOf(t) > -1
                  )
                    return !0;
                return !1;
              },
            }));
          var gt = /\r/g;
          (w.fn.extend({
            val: function (e) {
              var t,
                n,
                r,
                a = this[0];
              return arguments.length
                ? ((r = y(e)),
                  this.each(function (n) {
                    var a;
                    1 === this.nodeType &&
                      (null == (a = r ? e.call(this, n, w(this).val()) : e)
                        ? (a = "")
                        : "number" == typeof a
                          ? (a += "")
                          : Array.isArray(a) &&
                            (a = w.map(a, function (e) {
                              return null == e ? "" : e + "";
                            })),
                      ((t =
                        w.valHooks[this.type] ||
                        w.valHooks[this.nodeName.toLowerCase()]) &&
                        "set" in t &&
                        void 0 !== t.set(this, a, "value")) ||
                        (this.value = a));
                  }))
                : a
                  ? (t =
                      w.valHooks[a.type] ||
                      w.valHooks[a.nodeName.toLowerCase()]) &&
                    "get" in t &&
                    void 0 !== (n = t.get(a, "value"))
                    ? n
                    : "string" == typeof (n = a.value)
                      ? n.replace(gt, "")
                      : null == n
                        ? ""
                        : n
                  : void 0;
            },
          }),
            w.extend({
              valHooks: {
                option: {
                  get: function (e) {
                    var t = w.find.attr(e, "value");
                    return null != t ? t : yt(w.text(e));
                  },
                },
                select: {
                  get: function (e) {
                    var t,
                      n,
                      r,
                      a = e.options,
                      s = e.selectedIndex,
                      i = "select-one" === e.type,
                      o = i ? null : [],
                      u = i ? s + 1 : a.length;
                    for (r = s < 0 ? u : i ? s : 0; r < u; r++)
                      if (
                        ((n = a[r]).selected || r === s) &&
                        !n.disabled &&
                        (!n.parentNode.disabled || !j(n.parentNode, "optgroup"))
                      ) {
                        if (((t = w(n).val()), i)) return t;
                        o.push(t);
                      }
                    return o;
                  },
                  set: function (e, t) {
                    for (
                      var n, r, a = e.options, s = w.makeArray(t), i = a.length;
                      i--;
                    )
                      ((r = a[i]).selected =
                        w.inArray(w.valHooks.option.get(r), s) > -1) &&
                        (n = !0);
                    return (n || (e.selectedIndex = -1), s);
                  },
                },
              },
            }),
            w.each(["radio", "checkbox"], function () {
              ((w.valHooks[this] = {
                set: function (e, t) {
                  if (Array.isArray(t))
                    return (e.checked = w.inArray(w(e).val(), t) > -1);
                },
              }),
                p.checkOn ||
                  (w.valHooks[this].get = function (e) {
                    return null === e.getAttribute("value") ? "on" : e.value;
                  }));
            }),
            (p.focusin = "onfocusin" in r));
          var Yt = /^(?:focusinfocus|focusoutblur)$/,
            vt = function (e) {
              e.stopPropagation();
            };
          (w.extend(w.event, {
            trigger: function (e, t, n, a) {
              var s,
                i,
                o,
                u,
                d,
                l,
                c,
                _,
                h = [n || L],
                f = m.call(e, "type") ? e.type : e,
                p = m.call(e, "namespace") ? e.namespace.split(".") : [];
              if (
                ((i = _ = o = n = n || L),
                3 !== n.nodeType &&
                  8 !== n.nodeType &&
                  !Yt.test(f + w.event.triggered) &&
                  (f.indexOf(".") > -1 &&
                    ((p = f.split(".")), (f = p.shift()), p.sort()),
                  (d = f.indexOf(":") < 0 && "on" + f),
                  ((e = e[w.expando]
                    ? e
                    : new w.Event(f, "object" == typeof e && e)).isTrigger = a
                    ? 2
                    : 3),
                  (e.namespace = p.join(".")),
                  (e.rnamespace = e.namespace
                    ? new RegExp(
                        "(^|\\.)" + p.join("\\.(?:.*\\.|)") + "(\\.|$)",
                      )
                    : null),
                  (e.result = void 0),
                  e.target || (e.target = n),
                  (t = null == t ? [e] : w.makeArray(t, [e])),
                  (c = w.event.special[f] || {}),
                  a || !c.trigger || !1 !== c.trigger.apply(n, t)))
              ) {
                if (!a && !c.noBubble && !M(n)) {
                  for (
                    u = c.delegateType || f,
                      Yt.test(u + f) || (i = i.parentNode);
                    i;
                    i = i.parentNode
                  )
                    (h.push(i), (o = i));
                  o === (n.ownerDocument || L) &&
                    h.push(o.defaultView || o.parentWindow || r);
                }
                for (s = 0; (i = h[s++]) && !e.isPropagationStopped(); )
                  ((_ = i),
                    (e.type = s > 1 ? u : c.bindType || f),
                    (l =
                      (X.get(i, "events") || Object.create(null))[e.type] &&
                      X.get(i, "handle")) && l.apply(i, t),
                    (l = d && i[d]) &&
                      l.apply &&
                      $(i) &&
                      ((e.result = l.apply(i, t)),
                      !1 === e.result && e.preventDefault()));
                return (
                  (e.type = f),
                  a ||
                    e.isDefaultPrevented() ||
                    (c._default && !1 !== c._default.apply(h.pop(), t)) ||
                    !$(n) ||
                    (d &&
                      y(n[f]) &&
                      !M(n) &&
                      ((o = n[d]) && (n[d] = null),
                      (w.event.triggered = f),
                      e.isPropagationStopped() && _.addEventListener(f, vt),
                      n[f](),
                      e.isPropagationStopped() && _.removeEventListener(f, vt),
                      (w.event.triggered = void 0),
                      o && (n[d] = o))),
                  e.result
                );
              }
            },
            simulate: function (e, t, n) {
              var r = w.extend(new w.Event(), n, { type: e, isSimulated: !0 });
              w.event.trigger(r, null, t);
            },
          }),
            w.fn.extend({
              trigger: function (e, t) {
                return this.each(function () {
                  w.event.trigger(e, t, this);
                });
              },
              triggerHandler: function (e, t) {
                var n = this[0];
                if (n) return w.event.trigger(e, t, n, !0);
              },
            }),
            p.focusin ||
              w.each({ focus: "focusin", blur: "focusout" }, function (e, t) {
                var n = function (e) {
                  w.event.simulate(t, e.target, w.event.fix(e));
                };
                w.event.special[t] = {
                  setup: function () {
                    var r = this.ownerDocument || this.document || this,
                      a = X.access(r, t);
                    (a || r.addEventListener(e, n, !0),
                      X.access(r, t, (a || 0) + 1));
                  },
                  teardown: function () {
                    var r = this.ownerDocument || this.document || this,
                      a = X.access(r, t) - 1;
                    a
                      ? X.access(r, t, a)
                      : (r.removeEventListener(e, n, !0), X.remove(r, t));
                  },
                };
              }));
          var kt = r.location,
            wt = { guid: Date.now() },
            Dt = /\?/;
          w.parseXML = function (e) {
            var t, n;
            if (!e || "string" != typeof e) return null;
            try {
              t = new r.DOMParser().parseFromString(e, "text/xml");
            } catch (e) {}
            return (
              (n = t && t.getElementsByTagName("parsererror")[0]),
              (t && !n) ||
                w.error(
                  "Invalid XML: " +
                    (n
                      ? w
                          .map(n.childNodes, function (e) {
                            return e.textContent;
                          })
                          .join("\n")
                      : e),
                ),
              t
            );
          };
          var bt = /\[\]$/,
            Tt = /\r?\n/g,
            St = /^(?:submit|button|image|reset|file)$/i,
            xt = /^(?:input|select|textarea|keygen)/i;
          function jt(e, t, n, r) {
            var a;
            if (Array.isArray(t))
              w.each(t, function (t, a) {
                n || bt.test(e)
                  ? r(e, a)
                  : jt(
                      e +
                        "[" +
                        ("object" == typeof a && null != a ? t : "") +
                        "]",
                      a,
                      n,
                      r,
                    );
              });
            else if (n || "object" !== v(t)) r(e, t);
            else for (a in t) jt(e + "[" + a + "]", t[a], n, r);
          }
          ((w.param = function (e, t) {
            var n,
              r = [],
              a = function (e, t) {
                var n = y(t) ? t() : t;
                r[r.length] =
                  encodeURIComponent(e) +
                  "=" +
                  encodeURIComponent(null == n ? "" : n);
              };
            if (null == e) return "";
            if (Array.isArray(e) || (e.jquery && !w.isPlainObject(e)))
              w.each(e, function () {
                a(this.name, this.value);
              });
            else for (n in e) jt(n, e[n], t, a);
            return r.join("&");
          }),
            w.fn.extend({
              serialize: function () {
                return w.param(this.serializeArray());
              },
              serializeArray: function () {
                return this.map(function () {
                  var e = w.prop(this, "elements");
                  return e ? w.makeArray(e) : this;
                })
                  .filter(function () {
                    var e = this.type;
                    return (
                      this.name &&
                      !w(this).is(":disabled") &&
                      xt.test(this.nodeName) &&
                      !St.test(e) &&
                      (this.checked || !pe.test(e))
                    );
                  })
                  .map(function (e, t) {
                    var n = w(this).val();
                    return null == n
                      ? null
                      : Array.isArray(n)
                        ? w.map(n, function (e) {
                            return {
                              name: t.name,
                              value: e.replace(Tt, "\r\n"),
                            };
                          })
                        : { name: t.name, value: n.replace(Tt, "\r\n") };
                  })
                  .get();
              },
            }));
          var Ht = /%20/g,
            Ot = /#.*$/,
            Pt = /([?&])_=[^&]*/,
            Et = /^(.*?):[ \t]*([^\r\n]*)$/gm,
            At = /^(?:GET|HEAD)$/,
            Wt = /^\/\//,
            Ct = {},
            Ft = {},
            Nt = "*/".concat("*"),
            Rt = L.createElement("a");
          function zt(e) {
            return function (t, n) {
              "string" != typeof t && ((n = t), (t = "*"));
              var r,
                a = 0,
                s = t.toLowerCase().match(F) || [];
              if (y(n))
                for (; (r = s[a++]); )
                  "+" === r[0]
                    ? ((r = r.slice(1) || "*"), (e[r] = e[r] || []).unshift(n))
                    : (e[r] = e[r] || []).push(n);
            };
          }
          function It(e, t, n, r) {
            var a = {},
              s = e === Ft;
            function i(o) {
              var u;
              return (
                (a[o] = !0),
                w.each(e[o] || [], function (e, o) {
                  var d = o(t, n, r);
                  return "string" != typeof d || s || a[d]
                    ? s
                      ? !(u = d)
                      : void 0
                    : (t.dataTypes.unshift(d), i(d), !1);
                }),
                u
              );
            }
            return i(t.dataTypes[0]) || (!a["*"] && i("*"));
          }
          function qt(e, t) {
            var n,
              r,
              a = w.ajaxSettings.flatOptions || {};
            for (n in t)
              void 0 !== t[n] && ((a[n] ? e : r || (r = {}))[n] = t[n]);
            return (r && w.extend(!0, e, r), e);
          }
          ((Rt.href = kt.href),
            w.extend({
              active: 0,
              lastModified: {},
              etag: {},
              ajaxSettings: {
                url: kt.href,
                type: "GET",
                isLocal:
                  /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(
                    kt.protocol,
                  ),
                global: !0,
                processData: !0,
                async: !0,
                contentType: "application/x-www-form-urlencoded; charset=UTF-8",
                accepts: {
                  "*": Nt,
                  text: "text/plain",
                  html: "text/html",
                  xml: "application/xml, text/xml",
                  json: "application/json, text/javascript",
                },
                contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ },
                responseFields: {
                  xml: "responseXML",
                  text: "responseText",
                  json: "responseJSON",
                },
                converters: {
                  "* text": String,
                  "text html": !0,
                  "text json": JSON.parse,
                  "text xml": w.parseXML,
                },
                flatOptions: { url: !0, context: !0 },
              },
              ajaxSetup: function (e, t) {
                return t ? qt(qt(e, w.ajaxSettings), t) : qt(w.ajaxSettings, e);
              },
              ajaxPrefilter: zt(Ct),
              ajaxTransport: zt(Ft),
              ajax: function (e, t) {
                ("object" == typeof e && ((t = e), (e = void 0)),
                  (t = t || {}));
                var n,
                  a,
                  s,
                  i,
                  o,
                  u,
                  d,
                  l,
                  c,
                  _,
                  m = w.ajaxSetup({}, t),
                  h = m.context || m,
                  f = m.context && (h.nodeType || h.jquery) ? w(h) : w.event,
                  p = w.Deferred(),
                  y = w.Callbacks("once memory"),
                  M = m.statusCode || {},
                  g = {},
                  Y = {},
                  v = "canceled",
                  k = {
                    readyState: 0,
                    getResponseHeader: function (e) {
                      var t;
                      if (d) {
                        if (!i)
                          for (i = {}; (t = Et.exec(s)); )
                            i[t[1].toLowerCase() + " "] = (
                              i[t[1].toLowerCase() + " "] || []
                            ).concat(t[2]);
                        t = i[e.toLowerCase() + " "];
                      }
                      return null == t ? null : t.join(", ");
                    },
                    getAllResponseHeaders: function () {
                      return d ? s : null;
                    },
                    setRequestHeader: function (e, t) {
                      return (
                        null == d &&
                          ((e = Y[e.toLowerCase()] = Y[e.toLowerCase()] || e),
                          (g[e] = t)),
                        this
                      );
                    },
                    overrideMimeType: function (e) {
                      return (null == d && (m.mimeType = e), this);
                    },
                    statusCode: function (e) {
                      var t;
                      if (e)
                        if (d) k.always(e[k.status]);
                        else for (t in e) M[t] = [M[t], e[t]];
                      return this;
                    },
                    abort: function (e) {
                      var t = e || v;
                      return (n && n.abort(t), D(0, t), this);
                    },
                  };
                if (
                  (p.promise(k),
                  (m.url = ((e || m.url || kt.href) + "").replace(
                    Wt,
                    kt.protocol + "//",
                  )),
                  (m.type = t.method || t.type || m.method || m.type),
                  (m.dataTypes = (m.dataType || "*").toLowerCase().match(F) || [
                    "",
                  ]),
                  null == m.crossDomain)
                ) {
                  u = L.createElement("a");
                  try {
                    ((u.href = m.url),
                      (u.href = u.href),
                      (m.crossDomain =
                        Rt.protocol + "//" + Rt.host !=
                        u.protocol + "//" + u.host));
                  } catch (e) {
                    m.crossDomain = !0;
                  }
                }
                if (
                  (m.data &&
                    m.processData &&
                    "string" != typeof m.data &&
                    (m.data = w.param(m.data, m.traditional)),
                  It(Ct, m, t, k),
                  d)
                )
                  return k;
                for (c in ((l = w.event && m.global) &&
                  0 == w.active++ &&
                  w.event.trigger("ajaxStart"),
                (m.type = m.type.toUpperCase()),
                (m.hasContent = !At.test(m.type)),
                (a = m.url.replace(Ot, "")),
                m.hasContent
                  ? m.data &&
                    m.processData &&
                    0 ===
                      (m.contentType || "").indexOf(
                        "application/x-www-form-urlencoded",
                      ) &&
                    (m.data = m.data.replace(Ht, "+"))
                  : ((_ = m.url.slice(a.length)),
                    m.data &&
                      (m.processData || "string" == typeof m.data) &&
                      ((a += (Dt.test(a) ? "&" : "?") + m.data), delete m.data),
                    !1 === m.cache &&
                      ((a = a.replace(Pt, "$1")),
                      (_ = (Dt.test(a) ? "&" : "?") + "_=" + wt.guid++ + _)),
                    (m.url = a + _)),
                m.ifModified &&
                  (w.lastModified[a] &&
                    k.setRequestHeader("If-Modified-Since", w.lastModified[a]),
                  w.etag[a] && k.setRequestHeader("If-None-Match", w.etag[a])),
                ((m.data && m.hasContent && !1 !== m.contentType) ||
                  t.contentType) &&
                  k.setRequestHeader("Content-Type", m.contentType),
                k.setRequestHeader(
                  "Accept",
                  m.dataTypes[0] && m.accepts[m.dataTypes[0]]
                    ? m.accepts[m.dataTypes[0]] +
                        ("*" !== m.dataTypes[0] ? ", " + Nt + "; q=0.01" : "")
                    : m.accepts["*"],
                ),
                m.headers))
                  k.setRequestHeader(c, m.headers[c]);
                if (m.beforeSend && (!1 === m.beforeSend.call(h, k, m) || d))
                  return k.abort();
                if (
                  ((v = "abort"),
                  y.add(m.complete),
                  k.done(m.success),
                  k.fail(m.error),
                  (n = It(Ft, m, t, k)))
                ) {
                  if (
                    ((k.readyState = 1), l && f.trigger("ajaxSend", [k, m]), d)
                  )
                    return k;
                  m.async &&
                    m.timeout > 0 &&
                    (o = r.setTimeout(function () {
                      k.abort("timeout");
                    }, m.timeout));
                  try {
                    ((d = !1), n.send(g, D));
                  } catch (e) {
                    if (d) throw e;
                    D(-1, e);
                  }
                } else D(-1, "No Transport");
                function D(e, t, i, u) {
                  var c,
                    _,
                    L,
                    g,
                    Y,
                    v = t;
                  d ||
                    ((d = !0),
                    o && r.clearTimeout(o),
                    (n = void 0),
                    (s = u || ""),
                    (k.readyState = e > 0 ? 4 : 0),
                    (c = (e >= 200 && e < 300) || 304 === e),
                    i &&
                      (g = (function (e, t, n) {
                        for (
                          var r, a, s, i, o = e.contents, u = e.dataTypes;
                          "*" === u[0];
                        )
                          (u.shift(),
                            void 0 === r &&
                              (r =
                                e.mimeType ||
                                t.getResponseHeader("Content-Type")));
                        if (r)
                          for (a in o)
                            if (o[a] && o[a].test(r)) {
                              u.unshift(a);
                              break;
                            }
                        if (u[0] in n) s = u[0];
                        else {
                          for (a in n) {
                            if (!u[0] || e.converters[a + " " + u[0]]) {
                              s = a;
                              break;
                            }
                            i || (i = a);
                          }
                          s = s || i;
                        }
                        if (s) return (s !== u[0] && u.unshift(s), n[s]);
                      })(m, k, i)),
                    !c &&
                      w.inArray("script", m.dataTypes) > -1 &&
                      w.inArray("json", m.dataTypes) < 0 &&
                      (m.converters["text script"] = function () {}),
                    (g = (function (e, t, n, r) {
                      var a,
                        s,
                        i,
                        o,
                        u,
                        d = {},
                        l = e.dataTypes.slice();
                      if (l[1])
                        for (i in e.converters)
                          d[i.toLowerCase()] = e.converters[i];
                      for (s = l.shift(); s; )
                        if (
                          (e.responseFields[s] && (n[e.responseFields[s]] = t),
                          !u &&
                            r &&
                            e.dataFilter &&
                            (t = e.dataFilter(t, e.dataType)),
                          (u = s),
                          (s = l.shift()))
                        )
                          if ("*" === s) s = u;
                          else if ("*" !== u && u !== s) {
                            if (!(i = d[u + " " + s] || d["* " + s]))
                              for (a in d)
                                if (
                                  (o = a.split(" "))[1] === s &&
                                  (i = d[u + " " + o[0]] || d["* " + o[0]])
                                ) {
                                  !0 === i
                                    ? (i = d[a])
                                    : !0 !== d[a] &&
                                      ((s = o[0]), l.unshift(o[1]));
                                  break;
                                }
                            if (!0 !== i)
                              if (i && e.throws) t = i(t);
                              else
                                try {
                                  t = i(t);
                                } catch (e) {
                                  return {
                                    state: "parsererror",
                                    error: i
                                      ? e
                                      : "No conversion from " + u + " to " + s,
                                  };
                                }
                          }
                      return { state: "success", data: t };
                    })(m, g, k, c)),
                    c
                      ? (m.ifModified &&
                          ((Y = k.getResponseHeader("Last-Modified")) &&
                            (w.lastModified[a] = Y),
                          (Y = k.getResponseHeader("etag")) && (w.etag[a] = Y)),
                        204 === e || "HEAD" === m.type
                          ? (v = "nocontent")
                          : 304 === e
                            ? (v = "notmodified")
                            : ((v = g.state),
                              (_ = g.data),
                              (c = !(L = g.error))))
                      : ((L = v),
                        (!e && v) || ((v = "error"), e < 0 && (e = 0))),
                    (k.status = e),
                    (k.statusText = (t || v) + ""),
                    c
                      ? p.resolveWith(h, [_, v, k])
                      : p.rejectWith(h, [k, v, L]),
                    k.statusCode(M),
                    (M = void 0),
                    l &&
                      f.trigger(c ? "ajaxSuccess" : "ajaxError", [
                        k,
                        m,
                        c ? _ : L,
                      ]),
                    y.fireWith(h, [k, v]),
                    l &&
                      (f.trigger("ajaxComplete", [k, m]),
                      --w.active || w.event.trigger("ajaxStop")));
                }
                return k;
              },
              getJSON: function (e, t, n) {
                return w.get(e, t, n, "json");
              },
              getScript: function (e, t) {
                return w.get(e, void 0, t, "script");
              },
            }),
            w.each(["get", "post"], function (e, t) {
              w[t] = function (e, n, r, a) {
                return (
                  y(n) && ((a = a || r), (r = n), (n = void 0)),
                  w.ajax(
                    w.extend(
                      { url: e, type: t, dataType: a, data: n, success: r },
                      w.isPlainObject(e) && e,
                    ),
                  )
                );
              };
            }),
            w.ajaxPrefilter(function (e) {
              var t;
              for (t in e.headers)
                "content-type" === t.toLowerCase() &&
                  (e.contentType = e.headers[t] || "");
            }),
            (w._evalUrl = function (e, t, n) {
              return w.ajax({
                url: e,
                type: "GET",
                dataType: "script",
                cache: !0,
                async: !1,
                global: !1,
                converters: { "text script": function () {} },
                dataFilter: function (e) {
                  w.globalEval(e, t, n);
                },
              });
            }),
            w.fn.extend({
              wrapAll: function (e) {
                var t;
                return (
                  this[0] &&
                    (y(e) && (e = e.call(this[0])),
                    (t = w(e, this[0].ownerDocument).eq(0).clone(!0)),
                    this[0].parentNode && t.insertBefore(this[0]),
                    t
                      .map(function () {
                        for (var e = this; e.firstElementChild; )
                          e = e.firstElementChild;
                        return e;
                      })
                      .append(this)),
                  this
                );
              },
              wrapInner: function (e) {
                return y(e)
                  ? this.each(function (t) {
                      w(this).wrapInner(e.call(this, t));
                    })
                  : this.each(function () {
                      var t = w(this),
                        n = t.contents();
                      n.length ? n.wrapAll(e) : t.append(e);
                    });
              },
              wrap: function (e) {
                var t = y(e);
                return this.each(function (n) {
                  w(this).wrapAll(t ? e.call(this, n) : e);
                });
              },
              unwrap: function (e) {
                return (
                  this.parent(e)
                    .not("body")
                    .each(function () {
                      w(this).replaceWith(this.childNodes);
                    }),
                  this
                );
              },
            }),
            (w.expr.pseudos.hidden = function (e) {
              return !w.expr.pseudos.visible(e);
            }),
            (w.expr.pseudos.visible = function (e) {
              return !!(
                e.offsetWidth ||
                e.offsetHeight ||
                e.getClientRects().length
              );
            }),
            (w.ajaxSettings.xhr = function () {
              try {
                return new r.XMLHttpRequest();
              } catch (e) {}
            }));
          var Jt = { 0: 200, 1223: 204 },
            Bt = w.ajaxSettings.xhr();
          ((p.cors = !!Bt && "withCredentials" in Bt),
            (p.ajax = Bt = !!Bt),
            w.ajaxTransport(function (e) {
              var t, n;
              if (p.cors || (Bt && !e.crossDomain))
                return {
                  send: function (a, s) {
                    var i,
                      o = e.xhr();
                    if (
                      (o.open(e.type, e.url, e.async, e.username, e.password),
                      e.xhrFields)
                    )
                      for (i in e.xhrFields) o[i] = e.xhrFields[i];
                    for (i in (e.mimeType &&
                      o.overrideMimeType &&
                      o.overrideMimeType(e.mimeType),
                    e.crossDomain ||
                      a["X-Requested-With"] ||
                      (a["X-Requested-With"] = "XMLHttpRequest"),
                    a))
                      o.setRequestHeader(i, a[i]);
                    ((t = function (e) {
                      return function () {
                        t &&
                          ((t =
                            n =
                            o.onload =
                            o.onerror =
                            o.onabort =
                            o.ontimeout =
                            o.onreadystatechange =
                              null),
                          "abort" === e
                            ? o.abort()
                            : "error" === e
                              ? "number" != typeof o.status
                                ? s(0, "error")
                                : s(o.status, o.statusText)
                              : s(
                                  Jt[o.status] || o.status,
                                  o.statusText,
                                  "text" !== (o.responseType || "text") ||
                                    "string" != typeof o.responseText
                                    ? { binary: o.response }
                                    : { text: o.responseText },
                                  o.getAllResponseHeaders(),
                                ));
                      };
                    }),
                      (o.onload = t()),
                      (n = o.onerror = o.ontimeout = t("error")),
                      void 0 !== o.onabort
                        ? (o.onabort = n)
                        : (o.onreadystatechange = function () {
                            4 === o.readyState &&
                              r.setTimeout(function () {
                                t && n();
                              });
                          }),
                      (t = t("abort")));
                    try {
                      o.send((e.hasContent && e.data) || null);
                    } catch (e) {
                      if (t) throw e;
                    }
                  },
                  abort: function () {
                    t && t();
                  },
                };
            }),
            w.ajaxPrefilter(function (e) {
              e.crossDomain && (e.contents.script = !1);
            }),
            w.ajaxSetup({
              accepts: {
                script:
                  "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript",
              },
              contents: { script: /\b(?:java|ecma)script\b/ },
              converters: {
                "text script": function (e) {
                  return (w.globalEval(e), e);
                },
              },
            }),
            w.ajaxPrefilter("script", function (e) {
              (void 0 === e.cache && (e.cache = !1),
                e.crossDomain && (e.type = "GET"));
            }),
            w.ajaxTransport("script", function (e) {
              var t, n;
              if (e.crossDomain || e.scriptAttrs)
                return {
                  send: function (r, a) {
                    ((t = w("<script>")
                      .attr(e.scriptAttrs || {})
                      .prop({ charset: e.scriptCharset, src: e.url })
                      .on(
                        "load error",
                        (n = function (e) {
                          (t.remove(),
                            (n = null),
                            e && a("error" === e.type ? 404 : 200, e.type));
                        }),
                      )),
                      L.head.appendChild(t[0]));
                  },
                  abort: function () {
                    n && n();
                  },
                };
            }));
          var Ut,
            Kt = [],
            Gt = /(=)\?(?=&|$)|\?\?/;
          (w.ajaxSetup({
            jsonp: "callback",
            jsonpCallback: function () {
              var e = Kt.pop() || w.expando + "_" + wt.guid++;
              return ((this[e] = !0), e);
            },
          }),
            w.ajaxPrefilter("json jsonp", function (e, t, n) {
              var a,
                s,
                i,
                o =
                  !1 !== e.jsonp &&
                  (Gt.test(e.url)
                    ? "url"
                    : "string" == typeof e.data &&
                      0 ===
                        (e.contentType || "").indexOf(
                          "application/x-www-form-urlencoded",
                        ) &&
                      Gt.test(e.data) &&
                      "data");
              if (o || "jsonp" === e.dataTypes[0])
                return (
                  (a = e.jsonpCallback =
                    y(e.jsonpCallback) ? e.jsonpCallback() : e.jsonpCallback),
                  o
                    ? (e[o] = e[o].replace(Gt, "$1" + a))
                    : !1 !== e.jsonp &&
                      (e.url +=
                        (Dt.test(e.url) ? "&" : "?") + e.jsonp + "=" + a),
                  (e.converters["script json"] = function () {
                    return (i || w.error(a + " was not called"), i[0]);
                  }),
                  (e.dataTypes[0] = "json"),
                  (s = r[a]),
                  (r[a] = function () {
                    i = arguments;
                  }),
                  n.always(function () {
                    (void 0 === s ? w(r).removeProp(a) : (r[a] = s),
                      e[a] && ((e.jsonpCallback = t.jsonpCallback), Kt.push(a)),
                      i && y(s) && s(i[0]),
                      (i = s = void 0));
                  }),
                  "script"
                );
            }),
            (p.createHTMLDocument =
              (((Ut = L.implementation.createHTMLDocument("").body).innerHTML =
                "<form></form><form></form>"),
              2 === Ut.childNodes.length)),
            (w.parseHTML = function (e, t, n) {
              return "string" != typeof e
                ? []
                : ("boolean" == typeof t && ((n = t), (t = !1)),
                  t ||
                    (p.createHTMLDocument
                      ? (((r = (t =
                          L.implementation.createHTMLDocument(
                            "",
                          )).createElement("base")).href = L.location.href),
                        t.head.appendChild(r))
                      : (t = L)),
                  (s = !n && []),
                  (a = H.exec(e))
                    ? [t.createElement(a[1])]
                    : ((a = ke([e], t, s)),
                      s && s.length && w(s).remove(),
                      w.merge([], a.childNodes)));
              var r, a, s;
            }),
            (w.fn.load = function (e, t, n) {
              var r,
                a,
                s,
                i = this,
                o = e.indexOf(" ");
              return (
                o > -1 && ((r = yt(e.slice(o))), (e = e.slice(0, o))),
                y(t)
                  ? ((n = t), (t = void 0))
                  : t && "object" == typeof t && (a = "POST"),
                i.length > 0 &&
                  w
                    .ajax({
                      url: e,
                      type: a || "GET",
                      dataType: "html",
                      data: t,
                    })
                    .done(function (e) {
                      ((s = arguments),
                        i.html(
                          r ? w("<div>").append(w.parseHTML(e)).find(r) : e,
                        ));
                    })
                    .always(
                      n &&
                        function (e, t) {
                          i.each(function () {
                            n.apply(this, s || [e.responseText, t, e]);
                          });
                        },
                    ),
                this
              );
            }),
            (w.expr.pseudos.animated = function (e) {
              return w.grep(w.timers, function (t) {
                return e === t.elem;
              }).length;
            }),
            (w.offset = {
              setOffset: function (e, t, n) {
                var r,
                  a,
                  s,
                  i,
                  o,
                  u,
                  d = w.css(e, "position"),
                  l = w(e),
                  c = {};
                ("static" === d && (e.style.position = "relative"),
                  (o = l.offset()),
                  (s = w.css(e, "top")),
                  (u = w.css(e, "left")),
                  ("absolute" === d || "fixed" === d) &&
                  (s + u).indexOf("auto") > -1
                    ? ((i = (r = l.position()).top), (a = r.left))
                    : ((i = parseFloat(s) || 0), (a = parseFloat(u) || 0)),
                  y(t) && (t = t.call(e, n, w.extend({}, o))),
                  null != t.top && (c.top = t.top - o.top + i),
                  null != t.left && (c.left = t.left - o.left + a),
                  "using" in t ? t.using.call(e, c) : l.css(c));
              },
            }),
            w.fn.extend({
              offset: function (e) {
                if (arguments.length)
                  return void 0 === e
                    ? this
                    : this.each(function (t) {
                        w.offset.setOffset(this, e, t);
                      });
                var t,
                  n,
                  r = this[0];
                return r
                  ? r.getClientRects().length
                    ? ((t = r.getBoundingClientRect()),
                      (n = r.ownerDocument.defaultView),
                      {
                        top: t.top + n.pageYOffset,
                        left: t.left + n.pageXOffset,
                      })
                    : { top: 0, left: 0 }
                  : void 0;
              },
              position: function () {
                if (this[0]) {
                  var e,
                    t,
                    n,
                    r = this[0],
                    a = { top: 0, left: 0 };
                  if ("fixed" === w.css(r, "position"))
                    t = r.getBoundingClientRect();
                  else {
                    for (
                      t = this.offset(),
                        n = r.ownerDocument,
                        e = r.offsetParent || n.documentElement;
                      e &&
                      (e === n.body || e === n.documentElement) &&
                      "static" === w.css(e, "position");
                    )
                      e = e.parentNode;
                    e &&
                      e !== r &&
                      1 === e.nodeType &&
                      (((a = w(e).offset()).top += w.css(
                        e,
                        "borderTopWidth",
                        !0,
                      )),
                      (a.left += w.css(e, "borderLeftWidth", !0)));
                  }
                  return {
                    top: t.top - a.top - w.css(r, "marginTop", !0),
                    left: t.left - a.left - w.css(r, "marginLeft", !0),
                  };
                }
              },
              offsetParent: function () {
                return this.map(function () {
                  for (
                    var e = this.offsetParent;
                    e && "static" === w.css(e, "position");
                  )
                    e = e.offsetParent;
                  return e || ie;
                });
              },
            }),
            w.each(
              { scrollLeft: "pageXOffset", scrollTop: "pageYOffset" },
              function (e, t) {
                var n = "pageYOffset" === t;
                w.fn[e] = function (r) {
                  return B(
                    this,
                    function (e, r, a) {
                      var s;
                      if (
                        (M(e)
                          ? (s = e)
                          : 9 === e.nodeType && (s = e.defaultView),
                        void 0 === a)
                      )
                        return s ? s[t] : e[r];
                      s
                        ? s.scrollTo(
                            n ? s.pageXOffset : a,
                            n ? a : s.pageYOffset,
                          )
                        : (e[r] = a);
                    },
                    e,
                    r,
                    arguments.length,
                  );
                };
              },
            ),
            w.each(["top", "left"], function (e, t) {
              w.cssHooks[t] = Be(p.pixelPosition, function (e, n) {
                if (n)
                  return (
                    (n = Je(e, t)),
                    Re.test(n) ? w(e).position()[t] + "px" : n
                  );
              });
            }),
            w.each({ Height: "height", Width: "width" }, function (e, t) {
              w.each(
                { padding: "inner" + e, content: t, "": "outer" + e },
                function (n, r) {
                  w.fn[r] = function (a, s) {
                    var i = arguments.length && (n || "boolean" != typeof a),
                      o = n || (!0 === a || !0 === s ? "margin" : "border");
                    return B(
                      this,
                      function (t, n, a) {
                        var s;
                        return M(t)
                          ? 0 === r.indexOf("outer")
                            ? t["inner" + e]
                            : t.document.documentElement["client" + e]
                          : 9 === t.nodeType
                            ? ((s = t.documentElement),
                              Math.max(
                                t.body["scroll" + e],
                                s["scroll" + e],
                                t.body["offset" + e],
                                s["offset" + e],
                                s["client" + e],
                              ))
                            : void 0 === a
                              ? w.css(t, n, o)
                              : w.style(t, n, a, o);
                      },
                      t,
                      i ? a : void 0,
                      i,
                    );
                  };
                },
              );
            }),
            w.each(
              [
                "ajaxStart",
                "ajaxStop",
                "ajaxComplete",
                "ajaxError",
                "ajaxSuccess",
                "ajaxSend",
              ],
              function (e, t) {
                w.fn[t] = function (e) {
                  return this.on(t, e);
                };
              },
            ),
            w.fn.extend({
              bind: function (e, t, n) {
                return this.on(e, null, t, n);
              },
              unbind: function (e, t) {
                return this.off(e, null, t);
              },
              delegate: function (e, t, n, r) {
                return this.on(t, e, n, r);
              },
              undelegate: function (e, t, n) {
                return 1 === arguments.length
                  ? this.off(e, "**")
                  : this.off(t, e || "**", n);
              },
              hover: function (e, t) {
                return this.mouseenter(e).mouseleave(t || e);
              },
            }),
            w.each(
              "blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(
                " ",
              ),
              function (e, t) {
                w.fn[t] = function (e, n) {
                  return arguments.length > 0
                    ? this.on(t, null, e, n)
                    : this.trigger(t);
                };
              },
            ));
          var Vt = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;
          ((w.proxy = function (e, t) {
            var n, r, a;
            if (("string" == typeof t && ((n = e[t]), (t = e), (e = n)), y(e)))
              return (
                (r = o.call(arguments, 2)),
                ((a = function () {
                  return e.apply(t || this, r.concat(o.call(arguments)));
                }).guid = e.guid =
                  e.guid || w.guid++),
                a
              );
          }),
            (w.holdReady = function (e) {
              e ? w.readyWait++ : w.ready(!0);
            }),
            (w.isArray = Array.isArray),
            (w.parseJSON = JSON.parse),
            (w.nodeName = j),
            (w.isFunction = y),
            (w.isWindow = M),
            (w.camelCase = V),
            (w.type = v),
            (w.now = Date.now),
            (w.isNumeric = function (e) {
              var t = w.type(e);
              return (
                ("number" === t || "string" === t) && !isNaN(e - parseFloat(e))
              );
            }),
            (w.trim = function (e) {
              return null == e ? "" : (e + "").replace(Vt, "");
            }),
            void 0 ===
              (n = function () {
                return w;
              }.apply(t, [])) || (e.exports = n));
          var $t = r.jQuery,
            Zt = r.$;
          return (
            (w.noConflict = function (e) {
              return (
                r.$ === w && (r.$ = Zt),
                e && r.jQuery === w && (r.jQuery = $t),
                w
              );
            }),
            void 0 === a && (r.jQuery = r.$ = w),
            w
          );
        });
      },
      2786: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("af", {
            months:
              "Januarie_Februarie_Maart_April_Mei_Junie_Julie_Augustus_September_Oktober_November_Desember".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mrt_Apr_Mei_Jun_Jul_Aug_Sep_Okt_Nov_Des".split("_"),
            weekdays:
              "Sondag_Maandag_Dinsdag_Woensdag_Donderdag_Vrydag_Saterdag".split(
                "_",
              ),
            weekdaysShort: "Son_Maa_Din_Woe_Don_Vry_Sat".split("_"),
            weekdaysMin: "So_Ma_Di_Wo_Do_Vr_Sa".split("_"),
            meridiemParse: /vm|nm/i,
            isPM: function (e) {
              return /^nm$/i.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 12 ? (n ? "vm" : "VM") : n ? "nm" : "NM";
            },
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Vandag om] LT",
              nextDay: "[Môre om] LT",
              nextWeek: "dddd [om] LT",
              lastDay: "[Gister om] LT",
              lastWeek: "[Laas] dddd [om] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "oor %s",
              past: "%s gelede",
              s: "'n paar sekondes",
              ss: "%d sekondes",
              m: "'n minuut",
              mm: "%d minute",
              h: "'n uur",
              hh: "%d ure",
              d: "'n dag",
              dd: "%d dae",
              M: "'n maand",
              MM: "%d maande",
              y: "'n jaar",
              yy: "%d jaar",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(ste|de)/,
            ordinal: function (e) {
              return e + (1 === e || 8 === e || e >= 20 ? "ste" : "de");
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      4130: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = function (e) {
              return 0 === e
                ? 0
                : 1 === e
                  ? 1
                  : 2 === e
                    ? 2
                    : e % 100 >= 3 && e % 100 <= 10
                      ? 3
                      : e % 100 >= 11
                        ? 4
                        : 5;
            },
            n = {
              s: [
                "أقل من ثانية",
                "ثانية واحدة",
                ["ثانيتان", "ثانيتين"],
                "%d ثوان",
                "%d ثانية",
                "%d ثانية",
              ],
              m: [
                "أقل من دقيقة",
                "دقيقة واحدة",
                ["دقيقتان", "دقيقتين"],
                "%d دقائق",
                "%d دقيقة",
                "%d دقيقة",
              ],
              h: [
                "أقل من ساعة",
                "ساعة واحدة",
                ["ساعتان", "ساعتين"],
                "%d ساعات",
                "%d ساعة",
                "%d ساعة",
              ],
              d: [
                "أقل من يوم",
                "يوم واحد",
                ["يومان", "يومين"],
                "%d أيام",
                "%d يومًا",
                "%d يوم",
              ],
              M: [
                "أقل من شهر",
                "شهر واحد",
                ["شهران", "شهرين"],
                "%d أشهر",
                "%d شهرا",
                "%d شهر",
              ],
              y: [
                "أقل من عام",
                "عام واحد",
                ["عامان", "عامين"],
                "%d أعوام",
                "%d عامًا",
                "%d عام",
              ],
            },
            r = function (e) {
              return function (r, a, s, i) {
                var o = t(r),
                  u = n[e][t(r)];
                return (2 === o && (u = u[a ? 0 : 1]), u.replace(/%d/i, r));
              };
            },
            a = [
              "جانفي",
              "فيفري",
              "مارس",
              "أفريل",
              "ماي",
              "جوان",
              "جويلية",
              "أوت",
              "سبتمبر",
              "أكتوبر",
              "نوفمبر",
              "ديسمبر",
            ];
          e.defineLocale("ar-dz", {
            months: a,
            monthsShort: a,
            weekdays:
              "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
            weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
            weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "D/‏M/‏YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            meridiemParse: /ص|م/,
            isPM: function (e) {
              return "م" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "ص" : "م";
            },
            calendar: {
              sameDay: "[اليوم عند الساعة] LT",
              nextDay: "[غدًا عند الساعة] LT",
              nextWeek: "dddd [عند الساعة] LT",
              lastDay: "[أمس عند الساعة] LT",
              lastWeek: "dddd [عند الساعة] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "بعد %s",
              past: "منذ %s",
              s: r("s"),
              ss: r("s"),
              m: r("m"),
              mm: r("m"),
              h: r("h"),
              hh: r("h"),
              d: r("d"),
              dd: r("d"),
              M: r("M"),
              MM: r("M"),
              y: r("y"),
              yy: r("y"),
            },
            postformat: function (e) {
              return e.replace(/,/g, "،");
            },
            week: { dow: 0, doy: 4 },
          });
        })(n(381));
      },
      6135: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ar-kw", {
            months:
              "يناير_فبراير_مارس_أبريل_ماي_يونيو_يوليوز_غشت_شتنبر_أكتوبر_نونبر_دجنبر".split(
                "_",
              ),
            monthsShort:
              "يناير_فبراير_مارس_أبريل_ماي_يونيو_يوليوز_غشت_شتنبر_أكتوبر_نونبر_دجنبر".split(
                "_",
              ),
            weekdays:
              "الأحد_الإتنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
            weekdaysShort: "احد_اتنين_ثلاثاء_اربعاء_خميس_جمعة_سبت".split("_"),
            weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[اليوم على الساعة] LT",
              nextDay: "[غدا على الساعة] LT",
              nextWeek: "dddd [على الساعة] LT",
              lastDay: "[أمس على الساعة] LT",
              lastWeek: "dddd [على الساعة] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "في %s",
              past: "منذ %s",
              s: "ثوان",
              ss: "%d ثانية",
              m: "دقيقة",
              mm: "%d دقائق",
              h: "ساعة",
              hh: "%d ساعات",
              d: "يوم",
              dd: "%d أيام",
              M: "شهر",
              MM: "%d أشهر",
              y: "سنة",
              yy: "%d سنوات",
            },
            week: { dow: 0, doy: 12 },
          });
        })(n(381));
      },
      6440: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "1",
              2: "2",
              3: "3",
              4: "4",
              5: "5",
              6: "6",
              7: "7",
              8: "8",
              9: "9",
              0: "0",
            },
            n = function (e) {
              return 0 === e
                ? 0
                : 1 === e
                  ? 1
                  : 2 === e
                    ? 2
                    : e % 100 >= 3 && e % 100 <= 10
                      ? 3
                      : e % 100 >= 11
                        ? 4
                        : 5;
            },
            r = {
              s: [
                "أقل من ثانية",
                "ثانية واحدة",
                ["ثانيتان", "ثانيتين"],
                "%d ثوان",
                "%d ثانية",
                "%d ثانية",
              ],
              m: [
                "أقل من دقيقة",
                "دقيقة واحدة",
                ["دقيقتان", "دقيقتين"],
                "%d دقائق",
                "%d دقيقة",
                "%d دقيقة",
              ],
              h: [
                "أقل من ساعة",
                "ساعة واحدة",
                ["ساعتان", "ساعتين"],
                "%d ساعات",
                "%d ساعة",
                "%d ساعة",
              ],
              d: [
                "أقل من يوم",
                "يوم واحد",
                ["يومان", "يومين"],
                "%d أيام",
                "%d يومًا",
                "%d يوم",
              ],
              M: [
                "أقل من شهر",
                "شهر واحد",
                ["شهران", "شهرين"],
                "%d أشهر",
                "%d شهرا",
                "%d شهر",
              ],
              y: [
                "أقل من عام",
                "عام واحد",
                ["عامان", "عامين"],
                "%d أعوام",
                "%d عامًا",
                "%d عام",
              ],
            },
            a = function (e) {
              return function (t, a, s, i) {
                var o = n(t),
                  u = r[e][n(t)];
                return (2 === o && (u = u[a ? 0 : 1]), u.replace(/%d/i, t));
              };
            },
            s = [
              "يناير",
              "فبراير",
              "مارس",
              "أبريل",
              "مايو",
              "يونيو",
              "يوليو",
              "أغسطس",
              "سبتمبر",
              "أكتوبر",
              "نوفمبر",
              "ديسمبر",
            ];
          e.defineLocale("ar-ly", {
            months: s,
            monthsShort: s,
            weekdays:
              "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
            weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
            weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "D/‏M/‏YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            meridiemParse: /ص|م/,
            isPM: function (e) {
              return "م" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "ص" : "م";
            },
            calendar: {
              sameDay: "[اليوم عند الساعة] LT",
              nextDay: "[غدًا عند الساعة] LT",
              nextWeek: "dddd [عند الساعة] LT",
              lastDay: "[أمس عند الساعة] LT",
              lastWeek: "dddd [عند الساعة] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "بعد %s",
              past: "منذ %s",
              s: a("s"),
              ss: a("s"),
              m: a("m"),
              mm: a("m"),
              h: a("h"),
              hh: a("h"),
              d: a("d"),
              dd: a("d"),
              M: a("M"),
              MM: a("M"),
              y: a("y"),
              yy: a("y"),
            },
            preparse: function (e) {
              return e.replace(/،/g, ",");
            },
            postformat: function (e) {
              return e
                .replace(/\d/g, function (e) {
                  return t[e];
                })
                .replace(/,/g, "،");
            },
            week: { dow: 6, doy: 12 },
          });
        })(n(381));
      },
      7702: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ar-ma", {
            months:
              "يناير_فبراير_مارس_أبريل_ماي_يونيو_يوليوز_غشت_شتنبر_أكتوبر_نونبر_دجنبر".split(
                "_",
              ),
            monthsShort:
              "يناير_فبراير_مارس_أبريل_ماي_يونيو_يوليوز_غشت_شتنبر_أكتوبر_نونبر_دجنبر".split(
                "_",
              ),
            weekdays:
              "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
            weekdaysShort: "احد_اثنين_ثلاثاء_اربعاء_خميس_جمعة_سبت".split("_"),
            weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[اليوم على الساعة] LT",
              nextDay: "[غدا على الساعة] LT",
              nextWeek: "dddd [على الساعة] LT",
              lastDay: "[أمس على الساعة] LT",
              lastWeek: "dddd [على الساعة] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "في %s",
              past: "منذ %s",
              s: "ثوان",
              ss: "%d ثانية",
              m: "دقيقة",
              mm: "%d دقائق",
              h: "ساعة",
              hh: "%d ساعات",
              d: "يوم",
              dd: "%d أيام",
              M: "شهر",
              MM: "%d أشهر",
              y: "سنة",
              yy: "%d سنوات",
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      6040: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "١",
              2: "٢",
              3: "٣",
              4: "٤",
              5: "٥",
              6: "٦",
              7: "٧",
              8: "٨",
              9: "٩",
              0: "٠",
            },
            n = {
              "١": "1",
              "٢": "2",
              "٣": "3",
              "٤": "4",
              "٥": "5",
              "٦": "6",
              "٧": "7",
              "٨": "8",
              "٩": "9",
              "٠": "0",
            };
          e.defineLocale("ar-sa", {
            months:
              "يناير_فبراير_مارس_أبريل_مايو_يونيو_يوليو_أغسطس_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split(
                "_",
              ),
            monthsShort:
              "يناير_فبراير_مارس_أبريل_مايو_يونيو_يوليو_أغسطس_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split(
                "_",
              ),
            weekdays:
              "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
            weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
            weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            meridiemParse: /ص|م/,
            isPM: function (e) {
              return "م" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "ص" : "م";
            },
            calendar: {
              sameDay: "[اليوم على الساعة] LT",
              nextDay: "[غدا على الساعة] LT",
              nextWeek: "dddd [على الساعة] LT",
              lastDay: "[أمس على الساعة] LT",
              lastWeek: "dddd [على الساعة] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "في %s",
              past: "منذ %s",
              s: "ثوان",
              ss: "%d ثانية",
              m: "دقيقة",
              mm: "%d دقائق",
              h: "ساعة",
              hh: "%d ساعات",
              d: "يوم",
              dd: "%d أيام",
              M: "شهر",
              MM: "%d أشهر",
              y: "سنة",
              yy: "%d سنوات",
            },
            preparse: function (e) {
              return e
                .replace(/[١٢٣٤٥٦٧٨٩٠]/g, function (e) {
                  return n[e];
                })
                .replace(/،/g, ",");
            },
            postformat: function (e) {
              return e
                .replace(/\d/g, function (e) {
                  return t[e];
                })
                .replace(/,/g, "،");
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      7100: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ar-tn", {
            months:
              "جانفي_فيفري_مارس_أفريل_ماي_جوان_جويلية_أوت_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split(
                "_",
              ),
            monthsShort:
              "جانفي_فيفري_مارس_أفريل_ماي_جوان_جويلية_أوت_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split(
                "_",
              ),
            weekdays:
              "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
            weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
            weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[اليوم على الساعة] LT",
              nextDay: "[غدا على الساعة] LT",
              nextWeek: "dddd [على الساعة] LT",
              lastDay: "[أمس على الساعة] LT",
              lastWeek: "dddd [على الساعة] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "في %s",
              past: "منذ %s",
              s: "ثوان",
              ss: "%d ثانية",
              m: "دقيقة",
              mm: "%d دقائق",
              h: "ساعة",
              hh: "%d ساعات",
              d: "يوم",
              dd: "%d أيام",
              M: "شهر",
              MM: "%d أشهر",
              y: "سنة",
              yy: "%d سنوات",
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      867: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "١",
              2: "٢",
              3: "٣",
              4: "٤",
              5: "٥",
              6: "٦",
              7: "٧",
              8: "٨",
              9: "٩",
              0: "٠",
            },
            n = {
              "١": "1",
              "٢": "2",
              "٣": "3",
              "٤": "4",
              "٥": "5",
              "٦": "6",
              "٧": "7",
              "٨": "8",
              "٩": "9",
              "٠": "0",
            },
            r = function (e) {
              return 0 === e
                ? 0
                : 1 === e
                  ? 1
                  : 2 === e
                    ? 2
                    : e % 100 >= 3 && e % 100 <= 10
                      ? 3
                      : e % 100 >= 11
                        ? 4
                        : 5;
            },
            a = {
              s: [
                "أقل من ثانية",
                "ثانية واحدة",
                ["ثانيتان", "ثانيتين"],
                "%d ثوان",
                "%d ثانية",
                "%d ثانية",
              ],
              m: [
                "أقل من دقيقة",
                "دقيقة واحدة",
                ["دقيقتان", "دقيقتين"],
                "%d دقائق",
                "%d دقيقة",
                "%d دقيقة",
              ],
              h: [
                "أقل من ساعة",
                "ساعة واحدة",
                ["ساعتان", "ساعتين"],
                "%d ساعات",
                "%d ساعة",
                "%d ساعة",
              ],
              d: [
                "أقل من يوم",
                "يوم واحد",
                ["يومان", "يومين"],
                "%d أيام",
                "%d يومًا",
                "%d يوم",
              ],
              M: [
                "أقل من شهر",
                "شهر واحد",
                ["شهران", "شهرين"],
                "%d أشهر",
                "%d شهرا",
                "%d شهر",
              ],
              y: [
                "أقل من عام",
                "عام واحد",
                ["عامان", "عامين"],
                "%d أعوام",
                "%d عامًا",
                "%d عام",
              ],
            },
            s = function (e) {
              return function (t, n, s, i) {
                var o = r(t),
                  u = a[e][r(t)];
                return (2 === o && (u = u[n ? 0 : 1]), u.replace(/%d/i, t));
              };
            },
            i = [
              "يناير",
              "فبراير",
              "مارس",
              "أبريل",
              "مايو",
              "يونيو",
              "يوليو",
              "أغسطس",
              "سبتمبر",
              "أكتوبر",
              "نوفمبر",
              "ديسمبر",
            ];
          e.defineLocale("ar", {
            months: i,
            monthsShort: i,
            weekdays:
              "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
            weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
            weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "D/‏M/‏YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            meridiemParse: /ص|م/,
            isPM: function (e) {
              return "م" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "ص" : "م";
            },
            calendar: {
              sameDay: "[اليوم عند الساعة] LT",
              nextDay: "[غدًا عند الساعة] LT",
              nextWeek: "dddd [عند الساعة] LT",
              lastDay: "[أمس عند الساعة] LT",
              lastWeek: "dddd [عند الساعة] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "بعد %s",
              past: "منذ %s",
              s: s("s"),
              ss: s("s"),
              m: s("m"),
              mm: s("m"),
              h: s("h"),
              hh: s("h"),
              d: s("d"),
              dd: s("d"),
              M: s("M"),
              MM: s("M"),
              y: s("y"),
              yy: s("y"),
            },
            preparse: function (e) {
              return e
                .replace(/[١٢٣٤٥٦٧٨٩٠]/g, function (e) {
                  return n[e];
                })
                .replace(/،/g, ",");
            },
            postformat: function (e) {
              return e
                .replace(/\d/g, function (e) {
                  return t[e];
                })
                .replace(/,/g, "،");
            },
            week: { dow: 6, doy: 12 },
          });
        })(n(381));
      },
      1083: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            1: "-inci",
            5: "-inci",
            8: "-inci",
            70: "-inci",
            80: "-inci",
            2: "-nci",
            7: "-nci",
            20: "-nci",
            50: "-nci",
            3: "-üncü",
            4: "-üncü",
            100: "-üncü",
            6: "-ncı",
            9: "-uncu",
            10: "-uncu",
            30: "-uncu",
            60: "-ıncı",
            90: "-ıncı",
          };
          e.defineLocale("az", {
            months:
              "yanvar_fevral_mart_aprel_may_iyun_iyul_avqust_sentyabr_oktyabr_noyabr_dekabr".split(
                "_",
              ),
            monthsShort:
              "yan_fev_mar_apr_may_iyn_iyl_avq_sen_okt_noy_dek".split("_"),
            weekdays:
              "Bazar_Bazar ertəsi_Çərşənbə axşamı_Çərşənbə_Cümə axşamı_Cümə_Şənbə".split(
                "_",
              ),
            weekdaysShort: "Baz_BzE_ÇAx_Çər_CAx_Cüm_Şən".split("_"),
            weekdaysMin: "Bz_BE_ÇA_Çə_CA_Cü_Şə".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[bugün saat] LT",
              nextDay: "[sabah saat] LT",
              nextWeek: "[gələn həftə] dddd [saat] LT",
              lastDay: "[dünən] LT",
              lastWeek: "[keçən həftə] dddd [saat] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s sonra",
              past: "%s əvvəl",
              s: "bir neçə saniyə",
              ss: "%d saniyə",
              m: "bir dəqiqə",
              mm: "%d dəqiqə",
              h: "bir saat",
              hh: "%d saat",
              d: "bir gün",
              dd: "%d gün",
              M: "bir ay",
              MM: "%d ay",
              y: "bir il",
              yy: "%d il",
            },
            meridiemParse: /gecə|səhər|gündüz|axşam/,
            isPM: function (e) {
              return /^(gündüz|axşam)$/.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "gecə"
                : e < 12
                  ? "səhər"
                  : e < 17
                    ? "gündüz"
                    : "axşam";
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(ıncı|inci|nci|üncü|ncı|uncu)/,
            ordinal: function (e) {
              if (0 === e) return e + "-ıncı";
              var n = e % 10;
              return e + (t[n] || t[(e % 100) - n] || t[e >= 100 ? 100 : null]);
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      9808: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n) {
            return "m" === n
              ? t
                ? "хвіліна"
                : "хвіліну"
              : "h" === n
                ? t
                  ? "гадзіна"
                  : "гадзіну"
                : e +
                  " " +
                  ((r = +e),
                  (a = {
                    ss: t ? "секунда_секунды_секунд" : "секунду_секунды_секунд",
                    mm: t ? "хвіліна_хвіліны_хвілін" : "хвіліну_хвіліны_хвілін",
                    hh: t ? "гадзіна_гадзіны_гадзін" : "гадзіну_гадзіны_гадзін",
                    dd: "дзень_дні_дзён",
                    MM: "месяц_месяцы_месяцаў",
                    yy: "год_гады_гадоў",
                  }[n].split("_")),
                  r % 10 == 1 && r % 100 != 11
                    ? a[0]
                    : r % 10 >= 2 &&
                        r % 10 <= 4 &&
                        (r % 100 < 10 || r % 100 >= 20)
                      ? a[1]
                      : a[2]);
            var r, a;
          }
          e.defineLocale("be", {
            months: {
              format:
                "студзеня_лютага_сакавіка_красавіка_траўня_чэрвеня_ліпеня_жніўня_верасня_кастрычніка_лістапада_снежня".split(
                  "_",
                ),
              standalone:
                "студзень_люты_сакавік_красавік_травень_чэрвень_ліпень_жнівень_верасень_кастрычнік_лістапад_снежань".split(
                  "_",
                ),
            },
            monthsShort:
              "студ_лют_сак_крас_трав_чэрв_ліп_жнів_вер_каст_ліст_снеж".split(
                "_",
              ),
            weekdays: {
              format:
                "нядзелю_панядзелак_аўторак_сераду_чацвер_пятніцу_суботу".split(
                  "_",
                ),
              standalone:
                "нядзеля_панядзелак_аўторак_серада_чацвер_пятніца_субота".split(
                  "_",
                ),
              isFormat: /\[ ?[Ууў] ?(?:мінулую|наступную)? ?\] ?dddd/,
            },
            weekdaysShort: "нд_пн_ат_ср_чц_пт_сб".split("_"),
            weekdaysMin: "нд_пн_ат_ср_чц_пт_сб".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY г.",
              LLL: "D MMMM YYYY г., HH:mm",
              LLLL: "dddd, D MMMM YYYY г., HH:mm",
            },
            calendar: {
              sameDay: "[Сёння ў] LT",
              nextDay: "[Заўтра ў] LT",
              lastDay: "[Учора ў] LT",
              nextWeek: function () {
                return "[У] dddd [ў] LT";
              },
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                  case 3:
                  case 5:
                  case 6:
                    return "[У мінулую] dddd [ў] LT";
                  case 1:
                  case 2:
                  case 4:
                    return "[У мінулы] dddd [ў] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "праз %s",
              past: "%s таму",
              s: "некалькі секунд",
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: "дзень",
              dd: t,
              M: "месяц",
              MM: t,
              y: "год",
              yy: t,
            },
            meridiemParse: /ночы|раніцы|дня|вечара/,
            isPM: function (e) {
              return /^(дня|вечара)$/.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "ночы"
                : e < 12
                  ? "раніцы"
                  : e < 17
                    ? "дня"
                    : "вечара";
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(і|ы|га)/,
            ordinal: function (e, t) {
              switch (t) {
                case "M":
                case "d":
                case "DDD":
                case "w":
                case "W":
                  return (e % 10 != 2 && e % 10 != 3) ||
                    e % 100 == 12 ||
                    e % 100 == 13
                    ? e + "-ы"
                    : e + "-і";
                case "D":
                  return e + "-га";
                default:
                  return e;
              }
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      8338: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("bg", {
            months:
              "януари_февруари_март_април_май_юни_юли_август_септември_октомври_ноември_декември".split(
                "_",
              ),
            monthsShort:
              "яну_фев_мар_апр_май_юни_юли_авг_сеп_окт_ное_дек".split("_"),
            weekdays:
              "неделя_понеделник_вторник_сряда_четвъртък_петък_събота".split(
                "_",
              ),
            weekdaysShort: "нед_пон_вто_сря_чет_пет_съб".split("_"),
            weekdaysMin: "нд_пн_вт_ср_чт_пт_сб".split("_"),
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "D.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY H:mm",
              LLLL: "dddd, D MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[Днес в] LT",
              nextDay: "[Утре в] LT",
              nextWeek: "dddd [в] LT",
              lastDay: "[Вчера в] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                  case 3:
                  case 6:
                    return "[Миналата] dddd [в] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[Миналия] dddd [в] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "след %s",
              past: "преди %s",
              s: "няколко секунди",
              ss: "%d секунди",
              m: "минута",
              mm: "%d минути",
              h: "час",
              hh: "%d часа",
              d: "ден",
              dd: "%d дена",
              w: "седмица",
              ww: "%d седмици",
              M: "месец",
              MM: "%d месеца",
              y: "година",
              yy: "%d години",
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(ев|ен|ти|ви|ри|ми)/,
            ordinal: function (e) {
              var t = e % 10,
                n = e % 100;
              return 0 === e
                ? e + "-ев"
                : 0 === n
                  ? e + "-ен"
                  : n > 10 && n < 20
                    ? e + "-ти"
                    : 1 === t
                      ? e + "-ви"
                      : 2 === t
                        ? e + "-ри"
                        : 7 === t || 8 === t
                          ? e + "-ми"
                          : e + "-ти";
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      7438: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("bm", {
            months:
              "Zanwuyekalo_Fewuruyekalo_Marisikalo_Awirilikalo_Mɛkalo_Zuwɛnkalo_Zuluyekalo_Utikalo_Sɛtanburukalo_ɔkutɔburukalo_Nowanburukalo_Desanburukalo".split(
                "_",
              ),
            monthsShort: "Zan_Few_Mar_Awi_Mɛ_Zuw_Zul_Uti_Sɛt_ɔku_Now_Des".split(
              "_",
            ),
            weekdays: "Kari_Ntɛnɛn_Tarata_Araba_Alamisa_Juma_Sibiri".split("_"),
            weekdaysShort: "Kar_Ntɛ_Tar_Ara_Ala_Jum_Sib".split("_"),
            weekdaysMin: "Ka_Nt_Ta_Ar_Al_Ju_Si".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "MMMM [tile] D [san] YYYY",
              LLL: "MMMM [tile] D [san] YYYY [lɛrɛ] HH:mm",
              LLLL: "dddd MMMM [tile] D [san] YYYY [lɛrɛ] HH:mm",
            },
            calendar: {
              sameDay: "[Bi lɛrɛ] LT",
              nextDay: "[Sini lɛrɛ] LT",
              nextWeek: "dddd [don lɛrɛ] LT",
              lastDay: "[Kunu lɛrɛ] LT",
              lastWeek: "dddd [tɛmɛnen lɛrɛ] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s kɔnɔ",
              past: "a bɛ %s bɔ",
              s: "sanga dama dama",
              ss: "sekondi %d",
              m: "miniti kelen",
              mm: "miniti %d",
              h: "lɛrɛ kelen",
              hh: "lɛrɛ %d",
              d: "tile kelen",
              dd: "tile %d",
              M: "kalo kelen",
              MM: "kalo %d",
              y: "san kelen",
              yy: "san %d",
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      6225: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "১",
              2: "২",
              3: "৩",
              4: "৪",
              5: "৫",
              6: "৬",
              7: "৭",
              8: "৮",
              9: "৯",
              0: "০",
            },
            n = {
              "১": "1",
              "২": "2",
              "৩": "3",
              "৪": "4",
              "৫": "5",
              "৬": "6",
              "৭": "7",
              "৮": "8",
              "৯": "9",
              "০": "0",
            };
          e.defineLocale("bn-bd", {
            months:
              "জানুয়ারি_ফেব্রুয়ারি_মার্চ_এপ্রিল_মে_জুন_জুলাই_আগস্ট_সেপ্টেম্বর_অক্টোবর_নভেম্বর_ডিসেম্বর".split(
                "_",
              ),
            monthsShort:
              "জানু_ফেব্রু_মার্চ_এপ্রিল_মে_জুন_জুলাই_আগস্ট_সেপ্ট_অক্টো_নভে_ডিসে".split(
                "_",
              ),
            weekdays:
              "রবিবার_সোমবার_মঙ্গলবার_বুধবার_বৃহস্পতিবার_শুক্রবার_শনিবার".split(
                "_",
              ),
            weekdaysShort: "রবি_সোম_মঙ্গল_বুধ_বৃহস্পতি_শুক্র_শনি".split("_"),
            weekdaysMin: "রবি_সোম_মঙ্গল_বুধ_বৃহ_শুক্র_শনি".split("_"),
            longDateFormat: {
              LT: "A h:mm সময়",
              LTS: "A h:mm:ss সময়",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm সময়",
              LLLL: "dddd, D MMMM YYYY, A h:mm সময়",
            },
            calendar: {
              sameDay: "[আজ] LT",
              nextDay: "[আগামীকাল] LT",
              nextWeek: "dddd, LT",
              lastDay: "[গতকাল] LT",
              lastWeek: "[গত] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s পরে",
              past: "%s আগে",
              s: "কয়েক সেকেন্ড",
              ss: "%d সেকেন্ড",
              m: "এক মিনিট",
              mm: "%d মিনিট",
              h: "এক ঘন্টা",
              hh: "%d ঘন্টা",
              d: "এক দিন",
              dd: "%d দিন",
              M: "এক মাস",
              MM: "%d মাস",
              y: "এক বছর",
              yy: "%d বছর",
            },
            preparse: function (e) {
              return e.replace(/[১২৩৪৫৬৭৮৯০]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /রাত|ভোর|সকাল|দুপুর|বিকাল|সন্ধ্যা|রাত/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "রাত" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "ভোর" === t || "সকাল" === t
                    ? e
                    : "দুপুর" === t
                      ? e >= 3
                        ? e
                        : e + 12
                      : "বিকাল" === t || "সন্ধ্যা" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "রাত"
                : e < 6
                  ? "ভোর"
                  : e < 12
                    ? "সকাল"
                    : e < 15
                      ? "দুপুর"
                      : e < 18
                        ? "বিকাল"
                        : e < 20
                          ? "সন্ধ্যা"
                          : "রাত";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      8905: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "১",
              2: "২",
              3: "৩",
              4: "৪",
              5: "৫",
              6: "৬",
              7: "৭",
              8: "৮",
              9: "৯",
              0: "০",
            },
            n = {
              "১": "1",
              "২": "2",
              "৩": "3",
              "৪": "4",
              "৫": "5",
              "৬": "6",
              "৭": "7",
              "৮": "8",
              "৯": "9",
              "০": "0",
            };
          e.defineLocale("bn", {
            months:
              "জানুয়ারি_ফেব্রুয়ারি_মার্চ_এপ্রিল_মে_জুন_জুলাই_আগস্ট_সেপ্টেম্বর_অক্টোবর_নভেম্বর_ডিসেম্বর".split(
                "_",
              ),
            monthsShort:
              "জানু_ফেব্রু_মার্চ_এপ্রিল_মে_জুন_জুলাই_আগস্ট_সেপ্ট_অক্টো_নভে_ডিসে".split(
                "_",
              ),
            weekdays:
              "রবিবার_সোমবার_মঙ্গলবার_বুধবার_বৃহস্পতিবার_শুক্রবার_শনিবার".split(
                "_",
              ),
            weekdaysShort: "রবি_সোম_মঙ্গল_বুধ_বৃহস্পতি_শুক্র_শনি".split("_"),
            weekdaysMin: "রবি_সোম_মঙ্গল_বুধ_বৃহ_শুক্র_শনি".split("_"),
            longDateFormat: {
              LT: "A h:mm সময়",
              LTS: "A h:mm:ss সময়",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm সময়",
              LLLL: "dddd, D MMMM YYYY, A h:mm সময়",
            },
            calendar: {
              sameDay: "[আজ] LT",
              nextDay: "[আগামীকাল] LT",
              nextWeek: "dddd, LT",
              lastDay: "[গতকাল] LT",
              lastWeek: "[গত] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s পরে",
              past: "%s আগে",
              s: "কয়েক সেকেন্ড",
              ss: "%d সেকেন্ড",
              m: "এক মিনিট",
              mm: "%d মিনিট",
              h: "এক ঘন্টা",
              hh: "%d ঘন্টা",
              d: "এক দিন",
              dd: "%d দিন",
              M: "এক মাস",
              MM: "%d মাস",
              y: "এক বছর",
              yy: "%d বছর",
            },
            preparse: function (e) {
              return e.replace(/[১২৩৪৫৬৭৮৯০]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /রাত|সকাল|দুপুর|বিকাল|রাত/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                ("রাত" === t && e >= 4) ||
                ("দুপুর" === t && e < 5) ||
                "বিকাল" === t
                  ? e + 12
                  : e
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "রাত"
                : e < 10
                  ? "সকাল"
                  : e < 17
                    ? "দুপুর"
                    : e < 20
                      ? "বিকাল"
                      : "রাত";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      1560: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "༡",
              2: "༢",
              3: "༣",
              4: "༤",
              5: "༥",
              6: "༦",
              7: "༧",
              8: "༨",
              9: "༩",
              0: "༠",
            },
            n = {
              "༡": "1",
              "༢": "2",
              "༣": "3",
              "༤": "4",
              "༥": "5",
              "༦": "6",
              "༧": "7",
              "༨": "8",
              "༩": "9",
              "༠": "0",
            };
          e.defineLocale("bo", {
            months:
              "ཟླ་བ་དང་པོ_ཟླ་བ་གཉིས་པ_ཟླ་བ་གསུམ་པ_ཟླ་བ་བཞི་པ_ཟླ་བ་ལྔ་པ_ཟླ་བ་དྲུག་པ_ཟླ་བ་བདུན་པ_ཟླ་བ་བརྒྱད་པ_ཟླ་བ་དགུ་པ_ཟླ་བ་བཅུ་པ_ཟླ་བ་བཅུ་གཅིག་པ_ཟླ་བ་བཅུ་གཉིས་པ".split(
                "_",
              ),
            monthsShort:
              "ཟླ་1_ཟླ་2_ཟླ་3_ཟླ་4_ཟླ་5_ཟླ་6_ཟླ་7_ཟླ་8_ཟླ་9_ཟླ་10_ཟླ་11_ཟླ་12".split(
                "_",
              ),
            monthsShortRegex: /^(ཟླ་\d{1,2})/,
            monthsParseExact: !0,
            weekdays:
              "གཟའ་ཉི་མ་_གཟའ་ཟླ་བ་_གཟའ་མིག་དམར་_གཟའ་ལྷག་པ་_གཟའ་ཕུར་བུ_གཟའ་པ་སངས་_གཟའ་སྤེན་པ་".split(
                "_",
              ),
            weekdaysShort:
              "ཉི་མ་_ཟླ་བ་_མིག་དམར་_ལྷག་པ་_ཕུར་བུ_པ་སངས་_སྤེན་པ་".split("_"),
            weekdaysMin: "ཉི_ཟླ_མིག_ལྷག_ཕུར_སངས_སྤེན".split("_"),
            longDateFormat: {
              LT: "A h:mm",
              LTS: "A h:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm",
              LLLL: "dddd, D MMMM YYYY, A h:mm",
            },
            calendar: {
              sameDay: "[དི་རིང] LT",
              nextDay: "[སང་ཉིན] LT",
              nextWeek: "[བདུན་ཕྲག་རྗེས་མ], LT",
              lastDay: "[ཁ་སང] LT",
              lastWeek: "[བདུན་ཕྲག་མཐའ་མ] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s ལ་",
              past: "%s སྔན་ལ",
              s: "ལམ་སང",
              ss: "%d སྐར་ཆ།",
              m: "སྐར་མ་གཅིག",
              mm: "%d སྐར་མ",
              h: "ཆུ་ཚོད་གཅིག",
              hh: "%d ཆུ་ཚོད",
              d: "ཉིན་གཅིག",
              dd: "%d ཉིན་",
              M: "ཟླ་བ་གཅིག",
              MM: "%d ཟླ་བ",
              y: "ལོ་གཅིག",
              yy: "%d ལོ",
            },
            preparse: function (e) {
              return e.replace(/[༡༢༣༤༥༦༧༨༩༠]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /མཚན་མོ|ཞོགས་ཀས|ཉིན་གུང|དགོང་དག|མཚན་མོ/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                ("མཚན་མོ" === t && e >= 4) ||
                ("ཉིན་གུང" === t && e < 5) ||
                "དགོང་དག" === t
                  ? e + 12
                  : e
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "མཚན་མོ"
                : e < 10
                  ? "ཞོགས་ཀས"
                  : e < 17
                    ? "ཉིན་གུང"
                    : e < 20
                      ? "དགོང་དག"
                      : "མཚན་མོ";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      1278: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n) {
            return (
              e +
              " " +
              (function (e, t) {
                return 2 === t
                  ? (function (e) {
                      var t = { m: "v", b: "v", d: "z" };
                      return void 0 === t[e.charAt(0)]
                        ? e
                        : t[e.charAt(0)] + e.substring(1);
                    })(e)
                  : e;
              })({ mm: "munutenn", MM: "miz", dd: "devezh" }[n], e)
            );
          }
          function n(e) {
            return e > 9 ? n(e % 10) : e;
          }
          var r = [
              /^gen/i,
              /^c[ʼ\']hwe/i,
              /^meu/i,
              /^ebr/i,
              /^mae/i,
              /^(mez|eve)/i,
              /^gou/i,
              /^eos/i,
              /^gwe/i,
              /^her/i,
              /^du/i,
              /^ker/i,
            ],
            a =
              /^(genver|c[ʼ\']hwevrer|meurzh|ebrel|mae|mezheven|gouere|eost|gwengolo|here|du|kerzu|gen|c[ʼ\']hwe|meu|ebr|mae|eve|gou|eos|gwe|her|du|ker)/i,
            s = [
              /^Su/i,
              /^Lu/i,
              /^Me([^r]|$)/i,
              /^Mer/i,
              /^Ya/i,
              /^Gw/i,
              /^Sa/i,
            ];
          e.defineLocale("br", {
            months:
              "Genver_Cʼhwevrer_Meurzh_Ebrel_Mae_Mezheven_Gouere_Eost_Gwengolo_Here_Du_Kerzu".split(
                "_",
              ),
            monthsShort:
              "Gen_Cʼhwe_Meu_Ebr_Mae_Eve_Gou_Eos_Gwe_Her_Du_Ker".split("_"),
            weekdays: "Sul_Lun_Meurzh_Mercʼher_Yaou_Gwener_Sadorn".split("_"),
            weekdaysShort: "Sul_Lun_Meu_Mer_Yao_Gwe_Sad".split("_"),
            weekdaysMin: "Su_Lu_Me_Mer_Ya_Gw_Sa".split("_"),
            weekdaysParse: s,
            fullWeekdaysParse: [
              /^sul/i,
              /^lun/i,
              /^meurzh/i,
              /^merc[ʼ\']her/i,
              /^yaou/i,
              /^gwener/i,
              /^sadorn/i,
            ],
            shortWeekdaysParse: [
              /^Sul/i,
              /^Lun/i,
              /^Meu/i,
              /^Mer/i,
              /^Yao/i,
              /^Gwe/i,
              /^Sad/i,
            ],
            minWeekdaysParse: s,
            monthsRegex: a,
            monthsShortRegex: a,
            monthsStrictRegex:
              /^(genver|c[ʼ\']hwevrer|meurzh|ebrel|mae|mezheven|gouere|eost|gwengolo|here|du|kerzu)/i,
            monthsShortStrictRegex:
              /^(gen|c[ʼ\']hwe|meu|ebr|mae|eve|gou|eos|gwe|her|du|ker)/i,
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D [a viz] MMMM YYYY",
              LLL: "D [a viz] MMMM YYYY HH:mm",
              LLLL: "dddd, D [a viz] MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Hiziv da] LT",
              nextDay: "[Warcʼhoazh da] LT",
              nextWeek: "dddd [da] LT",
              lastDay: "[Decʼh da] LT",
              lastWeek: "dddd [paset da] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "a-benn %s",
              past: "%s ʼzo",
              s: "un nebeud segondennoù",
              ss: "%d eilenn",
              m: "ur vunutenn",
              mm: t,
              h: "un eur",
              hh: "%d eur",
              d: "un devezh",
              dd: t,
              M: "ur miz",
              MM: t,
              y: "ur bloaz",
              yy: function (e) {
                switch (n(e)) {
                  case 1:
                  case 3:
                  case 4:
                  case 5:
                  case 9:
                    return e + " bloaz";
                  default:
                    return e + " vloaz";
                }
              },
            },
            dayOfMonthOrdinalParse: /\d{1,2}(añ|vet)/,
            ordinal: function (e) {
              return e + (1 === e ? "añ" : "vet");
            },
            week: { dow: 1, doy: 4 },
            meridiemParse: /a.m.|g.m./,
            isPM: function (e) {
              return "g.m." === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "a.m." : "g.m.";
            },
          });
        })(n(381));
      },
      622: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n) {
            var r = e + " ";
            switch (n) {
              case "ss":
                return (
                  r +
                  (1 === e
                    ? "sekunda"
                    : 2 === e || 3 === e || 4 === e
                      ? "sekunde"
                      : "sekundi")
                );
              case "m":
                return t ? "jedna minuta" : "jedne minute";
              case "mm":
                return (
                  r +
                  (1 === e
                    ? "minuta"
                    : 2 === e || 3 === e || 4 === e
                      ? "minute"
                      : "minuta")
                );
              case "h":
                return t ? "jedan sat" : "jednog sata";
              case "hh":
                return (
                  r +
                  (1 === e
                    ? "sat"
                    : 2 === e || 3 === e || 4 === e
                      ? "sata"
                      : "sati")
                );
              case "dd":
                return r + (1 === e ? "dan" : "dana");
              case "MM":
                return (
                  r +
                  (1 === e
                    ? "mjesec"
                    : 2 === e || 3 === e || 4 === e
                      ? "mjeseca"
                      : "mjeseci")
                );
              case "yy":
                return (
                  r +
                  (1 === e
                    ? "godina"
                    : 2 === e || 3 === e || 4 === e
                      ? "godine"
                      : "godina")
                );
            }
          }
          e.defineLocale("bs", {
            months:
              "januar_februar_mart_april_maj_juni_juli_august_septembar_oktobar_novembar_decembar".split(
                "_",
              ),
            monthsShort:
              "jan._feb._mar._apr._maj._jun._jul._aug._sep._okt._nov._dec.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "nedjelja_ponedjeljak_utorak_srijeda_četvrtak_petak_subota".split(
                "_",
              ),
            weekdaysShort: "ned._pon._uto._sri._čet._pet._sub.".split("_"),
            weekdaysMin: "ne_po_ut_sr_če_pe_su".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY H:mm",
              LLLL: "dddd, D. MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[danas u] LT",
              nextDay: "[sutra u] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[u] [nedjelju] [u] LT";
                  case 3:
                    return "[u] [srijedu] [u] LT";
                  case 6:
                    return "[u] [subotu] [u] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[u] dddd [u] LT";
                }
              },
              lastDay: "[jučer u] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                  case 3:
                    return "[prošlu] dddd [u] LT";
                  case 6:
                    return "[prošle] [subote] [u] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[prošli] dddd [u] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "za %s",
              past: "prije %s",
              s: "par sekundi",
              ss: t,
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: "dan",
              dd: t,
              M: "mjesec",
              MM: t,
              y: "godinu",
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      2468: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ca", {
            months: {
              standalone:
                "gener_febrer_març_abril_maig_juny_juliol_agost_setembre_octubre_novembre_desembre".split(
                  "_",
                ),
              format:
                "de gener_de febrer_de març_d'abril_de maig_de juny_de juliol_d'agost_de setembre_d'octubre_de novembre_de desembre".split(
                  "_",
                ),
              isFormat: /D[oD]?(\s)+MMMM/,
            },
            monthsShort:
              "gen._febr._març_abr._maig_juny_jul._ag._set._oct._nov._des.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "diumenge_dilluns_dimarts_dimecres_dijous_divendres_dissabte".split(
                "_",
              ),
            weekdaysShort: "dg._dl._dt._dc._dj._dv._ds.".split("_"),
            weekdaysMin: "dg_dl_dt_dc_dj_dv_ds".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM [de] YYYY",
              ll: "D MMM YYYY",
              LLL: "D MMMM [de] YYYY [a les] H:mm",
              lll: "D MMM YYYY, H:mm",
              LLLL: "dddd D MMMM [de] YYYY [a les] H:mm",
              llll: "ddd D MMM YYYY, H:mm",
            },
            calendar: {
              sameDay: function () {
                return (
                  "[avui a " + (1 !== this.hours() ? "les" : "la") + "] LT"
                );
              },
              nextDay: function () {
                return (
                  "[demà a " + (1 !== this.hours() ? "les" : "la") + "] LT"
                );
              },
              nextWeek: function () {
                return (
                  "dddd [a " + (1 !== this.hours() ? "les" : "la") + "] LT"
                );
              },
              lastDay: function () {
                return (
                  "[ahir a " + (1 !== this.hours() ? "les" : "la") + "] LT"
                );
              },
              lastWeek: function () {
                return (
                  "[el] dddd [passat a " +
                  (1 !== this.hours() ? "les" : "la") +
                  "] LT"
                );
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "d'aquí %s",
              past: "fa %s",
              s: "uns segons",
              ss: "%d segons",
              m: "un minut",
              mm: "%d minuts",
              h: "una hora",
              hh: "%d hores",
              d: "un dia",
              dd: "%d dies",
              M: "un mes",
              MM: "%d mesos",
              y: "un any",
              yy: "%d anys",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(r|n|t|è|a)/,
            ordinal: function (e, t) {
              var n =
                1 === e
                  ? "r"
                  : 2 === e
                    ? "n"
                    : 3 === e
                      ? "r"
                      : 4 === e
                        ? "t"
                        : "è";
              return (("w" !== t && "W" !== t) || (n = "a"), e + n);
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      5822: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "leden_únor_březen_duben_květen_červen_červenec_srpen_září_říjen_listopad_prosinec".split(
                "_",
              ),
            n = "led_úno_bře_dub_kvě_čvn_čvc_srp_zář_říj_lis_pro".split("_"),
            r = [
              /^led/i,
              /^úno/i,
              /^bře/i,
              /^dub/i,
              /^kvě/i,
              /^(čvn|červen$|června)/i,
              /^(čvc|červenec|července)/i,
              /^srp/i,
              /^zář/i,
              /^říj/i,
              /^lis/i,
              /^pro/i,
            ],
            a =
              /^(leden|únor|březen|duben|květen|červenec|července|červen|června|srpen|září|říjen|listopad|prosinec|led|úno|bře|dub|kvě|čvn|čvc|srp|zář|říj|lis|pro)/i;
          function s(e) {
            return e > 1 && e < 5 && 1 != ~~(e / 10);
          }
          function i(e, t, n, r) {
            var a = e + " ";
            switch (n) {
              case "s":
                return t || r ? "pár sekund" : "pár sekundami";
              case "ss":
                return t || r
                  ? a + (s(e) ? "sekundy" : "sekund")
                  : a + "sekundami";
              case "m":
                return t ? "minuta" : r ? "minutu" : "minutou";
              case "mm":
                return t || r
                  ? a + (s(e) ? "minuty" : "minut")
                  : a + "minutami";
              case "h":
                return t ? "hodina" : r ? "hodinu" : "hodinou";
              case "hh":
                return t || r
                  ? a + (s(e) ? "hodiny" : "hodin")
                  : a + "hodinami";
              case "d":
                return t || r ? "den" : "dnem";
              case "dd":
                return t || r ? a + (s(e) ? "dny" : "dní") : a + "dny";
              case "M":
                return t || r ? "měsíc" : "měsícem";
              case "MM":
                return t || r ? a + (s(e) ? "měsíce" : "měsíců") : a + "měsíci";
              case "y":
                return t || r ? "rok" : "rokem";
              case "yy":
                return t || r ? a + (s(e) ? "roky" : "let") : a + "lety";
            }
          }
          e.defineLocale("cs", {
            months: t,
            monthsShort: n,
            monthsRegex: a,
            monthsShortRegex: a,
            monthsStrictRegex:
              /^(leden|ledna|února|únor|březen|března|duben|dubna|květen|května|červenec|července|červen|června|srpen|srpna|září|říjen|října|listopadu|listopad|prosinec|prosince)/i,
            monthsShortStrictRegex:
              /^(led|úno|bře|dub|kvě|čvn|čvc|srp|zář|říj|lis|pro)/i,
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            weekdays: "neděle_pondělí_úterý_středa_čtvrtek_pátek_sobota".split(
              "_",
            ),
            weekdaysShort: "ne_po_út_st_čt_pá_so".split("_"),
            weekdaysMin: "ne_po_út_st_čt_pá_so".split("_"),
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY H:mm",
              LLLL: "dddd D. MMMM YYYY H:mm",
              l: "D. M. YYYY",
            },
            calendar: {
              sameDay: "[dnes v] LT",
              nextDay: "[zítra v] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[v neděli v] LT";
                  case 1:
                  case 2:
                    return "[v] dddd [v] LT";
                  case 3:
                    return "[ve středu v] LT";
                  case 4:
                    return "[ve čtvrtek v] LT";
                  case 5:
                    return "[v pátek v] LT";
                  case 6:
                    return "[v sobotu v] LT";
                }
              },
              lastDay: "[včera v] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[minulou neděli v] LT";
                  case 1:
                  case 2:
                    return "[minulé] dddd [v] LT";
                  case 3:
                    return "[minulou středu v] LT";
                  case 4:
                  case 5:
                    return "[minulý] dddd [v] LT";
                  case 6:
                    return "[minulou sobotu v] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "za %s",
              past: "před %s",
              s: i,
              ss: i,
              m: i,
              mm: i,
              h: i,
              hh: i,
              d: i,
              dd: i,
              M: i,
              MM: i,
              y: i,
              yy: i,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      877: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("cv", {
            months:
              "кӑрлач_нарӑс_пуш_ака_май_ҫӗртме_утӑ_ҫурла_авӑн_юпа_чӳк_раштав".split(
                "_",
              ),
            monthsShort:
              "кӑр_нар_пуш_ака_май_ҫӗр_утӑ_ҫур_авн_юпа_чӳк_раш".split("_"),
            weekdays:
              "вырсарникун_тунтикун_ытларикун_юнкун_кӗҫнерникун_эрнекун_шӑматкун".split(
                "_",
              ),
            weekdaysShort: "выр_тун_ытл_юн_кӗҫ_эрн_шӑм".split("_"),
            weekdaysMin: "вр_тн_ыт_юн_кҫ_эр_шм".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD-MM-YYYY",
              LL: "YYYY [ҫулхи] MMMM [уйӑхӗн] D[-мӗшӗ]",
              LLL: "YYYY [ҫулхи] MMMM [уйӑхӗн] D[-мӗшӗ], HH:mm",
              LLLL: "dddd, YYYY [ҫулхи] MMMM [уйӑхӗн] D[-мӗшӗ], HH:mm",
            },
            calendar: {
              sameDay: "[Паян] LT [сехетре]",
              nextDay: "[Ыран] LT [сехетре]",
              lastDay: "[Ӗнер] LT [сехетре]",
              nextWeek: "[Ҫитес] dddd LT [сехетре]",
              lastWeek: "[Иртнӗ] dddd LT [сехетре]",
              sameElse: "L",
            },
            relativeTime: {
              future: function (e) {
                return (
                  e +
                  (/сехет$/i.exec(e) ? "рен" : /ҫул$/i.exec(e) ? "тан" : "ран")
                );
              },
              past: "%s каялла",
              s: "пӗр-ик ҫеккунт",
              ss: "%d ҫеккунт",
              m: "пӗр минут",
              mm: "%d минут",
              h: "пӗр сехет",
              hh: "%d сехет",
              d: "пӗр кун",
              dd: "%d кун",
              M: "пӗр уйӑх",
              MM: "%d уйӑх",
              y: "пӗр ҫул",
              yy: "%d ҫул",
            },
            dayOfMonthOrdinalParse: /\d{1,2}-мӗш/,
            ordinal: "%d-мӗш",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      7373: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("cy", {
            months:
              "Ionawr_Chwefror_Mawrth_Ebrill_Mai_Mehefin_Gorffennaf_Awst_Medi_Hydref_Tachwedd_Rhagfyr".split(
                "_",
              ),
            monthsShort:
              "Ion_Chwe_Maw_Ebr_Mai_Meh_Gor_Aws_Med_Hyd_Tach_Rhag".split("_"),
            weekdays:
              "Dydd Sul_Dydd Llun_Dydd Mawrth_Dydd Mercher_Dydd Iau_Dydd Gwener_Dydd Sadwrn".split(
                "_",
              ),
            weekdaysShort: "Sul_Llun_Maw_Mer_Iau_Gwe_Sad".split("_"),
            weekdaysMin: "Su_Ll_Ma_Me_Ia_Gw_Sa".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Heddiw am] LT",
              nextDay: "[Yfory am] LT",
              nextWeek: "dddd [am] LT",
              lastDay: "[Ddoe am] LT",
              lastWeek: "dddd [diwethaf am] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "mewn %s",
              past: "%s yn ôl",
              s: "ychydig eiliadau",
              ss: "%d eiliad",
              m: "munud",
              mm: "%d munud",
              h: "awr",
              hh: "%d awr",
              d: "diwrnod",
              dd: "%d diwrnod",
              M: "mis",
              MM: "%d mis",
              y: "blwyddyn",
              yy: "%d flynedd",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(fed|ain|af|il|ydd|ed|eg)/,
            ordinal: function (e) {
              var t = "";
              return (
                e > 20
                  ? (t =
                      40 === e || 50 === e || 60 === e || 80 === e || 100 === e
                        ? "fed"
                        : "ain")
                  : e > 0 &&
                    (t = [
                      "",
                      "af",
                      "il",
                      "ydd",
                      "ydd",
                      "ed",
                      "ed",
                      "ed",
                      "fed",
                      "fed",
                      "fed",
                      "eg",
                      "fed",
                      "eg",
                      "eg",
                      "fed",
                      "eg",
                      "eg",
                      "fed",
                      "eg",
                      "fed",
                    ][e]),
                e + t
              );
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      4780: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("da", {
            months:
              "januar_februar_marts_april_maj_juni_juli_august_september_oktober_november_december".split(
                "_",
              ),
            monthsShort:
              "jan_feb_mar_apr_maj_jun_jul_aug_sep_okt_nov_dec".split("_"),
            weekdays:
              "søndag_mandag_tirsdag_onsdag_torsdag_fredag_lørdag".split("_"),
            weekdaysShort: "søn_man_tir_ons_tor_fre_lør".split("_"),
            weekdaysMin: "sø_ma_ti_on_to_fr_lø".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY HH:mm",
              LLLL: "dddd [d.] D. MMMM YYYY [kl.] HH:mm",
            },
            calendar: {
              sameDay: "[i dag kl.] LT",
              nextDay: "[i morgen kl.] LT",
              nextWeek: "på dddd [kl.] LT",
              lastDay: "[i går kl.] LT",
              lastWeek: "[i] dddd[s kl.] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "om %s",
              past: "%s siden",
              s: "få sekunder",
              ss: "%d sekunder",
              m: "et minut",
              mm: "%d minutter",
              h: "en time",
              hh: "%d timer",
              d: "en dag",
              dd: "%d dage",
              M: "en måned",
              MM: "%d måneder",
              y: "et år",
              yy: "%d år",
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      217: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = {
              m: ["eine Minute", "einer Minute"],
              h: ["eine Stunde", "einer Stunde"],
              d: ["ein Tag", "einem Tag"],
              dd: [e + " Tage", e + " Tagen"],
              w: ["eine Woche", "einer Woche"],
              M: ["ein Monat", "einem Monat"],
              MM: [e + " Monate", e + " Monaten"],
              y: ["ein Jahr", "einem Jahr"],
              yy: [e + " Jahre", e + " Jahren"],
            };
            return t ? a[n][0] : a[n][1];
          }
          e.defineLocale("de-at", {
            months:
              "Jänner_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split(
                "_",
              ),
            monthsShort:
              "Jän._Feb._März_Apr._Mai_Juni_Juli_Aug._Sep._Okt._Nov._Dez.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split(
                "_",
              ),
            weekdaysShort: "So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),
            weekdaysMin: "So_Mo_Di_Mi_Do_Fr_Sa".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY HH:mm",
              LLLL: "dddd, D. MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[heute um] LT [Uhr]",
              sameElse: "L",
              nextDay: "[morgen um] LT [Uhr]",
              nextWeek: "dddd [um] LT [Uhr]",
              lastDay: "[gestern um] LT [Uhr]",
              lastWeek: "[letzten] dddd [um] LT [Uhr]",
            },
            relativeTime: {
              future: "in %s",
              past: "vor %s",
              s: "ein paar Sekunden",
              ss: "%d Sekunden",
              m: t,
              mm: "%d Minuten",
              h: t,
              hh: "%d Stunden",
              d: t,
              dd: t,
              w: t,
              ww: "%d Wochen",
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      894: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = {
              m: ["eine Minute", "einer Minute"],
              h: ["eine Stunde", "einer Stunde"],
              d: ["ein Tag", "einem Tag"],
              dd: [e + " Tage", e + " Tagen"],
              w: ["eine Woche", "einer Woche"],
              M: ["ein Monat", "einem Monat"],
              MM: [e + " Monate", e + " Monaten"],
              y: ["ein Jahr", "einem Jahr"],
              yy: [e + " Jahre", e + " Jahren"],
            };
            return t ? a[n][0] : a[n][1];
          }
          e.defineLocale("de-ch", {
            months:
              "Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split(
                "_",
              ),
            monthsShort:
              "Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sep._Okt._Nov._Dez.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split(
                "_",
              ),
            weekdaysShort: "So_Mo_Di_Mi_Do_Fr_Sa".split("_"),
            weekdaysMin: "So_Mo_Di_Mi_Do_Fr_Sa".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY HH:mm",
              LLLL: "dddd, D. MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[heute um] LT [Uhr]",
              sameElse: "L",
              nextDay: "[morgen um] LT [Uhr]",
              nextWeek: "dddd [um] LT [Uhr]",
              lastDay: "[gestern um] LT [Uhr]",
              lastWeek: "[letzten] dddd [um] LT [Uhr]",
            },
            relativeTime: {
              future: "in %s",
              past: "vor %s",
              s: "ein paar Sekunden",
              ss: "%d Sekunden",
              m: t,
              mm: "%d Minuten",
              h: t,
              hh: "%d Stunden",
              d: t,
              dd: t,
              w: t,
              ww: "%d Wochen",
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      9740: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = {
              m: ["eine Minute", "einer Minute"],
              h: ["eine Stunde", "einer Stunde"],
              d: ["ein Tag", "einem Tag"],
              dd: [e + " Tage", e + " Tagen"],
              w: ["eine Woche", "einer Woche"],
              M: ["ein Monat", "einem Monat"],
              MM: [e + " Monate", e + " Monaten"],
              y: ["ein Jahr", "einem Jahr"],
              yy: [e + " Jahre", e + " Jahren"],
            };
            return t ? a[n][0] : a[n][1];
          }
          e.defineLocale("de", {
            months:
              "Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split(
                "_",
              ),
            monthsShort:
              "Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sep._Okt._Nov._Dez.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split(
                "_",
              ),
            weekdaysShort: "So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),
            weekdaysMin: "So_Mo_Di_Mi_Do_Fr_Sa".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY HH:mm",
              LLLL: "dddd, D. MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[heute um] LT [Uhr]",
              sameElse: "L",
              nextDay: "[morgen um] LT [Uhr]",
              nextWeek: "dddd [um] LT [Uhr]",
              lastDay: "[gestern um] LT [Uhr]",
              lastWeek: "[letzten] dddd [um] LT [Uhr]",
            },
            relativeTime: {
              future: "in %s",
              past: "vor %s",
              s: "ein paar Sekunden",
              ss: "%d Sekunden",
              m: t,
              mm: "%d Minuten",
              h: t,
              hh: "%d Stunden",
              d: t,
              dd: t,
              w: t,
              ww: "%d Wochen",
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      5300: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = [
              "ޖެނުއަރީ",
              "ފެބްރުއަރީ",
              "މާރިޗު",
              "އޭޕްރީލު",
              "މޭ",
              "ޖޫން",
              "ޖުލައި",
              "އޯގަސްޓު",
              "ސެޕްޓެމްބަރު",
              "އޮކްޓޯބަރު",
              "ނޮވެމްބަރު",
              "ޑިސެމްބަރު",
            ],
            n = [
              "އާދިއްތަ",
              "ހޯމަ",
              "އަންގާރަ",
              "ބުދަ",
              "ބުރާސްފަތި",
              "ހުކުރު",
              "ހޮނިހިރު",
            ];
          e.defineLocale("dv", {
            months: t,
            monthsShort: t,
            weekdays: n,
            weekdaysShort: n,
            weekdaysMin: "އާދި_ހޯމަ_އަން_ބުދަ_ބުރާ_ހުކު_ހޮނި".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "D/M/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            meridiemParse: /މކ|މފ/,
            isPM: function (e) {
              return "މފ" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "މކ" : "މފ";
            },
            calendar: {
              sameDay: "[މިއަދު] LT",
              nextDay: "[މާދަމާ] LT",
              nextWeek: "dddd LT",
              lastDay: "[އިއްޔެ] LT",
              lastWeek: "[ފާއިތުވި] dddd LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "ތެރޭގައި %s",
              past: "ކުރިން %s",
              s: "ސިކުންތުކޮޅެއް",
              ss: "d% ސިކުންތު",
              m: "މިނިޓެއް",
              mm: "މިނިޓު %d",
              h: "ގަޑިއިރެއް",
              hh: "ގަޑިއިރު %d",
              d: "ދުވަހެއް",
              dd: "ދުވަސް %d",
              M: "މަހެއް",
              MM: "މަސް %d",
              y: "އަހަރެއް",
              yy: "އަހަރު %d",
            },
            preparse: function (e) {
              return e.replace(/،/g, ",");
            },
            postformat: function (e) {
              return e.replace(/,/g, "،");
            },
            week: { dow: 7, doy: 12 },
          });
        })(n(381));
      },
      837: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("el", {
            monthsNominativeEl:
              "Ιανουάριος_Φεβρουάριος_Μάρτιος_Απρίλιος_Μάιος_Ιούνιος_Ιούλιος_Αύγουστος_Σεπτέμβριος_Οκτώβριος_Νοέμβριος_Δεκέμβριος".split(
                "_",
              ),
            monthsGenitiveEl:
              "Ιανουαρίου_Φεβρουαρίου_Μαρτίου_Απριλίου_Μαΐου_Ιουνίου_Ιουλίου_Αυγούστου_Σεπτεμβρίου_Οκτωβρίου_Νοεμβρίου_Δεκεμβρίου".split(
                "_",
              ),
            months: function (e, t) {
              return e
                ? "string" == typeof t &&
                  /D/.test(t.substring(0, t.indexOf("MMMM")))
                  ? this._monthsGenitiveEl[e.month()]
                  : this._monthsNominativeEl[e.month()]
                : this._monthsNominativeEl;
            },
            monthsShort:
              "Ιαν_Φεβ_Μαρ_Απρ_Μαϊ_Ιουν_Ιουλ_Αυγ_Σεπ_Οκτ_Νοε_Δεκ".split("_"),
            weekdays:
              "Κυριακή_Δευτέρα_Τρίτη_Τετάρτη_Πέμπτη_Παρασκευή_Σάββατο".split(
                "_",
              ),
            weekdaysShort: "Κυρ_Δευ_Τρι_Τετ_Πεμ_Παρ_Σαβ".split("_"),
            weekdaysMin: "Κυ_Δε_Τρ_Τε_Πε_Πα_Σα".split("_"),
            meridiem: function (e, t, n) {
              return e > 11 ? (n ? "μμ" : "ΜΜ") : n ? "πμ" : "ΠΜ";
            },
            isPM: function (e) {
              return "μ" === (e + "").toLowerCase()[0];
            },
            meridiemParse: /[ΠΜ]\.?Μ?\.?/i,
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY h:mm A",
              LLLL: "dddd, D MMMM YYYY h:mm A",
            },
            calendarEl: {
              sameDay: "[Σήμερα {}] LT",
              nextDay: "[Αύριο {}] LT",
              nextWeek: "dddd [{}] LT",
              lastDay: "[Χθες {}] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 6:
                    return "[το προηγούμενο] dddd [{}] LT";
                  default:
                    return "[την προηγούμενη] dddd [{}] LT";
                }
              },
              sameElse: "L",
            },
            calendar: function (e, t) {
              var n,
                r = this._calendarEl[e],
                a = t && t.hours();
              return (
                (n = r),
                (("undefined" != typeof Function && n instanceof Function) ||
                  "[object Function]" === Object.prototype.toString.call(n)) &&
                  (r = r.apply(t)),
                r.replace("{}", a % 12 == 1 ? "στη" : "στις")
              );
            },
            relativeTime: {
              future: "σε %s",
              past: "%s πριν",
              s: "λίγα δευτερόλεπτα",
              ss: "%d δευτερόλεπτα",
              m: "ένα λεπτό",
              mm: "%d λεπτά",
              h: "μία ώρα",
              hh: "%d ώρες",
              d: "μία μέρα",
              dd: "%d μέρες",
              M: "ένας μήνας",
              MM: "%d μήνες",
              y: "ένας χρόνος",
              yy: "%d χρόνια",
            },
            dayOfMonthOrdinalParse: /\d{1,2}η/,
            ordinal: "%dη",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      8348: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("en-au", {
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY h:mm A",
              LLLL: "dddd, D MMMM YYYY h:mm A",
            },
            calendar: {
              sameDay: "[Today at] LT",
              nextDay: "[Tomorrow at] LT",
              nextWeek: "dddd [at] LT",
              lastDay: "[Yesterday at] LT",
              lastWeek: "[Last] dddd [at] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "in %s",
              past: "%s ago",
              s: "a few seconds",
              ss: "%d seconds",
              m: "a minute",
              mm: "%d minutes",
              h: "an hour",
              hh: "%d hours",
              d: "a day",
              dd: "%d days",
              M: "a month",
              MM: "%d months",
              y: "a year",
              yy: "%d years",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
            week: { dow: 0, doy: 4 },
          });
        })(n(381));
      },
      7925: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("en-ca", {
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "YYYY-MM-DD",
              LL: "MMMM D, YYYY",
              LLL: "MMMM D, YYYY h:mm A",
              LLLL: "dddd, MMMM D, YYYY h:mm A",
            },
            calendar: {
              sameDay: "[Today at] LT",
              nextDay: "[Tomorrow at] LT",
              nextWeek: "dddd [at] LT",
              lastDay: "[Yesterday at] LT",
              lastWeek: "[Last] dddd [at] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "in %s",
              past: "%s ago",
              s: "a few seconds",
              ss: "%d seconds",
              m: "a minute",
              mm: "%d minutes",
              h: "an hour",
              hh: "%d hours",
              d: "a day",
              dd: "%d days",
              M: "a month",
              MM: "%d months",
              y: "a year",
              yy: "%d years",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
          });
        })(n(381));
      },
      2243: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("en-gb", {
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Today at] LT",
              nextDay: "[Tomorrow at] LT",
              nextWeek: "dddd [at] LT",
              lastDay: "[Yesterday at] LT",
              lastWeek: "[Last] dddd [at] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "in %s",
              past: "%s ago",
              s: "a few seconds",
              ss: "%d seconds",
              m: "a minute",
              mm: "%d minutes",
              h: "an hour",
              hh: "%d hours",
              d: "a day",
              dd: "%d days",
              M: "a month",
              MM: "%d months",
              y: "a year",
              yy: "%d years",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      6436: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("en-ie", {
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Today at] LT",
              nextDay: "[Tomorrow at] LT",
              nextWeek: "dddd [at] LT",
              lastDay: "[Yesterday at] LT",
              lastWeek: "[Last] dddd [at] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "in %s",
              past: "%s ago",
              s: "a few seconds",
              ss: "%d seconds",
              m: "a minute",
              mm: "%d minutes",
              h: "an hour",
              hh: "%d hours",
              d: "a day",
              dd: "%d days",
              M: "a month",
              MM: "%d months",
              y: "a year",
              yy: "%d years",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      7207: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("en-il", {
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Today at] LT",
              nextDay: "[Tomorrow at] LT",
              nextWeek: "dddd [at] LT",
              lastDay: "[Yesterday at] LT",
              lastWeek: "[Last] dddd [at] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "in %s",
              past: "%s ago",
              s: "a few seconds",
              ss: "%d seconds",
              m: "a minute",
              mm: "%d minutes",
              h: "an hour",
              hh: "%d hours",
              d: "a day",
              dd: "%d days",
              M: "a month",
              MM: "%d months",
              y: "a year",
              yy: "%d years",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
          });
        })(n(381));
      },
      4175: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("en-in", {
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY h:mm A",
              LLLL: "dddd, D MMMM YYYY h:mm A",
            },
            calendar: {
              sameDay: "[Today at] LT",
              nextDay: "[Tomorrow at] LT",
              nextWeek: "dddd [at] LT",
              lastDay: "[Yesterday at] LT",
              lastWeek: "[Last] dddd [at] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "in %s",
              past: "%s ago",
              s: "a few seconds",
              ss: "%d seconds",
              m: "a minute",
              mm: "%d minutes",
              h: "an hour",
              hh: "%d hours",
              d: "a day",
              dd: "%d days",
              M: "a month",
              MM: "%d months",
              y: "a year",
              yy: "%d years",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      6319: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("en-nz", {
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY h:mm A",
              LLLL: "dddd, D MMMM YYYY h:mm A",
            },
            calendar: {
              sameDay: "[Today at] LT",
              nextDay: "[Tomorrow at] LT",
              nextWeek: "dddd [at] LT",
              lastDay: "[Yesterday at] LT",
              lastWeek: "[Last] dddd [at] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "in %s",
              past: "%s ago",
              s: "a few seconds",
              ss: "%d seconds",
              m: "a minute",
              mm: "%d minutes",
              h: "an hour",
              hh: "%d hours",
              d: "a day",
              dd: "%d days",
              M: "a month",
              MM: "%d months",
              y: "a year",
              yy: "%d years",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      1662: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("en-sg", {
            months:
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            weekdays:
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Today at] LT",
              nextDay: "[Tomorrow at] LT",
              nextWeek: "dddd [at] LT",
              lastDay: "[Yesterday at] LT",
              lastWeek: "[Last] dddd [at] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "in %s",
              past: "%s ago",
              s: "a few seconds",
              ss: "%d seconds",
              m: "a minute",
              mm: "%d minutes",
              h: "an hour",
              hh: "%d hours",
              d: "a day",
              dd: "%d days",
              M: "a month",
              MM: "%d months",
              y: "a year",
              yy: "%d years",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      2915: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("eo", {
            months:
              "januaro_februaro_marto_aprilo_majo_junio_julio_aŭgusto_septembro_oktobro_novembro_decembro".split(
                "_",
              ),
            monthsShort:
              "jan_feb_mart_apr_maj_jun_jul_aŭg_sept_okt_nov_dec".split("_"),
            weekdays:
              "dimanĉo_lundo_mardo_merkredo_ĵaŭdo_vendredo_sabato".split("_"),
            weekdaysShort: "dim_lun_mard_merk_ĵaŭ_ven_sab".split("_"),
            weekdaysMin: "di_lu_ma_me_ĵa_ve_sa".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY-MM-DD",
              LL: "[la] D[-an de] MMMM, YYYY",
              LLL: "[la] D[-an de] MMMM, YYYY HH:mm",
              LLLL: "dddd[n], [la] D[-an de] MMMM, YYYY HH:mm",
              llll: "ddd, [la] D[-an de] MMM, YYYY HH:mm",
            },
            meridiemParse: /[ap]\.t\.m/i,
            isPM: function (e) {
              return "p" === e.charAt(0).toLowerCase();
            },
            meridiem: function (e, t, n) {
              return e > 11
                ? n
                  ? "p.t.m."
                  : "P.T.M."
                : n
                  ? "a.t.m."
                  : "A.T.M.";
            },
            calendar: {
              sameDay: "[Hodiaŭ je] LT",
              nextDay: "[Morgaŭ je] LT",
              nextWeek: "dddd[n je] LT",
              lastDay: "[Hieraŭ je] LT",
              lastWeek: "[pasintan] dddd[n je] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "post %s",
              past: "antaŭ %s",
              s: "kelkaj sekundoj",
              ss: "%d sekundoj",
              m: "unu minuto",
              mm: "%d minutoj",
              h: "unu horo",
              hh: "%d horoj",
              d: "unu tago",
              dd: "%d tagoj",
              M: "unu monato",
              MM: "%d monatoj",
              y: "unu jaro",
              yy: "%d jaroj",
            },
            dayOfMonthOrdinalParse: /\d{1,2}a/,
            ordinal: "%da",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      5251: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "ene._feb._mar._abr._may._jun._jul._ago._sep._oct._nov._dic.".split(
                "_",
              ),
            n = "ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_"),
            r = [
              /^ene/i,
              /^feb/i,
              /^mar/i,
              /^abr/i,
              /^may/i,
              /^jun/i,
              /^jul/i,
              /^ago/i,
              /^sep/i,
              /^oct/i,
              /^nov/i,
              /^dic/i,
            ],
            a =
              /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|ene\.?|feb\.?|mar\.?|abr\.?|may\.?|jun\.?|jul\.?|ago\.?|sep\.?|oct\.?|nov\.?|dic\.?)/i;
          e.defineLocale("es-do", {
            months:
              "enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split(
                "_",
              ),
            monthsShort: function (e, r) {
              return e ? (/-MMM-/.test(r) ? n[e.month()] : t[e.month()]) : t;
            },
            monthsRegex: a,
            monthsShortRegex: a,
            monthsStrictRegex:
              /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i,
            monthsShortStrictRegex:
              /^(ene\.?|feb\.?|mar\.?|abr\.?|may\.?|jun\.?|jul\.?|ago\.?|sep\.?|oct\.?|nov\.?|dic\.?)/i,
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            weekdays:
              "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"),
            weekdaysShort: "dom._lun._mar._mié._jue._vie._sáb.".split("_"),
            weekdaysMin: "do_lu_ma_mi_ju_vi_sá".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "DD/MM/YYYY",
              LL: "D [de] MMMM [de] YYYY",
              LLL: "D [de] MMMM [de] YYYY h:mm A",
              LLLL: "dddd, D [de] MMMM [de] YYYY h:mm A",
            },
            calendar: {
              sameDay: function () {
                return "[hoy a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              nextDay: function () {
                return (
                  "[mañana a la" + (1 !== this.hours() ? "s" : "") + "] LT"
                );
              },
              nextWeek: function () {
                return "dddd [a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              lastDay: function () {
                return "[ayer a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              lastWeek: function () {
                return (
                  "[el] dddd [pasado a la" +
                  (1 !== this.hours() ? "s" : "") +
                  "] LT"
                );
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "en %s",
              past: "hace %s",
              s: "unos segundos",
              ss: "%d segundos",
              m: "un minuto",
              mm: "%d minutos",
              h: "una hora",
              hh: "%d horas",
              d: "un día",
              dd: "%d días",
              w: "una semana",
              ww: "%d semanas",
              M: "un mes",
              MM: "%d meses",
              y: "un año",
              yy: "%d años",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      6112: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "ene._feb._mar._abr._may._jun._jul._ago._sep._oct._nov._dic.".split(
                "_",
              ),
            n = "ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_"),
            r = [
              /^ene/i,
              /^feb/i,
              /^mar/i,
              /^abr/i,
              /^may/i,
              /^jun/i,
              /^jul/i,
              /^ago/i,
              /^sep/i,
              /^oct/i,
              /^nov/i,
              /^dic/i,
            ],
            a =
              /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|ene\.?|feb\.?|mar\.?|abr\.?|may\.?|jun\.?|jul\.?|ago\.?|sep\.?|oct\.?|nov\.?|dic\.?)/i;
          e.defineLocale("es-mx", {
            months:
              "enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split(
                "_",
              ),
            monthsShort: function (e, r) {
              return e ? (/-MMM-/.test(r) ? n[e.month()] : t[e.month()]) : t;
            },
            monthsRegex: a,
            monthsShortRegex: a,
            monthsStrictRegex:
              /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i,
            monthsShortStrictRegex:
              /^(ene\.?|feb\.?|mar\.?|abr\.?|may\.?|jun\.?|jul\.?|ago\.?|sep\.?|oct\.?|nov\.?|dic\.?)/i,
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            weekdays:
              "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"),
            weekdaysShort: "dom._lun._mar._mié._jue._vie._sáb.".split("_"),
            weekdaysMin: "do_lu_ma_mi_ju_vi_sá".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D [de] MMMM [de] YYYY",
              LLL: "D [de] MMMM [de] YYYY H:mm",
              LLLL: "dddd, D [de] MMMM [de] YYYY H:mm",
            },
            calendar: {
              sameDay: function () {
                return "[hoy a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              nextDay: function () {
                return (
                  "[mañana a la" + (1 !== this.hours() ? "s" : "") + "] LT"
                );
              },
              nextWeek: function () {
                return "dddd [a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              lastDay: function () {
                return "[ayer a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              lastWeek: function () {
                return (
                  "[el] dddd [pasado a la" +
                  (1 !== this.hours() ? "s" : "") +
                  "] LT"
                );
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "en %s",
              past: "hace %s",
              s: "unos segundos",
              ss: "%d segundos",
              m: "un minuto",
              mm: "%d minutos",
              h: "una hora",
              hh: "%d horas",
              d: "un día",
              dd: "%d días",
              w: "una semana",
              ww: "%d semanas",
              M: "un mes",
              MM: "%d meses",
              y: "un año",
              yy: "%d años",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 0, doy: 4 },
            invalidDate: "Fecha inválida",
          });
        })(n(381));
      },
      1146: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "ene._feb._mar._abr._may._jun._jul._ago._sep._oct._nov._dic.".split(
                "_",
              ),
            n = "ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_"),
            r = [
              /^ene/i,
              /^feb/i,
              /^mar/i,
              /^abr/i,
              /^may/i,
              /^jun/i,
              /^jul/i,
              /^ago/i,
              /^sep/i,
              /^oct/i,
              /^nov/i,
              /^dic/i,
            ],
            a =
              /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|ene\.?|feb\.?|mar\.?|abr\.?|may\.?|jun\.?|jul\.?|ago\.?|sep\.?|oct\.?|nov\.?|dic\.?)/i;
          e.defineLocale("es-us", {
            months:
              "enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split(
                "_",
              ),
            monthsShort: function (e, r) {
              return e ? (/-MMM-/.test(r) ? n[e.month()] : t[e.month()]) : t;
            },
            monthsRegex: a,
            monthsShortRegex: a,
            monthsStrictRegex:
              /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i,
            monthsShortStrictRegex:
              /^(ene\.?|feb\.?|mar\.?|abr\.?|may\.?|jun\.?|jul\.?|ago\.?|sep\.?|oct\.?|nov\.?|dic\.?)/i,
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            weekdays:
              "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"),
            weekdaysShort: "dom._lun._mar._mié._jue._vie._sáb.".split("_"),
            weekdaysMin: "do_lu_ma_mi_ju_vi_sá".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "MM/DD/YYYY",
              LL: "D [de] MMMM [de] YYYY",
              LLL: "D [de] MMMM [de] YYYY h:mm A",
              LLLL: "dddd, D [de] MMMM [de] YYYY h:mm A",
            },
            calendar: {
              sameDay: function () {
                return "[hoy a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              nextDay: function () {
                return (
                  "[mañana a la" + (1 !== this.hours() ? "s" : "") + "] LT"
                );
              },
              nextWeek: function () {
                return "dddd [a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              lastDay: function () {
                return "[ayer a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              lastWeek: function () {
                return (
                  "[el] dddd [pasado a la" +
                  (1 !== this.hours() ? "s" : "") +
                  "] LT"
                );
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "en %s",
              past: "hace %s",
              s: "unos segundos",
              ss: "%d segundos",
              m: "un minuto",
              mm: "%d minutos",
              h: "una hora",
              hh: "%d horas",
              d: "un día",
              dd: "%d días",
              w: "una semana",
              ww: "%d semanas",
              M: "un mes",
              MM: "%d meses",
              y: "un año",
              yy: "%d años",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      7093: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "ene._feb._mar._abr._may._jun._jul._ago._sep._oct._nov._dic.".split(
                "_",
              ),
            n = "ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_"),
            r = [
              /^ene/i,
              /^feb/i,
              /^mar/i,
              /^abr/i,
              /^may/i,
              /^jun/i,
              /^jul/i,
              /^ago/i,
              /^sep/i,
              /^oct/i,
              /^nov/i,
              /^dic/i,
            ],
            a =
              /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|ene\.?|feb\.?|mar\.?|abr\.?|may\.?|jun\.?|jul\.?|ago\.?|sep\.?|oct\.?|nov\.?|dic\.?)/i;
          e.defineLocale("es", {
            months:
              "enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split(
                "_",
              ),
            monthsShort: function (e, r) {
              return e ? (/-MMM-/.test(r) ? n[e.month()] : t[e.month()]) : t;
            },
            monthsRegex: a,
            monthsShortRegex: a,
            monthsStrictRegex:
              /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i,
            monthsShortStrictRegex:
              /^(ene\.?|feb\.?|mar\.?|abr\.?|may\.?|jun\.?|jul\.?|ago\.?|sep\.?|oct\.?|nov\.?|dic\.?)/i,
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            weekdays:
              "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"),
            weekdaysShort: "dom._lun._mar._mié._jue._vie._sáb.".split("_"),
            weekdaysMin: "do_lu_ma_mi_ju_vi_sá".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D [de] MMMM [de] YYYY",
              LLL: "D [de] MMMM [de] YYYY H:mm",
              LLLL: "dddd, D [de] MMMM [de] YYYY H:mm",
            },
            calendar: {
              sameDay: function () {
                return "[hoy a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              nextDay: function () {
                return (
                  "[mañana a la" + (1 !== this.hours() ? "s" : "") + "] LT"
                );
              },
              nextWeek: function () {
                return "dddd [a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              lastDay: function () {
                return "[ayer a la" + (1 !== this.hours() ? "s" : "") + "] LT";
              },
              lastWeek: function () {
                return (
                  "[el] dddd [pasado a la" +
                  (1 !== this.hours() ? "s" : "") +
                  "] LT"
                );
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "en %s",
              past: "hace %s",
              s: "unos segundos",
              ss: "%d segundos",
              m: "un minuto",
              mm: "%d minutos",
              h: "una hora",
              hh: "%d horas",
              d: "un día",
              dd: "%d días",
              w: "una semana",
              ww: "%d semanas",
              M: "un mes",
              MM: "%d meses",
              y: "un año",
              yy: "%d años",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 1, doy: 4 },
            invalidDate: "Fecha inválida",
          });
        })(n(381));
      },
      5603: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = {
              s: ["mõne sekundi", "mõni sekund", "paar sekundit"],
              ss: [e + "sekundi", e + "sekundit"],
              m: ["ühe minuti", "üks minut"],
              mm: [e + " minuti", e + " minutit"],
              h: ["ühe tunni", "tund aega", "üks tund"],
              hh: [e + " tunni", e + " tundi"],
              d: ["ühe päeva", "üks päev"],
              M: ["kuu aja", "kuu aega", "üks kuu"],
              MM: [e + " kuu", e + " kuud"],
              y: ["ühe aasta", "aasta", "üks aasta"],
              yy: [e + " aasta", e + " aastat"],
            };
            return t ? (a[n][2] ? a[n][2] : a[n][1]) : r ? a[n][0] : a[n][1];
          }
          e.defineLocale("et", {
            months:
              "jaanuar_veebruar_märts_aprill_mai_juuni_juuli_august_september_oktoober_november_detsember".split(
                "_",
              ),
            monthsShort:
              "jaan_veebr_märts_apr_mai_juuni_juuli_aug_sept_okt_nov_dets".split(
                "_",
              ),
            weekdays:
              "pühapäev_esmaspäev_teisipäev_kolmapäev_neljapäev_reede_laupäev".split(
                "_",
              ),
            weekdaysShort: "P_E_T_K_N_R_L".split("_"),
            weekdaysMin: "P_E_T_K_N_R_L".split("_"),
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY H:mm",
              LLLL: "dddd, D. MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[Täna,] LT",
              nextDay: "[Homme,] LT",
              nextWeek: "[Järgmine] dddd LT",
              lastDay: "[Eile,] LT",
              lastWeek: "[Eelmine] dddd LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s pärast",
              past: "%s tagasi",
              s: t,
              ss: t,
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: t,
              dd: "%d päeva",
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      7763: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("eu", {
            months:
              "urtarrila_otsaila_martxoa_apirila_maiatza_ekaina_uztaila_abuztua_iraila_urria_azaroa_abendua".split(
                "_",
              ),
            monthsShort:
              "urt._ots._mar._api._mai._eka._uzt._abu._ira._urr._aza._abe.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "igandea_astelehena_asteartea_asteazkena_osteguna_ostirala_larunbata".split(
                "_",
              ),
            weekdaysShort: "ig._al._ar._az._og._ol._lr.".split("_"),
            weekdaysMin: "ig_al_ar_az_og_ol_lr".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY-MM-DD",
              LL: "YYYY[ko] MMMM[ren] D[a]",
              LLL: "YYYY[ko] MMMM[ren] D[a] HH:mm",
              LLLL: "dddd, YYYY[ko] MMMM[ren] D[a] HH:mm",
              l: "YYYY-M-D",
              ll: "YYYY[ko] MMM D[a]",
              lll: "YYYY[ko] MMM D[a] HH:mm",
              llll: "ddd, YYYY[ko] MMM D[a] HH:mm",
            },
            calendar: {
              sameDay: "[gaur] LT[etan]",
              nextDay: "[bihar] LT[etan]",
              nextWeek: "dddd LT[etan]",
              lastDay: "[atzo] LT[etan]",
              lastWeek: "[aurreko] dddd LT[etan]",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s barru",
              past: "duela %s",
              s: "segundo batzuk",
              ss: "%d segundo",
              m: "minutu bat",
              mm: "%d minutu",
              h: "ordu bat",
              hh: "%d ordu",
              d: "egun bat",
              dd: "%d egun",
              M: "hilabete bat",
              MM: "%d hilabete",
              y: "urte bat",
              yy: "%d urte",
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      6959: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "۱",
              2: "۲",
              3: "۳",
              4: "۴",
              5: "۵",
              6: "۶",
              7: "۷",
              8: "۸",
              9: "۹",
              0: "۰",
            },
            n = {
              "۱": "1",
              "۲": "2",
              "۳": "3",
              "۴": "4",
              "۵": "5",
              "۶": "6",
              "۷": "7",
              "۸": "8",
              "۹": "9",
              "۰": "0",
            };
          e.defineLocale("fa", {
            months:
              "ژانویه_فوریه_مارس_آوریل_مه_ژوئن_ژوئیه_اوت_سپتامبر_اکتبر_نوامبر_دسامبر".split(
                "_",
              ),
            monthsShort:
              "ژانویه_فوریه_مارس_آوریل_مه_ژوئن_ژوئیه_اوت_سپتامبر_اکتبر_نوامبر_دسامبر".split(
                "_",
              ),
            weekdays:
              "یک‌شنبه_دوشنبه_سه‌شنبه_چهارشنبه_پنج‌شنبه_جمعه_شنبه".split("_"),
            weekdaysShort:
              "یک‌شنبه_دوشنبه_سه‌شنبه_چهارشنبه_پنج‌شنبه_جمعه_شنبه".split("_"),
            weekdaysMin: "ی_د_س_چ_پ_ج_ش".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            meridiemParse: /قبل از ظهر|بعد از ظهر/,
            isPM: function (e) {
              return /بعد از ظهر/.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "قبل از ظهر" : "بعد از ظهر";
            },
            calendar: {
              sameDay: "[امروز ساعت] LT",
              nextDay: "[فردا ساعت] LT",
              nextWeek: "dddd [ساعت] LT",
              lastDay: "[دیروز ساعت] LT",
              lastWeek: "dddd [پیش] [ساعت] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "در %s",
              past: "%s پیش",
              s: "چند ثانیه",
              ss: "%d ثانیه",
              m: "یک دقیقه",
              mm: "%d دقیقه",
              h: "یک ساعت",
              hh: "%d ساعت",
              d: "یک روز",
              dd: "%d روز",
              M: "یک ماه",
              MM: "%d ماه",
              y: "یک سال",
              yy: "%d سال",
            },
            preparse: function (e) {
              return e
                .replace(/[۰-۹]/g, function (e) {
                  return n[e];
                })
                .replace(/،/g, ",");
            },
            postformat: function (e) {
              return e
                .replace(/\d/g, function (e) {
                  return t[e];
                })
                .replace(/,/g, "،");
            },
            dayOfMonthOrdinalParse: /\d{1,2}م/,
            ordinal: "%dم",
            week: { dow: 6, doy: 12 },
          });
        })(n(381));
      },
      1897: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "nolla yksi kaksi kolme neljä viisi kuusi seitsemän kahdeksan yhdeksän".split(
                " ",
              ),
            n = [
              "nolla",
              "yhden",
              "kahden",
              "kolmen",
              "neljän",
              "viiden",
              "kuuden",
              t[7],
              t[8],
              t[9],
            ];
          function r(e, r, a, s) {
            var i = "";
            switch (a) {
              case "s":
                return s ? "muutaman sekunnin" : "muutama sekunti";
              case "ss":
                i = s ? "sekunnin" : "sekuntia";
                break;
              case "m":
                return s ? "minuutin" : "minuutti";
              case "mm":
                i = s ? "minuutin" : "minuuttia";
                break;
              case "h":
                return s ? "tunnin" : "tunti";
              case "hh":
                i = s ? "tunnin" : "tuntia";
                break;
              case "d":
                return s ? "päivän" : "päivä";
              case "dd":
                i = s ? "päivän" : "päivää";
                break;
              case "M":
                return s ? "kuukauden" : "kuukausi";
              case "MM":
                i = s ? "kuukauden" : "kuukautta";
                break;
              case "y":
                return s ? "vuoden" : "vuosi";
              case "yy":
                i = s ? "vuoden" : "vuotta";
            }
            return (
              (function (e, r) {
                return e < 10 ? (r ? n[e] : t[e]) : e;
              })(e, s) +
              " " +
              i
            );
          }
          e.defineLocale("fi", {
            months:
              "tammikuu_helmikuu_maaliskuu_huhtikuu_toukokuu_kesäkuu_heinäkuu_elokuu_syyskuu_lokakuu_marraskuu_joulukuu".split(
                "_",
              ),
            monthsShort:
              "tammi_helmi_maalis_huhti_touko_kesä_heinä_elo_syys_loka_marras_joulu".split(
                "_",
              ),
            weekdays:
              "sunnuntai_maanantai_tiistai_keskiviikko_torstai_perjantai_lauantai".split(
                "_",
              ),
            weekdaysShort: "su_ma_ti_ke_to_pe_la".split("_"),
            weekdaysMin: "su_ma_ti_ke_to_pe_la".split("_"),
            longDateFormat: {
              LT: "HH.mm",
              LTS: "HH.mm.ss",
              L: "DD.MM.YYYY",
              LL: "Do MMMM[ta] YYYY",
              LLL: "Do MMMM[ta] YYYY, [klo] HH.mm",
              LLLL: "dddd, Do MMMM[ta] YYYY, [klo] HH.mm",
              l: "D.M.YYYY",
              ll: "Do MMM YYYY",
              lll: "Do MMM YYYY, [klo] HH.mm",
              llll: "ddd, Do MMM YYYY, [klo] HH.mm",
            },
            calendar: {
              sameDay: "[tänään] [klo] LT",
              nextDay: "[huomenna] [klo] LT",
              nextWeek: "dddd [klo] LT",
              lastDay: "[eilen] [klo] LT",
              lastWeek: "[viime] dddd[na] [klo] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s päästä",
              past: "%s sitten",
              s: r,
              ss: r,
              m: r,
              mm: r,
              h: r,
              hh: r,
              d: r,
              dd: r,
              M: r,
              MM: r,
              y: r,
              yy: r,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      2549: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("fil", {
            months:
              "Enero_Pebrero_Marso_Abril_Mayo_Hunyo_Hulyo_Agosto_Setyembre_Oktubre_Nobyembre_Disyembre".split(
                "_",
              ),
            monthsShort:
              "Ene_Peb_Mar_Abr_May_Hun_Hul_Ago_Set_Okt_Nob_Dis".split("_"),
            weekdays:
              "Linggo_Lunes_Martes_Miyerkules_Huwebes_Biyernes_Sabado".split(
                "_",
              ),
            weekdaysShort: "Lin_Lun_Mar_Miy_Huw_Biy_Sab".split("_"),
            weekdaysMin: "Li_Lu_Ma_Mi_Hu_Bi_Sab".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "MM/D/YYYY",
              LL: "MMMM D, YYYY",
              LLL: "MMMM D, YYYY HH:mm",
              LLLL: "dddd, MMMM DD, YYYY HH:mm",
            },
            calendar: {
              sameDay: "LT [ngayong araw]",
              nextDay: "[Bukas ng] LT",
              nextWeek: "LT [sa susunod na] dddd",
              lastDay: "LT [kahapon]",
              lastWeek: "LT [noong nakaraang] dddd",
              sameElse: "L",
            },
            relativeTime: {
              future: "sa loob ng %s",
              past: "%s ang nakalipas",
              s: "ilang segundo",
              ss: "%d segundo",
              m: "isang minuto",
              mm: "%d minuto",
              h: "isang oras",
              hh: "%d oras",
              d: "isang araw",
              dd: "%d araw",
              M: "isang buwan",
              MM: "%d buwan",
              y: "isang taon",
              yy: "%d taon",
            },
            dayOfMonthOrdinalParse: /\d{1,2}/,
            ordinal: function (e) {
              return e;
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      4694: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("fo", {
            months:
              "januar_februar_mars_apríl_mai_juni_juli_august_september_oktober_november_desember".split(
                "_",
              ),
            monthsShort:
              "jan_feb_mar_apr_mai_jun_jul_aug_sep_okt_nov_des".split("_"),
            weekdays:
              "sunnudagur_mánadagur_týsdagur_mikudagur_hósdagur_fríggjadagur_leygardagur".split(
                "_",
              ),
            weekdaysShort: "sun_mán_týs_mik_hós_frí_ley".split("_"),
            weekdaysMin: "su_má_tý_mi_hó_fr_le".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D. MMMM, YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Í dag kl.] LT",
              nextDay: "[Í morgin kl.] LT",
              nextWeek: "dddd [kl.] LT",
              lastDay: "[Í gjár kl.] LT",
              lastWeek: "[síðstu] dddd [kl] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "um %s",
              past: "%s síðani",
              s: "fá sekund",
              ss: "%d sekundir",
              m: "ein minuttur",
              mm: "%d minuttir",
              h: "ein tími",
              hh: "%d tímar",
              d: "ein dagur",
              dd: "%d dagar",
              M: "ein mánaður",
              MM: "%d mánaðir",
              y: "eitt ár",
              yy: "%d ár",
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      3049: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("fr-ca", {
            months:
              "janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre".split(
                "_",
              ),
            monthsShort:
              "janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi".split("_"),
            weekdaysShort: "dim._lun._mar._mer._jeu._ven._sam.".split("_"),
            weekdaysMin: "di_lu_ma_me_je_ve_sa".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY-MM-DD",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Aujourd’hui à] LT",
              nextDay: "[Demain à] LT",
              nextWeek: "dddd [à] LT",
              lastDay: "[Hier à] LT",
              lastWeek: "dddd [dernier à] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "dans %s",
              past: "il y a %s",
              s: "quelques secondes",
              ss: "%d secondes",
              m: "une minute",
              mm: "%d minutes",
              h: "une heure",
              hh: "%d heures",
              d: "un jour",
              dd: "%d jours",
              M: "un mois",
              MM: "%d mois",
              y: "un an",
              yy: "%d ans",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(er|e)/,
            ordinal: function (e, t) {
              switch (t) {
                default:
                case "M":
                case "Q":
                case "D":
                case "DDD":
                case "d":
                  return e + (1 === e ? "er" : "e");
                case "w":
                case "W":
                  return e + (1 === e ? "re" : "e");
              }
            },
          });
        })(n(381));
      },
      2330: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("fr-ch", {
            months:
              "janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre".split(
                "_",
              ),
            monthsShort:
              "janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi".split("_"),
            weekdaysShort: "dim._lun._mar._mer._jeu._ven._sam.".split("_"),
            weekdaysMin: "di_lu_ma_me_je_ve_sa".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Aujourd’hui à] LT",
              nextDay: "[Demain à] LT",
              nextWeek: "dddd [à] LT",
              lastDay: "[Hier à] LT",
              lastWeek: "dddd [dernier à] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "dans %s",
              past: "il y a %s",
              s: "quelques secondes",
              ss: "%d secondes",
              m: "une minute",
              mm: "%d minutes",
              h: "une heure",
              hh: "%d heures",
              d: "un jour",
              dd: "%d jours",
              M: "un mois",
              MM: "%d mois",
              y: "un an",
              yy: "%d ans",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(er|e)/,
            ordinal: function (e, t) {
              switch (t) {
                default:
                case "M":
                case "Q":
                case "D":
                case "DDD":
                case "d":
                  return e + (1 === e ? "er" : "e");
                case "w":
                case "W":
                  return e + (1 === e ? "re" : "e");
              }
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      4470: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              /(janv\.?|févr\.?|mars|avr\.?|mai|juin|juil\.?|août|sept\.?|oct\.?|nov\.?|déc\.?|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/i,
            n = [
              /^janv/i,
              /^févr/i,
              /^mars/i,
              /^avr/i,
              /^mai/i,
              /^juin/i,
              /^juil/i,
              /^août/i,
              /^sept/i,
              /^oct/i,
              /^nov/i,
              /^déc/i,
            ];
          e.defineLocale("fr", {
            months:
              "janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre".split(
                "_",
              ),
            monthsShort:
              "janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.".split(
                "_",
              ),
            monthsRegex: t,
            monthsShortRegex: t,
            monthsStrictRegex:
              /^(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/i,
            monthsShortStrictRegex:
              /(janv\.?|févr\.?|mars|avr\.?|mai|juin|juil\.?|août|sept\.?|oct\.?|nov\.?|déc\.?)/i,
            monthsParse: n,
            longMonthsParse: n,
            shortMonthsParse: n,
            weekdays:
              "dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi".split("_"),
            weekdaysShort: "dim._lun._mar._mer._jeu._ven._sam.".split("_"),
            weekdaysMin: "di_lu_ma_me_je_ve_sa".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Aujourd’hui à] LT",
              nextDay: "[Demain à] LT",
              nextWeek: "dddd [à] LT",
              lastDay: "[Hier à] LT",
              lastWeek: "dddd [dernier à] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "dans %s",
              past: "il y a %s",
              s: "quelques secondes",
              ss: "%d secondes",
              m: "une minute",
              mm: "%d minutes",
              h: "une heure",
              hh: "%d heures",
              d: "un jour",
              dd: "%d jours",
              w: "une semaine",
              ww: "%d semaines",
              M: "un mois",
              MM: "%d mois",
              y: "un an",
              yy: "%d ans",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(er|)/,
            ordinal: function (e, t) {
              switch (t) {
                case "D":
                  return e + (1 === e ? "er" : "");
                default:
                case "M":
                case "Q":
                case "DDD":
                case "d":
                  return e + (1 === e ? "er" : "e");
                case "w":
                case "W":
                  return e + (1 === e ? "re" : "e");
              }
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      5044: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "jan._feb._mrt._apr._mai_jun._jul._aug._sep._okt._nov._des.".split(
                "_",
              ),
            n = "jan_feb_mrt_apr_mai_jun_jul_aug_sep_okt_nov_des".split("_");
          e.defineLocale("fy", {
            months:
              "jannewaris_febrewaris_maart_april_maaie_juny_july_augustus_septimber_oktober_novimber_desimber".split(
                "_",
              ),
            monthsShort: function (e, r) {
              return e ? (/-MMM-/.test(r) ? n[e.month()] : t[e.month()]) : t;
            },
            monthsParseExact: !0,
            weekdays:
              "snein_moandei_tiisdei_woansdei_tongersdei_freed_sneon".split(
                "_",
              ),
            weekdaysShort: "si._mo._ti._wo._to._fr._so.".split("_"),
            weekdaysMin: "Si_Mo_Ti_Wo_To_Fr_So".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD-MM-YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[hjoed om] LT",
              nextDay: "[moarn om] LT",
              nextWeek: "dddd [om] LT",
              lastDay: "[juster om] LT",
              lastWeek: "[ôfrûne] dddd [om] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "oer %s",
              past: "%s lyn",
              s: "in pear sekonden",
              ss: "%d sekonden",
              m: "ien minút",
              mm: "%d minuten",
              h: "ien oere",
              hh: "%d oeren",
              d: "ien dei",
              dd: "%d dagen",
              M: "ien moanne",
              MM: "%d moannen",
              y: "ien jier",
              yy: "%d jierren",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(ste|de)/,
            ordinal: function (e) {
              return e + (1 === e || 8 === e || e >= 20 ? "ste" : "de");
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      9295: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ga", {
            months: [
              "Eanáir",
              "Feabhra",
              "Márta",
              "Aibreán",
              "Bealtaine",
              "Meitheamh",
              "Iúil",
              "Lúnasa",
              "Meán Fómhair",
              "Deireadh Fómhair",
              "Samhain",
              "Nollaig",
            ],
            monthsShort: [
              "Ean",
              "Feabh",
              "Márt",
              "Aib",
              "Beal",
              "Meith",
              "Iúil",
              "Lún",
              "M.F.",
              "D.F.",
              "Samh",
              "Noll",
            ],
            monthsParseExact: !0,
            weekdays: [
              "Dé Domhnaigh",
              "Dé Luain",
              "Dé Máirt",
              "Dé Céadaoin",
              "Déardaoin",
              "Dé hAoine",
              "Dé Sathairn",
            ],
            weekdaysShort: [
              "Domh",
              "Luan",
              "Máirt",
              "Céad",
              "Déar",
              "Aoine",
              "Sath",
            ],
            weekdaysMin: ["Do", "Lu", "Má", "Cé", "Dé", "A", "Sa"],
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Inniu ag] LT",
              nextDay: "[Amárach ag] LT",
              nextWeek: "dddd [ag] LT",
              lastDay: "[Inné ag] LT",
              lastWeek: "dddd [seo caite] [ag] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "i %s",
              past: "%s ó shin",
              s: "cúpla soicind",
              ss: "%d soicind",
              m: "nóiméad",
              mm: "%d nóiméad",
              h: "uair an chloig",
              hh: "%d uair an chloig",
              d: "lá",
              dd: "%d lá",
              M: "mí",
              MM: "%d míonna",
              y: "bliain",
              yy: "%d bliain",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(d|na|mh)/,
            ordinal: function (e) {
              return e + (1 === e ? "d" : e % 10 == 2 ? "na" : "mh");
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      2101: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("gd", {
            months: [
              "Am Faoilleach",
              "An Gearran",
              "Am Màrt",
              "An Giblean",
              "An Cèitean",
              "An t-Ògmhios",
              "An t-Iuchar",
              "An Lùnastal",
              "An t-Sultain",
              "An Dàmhair",
              "An t-Samhain",
              "An Dùbhlachd",
            ],
            monthsShort: [
              "Faoi",
              "Gear",
              "Màrt",
              "Gibl",
              "Cèit",
              "Ògmh",
              "Iuch",
              "Lùn",
              "Sult",
              "Dàmh",
              "Samh",
              "Dùbh",
            ],
            monthsParseExact: !0,
            weekdays: [
              "Didòmhnaich",
              "Diluain",
              "Dimàirt",
              "Diciadain",
              "Diardaoin",
              "Dihaoine",
              "Disathairne",
            ],
            weekdaysShort: ["Did", "Dil", "Dim", "Dic", "Dia", "Dih", "Dis"],
            weekdaysMin: ["Dò", "Lu", "Mà", "Ci", "Ar", "Ha", "Sa"],
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[An-diugh aig] LT",
              nextDay: "[A-màireach aig] LT",
              nextWeek: "dddd [aig] LT",
              lastDay: "[An-dè aig] LT",
              lastWeek: "dddd [seo chaidh] [aig] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "ann an %s",
              past: "bho chionn %s",
              s: "beagan diogan",
              ss: "%d diogan",
              m: "mionaid",
              mm: "%d mionaidean",
              h: "uair",
              hh: "%d uairean",
              d: "latha",
              dd: "%d latha",
              M: "mìos",
              MM: "%d mìosan",
              y: "bliadhna",
              yy: "%d bliadhna",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(d|na|mh)/,
            ordinal: function (e) {
              return e + (1 === e ? "d" : e % 10 == 2 ? "na" : "mh");
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      8794: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("gl", {
            months:
              "xaneiro_febreiro_marzo_abril_maio_xuño_xullo_agosto_setembro_outubro_novembro_decembro".split(
                "_",
              ),
            monthsShort:
              "xan._feb._mar._abr._mai._xuñ._xul._ago._set._out._nov._dec.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays: "domingo_luns_martes_mércores_xoves_venres_sábado".split(
              "_",
            ),
            weekdaysShort: "dom._lun._mar._mér._xov._ven._sáb.".split("_"),
            weekdaysMin: "do_lu_ma_mé_xo_ve_sá".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D [de] MMMM [de] YYYY",
              LLL: "D [de] MMMM [de] YYYY H:mm",
              LLLL: "dddd, D [de] MMMM [de] YYYY H:mm",
            },
            calendar: {
              sameDay: function () {
                return "[hoxe " + (1 !== this.hours() ? "ás" : "á") + "] LT";
              },
              nextDay: function () {
                return "[mañá " + (1 !== this.hours() ? "ás" : "á") + "] LT";
              },
              nextWeek: function () {
                return "dddd [" + (1 !== this.hours() ? "ás" : "a") + "] LT";
              },
              lastDay: function () {
                return "[onte " + (1 !== this.hours() ? "á" : "a") + "] LT";
              },
              lastWeek: function () {
                return (
                  "[o] dddd [pasado " +
                  (1 !== this.hours() ? "ás" : "a") +
                  "] LT"
                );
              },
              sameElse: "L",
            },
            relativeTime: {
              future: function (e) {
                return 0 === e.indexOf("un") ? "n" + e : "en " + e;
              },
              past: "hai %s",
              s: "uns segundos",
              ss: "%d segundos",
              m: "un minuto",
              mm: "%d minutos",
              h: "unha hora",
              hh: "%d horas",
              d: "un día",
              dd: "%d días",
              M: "un mes",
              MM: "%d meses",
              y: "un ano",
              yy: "%d anos",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      7884: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = {
              s: ["थोडया सॅकंडांनी", "थोडे सॅकंड"],
              ss: [e + " सॅकंडांनी", e + " सॅकंड"],
              m: ["एका मिणटान", "एक मिनूट"],
              mm: [e + " मिणटांनी", e + " मिणटां"],
              h: ["एका वरान", "एक वर"],
              hh: [e + " वरांनी", e + " वरां"],
              d: ["एका दिसान", "एक दीस"],
              dd: [e + " दिसांनी", e + " दीस"],
              M: ["एका म्हयन्यान", "एक म्हयनो"],
              MM: [e + " म्हयन्यानी", e + " म्हयने"],
              y: ["एका वर्सान", "एक वर्स"],
              yy: [e + " वर्सांनी", e + " वर्सां"],
            };
            return r ? a[n][0] : a[n][1];
          }
          e.defineLocale("gom-deva", {
            months: {
              standalone:
                "जानेवारी_फेब्रुवारी_मार्च_एप्रील_मे_जून_जुलय_ऑगस्ट_सप्टेंबर_ऑक्टोबर_नोव्हेंबर_डिसेंबर".split(
                  "_",
                ),
              format:
                "जानेवारीच्या_फेब्रुवारीच्या_मार्चाच्या_एप्रीलाच्या_मेयाच्या_जूनाच्या_जुलयाच्या_ऑगस्टाच्या_सप्टेंबराच्या_ऑक्टोबराच्या_नोव्हेंबराच्या_डिसेंबराच्या".split(
                  "_",
                ),
              isFormat: /MMMM(\s)+D[oD]?/,
            },
            monthsShort:
              "जाने._फेब्रु._मार्च_एप्री._मे_जून_जुल._ऑग._सप्टें._ऑक्टो._नोव्हें._डिसें.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "आयतार_सोमार_मंगळार_बुधवार_बिरेस्तार_सुक्रार_शेनवार".split("_"),
            weekdaysShort: "आयत._सोम._मंगळ._बुध._ब्रेस्त._सुक्र._शेन.".split(
              "_",
            ),
            weekdaysMin: "आ_सो_मं_बु_ब्रे_सु_शे".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "A h:mm [वाजतां]",
              LTS: "A h:mm:ss [वाजतां]",
              L: "DD-MM-YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY A h:mm [वाजतां]",
              LLLL: "dddd, MMMM Do, YYYY, A h:mm [वाजतां]",
              llll: "ddd, D MMM YYYY, A h:mm [वाजतां]",
            },
            calendar: {
              sameDay: "[आयज] LT",
              nextDay: "[फाल्यां] LT",
              nextWeek: "[फुडलो] dddd[,] LT",
              lastDay: "[काल] LT",
              lastWeek: "[फाटलो] dddd[,] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s",
              past: "%s आदीं",
              s: t,
              ss: t,
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: t,
              dd: t,
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}(वेर)/,
            ordinal: function (e, t) {
              switch (t) {
                case "D":
                  return e + "वेर";
                default:
                case "M":
                case "Q":
                case "DDD":
                case "d":
                case "w":
                case "W":
                  return e;
              }
            },
            week: { dow: 0, doy: 3 },
            meridiemParse: /राती|सकाळीं|दनपारां|सांजे/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "राती" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "सकाळीं" === t
                    ? e
                    : "दनपारां" === t
                      ? e > 12
                        ? e
                        : e + 12
                      : "सांजे" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "राती"
                : e < 12
                  ? "सकाळीं"
                  : e < 16
                    ? "दनपारां"
                    : e < 20
                      ? "सांजे"
                      : "राती";
            },
          });
        })(n(381));
      },
      3168: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = {
              s: ["thoddea sekondamni", "thodde sekond"],
              ss: [e + " sekondamni", e + " sekond"],
              m: ["eka mintan", "ek minut"],
              mm: [e + " mintamni", e + " mintam"],
              h: ["eka voran", "ek vor"],
              hh: [e + " voramni", e + " voram"],
              d: ["eka disan", "ek dis"],
              dd: [e + " disamni", e + " dis"],
              M: ["eka mhoinean", "ek mhoino"],
              MM: [e + " mhoineamni", e + " mhoine"],
              y: ["eka vorsan", "ek voros"],
              yy: [e + " vorsamni", e + " vorsam"],
            };
            return r ? a[n][0] : a[n][1];
          }
          e.defineLocale("gom-latn", {
            months: {
              standalone:
                "Janer_Febrer_Mars_Abril_Mai_Jun_Julai_Agost_Setembr_Otubr_Novembr_Dezembr".split(
                  "_",
                ),
              format:
                "Janerachea_Febrerachea_Marsachea_Abrilachea_Maiachea_Junachea_Julaiachea_Agostachea_Setembrachea_Otubrachea_Novembrachea_Dezembrachea".split(
                  "_",
                ),
              isFormat: /MMMM(\s)+D[oD]?/,
            },
            monthsShort:
              "Jan._Feb._Mars_Abr._Mai_Jun_Jul._Ago._Set._Otu._Nov._Dez.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "Aitar_Somar_Mongllar_Budhvar_Birestar_Sukrar_Son'var".split("_"),
            weekdaysShort: "Ait._Som._Mon._Bud._Bre._Suk._Son.".split("_"),
            weekdaysMin: "Ai_Sm_Mo_Bu_Br_Su_Sn".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "A h:mm [vazta]",
              LTS: "A h:mm:ss [vazta]",
              L: "DD-MM-YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY A h:mm [vazta]",
              LLLL: "dddd, MMMM Do, YYYY, A h:mm [vazta]",
              llll: "ddd, D MMM YYYY, A h:mm [vazta]",
            },
            calendar: {
              sameDay: "[Aiz] LT",
              nextDay: "[Faleam] LT",
              nextWeek: "[Fuddlo] dddd[,] LT",
              lastDay: "[Kal] LT",
              lastWeek: "[Fattlo] dddd[,] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s",
              past: "%s adim",
              s: t,
              ss: t,
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: t,
              dd: t,
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}(er)/,
            ordinal: function (e, t) {
              switch (t) {
                case "D":
                  return e + "er";
                default:
                case "M":
                case "Q":
                case "DDD":
                case "d":
                case "w":
                case "W":
                  return e;
              }
            },
            week: { dow: 0, doy: 3 },
            meridiemParse: /rati|sokallim|donparam|sanje/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "rati" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "sokallim" === t
                    ? e
                    : "donparam" === t
                      ? e > 12
                        ? e
                        : e + 12
                      : "sanje" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "rati"
                : e < 12
                  ? "sokallim"
                  : e < 16
                    ? "donparam"
                    : e < 20
                      ? "sanje"
                      : "rati";
            },
          });
        })(n(381));
      },
      5349: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "૧",
              2: "૨",
              3: "૩",
              4: "૪",
              5: "૫",
              6: "૬",
              7: "૭",
              8: "૮",
              9: "૯",
              0: "૦",
            },
            n = {
              "૧": "1",
              "૨": "2",
              "૩": "3",
              "૪": "4",
              "૫": "5",
              "૬": "6",
              "૭": "7",
              "૮": "8",
              "૯": "9",
              "૦": "0",
            };
          e.defineLocale("gu", {
            months:
              "જાન્યુઆરી_ફેબ્રુઆરી_માર્ચ_એપ્રિલ_મે_જૂન_જુલાઈ_ઑગસ્ટ_સપ્ટેમ્બર_ઑક્ટ્બર_નવેમ્બર_ડિસેમ્બર".split(
                "_",
              ),
            monthsShort:
              "જાન્યુ._ફેબ્રુ._માર્ચ_એપ્રિ._મે_જૂન_જુલા._ઑગ._સપ્ટે._ઑક્ટ્._નવે._ડિસે.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "રવિવાર_સોમવાર_મંગળવાર_બુધ્વાર_ગુરુવાર_શુક્રવાર_શનિવાર".split(
                "_",
              ),
            weekdaysShort: "રવિ_સોમ_મંગળ_બુધ્_ગુરુ_શુક્ર_શનિ".split("_"),
            weekdaysMin: "ર_સો_મં_બુ_ગુ_શુ_શ".split("_"),
            longDateFormat: {
              LT: "A h:mm વાગ્યે",
              LTS: "A h:mm:ss વાગ્યે",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm વાગ્યે",
              LLLL: "dddd, D MMMM YYYY, A h:mm વાગ્યે",
            },
            calendar: {
              sameDay: "[આજ] LT",
              nextDay: "[કાલે] LT",
              nextWeek: "dddd, LT",
              lastDay: "[ગઇકાલે] LT",
              lastWeek: "[પાછલા] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s મા",
              past: "%s પહેલા",
              s: "અમુક પળો",
              ss: "%d સેકંડ",
              m: "એક મિનિટ",
              mm: "%d મિનિટ",
              h: "એક કલાક",
              hh: "%d કલાક",
              d: "એક દિવસ",
              dd: "%d દિવસ",
              M: "એક મહિનો",
              MM: "%d મહિનો",
              y: "એક વર્ષ",
              yy: "%d વર્ષ",
            },
            preparse: function (e) {
              return e.replace(/[૧૨૩૪૫૬૭૮૯૦]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /રાત|બપોર|સવાર|સાંજ/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "રાત" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "સવાર" === t
                    ? e
                    : "બપોર" === t
                      ? e >= 10
                        ? e
                        : e + 12
                      : "સાંજ" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "રાત"
                : e < 10
                  ? "સવાર"
                  : e < 17
                    ? "બપોર"
                    : e < 20
                      ? "સાંજ"
                      : "રાત";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      4206: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("he", {
            months:
              "ינואר_פברואר_מרץ_אפריל_מאי_יוני_יולי_אוגוסט_ספטמבר_אוקטובר_נובמבר_דצמבר".split(
                "_",
              ),
            monthsShort:
              "ינו׳_פבר׳_מרץ_אפר׳_מאי_יוני_יולי_אוג׳_ספט׳_אוק׳_נוב׳_דצמ׳".split(
                "_",
              ),
            weekdays: "ראשון_שני_שלישי_רביעי_חמישי_שישי_שבת".split("_"),
            weekdaysShort: "א׳_ב׳_ג׳_ד׳_ה׳_ו׳_ש׳".split("_"),
            weekdaysMin: "א_ב_ג_ד_ה_ו_ש".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D [ב]MMMM YYYY",
              LLL: "D [ב]MMMM YYYY HH:mm",
              LLLL: "dddd, D [ב]MMMM YYYY HH:mm",
              l: "D/M/YYYY",
              ll: "D MMM YYYY",
              lll: "D MMM YYYY HH:mm",
              llll: "ddd, D MMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[היום ב־]LT",
              nextDay: "[מחר ב־]LT",
              nextWeek: "dddd [בשעה] LT",
              lastDay: "[אתמול ב־]LT",
              lastWeek: "[ביום] dddd [האחרון בשעה] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "בעוד %s",
              past: "לפני %s",
              s: "מספר שניות",
              ss: "%d שניות",
              m: "דקה",
              mm: "%d דקות",
              h: "שעה",
              hh: function (e) {
                return 2 === e ? "שעתיים" : e + " שעות";
              },
              d: "יום",
              dd: function (e) {
                return 2 === e ? "יומיים" : e + " ימים";
              },
              M: "חודש",
              MM: function (e) {
                return 2 === e ? "חודשיים" : e + " חודשים";
              },
              y: "שנה",
              yy: function (e) {
                return 2 === e
                  ? "שנתיים"
                  : e % 10 == 0 && 10 !== e
                    ? e + " שנה"
                    : e + " שנים";
              },
            },
            meridiemParse:
              /אחה"צ|לפנה"צ|אחרי הצהריים|לפני הצהריים|לפנות בוקר|בבוקר|בערב/i,
            isPM: function (e) {
              return /^(אחה"צ|אחרי הצהריים|בערב)$/.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 5
                ? "לפנות בוקר"
                : e < 10
                  ? "בבוקר"
                  : e < 12
                    ? n
                      ? 'לפנה"צ'
                      : "לפני הצהריים"
                    : e < 18
                      ? n
                        ? 'אחה"צ'
                        : "אחרי הצהריים"
                      : "בערב";
            },
          });
        })(n(381));
      },
      94: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "१",
              2: "२",
              3: "३",
              4: "४",
              5: "५",
              6: "६",
              7: "७",
              8: "८",
              9: "९",
              0: "०",
            },
            n = {
              "१": "1",
              "२": "2",
              "३": "3",
              "४": "4",
              "५": "5",
              "६": "6",
              "७": "7",
              "८": "8",
              "९": "9",
              "०": "0",
            },
            r = [
              /^जन/i,
              /^फ़र|फर/i,
              /^मार्च/i,
              /^अप्रै/i,
              /^मई/i,
              /^जून/i,
              /^जुल/i,
              /^अग/i,
              /^सितं|सित/i,
              /^अक्टू/i,
              /^नव|नवं/i,
              /^दिसं|दिस/i,
            ];
          e.defineLocale("hi", {
            months: {
              format:
                "जनवरी_फ़रवरी_मार्च_अप्रैल_मई_जून_जुलाई_अगस्त_सितम्बर_अक्टूबर_नवम्बर_दिसम्बर".split(
                  "_",
                ),
              standalone:
                "जनवरी_फरवरी_मार्च_अप्रैल_मई_जून_जुलाई_अगस्त_सितंबर_अक्टूबर_नवंबर_दिसंबर".split(
                  "_",
                ),
            },
            monthsShort:
              "जन._फ़र._मार्च_अप्रै._मई_जून_जुल._अग._सित._अक्टू._नव._दिस.".split(
                "_",
              ),
            weekdays:
              "रविवार_सोमवार_मंगलवार_बुधवार_गुरूवार_शुक्रवार_शनिवार".split("_"),
            weekdaysShort: "रवि_सोम_मंगल_बुध_गुरू_शुक्र_शनि".split("_"),
            weekdaysMin: "र_सो_मं_बु_गु_शु_श".split("_"),
            longDateFormat: {
              LT: "A h:mm बजे",
              LTS: "A h:mm:ss बजे",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm बजे",
              LLLL: "dddd, D MMMM YYYY, A h:mm बजे",
            },
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: [
              /^जन/i,
              /^फ़र/i,
              /^मार्च/i,
              /^अप्रै/i,
              /^मई/i,
              /^जून/i,
              /^जुल/i,
              /^अग/i,
              /^सित/i,
              /^अक्टू/i,
              /^नव/i,
              /^दिस/i,
            ],
            monthsRegex:
              /^(जनवरी|जन\.?|फ़रवरी|फरवरी|फ़र\.?|मार्च?|अप्रैल|अप्रै\.?|मई?|जून?|जुलाई|जुल\.?|अगस्त|अग\.?|सितम्बर|सितंबर|सित\.?|अक्टूबर|अक्टू\.?|नवम्बर|नवंबर|नव\.?|दिसम्बर|दिसंबर|दिस\.?)/i,
            monthsShortRegex:
              /^(जनवरी|जन\.?|फ़रवरी|फरवरी|फ़र\.?|मार्च?|अप्रैल|अप्रै\.?|मई?|जून?|जुलाई|जुल\.?|अगस्त|अग\.?|सितम्बर|सितंबर|सित\.?|अक्टूबर|अक्टू\.?|नवम्बर|नवंबर|नव\.?|दिसम्बर|दिसंबर|दिस\.?)/i,
            monthsStrictRegex:
              /^(जनवरी?|फ़रवरी|फरवरी?|मार्च?|अप्रैल?|मई?|जून?|जुलाई?|अगस्त?|सितम्बर|सितंबर|सित?\.?|अक्टूबर|अक्टू\.?|नवम्बर|नवंबर?|दिसम्बर|दिसंबर?)/i,
            monthsShortStrictRegex:
              /^(जन\.?|फ़र\.?|मार्च?|अप्रै\.?|मई?|जून?|जुल\.?|अग\.?|सित\.?|अक्टू\.?|नव\.?|दिस\.?)/i,
            calendar: {
              sameDay: "[आज] LT",
              nextDay: "[कल] LT",
              nextWeek: "dddd, LT",
              lastDay: "[कल] LT",
              lastWeek: "[पिछले] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s में",
              past: "%s पहले",
              s: "कुछ ही क्षण",
              ss: "%d सेकंड",
              m: "एक मिनट",
              mm: "%d मिनट",
              h: "एक घंटा",
              hh: "%d घंटे",
              d: "एक दिन",
              dd: "%d दिन",
              M: "एक महीने",
              MM: "%d महीने",
              y: "एक वर्ष",
              yy: "%d वर्ष",
            },
            preparse: function (e) {
              return e.replace(/[१२३४५६७८९०]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /रात|सुबह|दोपहर|शाम/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "रात" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "सुबह" === t
                    ? e
                    : "दोपहर" === t
                      ? e >= 10
                        ? e
                        : e + 12
                      : "शाम" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "रात"
                : e < 10
                  ? "सुबह"
                  : e < 17
                    ? "दोपहर"
                    : e < 20
                      ? "शाम"
                      : "रात";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      316: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n) {
            var r = e + " ";
            switch (n) {
              case "ss":
                return (
                  r +
                  (1 === e
                    ? "sekunda"
                    : 2 === e || 3 === e || 4 === e
                      ? "sekunde"
                      : "sekundi")
                );
              case "m":
                return t ? "jedna minuta" : "jedne minute";
              case "mm":
                return (
                  r +
                  (1 === e
                    ? "minuta"
                    : 2 === e || 3 === e || 4 === e
                      ? "minute"
                      : "minuta")
                );
              case "h":
                return t ? "jedan sat" : "jednog sata";
              case "hh":
                return (
                  r +
                  (1 === e
                    ? "sat"
                    : 2 === e || 3 === e || 4 === e
                      ? "sata"
                      : "sati")
                );
              case "dd":
                return r + (1 === e ? "dan" : "dana");
              case "MM":
                return (
                  r +
                  (1 === e
                    ? "mjesec"
                    : 2 === e || 3 === e || 4 === e
                      ? "mjeseca"
                      : "mjeseci")
                );
              case "yy":
                return (
                  r +
                  (1 === e
                    ? "godina"
                    : 2 === e || 3 === e || 4 === e
                      ? "godine"
                      : "godina")
                );
            }
          }
          e.defineLocale("hr", {
            months: {
              format:
                "siječnja_veljače_ožujka_travnja_svibnja_lipnja_srpnja_kolovoza_rujna_listopada_studenoga_prosinca".split(
                  "_",
                ),
              standalone:
                "siječanj_veljača_ožujak_travanj_svibanj_lipanj_srpanj_kolovoz_rujan_listopad_studeni_prosinac".split(
                  "_",
                ),
            },
            monthsShort:
              "sij._velj._ožu._tra._svi._lip._srp._kol._ruj._lis._stu._pro.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "nedjelja_ponedjeljak_utorak_srijeda_četvrtak_petak_subota".split(
                "_",
              ),
            weekdaysShort: "ned._pon._uto._sri._čet._pet._sub.".split("_"),
            weekdaysMin: "ne_po_ut_sr_če_pe_su".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "Do MMMM YYYY",
              LLL: "Do MMMM YYYY H:mm",
              LLLL: "dddd, Do MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[danas u] LT",
              nextDay: "[sutra u] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[u] [nedjelju] [u] LT";
                  case 3:
                    return "[u] [srijedu] [u] LT";
                  case 6:
                    return "[u] [subotu] [u] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[u] dddd [u] LT";
                }
              },
              lastDay: "[jučer u] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[prošlu] [nedjelju] [u] LT";
                  case 3:
                    return "[prošlu] [srijedu] [u] LT";
                  case 6:
                    return "[prošle] [subote] [u] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[prošli] dddd [u] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "za %s",
              past: "prije %s",
              s: "par sekundi",
              ss: t,
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: "dan",
              dd: t,
              M: "mjesec",
              MM: t,
              y: "godinu",
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      2138: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
            "vasárnap hétfőn kedden szerdán csütörtökön pénteken szombaton".split(
              " ",
            );
          function n(e, t, n, r) {
            var a = e;
            switch (n) {
              case "s":
                return r || t ? "néhány másodperc" : "néhány másodperce";
              case "ss":
                return a + (r || t) ? " másodperc" : " másodperce";
              case "m":
                return "egy" + (r || t ? " perc" : " perce");
              case "mm":
                return a + (r || t ? " perc" : " perce");
              case "h":
                return "egy" + (r || t ? " óra" : " órája");
              case "hh":
                return a + (r || t ? " óra" : " órája");
              case "d":
                return "egy" + (r || t ? " nap" : " napja");
              case "dd":
                return a + (r || t ? " nap" : " napja");
              case "M":
                return "egy" + (r || t ? " hónap" : " hónapja");
              case "MM":
                return a + (r || t ? " hónap" : " hónapja");
              case "y":
                return "egy" + (r || t ? " év" : " éve");
              case "yy":
                return a + (r || t ? " év" : " éve");
            }
            return "";
          }
          function r(e) {
            return (e ? "" : "[múlt] ") + "[" + t[this.day()] + "] LT[-kor]";
          }
          e.defineLocale("hu", {
            months:
              "január_február_március_április_május_június_július_augusztus_szeptember_október_november_december".split(
                "_",
              ),
            monthsShort:
              "jan._feb._márc._ápr._máj._jún._júl._aug._szept._okt._nov._dec.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "vasárnap_hétfő_kedd_szerda_csütörtök_péntek_szombat".split("_"),
            weekdaysShort: "vas_hét_kedd_sze_csüt_pén_szo".split("_"),
            weekdaysMin: "v_h_k_sze_cs_p_szo".split("_"),
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "YYYY.MM.DD.",
              LL: "YYYY. MMMM D.",
              LLL: "YYYY. MMMM D. H:mm",
              LLLL: "YYYY. MMMM D., dddd H:mm",
            },
            meridiemParse: /de|du/i,
            isPM: function (e) {
              return "u" === e.charAt(1).toLowerCase();
            },
            meridiem: function (e, t, n) {
              return e < 12 ? (!0 === n ? "de" : "DE") : !0 === n ? "du" : "DU";
            },
            calendar: {
              sameDay: "[ma] LT[-kor]",
              nextDay: "[holnap] LT[-kor]",
              nextWeek: function () {
                return r.call(this, !0);
              },
              lastDay: "[tegnap] LT[-kor]",
              lastWeek: function () {
                return r.call(this, !1);
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "%s múlva",
              past: "%s",
              s: n,
              ss: n,
              m: n,
              mm: n,
              h: n,
              hh: n,
              d: n,
              dd: n,
              M: n,
              MM: n,
              y: n,
              yy: n,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      1423: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("hy-am", {
            months: {
              format:
                "հունվարի_փետրվարի_մարտի_ապրիլի_մայիսի_հունիսի_հուլիսի_օգոստոսի_սեպտեմբերի_հոկտեմբերի_նոյեմբերի_դեկտեմբերի".split(
                  "_",
                ),
              standalone:
                "հունվար_փետրվար_մարտ_ապրիլ_մայիս_հունիս_հուլիս_օգոստոս_սեպտեմբեր_հոկտեմբեր_նոյեմբեր_դեկտեմբեր".split(
                  "_",
                ),
            },
            monthsShort:
              "հնվ_փտր_մրտ_ապր_մյս_հնս_հլս_օգս_սպտ_հկտ_նմբ_դկտ".split("_"),
            weekdays:
              "կիրակի_երկուշաբթի_երեքշաբթի_չորեքշաբթի_հինգշաբթի_ուրբաթ_շաբաթ".split(
                "_",
              ),
            weekdaysShort: "կրկ_երկ_երք_չրք_հնգ_ուրբ_շբթ".split("_"),
            weekdaysMin: "կրկ_երկ_երք_չրք_հնգ_ուրբ_շբթ".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY թ.",
              LLL: "D MMMM YYYY թ., HH:mm",
              LLLL: "dddd, D MMMM YYYY թ., HH:mm",
            },
            calendar: {
              sameDay: "[այսօր] LT",
              nextDay: "[վաղը] LT",
              lastDay: "[երեկ] LT",
              nextWeek: function () {
                return "dddd [օրը ժամը] LT";
              },
              lastWeek: function () {
                return "[անցած] dddd [օրը ժամը] LT";
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "%s հետո",
              past: "%s առաջ",
              s: "մի քանի վայրկյան",
              ss: "%d վայրկյան",
              m: "րոպե",
              mm: "%d րոպե",
              h: "ժամ",
              hh: "%d ժամ",
              d: "օր",
              dd: "%d օր",
              M: "ամիս",
              MM: "%d ամիս",
              y: "տարի",
              yy: "%d տարի",
            },
            meridiemParse: /գիշերվա|առավոտվա|ցերեկվա|երեկոյան/,
            isPM: function (e) {
              return /^(ցերեկվա|երեկոյան)$/.test(e);
            },
            meridiem: function (e) {
              return e < 4
                ? "գիշերվա"
                : e < 12
                  ? "առավոտվա"
                  : e < 17
                    ? "ցերեկվա"
                    : "երեկոյան";
            },
            dayOfMonthOrdinalParse: /\d{1,2}|\d{1,2}-(ին|րդ)/,
            ordinal: function (e, t) {
              switch (t) {
                case "DDD":
                case "w":
                case "W":
                case "DDDo":
                  return 1 === e ? e + "-ին" : e + "-րդ";
                default:
                  return e;
              }
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      9218: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("id", {
            months:
              "Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_November_Desember".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_Mei_Jun_Jul_Agt_Sep_Okt_Nov_Des".split("_"),
            weekdays: "Minggu_Senin_Selasa_Rabu_Kamis_Jumat_Sabtu".split("_"),
            weekdaysShort: "Min_Sen_Sel_Rab_Kam_Jum_Sab".split("_"),
            weekdaysMin: "Mg_Sn_Sl_Rb_Km_Jm_Sb".split("_"),
            longDateFormat: {
              LT: "HH.mm",
              LTS: "HH.mm.ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY [pukul] HH.mm",
              LLLL: "dddd, D MMMM YYYY [pukul] HH.mm",
            },
            meridiemParse: /pagi|siang|sore|malam/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "pagi" === t
                  ? e
                  : "siang" === t
                    ? e >= 11
                      ? e
                      : e + 12
                    : "sore" === t || "malam" === t
                      ? e + 12
                      : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 11
                ? "pagi"
                : e < 15
                  ? "siang"
                  : e < 19
                    ? "sore"
                    : "malam";
            },
            calendar: {
              sameDay: "[Hari ini pukul] LT",
              nextDay: "[Besok pukul] LT",
              nextWeek: "dddd [pukul] LT",
              lastDay: "[Kemarin pukul] LT",
              lastWeek: "dddd [lalu pukul] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "dalam %s",
              past: "%s yang lalu",
              s: "beberapa detik",
              ss: "%d detik",
              m: "semenit",
              mm: "%d menit",
              h: "sejam",
              hh: "%d jam",
              d: "sehari",
              dd: "%d hari",
              M: "sebulan",
              MM: "%d bulan",
              y: "setahun",
              yy: "%d tahun",
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      135: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e) {
            return e % 100 == 11 || e % 10 != 1;
          }
          function n(e, n, r, a) {
            var s = e + " ";
            switch (r) {
              case "s":
                return n || a ? "nokkrar sekúndur" : "nokkrum sekúndum";
              case "ss":
                return t(e)
                  ? s + (n || a ? "sekúndur" : "sekúndum")
                  : s + "sekúnda";
              case "m":
                return n ? "mínúta" : "mínútu";
              case "mm":
                return t(e)
                  ? s + (n || a ? "mínútur" : "mínútum")
                  : n
                    ? s + "mínúta"
                    : s + "mínútu";
              case "hh":
                return t(e)
                  ? s + (n || a ? "klukkustundir" : "klukkustundum")
                  : s + "klukkustund";
              case "d":
                return n ? "dagur" : a ? "dag" : "degi";
              case "dd":
                return t(e)
                  ? n
                    ? s + "dagar"
                    : s + (a ? "daga" : "dögum")
                  : n
                    ? s + "dagur"
                    : s + (a ? "dag" : "degi");
              case "M":
                return n ? "mánuður" : a ? "mánuð" : "mánuði";
              case "MM":
                return t(e)
                  ? n
                    ? s + "mánuðir"
                    : s + (a ? "mánuði" : "mánuðum")
                  : n
                    ? s + "mánuður"
                    : s + (a ? "mánuð" : "mánuði");
              case "y":
                return n || a ? "ár" : "ári";
              case "yy":
                return t(e)
                  ? s + (n || a ? "ár" : "árum")
                  : s + (n || a ? "ár" : "ári");
            }
          }
          e.defineLocale("is", {
            months:
              "janúar_febrúar_mars_apríl_maí_júní_júlí_ágúst_september_október_nóvember_desember".split(
                "_",
              ),
            monthsShort:
              "jan_feb_mar_apr_maí_jún_júl_ágú_sep_okt_nóv_des".split("_"),
            weekdays:
              "sunnudagur_mánudagur_þriðjudagur_miðvikudagur_fimmtudagur_föstudagur_laugardagur".split(
                "_",
              ),
            weekdaysShort: "sun_mán_þri_mið_fim_fös_lau".split("_"),
            weekdaysMin: "Su_Má_Þr_Mi_Fi_Fö_La".split("_"),
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY [kl.] H:mm",
              LLLL: "dddd, D. MMMM YYYY [kl.] H:mm",
            },
            calendar: {
              sameDay: "[í dag kl.] LT",
              nextDay: "[á morgun kl.] LT",
              nextWeek: "dddd [kl.] LT",
              lastDay: "[í gær kl.] LT",
              lastWeek: "[síðasta] dddd [kl.] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "eftir %s",
              past: "fyrir %s síðan",
              s: n,
              ss: n,
              m: n,
              mm: n,
              h: "klukkustund",
              hh: n,
              d: n,
              dd: n,
              M: n,
              MM: n,
              y: n,
              yy: n,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      150: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("it-ch", {
            months:
              "gennaio_febbraio_marzo_aprile_maggio_giugno_luglio_agosto_settembre_ottobre_novembre_dicembre".split(
                "_",
              ),
            monthsShort:
              "gen_feb_mar_apr_mag_giu_lug_ago_set_ott_nov_dic".split("_"),
            weekdays:
              "domenica_lunedì_martedì_mercoledì_giovedì_venerdì_sabato".split(
                "_",
              ),
            weekdaysShort: "dom_lun_mar_mer_gio_ven_sab".split("_"),
            weekdaysMin: "do_lu_ma_me_gi_ve_sa".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Oggi alle] LT",
              nextDay: "[Domani alle] LT",
              nextWeek: "dddd [alle] LT",
              lastDay: "[Ieri alle] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[la scorsa] dddd [alle] LT";
                  default:
                    return "[lo scorso] dddd [alle] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: function (e) {
                return (/^[0-9].+$/.test(e) ? "tra" : "in") + " " + e;
              },
              past: "%s fa",
              s: "alcuni secondi",
              ss: "%d secondi",
              m: "un minuto",
              mm: "%d minuti",
              h: "un'ora",
              hh: "%d ore",
              d: "un giorno",
              dd: "%d giorni",
              M: "un mese",
              MM: "%d mesi",
              y: "un anno",
              yy: "%d anni",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      626: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("it", {
            months:
              "gennaio_febbraio_marzo_aprile_maggio_giugno_luglio_agosto_settembre_ottobre_novembre_dicembre".split(
                "_",
              ),
            monthsShort:
              "gen_feb_mar_apr_mag_giu_lug_ago_set_ott_nov_dic".split("_"),
            weekdays:
              "domenica_lunedì_martedì_mercoledì_giovedì_venerdì_sabato".split(
                "_",
              ),
            weekdaysShort: "dom_lun_mar_mer_gio_ven_sab".split("_"),
            weekdaysMin: "do_lu_ma_me_gi_ve_sa".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: function () {
                return (
                  "[Oggi a" +
                  (this.hours() > 1
                    ? "lle "
                    : 0 === this.hours()
                      ? " "
                      : "ll'") +
                  "]LT"
                );
              },
              nextDay: function () {
                return (
                  "[Domani a" +
                  (this.hours() > 1
                    ? "lle "
                    : 0 === this.hours()
                      ? " "
                      : "ll'") +
                  "]LT"
                );
              },
              nextWeek: function () {
                return (
                  "dddd [a" +
                  (this.hours() > 1
                    ? "lle "
                    : 0 === this.hours()
                      ? " "
                      : "ll'") +
                  "]LT"
                );
              },
              lastDay: function () {
                return (
                  "[Ieri a" +
                  (this.hours() > 1
                    ? "lle "
                    : 0 === this.hours()
                      ? " "
                      : "ll'") +
                  "]LT"
                );
              },
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                    return (
                      "[La scorsa] dddd [a" +
                      (this.hours() > 1
                        ? "lle "
                        : 0 === this.hours()
                          ? " "
                          : "ll'") +
                      "]LT"
                    );
                  default:
                    return (
                      "[Lo scorso] dddd [a" +
                      (this.hours() > 1
                        ? "lle "
                        : 0 === this.hours()
                          ? " "
                          : "ll'") +
                      "]LT"
                    );
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "tra %s",
              past: "%s fa",
              s: "alcuni secondi",
              ss: "%d secondi",
              m: "un minuto",
              mm: "%d minuti",
              h: "un'ora",
              hh: "%d ore",
              d: "un giorno",
              dd: "%d giorni",
              w: "una settimana",
              ww: "%d settimane",
              M: "un mese",
              MM: "%d mesi",
              y: "un anno",
              yy: "%d anni",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      9183: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ja", {
            eras: [
              {
                since: "2019-05-01",
                offset: 1,
                name: "令和",
                narrow: "㋿",
                abbr: "R",
              },
              {
                since: "1989-01-08",
                until: "2019-04-30",
                offset: 1,
                name: "平成",
                narrow: "㍻",
                abbr: "H",
              },
              {
                since: "1926-12-25",
                until: "1989-01-07",
                offset: 1,
                name: "昭和",
                narrow: "㍼",
                abbr: "S",
              },
              {
                since: "1912-07-30",
                until: "1926-12-24",
                offset: 1,
                name: "大正",
                narrow: "㍽",
                abbr: "T",
              },
              {
                since: "1873-01-01",
                until: "1912-07-29",
                offset: 6,
                name: "明治",
                narrow: "㍾",
                abbr: "M",
              },
              {
                since: "0001-01-01",
                until: "1873-12-31",
                offset: 1,
                name: "西暦",
                narrow: "AD",
                abbr: "AD",
              },
              {
                since: "0000-12-31",
                until: -1 / 0,
                offset: 1,
                name: "紀元前",
                narrow: "BC",
                abbr: "BC",
              },
            ],
            eraYearOrdinalRegex: /(元|\d+)年/,
            eraYearOrdinalParse: function (e, t) {
              return "元" === t[1] ? 1 : parseInt(t[1] || e, 10);
            },
            months: "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split(
              "_",
            ),
            monthsShort:
              "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
            weekdays: "日曜日_月曜日_火曜日_水曜日_木曜日_金曜日_土曜日".split(
              "_",
            ),
            weekdaysShort: "日_月_火_水_木_金_土".split("_"),
            weekdaysMin: "日_月_火_水_木_金_土".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY/MM/DD",
              LL: "YYYY年M月D日",
              LLL: "YYYY年M月D日 HH:mm",
              LLLL: "YYYY年M月D日 dddd HH:mm",
              l: "YYYY/MM/DD",
              ll: "YYYY年M月D日",
              lll: "YYYY年M月D日 HH:mm",
              llll: "YYYY年M月D日(ddd) HH:mm",
            },
            meridiemParse: /午前|午後/i,
            isPM: function (e) {
              return "午後" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "午前" : "午後";
            },
            calendar: {
              sameDay: "[今日] LT",
              nextDay: "[明日] LT",
              nextWeek: function (e) {
                return e.week() !== this.week() ? "[来週]dddd LT" : "dddd LT";
              },
              lastDay: "[昨日] LT",
              lastWeek: function (e) {
                return this.week() !== e.week() ? "[先週]dddd LT" : "dddd LT";
              },
              sameElse: "L",
            },
            dayOfMonthOrdinalParse: /\d{1,2}日/,
            ordinal: function (e, t) {
              switch (t) {
                case "y":
                  return 1 === e ? "元年" : e + "年";
                case "d":
                case "D":
                case "DDD":
                  return e + "日";
                default:
                  return e;
              }
            },
            relativeTime: {
              future: "%s後",
              past: "%s前",
              s: "数秒",
              ss: "%d秒",
              m: "1分",
              mm: "%d分",
              h: "1時間",
              hh: "%d時間",
              d: "1日",
              dd: "%d日",
              M: "1ヶ月",
              MM: "%dヶ月",
              y: "1年",
              yy: "%d年",
            },
          });
        })(n(381));
      },
      4286: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("jv", {
            months:
              "Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_Nopember_Desember".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mar_Apr_Mei_Jun_Jul_Ags_Sep_Okt_Nop_Des".split("_"),
            weekdays: "Minggu_Senen_Seloso_Rebu_Kemis_Jemuwah_Septu".split("_"),
            weekdaysShort: "Min_Sen_Sel_Reb_Kem_Jem_Sep".split("_"),
            weekdaysMin: "Mg_Sn_Sl_Rb_Km_Jm_Sp".split("_"),
            longDateFormat: {
              LT: "HH.mm",
              LTS: "HH.mm.ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY [pukul] HH.mm",
              LLLL: "dddd, D MMMM YYYY [pukul] HH.mm",
            },
            meridiemParse: /enjing|siyang|sonten|ndalu/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "enjing" === t
                  ? e
                  : "siyang" === t
                    ? e >= 11
                      ? e
                      : e + 12
                    : "sonten" === t || "ndalu" === t
                      ? e + 12
                      : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 11
                ? "enjing"
                : e < 15
                  ? "siyang"
                  : e < 19
                    ? "sonten"
                    : "ndalu";
            },
            calendar: {
              sameDay: "[Dinten puniko pukul] LT",
              nextDay: "[Mbenjang pukul] LT",
              nextWeek: "dddd [pukul] LT",
              lastDay: "[Kala wingi pukul] LT",
              lastWeek: "dddd [kepengker pukul] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "wonten ing %s",
              past: "%s ingkang kepengker",
              s: "sawetawis detik",
              ss: "%d detik",
              m: "setunggal menit",
              mm: "%d menit",
              h: "setunggal jam",
              hh: "%d jam",
              d: "sedinten",
              dd: "%d dinten",
              M: "sewulan",
              MM: "%d wulan",
              y: "setaun",
              yy: "%d taun",
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      2105: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ka", {
            months:
              "იანვარი_თებერვალი_მარტი_აპრილი_მაისი_ივნისი_ივლისი_აგვისტო_სექტემბერი_ოქტომბერი_ნოემბერი_დეკემბერი".split(
                "_",
              ),
            monthsShort:
              "იან_თებ_მარ_აპრ_მაი_ივნ_ივლ_აგვ_სექ_ოქტ_ნოე_დეკ".split("_"),
            weekdays: {
              standalone:
                "კვირა_ორშაბათი_სამშაბათი_ოთხშაბათი_ხუთშაბათი_პარასკევი_შაბათი".split(
                  "_",
                ),
              format:
                "კვირას_ორშაბათს_სამშაბათს_ოთხშაბათს_ხუთშაბათს_პარასკევს_შაბათს".split(
                  "_",
                ),
              isFormat: /(წინა|შემდეგ)/,
            },
            weekdaysShort: "კვი_ორშ_სამ_ოთხ_ხუთ_პარ_შაბ".split("_"),
            weekdaysMin: "კვ_ორ_სა_ოთ_ხუ_პა_შა".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[დღეს] LT[-ზე]",
              nextDay: "[ხვალ] LT[-ზე]",
              lastDay: "[გუშინ] LT[-ზე]",
              nextWeek: "[შემდეგ] dddd LT[-ზე]",
              lastWeek: "[წინა] dddd LT-ზე",
              sameElse: "L",
            },
            relativeTime: {
              future: function (e) {
                return e.replace(
                  /(წამ|წუთ|საათ|წელ|დღ|თვ)(ი|ე)/,
                  function (e, t, n) {
                    return "ი" === n ? t + "ში" : t + n + "ში";
                  },
                );
              },
              past: function (e) {
                return /(წამი|წუთი|საათი|დღე|თვე)/.test(e)
                  ? e.replace(/(ი|ე)$/, "ის წინ")
                  : /წელი/.test(e)
                    ? e.replace(/წელი$/, "წლის წინ")
                    : e;
              },
              s: "რამდენიმე წამი",
              ss: "%d წამი",
              m: "წუთი",
              mm: "%d წუთი",
              h: "საათი",
              hh: "%d საათი",
              d: "დღე",
              dd: "%d დღე",
              M: "თვე",
              MM: "%d თვე",
              y: "წელი",
              yy: "%d წელი",
            },
            dayOfMonthOrdinalParse: /0|1-ლი|მე-\d{1,2}|\d{1,2}-ე/,
            ordinal: function (e) {
              return 0 === e
                ? e
                : 1 === e
                  ? e + "-ლი"
                  : e < 20 || (e <= 100 && e % 20 == 0) || e % 100 == 0
                    ? "მე-" + e
                    : e + "-ე";
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      7772: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            0: "-ші",
            1: "-ші",
            2: "-ші",
            3: "-ші",
            4: "-ші",
            5: "-ші",
            6: "-шы",
            7: "-ші",
            8: "-ші",
            9: "-шы",
            10: "-шы",
            20: "-шы",
            30: "-шы",
            40: "-шы",
            50: "-ші",
            60: "-шы",
            70: "-ші",
            80: "-ші",
            90: "-шы",
            100: "-ші",
          };
          e.defineLocale("kk", {
            months:
              "қаңтар_ақпан_наурыз_сәуір_мамыр_маусым_шілде_тамыз_қыркүйек_қазан_қараша_желтоқсан".split(
                "_",
              ),
            monthsShort:
              "қаң_ақп_нау_сәу_мам_мау_шіл_там_қыр_қаз_қар_жел".split("_"),
            weekdays:
              "жексенбі_дүйсенбі_сейсенбі_сәрсенбі_бейсенбі_жұма_сенбі".split(
                "_",
              ),
            weekdaysShort: "жек_дүй_сей_сәр_бей_жұм_сен".split("_"),
            weekdaysMin: "жк_дй_сй_ср_бй_жм_сн".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Бүгін сағат] LT",
              nextDay: "[Ертең сағат] LT",
              nextWeek: "dddd [сағат] LT",
              lastDay: "[Кеше сағат] LT",
              lastWeek: "[Өткен аптаның] dddd [сағат] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s ішінде",
              past: "%s бұрын",
              s: "бірнеше секунд",
              ss: "%d секунд",
              m: "бір минут",
              mm: "%d минут",
              h: "бір сағат",
              hh: "%d сағат",
              d: "бір күн",
              dd: "%d күн",
              M: "бір ай",
              MM: "%d ай",
              y: "бір жыл",
              yy: "%d жыл",
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(ші|шы)/,
            ordinal: function (e) {
              return e + (t[e] || t[e % 10] || t[e >= 100 ? 100 : null]);
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      8758: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "១",
              2: "២",
              3: "៣",
              4: "៤",
              5: "៥",
              6: "៦",
              7: "៧",
              8: "៨",
              9: "៩",
              0: "០",
            },
            n = {
              "១": "1",
              "២": "2",
              "៣": "3",
              "៤": "4",
              "៥": "5",
              "៦": "6",
              "៧": "7",
              "៨": "8",
              "៩": "9",
              "០": "0",
            };
          e.defineLocale("km", {
            months:
              "មករា_កុម្ភៈ_មីនា_មេសា_ឧសភា_មិថុនា_កក្កដា_សីហា_កញ្ញា_តុលា_វិច្ឆិកា_ធ្នូ".split(
                "_",
              ),
            monthsShort:
              "មករា_កុម្ភៈ_មីនា_មេសា_ឧសភា_មិថុនា_កក្កដា_សីហា_កញ្ញា_តុលា_វិច្ឆិកា_ធ្នូ".split(
                "_",
              ),
            weekdays: "អាទិត្យ_ច័ន្ទ_អង្គារ_ពុធ_ព្រហស្បតិ៍_សុក្រ_សៅរ៍".split(
              "_",
            ),
            weekdaysShort: "អា_ច_អ_ព_ព្រ_សុ_ស".split("_"),
            weekdaysMin: "អា_ច_អ_ព_ព្រ_សុ_ស".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            meridiemParse: /ព្រឹក|ល្ងាច/,
            isPM: function (e) {
              return "ល្ងាច" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "ព្រឹក" : "ល្ងាច";
            },
            calendar: {
              sameDay: "[ថ្ងៃនេះ ម៉ោង] LT",
              nextDay: "[ស្អែក ម៉ោង] LT",
              nextWeek: "dddd [ម៉ោង] LT",
              lastDay: "[ម្សិលមិញ ម៉ោង] LT",
              lastWeek: "dddd [សប្តាហ៍មុន] [ម៉ោង] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%sទៀត",
              past: "%sមុន",
              s: "ប៉ុន្មានវិនាទី",
              ss: "%d វិនាទី",
              m: "មួយនាទី",
              mm: "%d នាទី",
              h: "មួយម៉ោង",
              hh: "%d ម៉ោង",
              d: "មួយថ្ងៃ",
              dd: "%d ថ្ងៃ",
              M: "មួយខែ",
              MM: "%d ខែ",
              y: "មួយឆ្នាំ",
              yy: "%d ឆ្នាំ",
            },
            dayOfMonthOrdinalParse: /ទី\d{1,2}/,
            ordinal: "ទី%d",
            preparse: function (e) {
              return e.replace(/[១២៣៤៥៦៧៨៩០]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      9282: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "೧",
              2: "೨",
              3: "೩",
              4: "೪",
              5: "೫",
              6: "೬",
              7: "೭",
              8: "೮",
              9: "೯",
              0: "೦",
            },
            n = {
              "೧": "1",
              "೨": "2",
              "೩": "3",
              "೪": "4",
              "೫": "5",
              "೬": "6",
              "೭": "7",
              "೮": "8",
              "೯": "9",
              "೦": "0",
            };
          e.defineLocale("kn", {
            months:
              "ಜನವರಿ_ಫೆಬ್ರವರಿ_ಮಾರ್ಚ್_ಏಪ್ರಿಲ್_ಮೇ_ಜೂನ್_ಜುಲೈ_ಆಗಸ್ಟ್_ಸೆಪ್ಟೆಂಬರ್_ಅಕ್ಟೋಬರ್_ನವೆಂಬರ್_ಡಿಸೆಂಬರ್".split(
                "_",
              ),
            monthsShort:
              "ಜನ_ಫೆಬ್ರ_ಮಾರ್ಚ್_ಏಪ್ರಿಲ್_ಮೇ_ಜೂನ್_ಜುಲೈ_ಆಗಸ್ಟ್_ಸೆಪ್ಟೆಂ_ಅಕ್ಟೋ_ನವೆಂ_ಡಿಸೆಂ".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "ಭಾನುವಾರ_ಸೋಮವಾರ_ಮಂಗಳವಾರ_ಬುಧವಾರ_ಗುರುವಾರ_ಶುಕ್ರವಾರ_ಶನಿವಾರ".split(
                "_",
              ),
            weekdaysShort: "ಭಾನು_ಸೋಮ_ಮಂಗಳ_ಬುಧ_ಗುರು_ಶುಕ್ರ_ಶನಿ".split("_"),
            weekdaysMin: "ಭಾ_ಸೋ_ಮಂ_ಬು_ಗು_ಶು_ಶ".split("_"),
            longDateFormat: {
              LT: "A h:mm",
              LTS: "A h:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm",
              LLLL: "dddd, D MMMM YYYY, A h:mm",
            },
            calendar: {
              sameDay: "[ಇಂದು] LT",
              nextDay: "[ನಾಳೆ] LT",
              nextWeek: "dddd, LT",
              lastDay: "[ನಿನ್ನೆ] LT",
              lastWeek: "[ಕೊನೆಯ] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s ನಂತರ",
              past: "%s ಹಿಂದೆ",
              s: "ಕೆಲವು ಕ್ಷಣಗಳು",
              ss: "%d ಸೆಕೆಂಡುಗಳು",
              m: "ಒಂದು ನಿಮಿಷ",
              mm: "%d ನಿಮಿಷ",
              h: "ಒಂದು ಗಂಟೆ",
              hh: "%d ಗಂಟೆ",
              d: "ಒಂದು ದಿನ",
              dd: "%d ದಿನ",
              M: "ಒಂದು ತಿಂಗಳು",
              MM: "%d ತಿಂಗಳು",
              y: "ಒಂದು ವರ್ಷ",
              yy: "%d ವರ್ಷ",
            },
            preparse: function (e) {
              return e.replace(/[೧೨೩೪೫೬೭೮೯೦]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /ರಾತ್ರಿ|ಬೆಳಿಗ್ಗೆ|ಮಧ್ಯಾಹ್ನ|ಸಂಜೆ/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "ರಾತ್ರಿ" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "ಬೆಳಿಗ್ಗೆ" === t
                    ? e
                    : "ಮಧ್ಯಾಹ್ನ" === t
                      ? e >= 10
                        ? e
                        : e + 12
                      : "ಸಂಜೆ" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "ರಾತ್ರಿ"
                : e < 10
                  ? "ಬೆಳಿಗ್ಗೆ"
                  : e < 17
                    ? "ಮಧ್ಯಾಹ್ನ"
                    : e < 20
                      ? "ಸಂಜೆ"
                      : "ರಾತ್ರಿ";
            },
            dayOfMonthOrdinalParse: /\d{1,2}(ನೇ)/,
            ordinal: function (e) {
              return e + "ನೇ";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      3730: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ko", {
            months: "1월_2월_3월_4월_5월_6월_7월_8월_9월_10월_11월_12월".split(
              "_",
            ),
            monthsShort:
              "1월_2월_3월_4월_5월_6월_7월_8월_9월_10월_11월_12월".split("_"),
            weekdays: "일요일_월요일_화요일_수요일_목요일_금요일_토요일".split(
              "_",
            ),
            weekdaysShort: "일_월_화_수_목_금_토".split("_"),
            weekdaysMin: "일_월_화_수_목_금_토".split("_"),
            longDateFormat: {
              LT: "A h:mm",
              LTS: "A h:mm:ss",
              L: "YYYY.MM.DD.",
              LL: "YYYY년 MMMM D일",
              LLL: "YYYY년 MMMM D일 A h:mm",
              LLLL: "YYYY년 MMMM D일 dddd A h:mm",
              l: "YYYY.MM.DD.",
              ll: "YYYY년 MMMM D일",
              lll: "YYYY년 MMMM D일 A h:mm",
              llll: "YYYY년 MMMM D일 dddd A h:mm",
            },
            calendar: {
              sameDay: "오늘 LT",
              nextDay: "내일 LT",
              nextWeek: "dddd LT",
              lastDay: "어제 LT",
              lastWeek: "지난주 dddd LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s 후",
              past: "%s 전",
              s: "몇 초",
              ss: "%d초",
              m: "1분",
              mm: "%d분",
              h: "한 시간",
              hh: "%d시간",
              d: "하루",
              dd: "%d일",
              M: "한 달",
              MM: "%d달",
              y: "일 년",
              yy: "%d년",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(일|월|주)/,
            ordinal: function (e, t) {
              switch (t) {
                case "d":
                case "D":
                case "DDD":
                  return e + "일";
                case "M":
                  return e + "월";
                case "w":
                case "W":
                  return e + "주";
                default:
                  return e;
              }
            },
            meridiemParse: /오전|오후/,
            isPM: function (e) {
              return "오후" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "오전" : "오후";
            },
          });
        })(n(381));
      },
      1408: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "١",
              2: "٢",
              3: "٣",
              4: "٤",
              5: "٥",
              6: "٦",
              7: "٧",
              8: "٨",
              9: "٩",
              0: "٠",
            },
            n = {
              "١": "1",
              "٢": "2",
              "٣": "3",
              "٤": "4",
              "٥": "5",
              "٦": "6",
              "٧": "7",
              "٨": "8",
              "٩": "9",
              "٠": "0",
            },
            r = [
              "کانونی دووەم",
              "شوبات",
              "ئازار",
              "نیسان",
              "ئایار",
              "حوزەیران",
              "تەمموز",
              "ئاب",
              "ئەیلوول",
              "تشرینی یەكەم",
              "تشرینی دووەم",
              "كانونی یەکەم",
            ];
          e.defineLocale("ku", {
            months: r,
            monthsShort: r,
            weekdays:
              "یه‌كشه‌ممه‌_دووشه‌ممه‌_سێشه‌ممه‌_چوارشه‌ممه‌_پێنجشه‌ممه‌_هه‌ینی_شه‌ممه‌".split(
                "_",
              ),
            weekdaysShort:
              "یه‌كشه‌م_دووشه‌م_سێشه‌م_چوارشه‌م_پێنجشه‌م_هه‌ینی_شه‌ممه‌".split(
                "_",
              ),
            weekdaysMin: "ی_د_س_چ_پ_ه_ش".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            meridiemParse: /ئێواره‌|به‌یانی/,
            isPM: function (e) {
              return /ئێواره‌/.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "به‌یانی" : "ئێواره‌";
            },
            calendar: {
              sameDay: "[ئه‌مرۆ كاتژمێر] LT",
              nextDay: "[به‌یانی كاتژمێر] LT",
              nextWeek: "dddd [كاتژمێر] LT",
              lastDay: "[دوێنێ كاتژمێر] LT",
              lastWeek: "dddd [كاتژمێر] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "له‌ %s",
              past: "%s",
              s: "چه‌ند چركه‌یه‌ك",
              ss: "چركه‌ %d",
              m: "یه‌ك خوله‌ك",
              mm: "%d خوله‌ك",
              h: "یه‌ك كاتژمێر",
              hh: "%d كاتژمێر",
              d: "یه‌ك ڕۆژ",
              dd: "%d ڕۆژ",
              M: "یه‌ك مانگ",
              MM: "%d مانگ",
              y: "یه‌ك ساڵ",
              yy: "%d ساڵ",
            },
            preparse: function (e) {
              return e
                .replace(/[١٢٣٤٥٦٧٨٩٠]/g, function (e) {
                  return n[e];
                })
                .replace(/،/g, ",");
            },
            postformat: function (e) {
              return e
                .replace(/\d/g, function (e) {
                  return t[e];
                })
                .replace(/,/g, "،");
            },
            week: { dow: 6, doy: 12 },
          });
        })(n(381));
      },
      3291: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            0: "-чү",
            1: "-чи",
            2: "-чи",
            3: "-чү",
            4: "-чү",
            5: "-чи",
            6: "-чы",
            7: "-чи",
            8: "-чи",
            9: "-чу",
            10: "-чу",
            20: "-чы",
            30: "-чу",
            40: "-чы",
            50: "-чү",
            60: "-чы",
            70: "-чи",
            80: "-чи",
            90: "-чу",
            100: "-чү",
          };
          e.defineLocale("ky", {
            months:
              "январь_февраль_март_апрель_май_июнь_июль_август_сентябрь_октябрь_ноябрь_декабрь".split(
                "_",
              ),
            monthsShort:
              "янв_фев_март_апр_май_июнь_июль_авг_сен_окт_ноя_дек".split("_"),
            weekdays:
              "Жекшемби_Дүйшөмбү_Шейшемби_Шаршемби_Бейшемби_Жума_Ишемби".split(
                "_",
              ),
            weekdaysShort: "Жек_Дүй_Шей_Шар_Бей_Жум_Ише".split("_"),
            weekdaysMin: "Жк_Дй_Шй_Шр_Бй_Жм_Иш".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Бүгүн саат] LT",
              nextDay: "[Эртең саат] LT",
              nextWeek: "dddd [саат] LT",
              lastDay: "[Кечээ саат] LT",
              lastWeek: "[Өткөн аптанын] dddd [күнү] [саат] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s ичинде",
              past: "%s мурун",
              s: "бирнече секунд",
              ss: "%d секунд",
              m: "бир мүнөт",
              mm: "%d мүнөт",
              h: "бир саат",
              hh: "%d саат",
              d: "бир күн",
              dd: "%d күн",
              M: "бир ай",
              MM: "%d ай",
              y: "бир жыл",
              yy: "%d жыл",
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(чи|чы|чү|чу)/,
            ordinal: function (e) {
              return e + (t[e] || t[e % 10] || t[e >= 100 ? 100 : null]);
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      6841: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = {
              m: ["eng Minutt", "enger Minutt"],
              h: ["eng Stonn", "enger Stonn"],
              d: ["een Dag", "engem Dag"],
              M: ["ee Mount", "engem Mount"],
              y: ["ee Joer", "engem Joer"],
            };
            return t ? a[n][0] : a[n][1];
          }
          function n(e) {
            if (((e = parseInt(e, 10)), isNaN(e))) return !1;
            if (e < 0) return !0;
            if (e < 10) return 4 <= e && e <= 7;
            if (e < 100) {
              var t = e % 10;
              return n(0 === t ? e / 10 : t);
            }
            if (e < 1e4) {
              for (; e >= 10; ) e /= 10;
              return n(e);
            }
            return n((e /= 1e3));
          }
          e.defineLocale("lb", {
            months:
              "Januar_Februar_Mäerz_Abrëll_Mee_Juni_Juli_August_September_Oktober_November_Dezember".split(
                "_",
              ),
            monthsShort:
              "Jan._Febr._Mrz._Abr._Mee_Jun._Jul._Aug._Sept._Okt._Nov._Dez.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "Sonndeg_Méindeg_Dënschdeg_Mëttwoch_Donneschdeg_Freideg_Samschdeg".split(
                "_",
              ),
            weekdaysShort: "So._Mé._Dë._Më._Do._Fr._Sa.".split("_"),
            weekdaysMin: "So_Mé_Dë_Më_Do_Fr_Sa".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm [Auer]",
              LTS: "H:mm:ss [Auer]",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY H:mm [Auer]",
              LLLL: "dddd, D. MMMM YYYY H:mm [Auer]",
            },
            calendar: {
              sameDay: "[Haut um] LT",
              sameElse: "L",
              nextDay: "[Muer um] LT",
              nextWeek: "dddd [um] LT",
              lastDay: "[Gëschter um] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 2:
                  case 4:
                    return "[Leschten] dddd [um] LT";
                  default:
                    return "[Leschte] dddd [um] LT";
                }
              },
            },
            relativeTime: {
              future: function (e) {
                return n(e.substr(0, e.indexOf(" "))) ? "a " + e : "an " + e;
              },
              past: function (e) {
                return n(e.substr(0, e.indexOf(" ")))
                  ? "viru " + e
                  : "virun " + e;
              },
              s: "e puer Sekonnen",
              ss: "%d Sekonnen",
              m: t,
              mm: "%d Minutten",
              h: t,
              hh: "%d Stonnen",
              d: t,
              dd: "%d Deeg",
              M: t,
              MM: "%d Méint",
              y: t,
              yy: "%d Joer",
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      5466: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("lo", {
            months:
              "ມັງກອນ_ກຸມພາ_ມີນາ_ເມສາ_ພຶດສະພາ_ມິຖຸນາ_ກໍລະກົດ_ສິງຫາ_ກັນຍາ_ຕຸລາ_ພະຈິກ_ທັນວາ".split(
                "_",
              ),
            monthsShort:
              "ມັງກອນ_ກຸມພາ_ມີນາ_ເມສາ_ພຶດສະພາ_ມິຖຸນາ_ກໍລະກົດ_ສິງຫາ_ກັນຍາ_ຕຸລາ_ພະຈິກ_ທັນວາ".split(
                "_",
              ),
            weekdays: "ອາທິດ_ຈັນ_ອັງຄານ_ພຸດ_ພະຫັດ_ສຸກ_ເສົາ".split("_"),
            weekdaysShort: "ທິດ_ຈັນ_ອັງຄານ_ພຸດ_ພະຫັດ_ສຸກ_ເສົາ".split("_"),
            weekdaysMin: "ທ_ຈ_ອຄ_ພ_ພຫ_ສກ_ສ".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "ວັນdddd D MMMM YYYY HH:mm",
            },
            meridiemParse: /ຕອນເຊົ້າ|ຕອນແລງ/,
            isPM: function (e) {
              return "ຕອນແລງ" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "ຕອນເຊົ້າ" : "ຕອນແລງ";
            },
            calendar: {
              sameDay: "[ມື້ນີ້ເວລາ] LT",
              nextDay: "[ມື້ອື່ນເວລາ] LT",
              nextWeek: "[ວັນ]dddd[ໜ້າເວລາ] LT",
              lastDay: "[ມື້ວານນີ້ເວລາ] LT",
              lastWeek: "[ວັນ]dddd[ແລ້ວນີ້ເວລາ] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "ອີກ %s",
              past: "%sຜ່ານມາ",
              s: "ບໍ່ເທົ່າໃດວິນາທີ",
              ss: "%d ວິນາທີ",
              m: "1 ນາທີ",
              mm: "%d ນາທີ",
              h: "1 ຊົ່ວໂມງ",
              hh: "%d ຊົ່ວໂມງ",
              d: "1 ມື້",
              dd: "%d ມື້",
              M: "1 ເດືອນ",
              MM: "%d ເດືອນ",
              y: "1 ປີ",
              yy: "%d ປີ",
            },
            dayOfMonthOrdinalParse: /(ທີ່)\d{1,2}/,
            ordinal: function (e) {
              return "ທີ່" + e;
            },
          });
        })(n(381));
      },
      7010: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            ss: "sekundė_sekundžių_sekundes",
            m: "minutė_minutės_minutę",
            mm: "minutės_minučių_minutes",
            h: "valanda_valandos_valandą",
            hh: "valandos_valandų_valandas",
            d: "diena_dienos_dieną",
            dd: "dienos_dienų_dienas",
            M: "mėnuo_mėnesio_mėnesį",
            MM: "mėnesiai_mėnesių_mėnesius",
            y: "metai_metų_metus",
            yy: "metai_metų_metus",
          };
          function n(e, t, n, r) {
            return t ? a(n)[0] : r ? a(n)[1] : a(n)[2];
          }
          function r(e) {
            return e % 10 == 0 || (e > 10 && e < 20);
          }
          function a(e) {
            return t[e].split("_");
          }
          function s(e, t, s, i) {
            var o = e + " ";
            return 1 === e
              ? o + n(0, t, s[0], i)
              : t
                ? o + (r(e) ? a(s)[1] : a(s)[0])
                : i
                  ? o + a(s)[1]
                  : o + (r(e) ? a(s)[1] : a(s)[2]);
          }
          e.defineLocale("lt", {
            months: {
              format:
                "sausio_vasario_kovo_balandžio_gegužės_birželio_liepos_rugpjūčio_rugsėjo_spalio_lapkričio_gruodžio".split(
                  "_",
                ),
              standalone:
                "sausis_vasaris_kovas_balandis_gegužė_birželis_liepa_rugpjūtis_rugsėjis_spalis_lapkritis_gruodis".split(
                  "_",
                ),
              isFormat:
                /D[oD]?(\[[^\[\]]*\]|\s)+MMMM?|MMMM?(\[[^\[\]]*\]|\s)+D[oD]?/,
            },
            monthsShort:
              "sau_vas_kov_bal_geg_bir_lie_rgp_rgs_spa_lap_grd".split("_"),
            weekdays: {
              format:
                "sekmadienį_pirmadienį_antradienį_trečiadienį_ketvirtadienį_penktadienį_šeštadienį".split(
                  "_",
                ),
              standalone:
                "sekmadienis_pirmadienis_antradienis_trečiadienis_ketvirtadienis_penktadienis_šeštadienis".split(
                  "_",
                ),
              isFormat: /dddd HH:mm/,
            },
            weekdaysShort: "Sek_Pir_Ant_Tre_Ket_Pen_Šeš".split("_"),
            weekdaysMin: "S_P_A_T_K_Pn_Š".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY-MM-DD",
              LL: "YYYY [m.] MMMM D [d.]",
              LLL: "YYYY [m.] MMMM D [d.], HH:mm [val.]",
              LLLL: "YYYY [m.] MMMM D [d.], dddd, HH:mm [val.]",
              l: "YYYY-MM-DD",
              ll: "YYYY [m.] MMMM D [d.]",
              lll: "YYYY [m.] MMMM D [d.], HH:mm [val.]",
              llll: "YYYY [m.] MMMM D [d.], ddd, HH:mm [val.]",
            },
            calendar: {
              sameDay: "[Šiandien] LT",
              nextDay: "[Rytoj] LT",
              nextWeek: "dddd LT",
              lastDay: "[Vakar] LT",
              lastWeek: "[Praėjusį] dddd LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "po %s",
              past: "prieš %s",
              s: function (e, t, n, r) {
                return t
                  ? "kelios sekundės"
                  : r
                    ? "kelių sekundžių"
                    : "kelias sekundes";
              },
              ss: s,
              m: n,
              mm: s,
              h: n,
              hh: s,
              d: n,
              dd: s,
              M: n,
              MM: s,
              y: n,
              yy: s,
            },
            dayOfMonthOrdinalParse: /\d{1,2}-oji/,
            ordinal: function (e) {
              return e + "-oji";
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      7595: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            ss: "sekundes_sekundēm_sekunde_sekundes".split("_"),
            m: "minūtes_minūtēm_minūte_minūtes".split("_"),
            mm: "minūtes_minūtēm_minūte_minūtes".split("_"),
            h: "stundas_stundām_stunda_stundas".split("_"),
            hh: "stundas_stundām_stunda_stundas".split("_"),
            d: "dienas_dienām_diena_dienas".split("_"),
            dd: "dienas_dienām_diena_dienas".split("_"),
            M: "mēneša_mēnešiem_mēnesis_mēneši".split("_"),
            MM: "mēneša_mēnešiem_mēnesis_mēneši".split("_"),
            y: "gada_gadiem_gads_gadi".split("_"),
            yy: "gada_gadiem_gads_gadi".split("_"),
          };
          function n(e, t, n) {
            return n
              ? t % 10 == 1 && t % 100 != 11
                ? e[2]
                : e[3]
              : t % 10 == 1 && t % 100 != 11
                ? e[0]
                : e[1];
          }
          function r(e, r, a) {
            return e + " " + n(t[a], e, r);
          }
          function a(e, r, a) {
            return n(t[a], e, r);
          }
          e.defineLocale("lv", {
            months:
              "janvāris_februāris_marts_aprīlis_maijs_jūnijs_jūlijs_augusts_septembris_oktobris_novembris_decembris".split(
                "_",
              ),
            monthsShort:
              "jan_feb_mar_apr_mai_jūn_jūl_aug_sep_okt_nov_dec".split("_"),
            weekdays:
              "svētdiena_pirmdiena_otrdiena_trešdiena_ceturtdiena_piektdiena_sestdiena".split(
                "_",
              ),
            weekdaysShort: "Sv_P_O_T_C_Pk_S".split("_"),
            weekdaysMin: "Sv_P_O_T_C_Pk_S".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY.",
              LL: "YYYY. [gada] D. MMMM",
              LLL: "YYYY. [gada] D. MMMM, HH:mm",
              LLLL: "YYYY. [gada] D. MMMM, dddd, HH:mm",
            },
            calendar: {
              sameDay: "[Šodien pulksten] LT",
              nextDay: "[Rīt pulksten] LT",
              nextWeek: "dddd [pulksten] LT",
              lastDay: "[Vakar pulksten] LT",
              lastWeek: "[Pagājušā] dddd [pulksten] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "pēc %s",
              past: "pirms %s",
              s: function (e, t) {
                return t ? "dažas sekundes" : "dažām sekundēm";
              },
              ss: r,
              m: a,
              mm: r,
              h: a,
              hh: r,
              d: a,
              dd: r,
              M: a,
              MM: r,
              y: a,
              yy: r,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      9861: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            words: {
              ss: ["sekund", "sekunda", "sekundi"],
              m: ["jedan minut", "jednog minuta"],
              mm: ["minut", "minuta", "minuta"],
              h: ["jedan sat", "jednog sata"],
              hh: ["sat", "sata", "sati"],
              dd: ["dan", "dana", "dana"],
              MM: ["mjesec", "mjeseca", "mjeseci"],
              yy: ["godina", "godine", "godina"],
            },
            correctGrammaticalCase: function (e, t) {
              return 1 === e ? t[0] : e >= 2 && e <= 4 ? t[1] : t[2];
            },
            translate: function (e, n, r) {
              var a = t.words[r];
              return 1 === r.length
                ? n
                  ? a[0]
                  : a[1]
                : e + " " + t.correctGrammaticalCase(e, a);
            },
          };
          e.defineLocale("me", {
            months:
              "januar_februar_mart_april_maj_jun_jul_avgust_septembar_oktobar_novembar_decembar".split(
                "_",
              ),
            monthsShort:
              "jan._feb._mar._apr._maj_jun_jul_avg._sep._okt._nov._dec.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "nedjelja_ponedjeljak_utorak_srijeda_četvrtak_petak_subota".split(
                "_",
              ),
            weekdaysShort: "ned._pon._uto._sri._čet._pet._sub.".split("_"),
            weekdaysMin: "ne_po_ut_sr_če_pe_su".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY H:mm",
              LLLL: "dddd, D. MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[danas u] LT",
              nextDay: "[sjutra u] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[u] [nedjelju] [u] LT";
                  case 3:
                    return "[u] [srijedu] [u] LT";
                  case 6:
                    return "[u] [subotu] [u] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[u] dddd [u] LT";
                }
              },
              lastDay: "[juče u] LT",
              lastWeek: function () {
                return [
                  "[prošle] [nedjelje] [u] LT",
                  "[prošlog] [ponedjeljka] [u] LT",
                  "[prošlog] [utorka] [u] LT",
                  "[prošle] [srijede] [u] LT",
                  "[prošlog] [četvrtka] [u] LT",
                  "[prošlog] [petka] [u] LT",
                  "[prošle] [subote] [u] LT",
                ][this.day()];
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "za %s",
              past: "prije %s",
              s: "nekoliko sekundi",
              ss: t.translate,
              m: t.translate,
              mm: t.translate,
              h: t.translate,
              hh: t.translate,
              d: "dan",
              dd: t.translate,
              M: "mjesec",
              MM: t.translate,
              y: "godinu",
              yy: t.translate,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      5493: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("mi", {
            months:
              "Kohi-tāte_Hui-tanguru_Poutū-te-rangi_Paenga-whāwhā_Haratua_Pipiri_Hōngoingoi_Here-turi-kōkā_Mahuru_Whiringa-ā-nuku_Whiringa-ā-rangi_Hakihea".split(
                "_",
              ),
            monthsShort:
              "Kohi_Hui_Pou_Pae_Hara_Pipi_Hōngoi_Here_Mahu_Whi-nu_Whi-ra_Haki".split(
                "_",
              ),
            monthsRegex: /(?:['a-z\u0101\u014D\u016B]+\-?){1,3}/i,
            monthsStrictRegex: /(?:['a-z\u0101\u014D\u016B]+\-?){1,3}/i,
            monthsShortRegex: /(?:['a-z\u0101\u014D\u016B]+\-?){1,3}/i,
            monthsShortStrictRegex: /(?:['a-z\u0101\u014D\u016B]+\-?){1,2}/i,
            weekdays: "Rātapu_Mane_Tūrei_Wenerei_Tāite_Paraire_Hātarei".split(
              "_",
            ),
            weekdaysShort: "Ta_Ma_Tū_We_Tāi_Pa_Hā".split("_"),
            weekdaysMin: "Ta_Ma_Tū_We_Tāi_Pa_Hā".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY [i] HH:mm",
              LLLL: "dddd, D MMMM YYYY [i] HH:mm",
            },
            calendar: {
              sameDay: "[i teie mahana, i] LT",
              nextDay: "[apopo i] LT",
              nextWeek: "dddd [i] LT",
              lastDay: "[inanahi i] LT",
              lastWeek: "dddd [whakamutunga i] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "i roto i %s",
              past: "%s i mua",
              s: "te hēkona ruarua",
              ss: "%d hēkona",
              m: "he meneti",
              mm: "%d meneti",
              h: "te haora",
              hh: "%d haora",
              d: "he ra",
              dd: "%d ra",
              M: "he marama",
              MM: "%d marama",
              y: "he tau",
              yy: "%d tau",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      5966: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("mk", {
            months:
              "јануари_февруари_март_април_мај_јуни_јули_август_септември_октомври_ноември_декември".split(
                "_",
              ),
            monthsShort:
              "јан_фев_мар_апр_мај_јун_јул_авг_сеп_окт_ное_дек".split("_"),
            weekdays:
              "недела_понеделник_вторник_среда_четврток_петок_сабота".split(
                "_",
              ),
            weekdaysShort: "нед_пон_вто_сре_чет_пет_саб".split("_"),
            weekdaysMin: "нe_пo_вт_ср_че_пе_сa".split("_"),
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "D.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY H:mm",
              LLLL: "dddd, D MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[Денес во] LT",
              nextDay: "[Утре во] LT",
              nextWeek: "[Во] dddd [во] LT",
              lastDay: "[Вчера во] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                  case 3:
                  case 6:
                    return "[Изминатата] dddd [во] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[Изминатиот] dddd [во] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "за %s",
              past: "пред %s",
              s: "неколку секунди",
              ss: "%d секунди",
              m: "една минута",
              mm: "%d минути",
              h: "еден час",
              hh: "%d часа",
              d: "еден ден",
              dd: "%d дена",
              M: "еден месец",
              MM: "%d месеци",
              y: "една година",
              yy: "%d години",
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(ев|ен|ти|ви|ри|ми)/,
            ordinal: function (e) {
              var t = e % 10,
                n = e % 100;
              return 0 === e
                ? e + "-ев"
                : 0 === n
                  ? e + "-ен"
                  : n > 10 && n < 20
                    ? e + "-ти"
                    : 1 === t
                      ? e + "-ви"
                      : 2 === t
                        ? e + "-ри"
                        : 7 === t || 8 === t
                          ? e + "-ми"
                          : e + "-ти";
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      7341: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ml", {
            months:
              "ജനുവരി_ഫെബ്രുവരി_മാർച്ച്_ഏപ്രിൽ_മേയ്_ജൂൺ_ജൂലൈ_ഓഗസ്റ്റ്_സെപ്റ്റംബർ_ഒക്ടോബർ_നവംബർ_ഡിസംബർ".split(
                "_",
              ),
            monthsShort:
              "ജനു._ഫെബ്രു._മാർ._ഏപ്രി._മേയ്_ജൂൺ_ജൂലൈ._ഓഗ._സെപ്റ്റ._ഒക്ടോ._നവം._ഡിസം.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "ഞായറാഴ്ച_തിങ്കളാഴ്ച_ചൊവ്വാഴ്ച_ബുധനാഴ്ച_വ്യാഴാഴ്ച_വെള്ളിയാഴ്ച_ശനിയാഴ്ച".split(
                "_",
              ),
            weekdaysShort: "ഞായർ_തിങ്കൾ_ചൊവ്വ_ബുധൻ_വ്യാഴം_വെള്ളി_ശനി".split(
              "_",
            ),
            weekdaysMin: "ഞാ_തി_ചൊ_ബു_വ്യാ_വെ_ശ".split("_"),
            longDateFormat: {
              LT: "A h:mm -നു",
              LTS: "A h:mm:ss -നു",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm -നു",
              LLLL: "dddd, D MMMM YYYY, A h:mm -നു",
            },
            calendar: {
              sameDay: "[ഇന്ന്] LT",
              nextDay: "[നാളെ] LT",
              nextWeek: "dddd, LT",
              lastDay: "[ഇന്നലെ] LT",
              lastWeek: "[കഴിഞ്ഞ] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s കഴിഞ്ഞ്",
              past: "%s മുൻപ്",
              s: "അൽപ നിമിഷങ്ങൾ",
              ss: "%d സെക്കൻഡ്",
              m: "ഒരു മിനിറ്റ്",
              mm: "%d മിനിറ്റ്",
              h: "ഒരു മണിക്കൂർ",
              hh: "%d മണിക്കൂർ",
              d: "ഒരു ദിവസം",
              dd: "%d ദിവസം",
              M: "ഒരു മാസം",
              MM: "%d മാസം",
              y: "ഒരു വർഷം",
              yy: "%d വർഷം",
            },
            meridiemParse: /രാത്രി|രാവിലെ|ഉച്ച കഴിഞ്ഞ്|വൈകുന്നേരം|രാത്രി/i,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                ("രാത്രി" === t && e >= 4) ||
                "ഉച്ച കഴിഞ്ഞ്" === t ||
                "വൈകുന്നേരം" === t
                  ? e + 12
                  : e
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "രാത്രി"
                : e < 12
                  ? "രാവിലെ"
                  : e < 17
                    ? "ഉച്ച കഴിഞ്ഞ്"
                    : e < 20
                      ? "വൈകുന്നേരം"
                      : "രാത്രി";
            },
          });
        })(n(381));
      },
      5115: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            switch (n) {
              case "s":
                return t ? "хэдхэн секунд" : "хэдхэн секундын";
              case "ss":
                return e + (t ? " секунд" : " секундын");
              case "m":
              case "mm":
                return e + (t ? " минут" : " минутын");
              case "h":
              case "hh":
                return e + (t ? " цаг" : " цагийн");
              case "d":
              case "dd":
                return e + (t ? " өдөр" : " өдрийн");
              case "M":
              case "MM":
                return e + (t ? " сар" : " сарын");
              case "y":
              case "yy":
                return e + (t ? " жил" : " жилийн");
              default:
                return e;
            }
          }
          e.defineLocale("mn", {
            months:
              "Нэгдүгээр сар_Хоёрдугаар сар_Гуравдугаар сар_Дөрөвдүгээр сар_Тавдугаар сар_Зургадугаар сар_Долдугаар сар_Наймдугаар сар_Есдүгээр сар_Аравдугаар сар_Арван нэгдүгээр сар_Арван хоёрдугаар сар".split(
                "_",
              ),
            monthsShort:
              "1 сар_2 сар_3 сар_4 сар_5 сар_6 сар_7 сар_8 сар_9 сар_10 сар_11 сар_12 сар".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays: "Ням_Даваа_Мягмар_Лхагва_Пүрэв_Баасан_Бямба".split("_"),
            weekdaysShort: "Ням_Дав_Мяг_Лха_Пүр_Баа_Бям".split("_"),
            weekdaysMin: "Ня_Да_Мя_Лх_Пү_Ба_Бя".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY-MM-DD",
              LL: "YYYY оны MMMMын D",
              LLL: "YYYY оны MMMMын D HH:mm",
              LLLL: "dddd, YYYY оны MMMMын D HH:mm",
            },
            meridiemParse: /ҮӨ|ҮХ/i,
            isPM: function (e) {
              return "ҮХ" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "ҮӨ" : "ҮХ";
            },
            calendar: {
              sameDay: "[Өнөөдөр] LT",
              nextDay: "[Маргааш] LT",
              nextWeek: "[Ирэх] dddd LT",
              lastDay: "[Өчигдөр] LT",
              lastWeek: "[Өнгөрсөн] dddd LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s дараа",
              past: "%s өмнө",
              s: t,
              ss: t,
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: t,
              dd: t,
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2} өдөр/,
            ordinal: function (e, t) {
              switch (t) {
                case "d":
                case "D":
                case "DDD":
                  return e + " өдөр";
                default:
                  return e;
              }
            },
          });
        })(n(381));
      },
      370: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "१",
              2: "२",
              3: "३",
              4: "४",
              5: "५",
              6: "६",
              7: "७",
              8: "८",
              9: "९",
              0: "०",
            },
            n = {
              "१": "1",
              "२": "2",
              "३": "3",
              "४": "4",
              "५": "5",
              "६": "6",
              "७": "7",
              "८": "8",
              "९": "9",
              "०": "0",
            };
          function r(e, t, n, r) {
            var a = "";
            if (t)
              switch (n) {
                case "s":
                  a = "काही सेकंद";
                  break;
                case "ss":
                  a = "%d सेकंद";
                  break;
                case "m":
                  a = "एक मिनिट";
                  break;
                case "mm":
                  a = "%d मिनिटे";
                  break;
                case "h":
                  a = "एक तास";
                  break;
                case "hh":
                  a = "%d तास";
                  break;
                case "d":
                  a = "एक दिवस";
                  break;
                case "dd":
                  a = "%d दिवस";
                  break;
                case "M":
                  a = "एक महिना";
                  break;
                case "MM":
                  a = "%d महिने";
                  break;
                case "y":
                  a = "एक वर्ष";
                  break;
                case "yy":
                  a = "%d वर्षे";
              }
            else
              switch (n) {
                case "s":
                  a = "काही सेकंदां";
                  break;
                case "ss":
                  a = "%d सेकंदां";
                  break;
                case "m":
                  a = "एका मिनिटा";
                  break;
                case "mm":
                  a = "%d मिनिटां";
                  break;
                case "h":
                  a = "एका तासा";
                  break;
                case "hh":
                  a = "%d तासां";
                  break;
                case "d":
                  a = "एका दिवसा";
                  break;
                case "dd":
                  a = "%d दिवसां";
                  break;
                case "M":
                  a = "एका महिन्या";
                  break;
                case "MM":
                  a = "%d महिन्यां";
                  break;
                case "y":
                  a = "एका वर्षा";
                  break;
                case "yy":
                  a = "%d वर्षां";
              }
            return a.replace(/%d/i, e);
          }
          e.defineLocale("mr", {
            months:
              "जानेवारी_फेब्रुवारी_मार्च_एप्रिल_मे_जून_जुलै_ऑगस्ट_सप्टेंबर_ऑक्टोबर_नोव्हेंबर_डिसेंबर".split(
                "_",
              ),
            monthsShort:
              "जाने._फेब्रु._मार्च._एप्रि._मे._जून._जुलै._ऑग._सप्टें._ऑक्टो._नोव्हें._डिसें.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "रविवार_सोमवार_मंगळवार_बुधवार_गुरूवार_शुक्रवार_शनिवार".split("_"),
            weekdaysShort: "रवि_सोम_मंगळ_बुध_गुरू_शुक्र_शनि".split("_"),
            weekdaysMin: "र_सो_मं_बु_गु_शु_श".split("_"),
            longDateFormat: {
              LT: "A h:mm वाजता",
              LTS: "A h:mm:ss वाजता",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm वाजता",
              LLLL: "dddd, D MMMM YYYY, A h:mm वाजता",
            },
            calendar: {
              sameDay: "[आज] LT",
              nextDay: "[उद्या] LT",
              nextWeek: "dddd, LT",
              lastDay: "[काल] LT",
              lastWeek: "[मागील] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%sमध्ये",
              past: "%sपूर्वी",
              s: r,
              ss: r,
              m: r,
              mm: r,
              h: r,
              hh: r,
              d: r,
              dd: r,
              M: r,
              MM: r,
              y: r,
              yy: r,
            },
            preparse: function (e) {
              return e.replace(/[१२३४५६७८९०]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /पहाटे|सकाळी|दुपारी|सायंकाळी|रात्री/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "पहाटे" === t || "सकाळी" === t
                  ? e
                  : "दुपारी" === t || "सायंकाळी" === t || "रात्री" === t
                    ? e >= 12
                      ? e
                      : e + 12
                    : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e >= 0 && e < 6
                ? "पहाटे"
                : e < 12
                  ? "सकाळी"
                  : e < 17
                    ? "दुपारी"
                    : e < 20
                      ? "सायंकाळी"
                      : "रात्री";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      1237: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ms-my", {
            months:
              "Januari_Februari_Mac_April_Mei_Jun_Julai_Ogos_September_Oktober_November_Disember".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mac_Apr_Mei_Jun_Jul_Ogs_Sep_Okt_Nov_Dis".split("_"),
            weekdays: "Ahad_Isnin_Selasa_Rabu_Khamis_Jumaat_Sabtu".split("_"),
            weekdaysShort: "Ahd_Isn_Sel_Rab_Kha_Jum_Sab".split("_"),
            weekdaysMin: "Ah_Is_Sl_Rb_Km_Jm_Sb".split("_"),
            longDateFormat: {
              LT: "HH.mm",
              LTS: "HH.mm.ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY [pukul] HH.mm",
              LLLL: "dddd, D MMMM YYYY [pukul] HH.mm",
            },
            meridiemParse: /pagi|tengahari|petang|malam/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "pagi" === t
                  ? e
                  : "tengahari" === t
                    ? e >= 11
                      ? e
                      : e + 12
                    : "petang" === t || "malam" === t
                      ? e + 12
                      : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 11
                ? "pagi"
                : e < 15
                  ? "tengahari"
                  : e < 19
                    ? "petang"
                    : "malam";
            },
            calendar: {
              sameDay: "[Hari ini pukul] LT",
              nextDay: "[Esok pukul] LT",
              nextWeek: "dddd [pukul] LT",
              lastDay: "[Kelmarin pukul] LT",
              lastWeek: "dddd [lepas pukul] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "dalam %s",
              past: "%s yang lepas",
              s: "beberapa saat",
              ss: "%d saat",
              m: "seminit",
              mm: "%d minit",
              h: "sejam",
              hh: "%d jam",
              d: "sehari",
              dd: "%d hari",
              M: "sebulan",
              MM: "%d bulan",
              y: "setahun",
              yy: "%d tahun",
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      9847: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ms", {
            months:
              "Januari_Februari_Mac_April_Mei_Jun_Julai_Ogos_September_Oktober_November_Disember".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mac_Apr_Mei_Jun_Jul_Ogs_Sep_Okt_Nov_Dis".split("_"),
            weekdays: "Ahad_Isnin_Selasa_Rabu_Khamis_Jumaat_Sabtu".split("_"),
            weekdaysShort: "Ahd_Isn_Sel_Rab_Kha_Jum_Sab".split("_"),
            weekdaysMin: "Ah_Is_Sl_Rb_Km_Jm_Sb".split("_"),
            longDateFormat: {
              LT: "HH.mm",
              LTS: "HH.mm.ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY [pukul] HH.mm",
              LLLL: "dddd, D MMMM YYYY [pukul] HH.mm",
            },
            meridiemParse: /pagi|tengahari|petang|malam/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "pagi" === t
                  ? e
                  : "tengahari" === t
                    ? e >= 11
                      ? e
                      : e + 12
                    : "petang" === t || "malam" === t
                      ? e + 12
                      : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 11
                ? "pagi"
                : e < 15
                  ? "tengahari"
                  : e < 19
                    ? "petang"
                    : "malam";
            },
            calendar: {
              sameDay: "[Hari ini pukul] LT",
              nextDay: "[Esok pukul] LT",
              nextWeek: "dddd [pukul] LT",
              lastDay: "[Kelmarin pukul] LT",
              lastWeek: "dddd [lepas pukul] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "dalam %s",
              past: "%s yang lepas",
              s: "beberapa saat",
              ss: "%d saat",
              m: "seminit",
              mm: "%d minit",
              h: "sejam",
              hh: "%d jam",
              d: "sehari",
              dd: "%d hari",
              M: "sebulan",
              MM: "%d bulan",
              y: "setahun",
              yy: "%d tahun",
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      2126: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("mt", {
            months:
              "Jannar_Frar_Marzu_April_Mejju_Ġunju_Lulju_Awwissu_Settembru_Ottubru_Novembru_Diċembru".split(
                "_",
              ),
            monthsShort:
              "Jan_Fra_Mar_Apr_Mej_Ġun_Lul_Aww_Set_Ott_Nov_Diċ".split("_"),
            weekdays:
              "Il-Ħadd_It-Tnejn_It-Tlieta_L-Erbgħa_Il-Ħamis_Il-Ġimgħa_Is-Sibt".split(
                "_",
              ),
            weekdaysShort: "Ħad_Tne_Tli_Erb_Ħam_Ġim_Sib".split("_"),
            weekdaysMin: "Ħa_Tn_Tl_Er_Ħa_Ġi_Si".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Illum fil-]LT",
              nextDay: "[Għada fil-]LT",
              nextWeek: "dddd [fil-]LT",
              lastDay: "[Il-bieraħ fil-]LT",
              lastWeek: "dddd [li għadda] [fil-]LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "f’ %s",
              past: "%s ilu",
              s: "ftit sekondi",
              ss: "%d sekondi",
              m: "minuta",
              mm: "%d minuti",
              h: "siegħa",
              hh: "%d siegħat",
              d: "ġurnata",
              dd: "%d ġranet",
              M: "xahar",
              MM: "%d xhur",
              y: "sena",
              yy: "%d sni",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      6165: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "၁",
              2: "၂",
              3: "၃",
              4: "၄",
              5: "၅",
              6: "၆",
              7: "၇",
              8: "၈",
              9: "၉",
              0: "၀",
            },
            n = {
              "၁": "1",
              "၂": "2",
              "၃": "3",
              "၄": "4",
              "၅": "5",
              "၆": "6",
              "၇": "7",
              "၈": "8",
              "၉": "9",
              "၀": "0",
            };
          e.defineLocale("my", {
            months:
              "ဇန်နဝါရီ_ဖေဖော်ဝါရီ_မတ်_ဧပြီ_မေ_ဇွန်_ဇူလိုင်_သြဂုတ်_စက်တင်ဘာ_အောက်တိုဘာ_နိုဝင်ဘာ_ဒီဇင်ဘာ".split(
                "_",
              ),
            monthsShort:
              "ဇန်_ဖေ_မတ်_ပြီ_မေ_ဇွန်_လိုင်_သြ_စက်_အောက်_နို_ဒီ".split("_"),
            weekdays:
              "တနင်္ဂနွေ_တနင်္လာ_အင်္ဂါ_ဗုဒ္ဓဟူး_ကြာသပတေး_သောကြာ_စနေ".split(
                "_",
              ),
            weekdaysShort: "နွေ_လာ_ဂါ_ဟူး_ကြာ_သော_နေ".split("_"),
            weekdaysMin: "နွေ_လာ_ဂါ_ဟူး_ကြာ_သော_နေ".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[ယနေ.] LT [မှာ]",
              nextDay: "[မနက်ဖြန်] LT [မှာ]",
              nextWeek: "dddd LT [မှာ]",
              lastDay: "[မနေ.က] LT [မှာ]",
              lastWeek: "[ပြီးခဲ့သော] dddd LT [မှာ]",
              sameElse: "L",
            },
            relativeTime: {
              future: "လာမည့် %s မှာ",
              past: "လွန်ခဲ့သော %s က",
              s: "စက္ကန်.အနည်းငယ်",
              ss: "%d စက္ကန့်",
              m: "တစ်မိနစ်",
              mm: "%d မိနစ်",
              h: "တစ်နာရီ",
              hh: "%d နာရီ",
              d: "တစ်ရက်",
              dd: "%d ရက်",
              M: "တစ်လ",
              MM: "%d လ",
              y: "တစ်နှစ်",
              yy: "%d နှစ်",
            },
            preparse: function (e) {
              return e.replace(/[၁၂၃၄၅၆၇၈၉၀]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      4924: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("nb", {
            months:
              "januar_februar_mars_april_mai_juni_juli_august_september_oktober_november_desember".split(
                "_",
              ),
            monthsShort:
              "jan._feb._mars_apr._mai_juni_juli_aug._sep._okt._nov._des.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "søndag_mandag_tirsdag_onsdag_torsdag_fredag_lørdag".split("_"),
            weekdaysShort: "sø._ma._ti._on._to._fr._lø.".split("_"),
            weekdaysMin: "sø_ma_ti_on_to_fr_lø".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY [kl.] HH:mm",
              LLLL: "dddd D. MMMM YYYY [kl.] HH:mm",
            },
            calendar: {
              sameDay: "[i dag kl.] LT",
              nextDay: "[i morgen kl.] LT",
              nextWeek: "dddd [kl.] LT",
              lastDay: "[i går kl.] LT",
              lastWeek: "[forrige] dddd [kl.] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "om %s",
              past: "%s siden",
              s: "noen sekunder",
              ss: "%d sekunder",
              m: "ett minutt",
              mm: "%d minutter",
              h: "en time",
              hh: "%d timer",
              d: "en dag",
              dd: "%d dager",
              w: "en uke",
              ww: "%d uker",
              M: "en måned",
              MM: "%d måneder",
              y: "ett år",
              yy: "%d år",
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      6744: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "१",
              2: "२",
              3: "३",
              4: "४",
              5: "५",
              6: "६",
              7: "७",
              8: "८",
              9: "९",
              0: "०",
            },
            n = {
              "१": "1",
              "२": "2",
              "३": "3",
              "४": "4",
              "५": "5",
              "६": "6",
              "७": "7",
              "८": "8",
              "९": "9",
              "०": "0",
            };
          e.defineLocale("ne", {
            months:
              "जनवरी_फेब्रुवरी_मार्च_अप्रिल_मई_जुन_जुलाई_अगष्ट_सेप्टेम्बर_अक्टोबर_नोभेम्बर_डिसेम्बर".split(
                "_",
              ),
            monthsShort:
              "जन._फेब्रु._मार्च_अप्रि._मई_जुन_जुलाई._अग._सेप्ट._अक्टो._नोभे._डिसे.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "आइतबार_सोमबार_मङ्गलबार_बुधबार_बिहिबार_शुक्रबार_शनिबार".split(
                "_",
              ),
            weekdaysShort: "आइत._सोम._मङ्गल._बुध._बिहि._शुक्र._शनि.".split("_"),
            weekdaysMin: "आ._सो._मं._बु._बि._शु._श.".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "Aको h:mm बजे",
              LTS: "Aको h:mm:ss बजे",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, Aको h:mm बजे",
              LLLL: "dddd, D MMMM YYYY, Aको h:mm बजे",
            },
            preparse: function (e) {
              return e.replace(/[१२३४५६७८९०]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /राति|बिहान|दिउँसो|साँझ/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "राति" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "बिहान" === t
                    ? e
                    : "दिउँसो" === t
                      ? e >= 10
                        ? e
                        : e + 12
                      : "साँझ" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 3
                ? "राति"
                : e < 12
                  ? "बिहान"
                  : e < 16
                    ? "दिउँसो"
                    : e < 20
                      ? "साँझ"
                      : "राति";
            },
            calendar: {
              sameDay: "[आज] LT",
              nextDay: "[भोलि] LT",
              nextWeek: "[आउँदो] dddd[,] LT",
              lastDay: "[हिजो] LT",
              lastWeek: "[गएको] dddd[,] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%sमा",
              past: "%s अगाडि",
              s: "केही क्षण",
              ss: "%d सेकेण्ड",
              m: "एक मिनेट",
              mm: "%d मिनेट",
              h: "एक घण्टा",
              hh: "%d घण्टा",
              d: "एक दिन",
              dd: "%d दिन",
              M: "एक महिना",
              MM: "%d महिना",
              y: "एक बर्ष",
              yy: "%d बर्ष",
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      9814: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "jan._feb._mrt._apr._mei_jun._jul._aug._sep._okt._nov._dec.".split(
                "_",
              ),
            n = "jan_feb_mrt_apr_mei_jun_jul_aug_sep_okt_nov_dec".split("_"),
            r = [
              /^jan/i,
              /^feb/i,
              /^maart|mrt.?$/i,
              /^apr/i,
              /^mei$/i,
              /^jun[i.]?$/i,
              /^jul[i.]?$/i,
              /^aug/i,
              /^sep/i,
              /^okt/i,
              /^nov/i,
              /^dec/i,
            ],
            a =
              /^(januari|februari|maart|april|mei|ju[nl]i|augustus|september|oktober|november|december|jan\.?|feb\.?|mrt\.?|apr\.?|ju[nl]\.?|aug\.?|sep\.?|okt\.?|nov\.?|dec\.?)/i;
          e.defineLocale("nl-be", {
            months:
              "januari_februari_maart_april_mei_juni_juli_augustus_september_oktober_november_december".split(
                "_",
              ),
            monthsShort: function (e, r) {
              return e ? (/-MMM-/.test(r) ? n[e.month()] : t[e.month()]) : t;
            },
            monthsRegex: a,
            monthsShortRegex: a,
            monthsStrictRegex:
              /^(januari|februari|maart|april|mei|ju[nl]i|augustus|september|oktober|november|december)/i,
            monthsShortStrictRegex:
              /^(jan\.?|feb\.?|mrt\.?|apr\.?|mei|ju[nl]\.?|aug\.?|sep\.?|okt\.?|nov\.?|dec\.?)/i,
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            weekdays:
              "zondag_maandag_dinsdag_woensdag_donderdag_vrijdag_zaterdag".split(
                "_",
              ),
            weekdaysShort: "zo._ma._di._wo._do._vr._za.".split("_"),
            weekdaysMin: "zo_ma_di_wo_do_vr_za".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[vandaag om] LT",
              nextDay: "[morgen om] LT",
              nextWeek: "dddd [om] LT",
              lastDay: "[gisteren om] LT",
              lastWeek: "[afgelopen] dddd [om] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "over %s",
              past: "%s geleden",
              s: "een paar seconden",
              ss: "%d seconden",
              m: "één minuut",
              mm: "%d minuten",
              h: "één uur",
              hh: "%d uur",
              d: "één dag",
              dd: "%d dagen",
              M: "één maand",
              MM: "%d maanden",
              y: "één jaar",
              yy: "%d jaar",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(ste|de)/,
            ordinal: function (e) {
              return e + (1 === e || 8 === e || e >= 20 ? "ste" : "de");
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      3901: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "jan._feb._mrt._apr._mei_jun._jul._aug._sep._okt._nov._dec.".split(
                "_",
              ),
            n = "jan_feb_mrt_apr_mei_jun_jul_aug_sep_okt_nov_dec".split("_"),
            r = [
              /^jan/i,
              /^feb/i,
              /^maart|mrt.?$/i,
              /^apr/i,
              /^mei$/i,
              /^jun[i.]?$/i,
              /^jul[i.]?$/i,
              /^aug/i,
              /^sep/i,
              /^okt/i,
              /^nov/i,
              /^dec/i,
            ],
            a =
              /^(januari|februari|maart|april|mei|ju[nl]i|augustus|september|oktober|november|december|jan\.?|feb\.?|mrt\.?|apr\.?|ju[nl]\.?|aug\.?|sep\.?|okt\.?|nov\.?|dec\.?)/i;
          e.defineLocale("nl", {
            months:
              "januari_februari_maart_april_mei_juni_juli_augustus_september_oktober_november_december".split(
                "_",
              ),
            monthsShort: function (e, r) {
              return e ? (/-MMM-/.test(r) ? n[e.month()] : t[e.month()]) : t;
            },
            monthsRegex: a,
            monthsShortRegex: a,
            monthsStrictRegex:
              /^(januari|februari|maart|april|mei|ju[nl]i|augustus|september|oktober|november|december)/i,
            monthsShortStrictRegex:
              /^(jan\.?|feb\.?|mrt\.?|apr\.?|mei|ju[nl]\.?|aug\.?|sep\.?|okt\.?|nov\.?|dec\.?)/i,
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            weekdays:
              "zondag_maandag_dinsdag_woensdag_donderdag_vrijdag_zaterdag".split(
                "_",
              ),
            weekdaysShort: "zo._ma._di._wo._do._vr._za.".split("_"),
            weekdaysMin: "zo_ma_di_wo_do_vr_za".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD-MM-YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[vandaag om] LT",
              nextDay: "[morgen om] LT",
              nextWeek: "dddd [om] LT",
              lastDay: "[gisteren om] LT",
              lastWeek: "[afgelopen] dddd [om] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "over %s",
              past: "%s geleden",
              s: "een paar seconden",
              ss: "%d seconden",
              m: "één minuut",
              mm: "%d minuten",
              h: "één uur",
              hh: "%d uur",
              d: "één dag",
              dd: "%d dagen",
              w: "één week",
              ww: "%d weken",
              M: "één maand",
              MM: "%d maanden",
              y: "één jaar",
              yy: "%d jaar",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(ste|de)/,
            ordinal: function (e) {
              return e + (1 === e || 8 === e || e >= 20 ? "ste" : "de");
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      3877: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("nn", {
            months:
              "januar_februar_mars_april_mai_juni_juli_august_september_oktober_november_desember".split(
                "_",
              ),
            monthsShort:
              "jan._feb._mars_apr._mai_juni_juli_aug._sep._okt._nov._des.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "sundag_måndag_tysdag_onsdag_torsdag_fredag_laurdag".split("_"),
            weekdaysShort: "su._må._ty._on._to._fr._lau.".split("_"),
            weekdaysMin: "su_må_ty_on_to_fr_la".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY [kl.] H:mm",
              LLLL: "dddd D. MMMM YYYY [kl.] HH:mm",
            },
            calendar: {
              sameDay: "[I dag klokka] LT",
              nextDay: "[I morgon klokka] LT",
              nextWeek: "dddd [klokka] LT",
              lastDay: "[I går klokka] LT",
              lastWeek: "[Føregåande] dddd [klokka] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "om %s",
              past: "%s sidan",
              s: "nokre sekund",
              ss: "%d sekund",
              m: "eit minutt",
              mm: "%d minutt",
              h: "ein time",
              hh: "%d timar",
              d: "ein dag",
              dd: "%d dagar",
              w: "ei veke",
              ww: "%d veker",
              M: "ein månad",
              MM: "%d månader",
              y: "eit år",
              yy: "%d år",
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      2135: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("oc-lnc", {
            months: {
              standalone:
                "genièr_febrièr_març_abril_mai_junh_julhet_agost_setembre_octòbre_novembre_decembre".split(
                  "_",
                ),
              format:
                "de genièr_de febrièr_de març_d'abril_de mai_de junh_de julhet_d'agost_de setembre_d'octòbre_de novembre_de decembre".split(
                  "_",
                ),
              isFormat: /D[oD]?(\s)+MMMM/,
            },
            monthsShort:
              "gen._febr._març_abr._mai_junh_julh._ago._set._oct._nov._dec.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "dimenge_diluns_dimars_dimècres_dijòus_divendres_dissabte".split(
                "_",
              ),
            weekdaysShort: "dg._dl._dm._dc._dj._dv._ds.".split("_"),
            weekdaysMin: "dg_dl_dm_dc_dj_dv_ds".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM [de] YYYY",
              ll: "D MMM YYYY",
              LLL: "D MMMM [de] YYYY [a] H:mm",
              lll: "D MMM YYYY, H:mm",
              LLLL: "dddd D MMMM [de] YYYY [a] H:mm",
              llll: "ddd D MMM YYYY, H:mm",
            },
            calendar: {
              sameDay: "[uèi a] LT",
              nextDay: "[deman a] LT",
              nextWeek: "dddd [a] LT",
              lastDay: "[ièr a] LT",
              lastWeek: "dddd [passat a] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "d'aquí %s",
              past: "fa %s",
              s: "unas segondas",
              ss: "%d segondas",
              m: "una minuta",
              mm: "%d minutas",
              h: "una ora",
              hh: "%d oras",
              d: "un jorn",
              dd: "%d jorns",
              M: "un mes",
              MM: "%d meses",
              y: "un an",
              yy: "%d ans",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(r|n|t|è|a)/,
            ordinal: function (e, t) {
              var n =
                1 === e
                  ? "r"
                  : 2 === e
                    ? "n"
                    : 3 === e
                      ? "r"
                      : 4 === e
                        ? "t"
                        : "è";
              return (("w" !== t && "W" !== t) || (n = "a"), e + n);
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      5858: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "੧",
              2: "੨",
              3: "੩",
              4: "੪",
              5: "੫",
              6: "੬",
              7: "੭",
              8: "੮",
              9: "੯",
              0: "੦",
            },
            n = {
              "੧": "1",
              "੨": "2",
              "੩": "3",
              "੪": "4",
              "੫": "5",
              "੬": "6",
              "੭": "7",
              "੮": "8",
              "੯": "9",
              "੦": "0",
            };
          e.defineLocale("pa-in", {
            months:
              "ਜਨਵਰੀ_ਫ਼ਰਵਰੀ_ਮਾਰਚ_ਅਪ੍ਰੈਲ_ਮਈ_ਜੂਨ_ਜੁਲਾਈ_ਅਗਸਤ_ਸਤੰਬਰ_ਅਕਤੂਬਰ_ਨਵੰਬਰ_ਦਸੰਬਰ".split(
                "_",
              ),
            monthsShort:
              "ਜਨਵਰੀ_ਫ਼ਰਵਰੀ_ਮਾਰਚ_ਅਪ੍ਰੈਲ_ਮਈ_ਜੂਨ_ਜੁਲਾਈ_ਅਗਸਤ_ਸਤੰਬਰ_ਅਕਤੂਬਰ_ਨਵੰਬਰ_ਦਸੰਬਰ".split(
                "_",
              ),
            weekdays:
              "ਐਤਵਾਰ_ਸੋਮਵਾਰ_ਮੰਗਲਵਾਰ_ਬੁਧਵਾਰ_ਵੀਰਵਾਰ_ਸ਼ੁੱਕਰਵਾਰ_ਸ਼ਨੀਚਰਵਾਰ".split(
                "_",
              ),
            weekdaysShort: "ਐਤ_ਸੋਮ_ਮੰਗਲ_ਬੁਧ_ਵੀਰ_ਸ਼ੁਕਰ_ਸ਼ਨੀ".split("_"),
            weekdaysMin: "ਐਤ_ਸੋਮ_ਮੰਗਲ_ਬੁਧ_ਵੀਰ_ਸ਼ੁਕਰ_ਸ਼ਨੀ".split("_"),
            longDateFormat: {
              LT: "A h:mm ਵਜੇ",
              LTS: "A h:mm:ss ਵਜੇ",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm ਵਜੇ",
              LLLL: "dddd, D MMMM YYYY, A h:mm ਵਜੇ",
            },
            calendar: {
              sameDay: "[ਅਜ] LT",
              nextDay: "[ਕਲ] LT",
              nextWeek: "[ਅਗਲਾ] dddd, LT",
              lastDay: "[ਕਲ] LT",
              lastWeek: "[ਪਿਛਲੇ] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s ਵਿੱਚ",
              past: "%s ਪਿਛਲੇ",
              s: "ਕੁਝ ਸਕਿੰਟ",
              ss: "%d ਸਕਿੰਟ",
              m: "ਇਕ ਮਿੰਟ",
              mm: "%d ਮਿੰਟ",
              h: "ਇੱਕ ਘੰਟਾ",
              hh: "%d ਘੰਟੇ",
              d: "ਇੱਕ ਦਿਨ",
              dd: "%d ਦਿਨ",
              M: "ਇੱਕ ਮਹੀਨਾ",
              MM: "%d ਮਹੀਨੇ",
              y: "ਇੱਕ ਸਾਲ",
              yy: "%d ਸਾਲ",
            },
            preparse: function (e) {
              return e.replace(/[੧੨੩੪੫੬੭੮੯੦]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /ਰਾਤ|ਸਵੇਰ|ਦੁਪਹਿਰ|ਸ਼ਾਮ/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "ਰਾਤ" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "ਸਵੇਰ" === t
                    ? e
                    : "ਦੁਪਹਿਰ" === t
                      ? e >= 10
                        ? e
                        : e + 12
                      : "ਸ਼ਾਮ" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "ਰਾਤ"
                : e < 10
                  ? "ਸਵੇਰ"
                  : e < 17
                    ? "ਦੁਪਹਿਰ"
                    : e < 20
                      ? "ਸ਼ਾਮ"
                      : "ਰਾਤ";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      4495: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "styczeń_luty_marzec_kwiecień_maj_czerwiec_lipiec_sierpień_wrzesień_październik_listopad_grudzień".split(
                "_",
              ),
            n =
              "stycznia_lutego_marca_kwietnia_maja_czerwca_lipca_sierpnia_września_października_listopada_grudnia".split(
                "_",
              ),
            r = [
              /^sty/i,
              /^lut/i,
              /^mar/i,
              /^kwi/i,
              /^maj/i,
              /^cze/i,
              /^lip/i,
              /^sie/i,
              /^wrz/i,
              /^paź/i,
              /^lis/i,
              /^gru/i,
            ];
          function a(e) {
            return e % 10 < 5 && e % 10 > 1 && ~~(e / 10) % 10 != 1;
          }
          function s(e, t, n) {
            var r = e + " ";
            switch (n) {
              case "ss":
                return r + (a(e) ? "sekundy" : "sekund");
              case "m":
                return t ? "minuta" : "minutę";
              case "mm":
                return r + (a(e) ? "minuty" : "minut");
              case "h":
                return t ? "godzina" : "godzinę";
              case "hh":
                return r + (a(e) ? "godziny" : "godzin");
              case "ww":
                return r + (a(e) ? "tygodnie" : "tygodni");
              case "MM":
                return r + (a(e) ? "miesiące" : "miesięcy");
              case "yy":
                return r + (a(e) ? "lata" : "lat");
            }
          }
          e.defineLocale("pl", {
            months: function (e, r) {
              return e ? (/D MMMM/.test(r) ? n[e.month()] : t[e.month()]) : t;
            },
            monthsShort:
              "sty_lut_mar_kwi_maj_cze_lip_sie_wrz_paź_lis_gru".split("_"),
            monthsParse: r,
            longMonthsParse: r,
            shortMonthsParse: r,
            weekdays:
              "niedziela_poniedziałek_wtorek_środa_czwartek_piątek_sobota".split(
                "_",
              ),
            weekdaysShort: "ndz_pon_wt_śr_czw_pt_sob".split("_"),
            weekdaysMin: "Nd_Pn_Wt_Śr_Cz_Pt_So".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Dziś o] LT",
              nextDay: "[Jutro o] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[W niedzielę o] LT";
                  case 2:
                    return "[We wtorek o] LT";
                  case 3:
                    return "[W środę o] LT";
                  case 6:
                    return "[W sobotę o] LT";
                  default:
                    return "[W] dddd [o] LT";
                }
              },
              lastDay: "[Wczoraj o] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[W zeszłą niedzielę o] LT";
                  case 3:
                    return "[W zeszłą środę o] LT";
                  case 6:
                    return "[W zeszłą sobotę o] LT";
                  default:
                    return "[W zeszły] dddd [o] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "za %s",
              past: "%s temu",
              s: "kilka sekund",
              ss: s,
              m: s,
              mm: s,
              h: s,
              hh: s,
              d: "1 dzień",
              dd: "%d dni",
              w: "tydzień",
              ww: s,
              M: "miesiąc",
              MM: s,
              y: "rok",
              yy: s,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      7971: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("pt-br", {
            months:
              "janeiro_fevereiro_março_abril_maio_junho_julho_agosto_setembro_outubro_novembro_dezembro".split(
                "_",
              ),
            monthsShort:
              "jan_fev_mar_abr_mai_jun_jul_ago_set_out_nov_dez".split("_"),
            weekdays:
              "domingo_segunda-feira_terça-feira_quarta-feira_quinta-feira_sexta-feira_sábado".split(
                "_",
              ),
            weekdaysShort: "dom_seg_ter_qua_qui_sex_sáb".split("_"),
            weekdaysMin: "do_2ª_3ª_4ª_5ª_6ª_sá".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D [de] MMMM [de] YYYY",
              LLL: "D [de] MMMM [de] YYYY [às] HH:mm",
              LLLL: "dddd, D [de] MMMM [de] YYYY [às] HH:mm",
            },
            calendar: {
              sameDay: "[Hoje às] LT",
              nextDay: "[Amanhã às] LT",
              nextWeek: "dddd [às] LT",
              lastDay: "[Ontem às] LT",
              lastWeek: function () {
                return 0 === this.day() || 6 === this.day()
                  ? "[Último] dddd [às] LT"
                  : "[Última] dddd [às] LT";
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "em %s",
              past: "há %s",
              s: "poucos segundos",
              ss: "%d segundos",
              m: "um minuto",
              mm: "%d minutos",
              h: "uma hora",
              hh: "%d horas",
              d: "um dia",
              dd: "%d dias",
              M: "um mês",
              MM: "%d meses",
              y: "um ano",
              yy: "%d anos",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            invalidDate: "Data inválida",
          });
        })(n(381));
      },
      9520: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("pt", {
            months:
              "janeiro_fevereiro_março_abril_maio_junho_julho_agosto_setembro_outubro_novembro_dezembro".split(
                "_",
              ),
            monthsShort:
              "jan_fev_mar_abr_mai_jun_jul_ago_set_out_nov_dez".split("_"),
            weekdays:
              "Domingo_Segunda-feira_Terça-feira_Quarta-feira_Quinta-feira_Sexta-feira_Sábado".split(
                "_",
              ),
            weekdaysShort: "Dom_Seg_Ter_Qua_Qui_Sex_Sáb".split("_"),
            weekdaysMin: "Do_2ª_3ª_4ª_5ª_6ª_Sá".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D [de] MMMM [de] YYYY",
              LLL: "D [de] MMMM [de] YYYY HH:mm",
              LLLL: "dddd, D [de] MMMM [de] YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Hoje às] LT",
              nextDay: "[Amanhã às] LT",
              nextWeek: "dddd [às] LT",
              lastDay: "[Ontem às] LT",
              lastWeek: function () {
                return 0 === this.day() || 6 === this.day()
                  ? "[Último] dddd [às] LT"
                  : "[Última] dddd [às] LT";
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "em %s",
              past: "há %s",
              s: "segundos",
              ss: "%d segundos",
              m: "um minuto",
              mm: "%d minutos",
              h: "uma hora",
              hh: "%d horas",
              d: "um dia",
              dd: "%d dias",
              w: "uma semana",
              ww: "%d semanas",
              M: "um mês",
              MM: "%d meses",
              y: "um ano",
              yy: "%d anos",
            },
            dayOfMonthOrdinalParse: /\d{1,2}º/,
            ordinal: "%dº",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      6459: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n) {
            var r = " ";
            return (
              (e % 100 >= 20 || (e >= 100 && e % 100 == 0)) && (r = " de "),
              e +
                r +
                {
                  ss: "secunde",
                  mm: "minute",
                  hh: "ore",
                  dd: "zile",
                  ww: "săptămâni",
                  MM: "luni",
                  yy: "ani",
                }[n]
            );
          }
          e.defineLocale("ro", {
            months:
              "ianuarie_februarie_martie_aprilie_mai_iunie_iulie_august_septembrie_octombrie_noiembrie_decembrie".split(
                "_",
              ),
            monthsShort:
              "ian._feb._mart._apr._mai_iun._iul._aug._sept._oct._nov._dec.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays: "duminică_luni_marți_miercuri_joi_vineri_sâmbătă".split(
              "_",
            ),
            weekdaysShort: "Dum_Lun_Mar_Mie_Joi_Vin_Sâm".split("_"),
            weekdaysMin: "Du_Lu_Ma_Mi_Jo_Vi_Sâ".split("_"),
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY H:mm",
              LLLL: "dddd, D MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[azi la] LT",
              nextDay: "[mâine la] LT",
              nextWeek: "dddd [la] LT",
              lastDay: "[ieri la] LT",
              lastWeek: "[fosta] dddd [la] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "peste %s",
              past: "%s în urmă",
              s: "câteva secunde",
              ss: t,
              m: "un minut",
              mm: t,
              h: "o oră",
              hh: t,
              d: "o zi",
              dd: t,
              w: "o săptămână",
              ww: t,
              M: "o lună",
              MM: t,
              y: "un an",
              yy: t,
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      238: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n) {
            return "m" === n
              ? t
                ? "минута"
                : "минуту"
              : e +
                  " " +
                  ((r = +e),
                  (a = {
                    ss: t ? "секунда_секунды_секунд" : "секунду_секунды_секунд",
                    mm: t ? "минута_минуты_минут" : "минуту_минуты_минут",
                    hh: "час_часа_часов",
                    dd: "день_дня_дней",
                    ww: "неделя_недели_недель",
                    MM: "месяц_месяца_месяцев",
                    yy: "год_года_лет",
                  }[n].split("_")),
                  r % 10 == 1 && r % 100 != 11
                    ? a[0]
                    : r % 10 >= 2 &&
                        r % 10 <= 4 &&
                        (r % 100 < 10 || r % 100 >= 20)
                      ? a[1]
                      : a[2]);
            var r, a;
          }
          var n = [
            /^янв/i,
            /^фев/i,
            /^мар/i,
            /^апр/i,
            /^ма[йя]/i,
            /^июн/i,
            /^июл/i,
            /^авг/i,
            /^сен/i,
            /^окт/i,
            /^ноя/i,
            /^дек/i,
          ];
          e.defineLocale("ru", {
            months: {
              format:
                "января_февраля_марта_апреля_мая_июня_июля_августа_сентября_октября_ноября_декабря".split(
                  "_",
                ),
              standalone:
                "январь_февраль_март_апрель_май_июнь_июль_август_сентябрь_октябрь_ноябрь_декабрь".split(
                  "_",
                ),
            },
            monthsShort: {
              format:
                "янв._февр._мар._апр._мая_июня_июля_авг._сент._окт._нояб._дек.".split(
                  "_",
                ),
              standalone:
                "янв._февр._март_апр._май_июнь_июль_авг._сент._окт._нояб._дек.".split(
                  "_",
                ),
            },
            weekdays: {
              standalone:
                "воскресенье_понедельник_вторник_среда_четверг_пятница_суббота".split(
                  "_",
                ),
              format:
                "воскресенье_понедельник_вторник_среду_четверг_пятницу_субботу".split(
                  "_",
                ),
              isFormat: /\[ ?[Вв] ?(?:прошлую|следующую|эту)? ?] ?dddd/,
            },
            weekdaysShort: "вс_пн_вт_ср_чт_пт_сб".split("_"),
            weekdaysMin: "вс_пн_вт_ср_чт_пт_сб".split("_"),
            monthsParse: n,
            longMonthsParse: n,
            shortMonthsParse: n,
            monthsRegex:
              /^(январ[ья]|янв\.?|феврал[ья]|февр?\.?|марта?|мар\.?|апрел[ья]|апр\.?|ма[йя]|июн[ья]|июн\.?|июл[ья]|июл\.?|августа?|авг\.?|сентябр[ья]|сент?\.?|октябр[ья]|окт\.?|ноябр[ья]|нояб?\.?|декабр[ья]|дек\.?)/i,
            monthsShortRegex:
              /^(январ[ья]|янв\.?|феврал[ья]|февр?\.?|марта?|мар\.?|апрел[ья]|апр\.?|ма[йя]|июн[ья]|июн\.?|июл[ья]|июл\.?|августа?|авг\.?|сентябр[ья]|сент?\.?|октябр[ья]|окт\.?|ноябр[ья]|нояб?\.?|декабр[ья]|дек\.?)/i,
            monthsStrictRegex:
              /^(январ[яь]|феврал[яь]|марта?|апрел[яь]|ма[яй]|июн[яь]|июл[яь]|августа?|сентябр[яь]|октябр[яь]|ноябр[яь]|декабр[яь])/i,
            monthsShortStrictRegex:
              /^(янв\.|февр?\.|мар[т.]|апр\.|ма[яй]|июн[ья.]|июл[ья.]|авг\.|сент?\.|окт\.|нояб?\.|дек\.)/i,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY г.",
              LLL: "D MMMM YYYY г., H:mm",
              LLLL: "dddd, D MMMM YYYY г., H:mm",
            },
            calendar: {
              sameDay: "[Сегодня, в] LT",
              nextDay: "[Завтра, в] LT",
              lastDay: "[Вчера, в] LT",
              nextWeek: function (e) {
                if (e.week() === this.week())
                  return 2 === this.day()
                    ? "[Во] dddd, [в] LT"
                    : "[В] dddd, [в] LT";
                switch (this.day()) {
                  case 0:
                    return "[В следующее] dddd, [в] LT";
                  case 1:
                  case 2:
                  case 4:
                    return "[В следующий] dddd, [в] LT";
                  case 3:
                  case 5:
                  case 6:
                    return "[В следующую] dddd, [в] LT";
                }
              },
              lastWeek: function (e) {
                if (e.week() === this.week())
                  return 2 === this.day()
                    ? "[Во] dddd, [в] LT"
                    : "[В] dddd, [в] LT";
                switch (this.day()) {
                  case 0:
                    return "[В прошлое] dddd, [в] LT";
                  case 1:
                  case 2:
                  case 4:
                    return "[В прошлый] dddd, [в] LT";
                  case 3:
                  case 5:
                  case 6:
                    return "[В прошлую] dddd, [в] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "через %s",
              past: "%s назад",
              s: "несколько секунд",
              ss: t,
              m: t,
              mm: t,
              h: "час",
              hh: t,
              d: "день",
              dd: t,
              w: "неделя",
              ww: t,
              M: "месяц",
              MM: t,
              y: "год",
              yy: t,
            },
            meridiemParse: /ночи|утра|дня|вечера/i,
            isPM: function (e) {
              return /^(дня|вечера)$/.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "ночи"
                : e < 12
                  ? "утра"
                  : e < 17
                    ? "дня"
                    : "вечера";
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(й|го|я)/,
            ordinal: function (e, t) {
              switch (t) {
                case "M":
                case "d":
                case "DDD":
                  return e + "-й";
                case "D":
                  return e + "-го";
                case "w":
                case "W":
                  return e + "-я";
                default:
                  return e;
              }
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      950: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = [
              "جنوري",
              "فيبروري",
              "مارچ",
              "اپريل",
              "مئي",
              "جون",
              "جولاءِ",
              "آگسٽ",
              "سيپٽمبر",
              "آڪٽوبر",
              "نومبر",
              "ڊسمبر",
            ],
            n = ["آچر", "سومر", "اڱارو", "اربع", "خميس", "جمع", "ڇنڇر"];
          e.defineLocale("sd", {
            months: t,
            monthsShort: t,
            weekdays: n,
            weekdaysShort: n,
            weekdaysMin: n,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd، D MMMM YYYY HH:mm",
            },
            meridiemParse: /صبح|شام/,
            isPM: function (e) {
              return "شام" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "صبح" : "شام";
            },
            calendar: {
              sameDay: "[اڄ] LT",
              nextDay: "[سڀاڻي] LT",
              nextWeek: "dddd [اڳين هفتي تي] LT",
              lastDay: "[ڪالهه] LT",
              lastWeek: "[گزريل هفتي] dddd [تي] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s پوء",
              past: "%s اڳ",
              s: "چند سيڪنڊ",
              ss: "%d سيڪنڊ",
              m: "هڪ منٽ",
              mm: "%d منٽ",
              h: "هڪ ڪلاڪ",
              hh: "%d ڪلاڪ",
              d: "هڪ ڏينهن",
              dd: "%d ڏينهن",
              M: "هڪ مهينو",
              MM: "%d مهينا",
              y: "هڪ سال",
              yy: "%d سال",
            },
            preparse: function (e) {
              return e.replace(/،/g, ",");
            },
            postformat: function (e) {
              return e.replace(/,/g, "،");
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      490: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("se", {
            months:
              "ođđajagemánnu_guovvamánnu_njukčamánnu_cuoŋománnu_miessemánnu_geassemánnu_suoidnemánnu_borgemánnu_čakčamánnu_golggotmánnu_skábmamánnu_juovlamánnu".split(
                "_",
              ),
            monthsShort:
              "ođđj_guov_njuk_cuo_mies_geas_suoi_borg_čakč_golg_skáb_juov".split(
                "_",
              ),
            weekdays:
              "sotnabeaivi_vuossárga_maŋŋebárga_gaskavahkku_duorastat_bearjadat_lávvardat".split(
                "_",
              ),
            weekdaysShort: "sotn_vuos_maŋ_gask_duor_bear_láv".split("_"),
            weekdaysMin: "s_v_m_g_d_b_L".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "MMMM D. [b.] YYYY",
              LLL: "MMMM D. [b.] YYYY [ti.] HH:mm",
              LLLL: "dddd, MMMM D. [b.] YYYY [ti.] HH:mm",
            },
            calendar: {
              sameDay: "[otne ti] LT",
              nextDay: "[ihttin ti] LT",
              nextWeek: "dddd [ti] LT",
              lastDay: "[ikte ti] LT",
              lastWeek: "[ovddit] dddd [ti] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s geažes",
              past: "maŋit %s",
              s: "moadde sekunddat",
              ss: "%d sekunddat",
              m: "okta minuhta",
              mm: "%d minuhtat",
              h: "okta diimmu",
              hh: "%d diimmut",
              d: "okta beaivi",
              dd: "%d beaivvit",
              M: "okta mánnu",
              MM: "%d mánut",
              y: "okta jahki",
              yy: "%d jagit",
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      124: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("si", {
            months:
              "ජනවාරි_පෙබරවාරි_මාර්තු_අප්‍රේල්_මැයි_ජූනි_ජූලි_අගෝස්තු_සැප්තැම්බර්_ඔක්තෝබර්_නොවැම්බර්_දෙසැම්බර්".split(
                "_",
              ),
            monthsShort:
              "ජන_පෙබ_මාර්_අප්_මැයි_ජූනි_ජූලි_අගෝ_සැප්_ඔක්_නොවැ_දෙසැ".split(
                "_",
              ),
            weekdays:
              "ඉරිදා_සඳුදා_අඟහරුවාදා_බදාදා_බ්‍රහස්පතින්දා_සිකුරාදා_සෙනසුරාදා".split(
                "_",
              ),
            weekdaysShort: "ඉරි_සඳු_අඟ_බදා_බ්‍රහ_සිකු_සෙන".split("_"),
            weekdaysMin: "ඉ_ස_අ_බ_බ්‍ර_සි_සෙ".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "a h:mm",
              LTS: "a h:mm:ss",
              L: "YYYY/MM/DD",
              LL: "YYYY MMMM D",
              LLL: "YYYY MMMM D, a h:mm",
              LLLL: "YYYY MMMM D [වැනි] dddd, a h:mm:ss",
            },
            calendar: {
              sameDay: "[අද] LT[ට]",
              nextDay: "[හෙට] LT[ට]",
              nextWeek: "dddd LT[ට]",
              lastDay: "[ඊයේ] LT[ට]",
              lastWeek: "[පසුගිය] dddd LT[ට]",
              sameElse: "L",
            },
            relativeTime: {
              future: "%sකින්",
              past: "%sකට පෙර",
              s: "තත්පර කිහිපය",
              ss: "තත්පර %d",
              m: "මිනිත්තුව",
              mm: "මිනිත්තු %d",
              h: "පැය",
              hh: "පැය %d",
              d: "දිනය",
              dd: "දින %d",
              M: "මාසය",
              MM: "මාස %d",
              y: "වසර",
              yy: "වසර %d",
            },
            dayOfMonthOrdinalParse: /\d{1,2} වැනි/,
            ordinal: function (e) {
              return e + " වැනි";
            },
            meridiemParse: /පෙර වරු|පස් වරු|පෙ.ව|ප.ව./,
            isPM: function (e) {
              return "ප.ව." === e || "පස් වරු" === e;
            },
            meridiem: function (e, t, n) {
              return e > 11
                ? n
                  ? "ප.ව."
                  : "පස් වරු"
                : n
                  ? "පෙ.ව."
                  : "පෙර වරු";
            },
          });
        })(n(381));
      },
      4249: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t =
              "január_február_marec_apríl_máj_jún_júl_august_september_október_november_december".split(
                "_",
              ),
            n = "jan_feb_mar_apr_máj_jún_júl_aug_sep_okt_nov_dec".split("_");
          function r(e) {
            return e > 1 && e < 5;
          }
          function a(e, t, n, a) {
            var s = e + " ";
            switch (n) {
              case "s":
                return t || a ? "pár sekúnd" : "pár sekundami";
              case "ss":
                return t || a
                  ? s + (r(e) ? "sekundy" : "sekúnd")
                  : s + "sekundami";
              case "m":
                return t ? "minúta" : a ? "minútu" : "minútou";
              case "mm":
                return t || a
                  ? s + (r(e) ? "minúty" : "minút")
                  : s + "minútami";
              case "h":
                return t ? "hodina" : a ? "hodinu" : "hodinou";
              case "hh":
                return t || a
                  ? s + (r(e) ? "hodiny" : "hodín")
                  : s + "hodinami";
              case "d":
                return t || a ? "deň" : "dňom";
              case "dd":
                return t || a ? s + (r(e) ? "dni" : "dní") : s + "dňami";
              case "M":
                return t || a ? "mesiac" : "mesiacom";
              case "MM":
                return t || a
                  ? s + (r(e) ? "mesiace" : "mesiacov")
                  : s + "mesiacmi";
              case "y":
                return t || a ? "rok" : "rokom";
              case "yy":
                return t || a ? s + (r(e) ? "roky" : "rokov") : s + "rokmi";
            }
          }
          e.defineLocale("sk", {
            months: t,
            monthsShort: n,
            weekdays:
              "nedeľa_pondelok_utorok_streda_štvrtok_piatok_sobota".split("_"),
            weekdaysShort: "ne_po_ut_st_št_pi_so".split("_"),
            weekdaysMin: "ne_po_ut_st_št_pi_so".split("_"),
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY H:mm",
              LLLL: "dddd D. MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[dnes o] LT",
              nextDay: "[zajtra o] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[v nedeľu o] LT";
                  case 1:
                  case 2:
                    return "[v] dddd [o] LT";
                  case 3:
                    return "[v stredu o] LT";
                  case 4:
                    return "[vo štvrtok o] LT";
                  case 5:
                    return "[v piatok o] LT";
                  case 6:
                    return "[v sobotu o] LT";
                }
              },
              lastDay: "[včera o] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[minulú nedeľu o] LT";
                  case 1:
                  case 2:
                    return "[minulý] dddd [o] LT";
                  case 3:
                    return "[minulú stredu o] LT";
                  case 4:
                  case 5:
                    return "[minulý] dddd [o] LT";
                  case 6:
                    return "[minulú sobotu o] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "za %s",
              past: "pred %s",
              s: a,
              ss: a,
              m: a,
              mm: a,
              h: a,
              hh: a,
              d: a,
              dd: a,
              M: a,
              MM: a,
              y: a,
              yy: a,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      4985: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = e + " ";
            switch (n) {
              case "s":
                return t || r ? "nekaj sekund" : "nekaj sekundami";
              case "ss":
                return (
                  a +
                  (1 === e
                    ? t
                      ? "sekundo"
                      : "sekundi"
                    : 2 === e
                      ? t || r
                        ? "sekundi"
                        : "sekundah"
                      : e < 5
                        ? t || r
                          ? "sekunde"
                          : "sekundah"
                        : "sekund")
                );
              case "m":
                return t ? "ena minuta" : "eno minuto";
              case "mm":
                return (
                  a +
                  (1 === e
                    ? t
                      ? "minuta"
                      : "minuto"
                    : 2 === e
                      ? t || r
                        ? "minuti"
                        : "minutama"
                      : e < 5
                        ? t || r
                          ? "minute"
                          : "minutami"
                        : t || r
                          ? "minut"
                          : "minutami")
                );
              case "h":
                return t ? "ena ura" : "eno uro";
              case "hh":
                return (
                  a +
                  (1 === e
                    ? t
                      ? "ura"
                      : "uro"
                    : 2 === e
                      ? t || r
                        ? "uri"
                        : "urama"
                      : e < 5
                        ? t || r
                          ? "ure"
                          : "urami"
                        : t || r
                          ? "ur"
                          : "urami")
                );
              case "d":
                return t || r ? "en dan" : "enim dnem";
              case "dd":
                return (
                  a +
                  (1 === e
                    ? t || r
                      ? "dan"
                      : "dnem"
                    : 2 === e
                      ? t || r
                        ? "dni"
                        : "dnevoma"
                      : t || r
                        ? "dni"
                        : "dnevi")
                );
              case "M":
                return t || r ? "en mesec" : "enim mesecem";
              case "MM":
                return (
                  a +
                  (1 === e
                    ? t || r
                      ? "mesec"
                      : "mesecem"
                    : 2 === e
                      ? t || r
                        ? "meseca"
                        : "mesecema"
                      : e < 5
                        ? t || r
                          ? "mesece"
                          : "meseci"
                        : t || r
                          ? "mesecev"
                          : "meseci")
                );
              case "y":
                return t || r ? "eno leto" : "enim letom";
              case "yy":
                return (
                  a +
                  (1 === e
                    ? t || r
                      ? "leto"
                      : "letom"
                    : 2 === e
                      ? t || r
                        ? "leti"
                        : "letoma"
                      : e < 5
                        ? t || r
                          ? "leta"
                          : "leti"
                        : t || r
                          ? "let"
                          : "leti")
                );
            }
          }
          e.defineLocale("sl", {
            months:
              "januar_februar_marec_april_maj_junij_julij_avgust_september_oktober_november_december".split(
                "_",
              ),
            monthsShort:
              "jan._feb._mar._apr._maj._jun._jul._avg._sep._okt._nov._dec.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "nedelja_ponedeljek_torek_sreda_četrtek_petek_sobota".split("_"),
            weekdaysShort: "ned._pon._tor._sre._čet._pet._sob.".split("_"),
            weekdaysMin: "ne_po_to_sr_če_pe_so".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD. MM. YYYY",
              LL: "D. MMMM YYYY",
              LLL: "D. MMMM YYYY H:mm",
              LLLL: "dddd, D. MMMM YYYY H:mm",
            },
            calendar: {
              sameDay: "[danes ob] LT",
              nextDay: "[jutri ob] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[v] [nedeljo] [ob] LT";
                  case 3:
                    return "[v] [sredo] [ob] LT";
                  case 6:
                    return "[v] [soboto] [ob] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[v] dddd [ob] LT";
                }
              },
              lastDay: "[včeraj ob] LT",
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[prejšnjo] [nedeljo] [ob] LT";
                  case 3:
                    return "[prejšnjo] [sredo] [ob] LT";
                  case 6:
                    return "[prejšnjo] [soboto] [ob] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[prejšnji] dddd [ob] LT";
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "čez %s",
              past: "pred %s",
              s: t,
              ss: t,
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: t,
              dd: t,
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      1104: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("sq", {
            months:
              "Janar_Shkurt_Mars_Prill_Maj_Qershor_Korrik_Gusht_Shtator_Tetor_Nëntor_Dhjetor".split(
                "_",
              ),
            monthsShort:
              "Jan_Shk_Mar_Pri_Maj_Qer_Kor_Gus_Sht_Tet_Nën_Dhj".split("_"),
            weekdays:
              "E Diel_E Hënë_E Martë_E Mërkurë_E Enjte_E Premte_E Shtunë".split(
                "_",
              ),
            weekdaysShort: "Die_Hën_Mar_Mër_Enj_Pre_Sht".split("_"),
            weekdaysMin: "D_H_Ma_Më_E_P_Sh".split("_"),
            weekdaysParseExact: !0,
            meridiemParse: /PD|MD/,
            isPM: function (e) {
              return "M" === e.charAt(0);
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "PD" : "MD";
            },
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Sot në] LT",
              nextDay: "[Nesër në] LT",
              nextWeek: "dddd [në] LT",
              lastDay: "[Dje në] LT",
              lastWeek: "dddd [e kaluar në] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "në %s",
              past: "%s më parë",
              s: "disa sekonda",
              ss: "%d sekonda",
              m: "një minutë",
              mm: "%d minuta",
              h: "një orë",
              hh: "%d orë",
              d: "një ditë",
              dd: "%d ditë",
              M: "një muaj",
              MM: "%d muaj",
              y: "një vit",
              yy: "%d vite",
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      9915: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            words: {
              ss: ["секунда", "секунде", "секунди"],
              m: ["један минут", "једне минуте"],
              mm: ["минут", "минуте", "минута"],
              h: ["један сат", "једног сата"],
              hh: ["сат", "сата", "сати"],
              dd: ["дан", "дана", "дана"],
              MM: ["месец", "месеца", "месеци"],
              yy: ["година", "године", "година"],
            },
            correctGrammaticalCase: function (e, t) {
              return 1 === e ? t[0] : e >= 2 && e <= 4 ? t[1] : t[2];
            },
            translate: function (e, n, r) {
              var a = t.words[r];
              return 1 === r.length
                ? n
                  ? a[0]
                  : a[1]
                : e + " " + t.correctGrammaticalCase(e, a);
            },
          };
          e.defineLocale("sr-cyrl", {
            months:
              "јануар_фебруар_март_април_мај_јун_јул_август_септембар_октобар_новембар_децембар".split(
                "_",
              ),
            monthsShort:
              "јан._феб._мар._апр._мај_јун_јул_авг._сеп._окт._нов._дец.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "недеља_понедељак_уторак_среда_четвртак_петак_субота".split("_"),
            weekdaysShort: "нед._пон._уто._сре._чет._пет._суб.".split("_"),
            weekdaysMin: "не_по_ут_ср_че_пе_су".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "D. M. YYYY.",
              LL: "D. MMMM YYYY.",
              LLL: "D. MMMM YYYY. H:mm",
              LLLL: "dddd, D. MMMM YYYY. H:mm",
            },
            calendar: {
              sameDay: "[данас у] LT",
              nextDay: "[сутра у] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[у] [недељу] [у] LT";
                  case 3:
                    return "[у] [среду] [у] LT";
                  case 6:
                    return "[у] [суботу] [у] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[у] dddd [у] LT";
                }
              },
              lastDay: "[јуче у] LT",
              lastWeek: function () {
                return [
                  "[прошле] [недеље] [у] LT",
                  "[прошлог] [понедељка] [у] LT",
                  "[прошлог] [уторка] [у] LT",
                  "[прошле] [среде] [у] LT",
                  "[прошлог] [четвртка] [у] LT",
                  "[прошлог] [петка] [у] LT",
                  "[прошле] [суботе] [у] LT",
                ][this.day()];
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "за %s",
              past: "пре %s",
              s: "неколико секунди",
              ss: t.translate,
              m: t.translate,
              mm: t.translate,
              h: t.translate,
              hh: t.translate,
              d: "дан",
              dd: t.translate,
              M: "месец",
              MM: t.translate,
              y: "годину",
              yy: t.translate,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      9131: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            words: {
              ss: ["sekunda", "sekunde", "sekundi"],
              m: ["jedan minut", "jedne minute"],
              mm: ["minut", "minute", "minuta"],
              h: ["jedan sat", "jednog sata"],
              hh: ["sat", "sata", "sati"],
              dd: ["dan", "dana", "dana"],
              MM: ["mesec", "meseca", "meseci"],
              yy: ["godina", "godine", "godina"],
            },
            correctGrammaticalCase: function (e, t) {
              return 1 === e ? t[0] : e >= 2 && e <= 4 ? t[1] : t[2];
            },
            translate: function (e, n, r) {
              var a = t.words[r];
              return 1 === r.length
                ? n
                  ? a[0]
                  : a[1]
                : e + " " + t.correctGrammaticalCase(e, a);
            },
          };
          e.defineLocale("sr", {
            months:
              "januar_februar_mart_april_maj_jun_jul_avgust_septembar_oktobar_novembar_decembar".split(
                "_",
              ),
            monthsShort:
              "jan._feb._mar._apr._maj_jun_jul_avg._sep._okt._nov._dec.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "nedelja_ponedeljak_utorak_sreda_četvrtak_petak_subota".split(
                "_",
              ),
            weekdaysShort: "ned._pon._uto._sre._čet._pet._sub.".split("_"),
            weekdaysMin: "ne_po_ut_sr_če_pe_su".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "D. M. YYYY.",
              LL: "D. MMMM YYYY.",
              LLL: "D. MMMM YYYY. H:mm",
              LLLL: "dddd, D. MMMM YYYY. H:mm",
            },
            calendar: {
              sameDay: "[danas u] LT",
              nextDay: "[sutra u] LT",
              nextWeek: function () {
                switch (this.day()) {
                  case 0:
                    return "[u] [nedelju] [u] LT";
                  case 3:
                    return "[u] [sredu] [u] LT";
                  case 6:
                    return "[u] [subotu] [u] LT";
                  case 1:
                  case 2:
                  case 4:
                  case 5:
                    return "[u] dddd [u] LT";
                }
              },
              lastDay: "[juče u] LT",
              lastWeek: function () {
                return [
                  "[prošle] [nedelje] [u] LT",
                  "[prošlog] [ponedeljka] [u] LT",
                  "[prošlog] [utorka] [u] LT",
                  "[prošle] [srede] [u] LT",
                  "[prošlog] [četvrtka] [u] LT",
                  "[prošlog] [petka] [u] LT",
                  "[prošle] [subote] [u] LT",
                ][this.day()];
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "za %s",
              past: "pre %s",
              s: "nekoliko sekundi",
              ss: t.translate,
              m: t.translate,
              mm: t.translate,
              h: t.translate,
              hh: t.translate,
              d: "dan",
              dd: t.translate,
              M: "mesec",
              MM: t.translate,
              y: "godinu",
              yy: t.translate,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      5893: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ss", {
            months:
              "Bhimbidvwane_Indlovana_Indlov'lenkhulu_Mabasa_Inkhwekhweti_Inhlaba_Kholwane_Ingci_Inyoni_Imphala_Lweti_Ingongoni".split(
                "_",
              ),
            monthsShort:
              "Bhi_Ina_Inu_Mab_Ink_Inh_Kho_Igc_Iny_Imp_Lwe_Igo".split("_"),
            weekdays:
              "Lisontfo_Umsombuluko_Lesibili_Lesitsatfu_Lesine_Lesihlanu_Umgcibelo".split(
                "_",
              ),
            weekdaysShort: "Lis_Umb_Lsb_Les_Lsi_Lsh_Umg".split("_"),
            weekdaysMin: "Li_Us_Lb_Lt_Ls_Lh_Ug".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY h:mm A",
              LLLL: "dddd, D MMMM YYYY h:mm A",
            },
            calendar: {
              sameDay: "[Namuhla nga] LT",
              nextDay: "[Kusasa nga] LT",
              nextWeek: "dddd [nga] LT",
              lastDay: "[Itolo nga] LT",
              lastWeek: "dddd [leliphelile] [nga] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "nga %s",
              past: "wenteka nga %s",
              s: "emizuzwana lomcane",
              ss: "%d mzuzwana",
              m: "umzuzu",
              mm: "%d emizuzu",
              h: "lihora",
              hh: "%d emahora",
              d: "lilanga",
              dd: "%d emalanga",
              M: "inyanga",
              MM: "%d tinyanga",
              y: "umnyaka",
              yy: "%d iminyaka",
            },
            meridiemParse: /ekuseni|emini|entsambama|ebusuku/,
            meridiem: function (e, t, n) {
              return e < 11
                ? "ekuseni"
                : e < 15
                  ? "emini"
                  : e < 19
                    ? "entsambama"
                    : "ebusuku";
            },
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "ekuseni" === t
                  ? e
                  : "emini" === t
                    ? e >= 11
                      ? e
                      : e + 12
                    : "entsambama" === t || "ebusuku" === t
                      ? 0 === e
                        ? 0
                        : e + 12
                      : void 0
              );
            },
            dayOfMonthOrdinalParse: /\d{1,2}/,
            ordinal: "%d",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      8760: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("sv", {
            months:
              "januari_februari_mars_april_maj_juni_juli_augusti_september_oktober_november_december".split(
                "_",
              ),
            monthsShort:
              "jan_feb_mar_apr_maj_jun_jul_aug_sep_okt_nov_dec".split("_"),
            weekdays: "söndag_måndag_tisdag_onsdag_torsdag_fredag_lördag".split(
              "_",
            ),
            weekdaysShort: "sön_mån_tis_ons_tor_fre_lör".split("_"),
            weekdaysMin: "sö_må_ti_on_to_fr_lö".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY-MM-DD",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY [kl.] HH:mm",
              LLLL: "dddd D MMMM YYYY [kl.] HH:mm",
              lll: "D MMM YYYY HH:mm",
              llll: "ddd D MMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Idag] LT",
              nextDay: "[Imorgon] LT",
              lastDay: "[Igår] LT",
              nextWeek: "[På] dddd LT",
              lastWeek: "[I] dddd[s] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "om %s",
              past: "för %s sedan",
              s: "några sekunder",
              ss: "%d sekunder",
              m: "en minut",
              mm: "%d minuter",
              h: "en timme",
              hh: "%d timmar",
              d: "en dag",
              dd: "%d dagar",
              M: "en månad",
              MM: "%d månader",
              y: "ett år",
              yy: "%d år",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(\:e|\:a)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? ":e"
                  : 1 === t || 2 === t
                    ? ":a"
                    : ":e")
              );
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      1172: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("sw", {
            months:
              "Januari_Februari_Machi_Aprili_Mei_Juni_Julai_Agosti_Septemba_Oktoba_Novemba_Desemba".split(
                "_",
              ),
            monthsShort:
              "Jan_Feb_Mac_Apr_Mei_Jun_Jul_Ago_Sep_Okt_Nov_Des".split("_"),
            weekdays:
              "Jumapili_Jumatatu_Jumanne_Jumatano_Alhamisi_Ijumaa_Jumamosi".split(
                "_",
              ),
            weekdaysShort: "Jpl_Jtat_Jnne_Jtan_Alh_Ijm_Jmos".split("_"),
            weekdaysMin: "J2_J3_J4_J5_Al_Ij_J1".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "hh:mm A",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[leo saa] LT",
              nextDay: "[kesho saa] LT",
              nextWeek: "[wiki ijayo] dddd [saat] LT",
              lastDay: "[jana] LT",
              lastWeek: "[wiki iliyopita] dddd [saat] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s baadaye",
              past: "tokea %s",
              s: "hivi punde",
              ss: "sekunde %d",
              m: "dakika moja",
              mm: "dakika %d",
              h: "saa limoja",
              hh: "masaa %d",
              d: "siku moja",
              dd: "siku %d",
              M: "mwezi mmoja",
              MM: "miezi %d",
              y: "mwaka mmoja",
              yy: "miaka %d",
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      7333: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
              1: "௧",
              2: "௨",
              3: "௩",
              4: "௪",
              5: "௫",
              6: "௬",
              7: "௭",
              8: "௮",
              9: "௯",
              0: "௦",
            },
            n = {
              "௧": "1",
              "௨": "2",
              "௩": "3",
              "௪": "4",
              "௫": "5",
              "௬": "6",
              "௭": "7",
              "௮": "8",
              "௯": "9",
              "௦": "0",
            };
          e.defineLocale("ta", {
            months:
              "ஜனவரி_பிப்ரவரி_மார்ச்_ஏப்ரல்_மே_ஜூன்_ஜூலை_ஆகஸ்ட்_செப்டெம்பர்_அக்டோபர்_நவம்பர்_டிசம்பர்".split(
                "_",
              ),
            monthsShort:
              "ஜனவரி_பிப்ரவரி_மார்ச்_ஏப்ரல்_மே_ஜூன்_ஜூலை_ஆகஸ்ட்_செப்டெம்பர்_அக்டோபர்_நவம்பர்_டிசம்பர்".split(
                "_",
              ),
            weekdays:
              "ஞாயிற்றுக்கிழமை_திங்கட்கிழமை_செவ்வாய்கிழமை_புதன்கிழமை_வியாழக்கிழமை_வெள்ளிக்கிழமை_சனிக்கிழமை".split(
                "_",
              ),
            weekdaysShort:
              "ஞாயிறு_திங்கள்_செவ்வாய்_புதன்_வியாழன்_வெள்ளி_சனி".split("_"),
            weekdaysMin: "ஞா_தி_செ_பு_வி_வெ_ச".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, HH:mm",
              LLLL: "dddd, D MMMM YYYY, HH:mm",
            },
            calendar: {
              sameDay: "[இன்று] LT",
              nextDay: "[நாளை] LT",
              nextWeek: "dddd, LT",
              lastDay: "[நேற்று] LT",
              lastWeek: "[கடந்த வாரம்] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s இல்",
              past: "%s முன்",
              s: "ஒரு சில விநாடிகள்",
              ss: "%d விநாடிகள்",
              m: "ஒரு நிமிடம்",
              mm: "%d நிமிடங்கள்",
              h: "ஒரு மணி நேரம்",
              hh: "%d மணி நேரம்",
              d: "ஒரு நாள்",
              dd: "%d நாட்கள்",
              M: "ஒரு மாதம்",
              MM: "%d மாதங்கள்",
              y: "ஒரு வருடம்",
              yy: "%d ஆண்டுகள்",
            },
            dayOfMonthOrdinalParse: /\d{1,2}வது/,
            ordinal: function (e) {
              return e + "வது";
            },
            preparse: function (e) {
              return e.replace(/[௧௨௩௪௫௬௭௮௯௦]/g, function (e) {
                return n[e];
              });
            },
            postformat: function (e) {
              return e.replace(/\d/g, function (e) {
                return t[e];
              });
            },
            meridiemParse: /யாமம்|வைகறை|காலை|நண்பகல்|எற்பாடு|மாலை/,
            meridiem: function (e, t, n) {
              return e < 2
                ? " யாமம்"
                : e < 6
                  ? " வைகறை"
                  : e < 10
                    ? " காலை"
                    : e < 14
                      ? " நண்பகல்"
                      : e < 18
                        ? " எற்பாடு"
                        : e < 22
                          ? " மாலை"
                          : " யாமம்";
            },
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "யாமம்" === t
                  ? e < 2
                    ? e
                    : e + 12
                  : "வைகறை" === t ||
                      "காலை" === t ||
                      ("நண்பகல்" === t && e >= 10)
                    ? e
                    : e + 12
              );
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      3110: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("te", {
            months:
              "జనవరి_ఫిబ్రవరి_మార్చి_ఏప్రిల్_మే_జూన్_జులై_ఆగస్టు_సెప్టెంబర్_అక్టోబర్_నవంబర్_డిసెంబర్".split(
                "_",
              ),
            monthsShort:
              "జన._ఫిబ్ర._మార్చి_ఏప్రి._మే_జూన్_జులై_ఆగ._సెప్._అక్టో._నవ._డిసె.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "ఆదివారం_సోమవారం_మంగళవారం_బుధవారం_గురువారం_శుక్రవారం_శనివారం".split(
                "_",
              ),
            weekdaysShort: "ఆది_సోమ_మంగళ_బుధ_గురు_శుక్ర_శని".split("_"),
            weekdaysMin: "ఆ_సో_మం_బు_గు_శు_శ".split("_"),
            longDateFormat: {
              LT: "A h:mm",
              LTS: "A h:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY, A h:mm",
              LLLL: "dddd, D MMMM YYYY, A h:mm",
            },
            calendar: {
              sameDay: "[నేడు] LT",
              nextDay: "[రేపు] LT",
              nextWeek: "dddd, LT",
              lastDay: "[నిన్న] LT",
              lastWeek: "[గత] dddd, LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s లో",
              past: "%s క్రితం",
              s: "కొన్ని క్షణాలు",
              ss: "%d సెకన్లు",
              m: "ఒక నిమిషం",
              mm: "%d నిమిషాలు",
              h: "ఒక గంట",
              hh: "%d గంటలు",
              d: "ఒక రోజు",
              dd: "%d రోజులు",
              M: "ఒక నెల",
              MM: "%d నెలలు",
              y: "ఒక సంవత్సరం",
              yy: "%d సంవత్సరాలు",
            },
            dayOfMonthOrdinalParse: /\d{1,2}వ/,
            ordinal: "%dవ",
            meridiemParse: /రాత్రి|ఉదయం|మధ్యాహ్నం|సాయంత్రం/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "రాత్రి" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "ఉదయం" === t
                    ? e
                    : "మధ్యాహ్నం" === t
                      ? e >= 10
                        ? e
                        : e + 12
                      : "సాయంత్రం" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "రాత్రి"
                : e < 10
                  ? "ఉదయం"
                  : e < 17
                    ? "మధ్యాహ్నం"
                    : e < 20
                      ? "సాయంత్రం"
                      : "రాత్రి";
            },
            week: { dow: 0, doy: 6 },
          });
        })(n(381));
      },
      2095: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("tet", {
            months:
              "Janeiru_Fevereiru_Marsu_Abril_Maiu_Juñu_Jullu_Agustu_Setembru_Outubru_Novembru_Dezembru".split(
                "_",
              ),
            monthsShort:
              "Jan_Fev_Mar_Abr_Mai_Jun_Jul_Ago_Set_Out_Nov_Dez".split("_"),
            weekdays: "Domingu_Segunda_Tersa_Kuarta_Kinta_Sesta_Sabadu".split(
              "_",
            ),
            weekdaysShort: "Dom_Seg_Ters_Kua_Kint_Sest_Sab".split("_"),
            weekdaysMin: "Do_Seg_Te_Ku_Ki_Ses_Sa".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Ohin iha] LT",
              nextDay: "[Aban iha] LT",
              nextWeek: "dddd [iha] LT",
              lastDay: "[Horiseik iha] LT",
              lastWeek: "dddd [semana kotuk] [iha] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "iha %s",
              past: "%s liuba",
              s: "segundu balun",
              ss: "segundu %d",
              m: "minutu ida",
              mm: "minutu %d",
              h: "oras ida",
              hh: "oras %d",
              d: "loron ida",
              dd: "loron %d",
              M: "fulan ida",
              MM: "fulan %d",
              y: "tinan ida",
              yy: "tinan %d",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(st|nd|rd|th)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      7321: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            0: "-ум",
            1: "-ум",
            2: "-юм",
            3: "-юм",
            4: "-ум",
            5: "-ум",
            6: "-ум",
            7: "-ум",
            8: "-ум",
            9: "-ум",
            10: "-ум",
            12: "-ум",
            13: "-ум",
            20: "-ум",
            30: "-юм",
            40: "-ум",
            50: "-ум",
            60: "-ум",
            70: "-ум",
            80: "-ум",
            90: "-ум",
            100: "-ум",
          };
          e.defineLocale("tg", {
            months: {
              format:
                "январи_феврали_марти_апрели_майи_июни_июли_августи_сентябри_октябри_ноябри_декабри".split(
                  "_",
                ),
              standalone:
                "январ_феврал_март_апрел_май_июн_июл_август_сентябр_октябр_ноябр_декабр".split(
                  "_",
                ),
            },
            monthsShort:
              "янв_фев_мар_апр_май_июн_июл_авг_сен_окт_ноя_дек".split("_"),
            weekdays:
              "якшанбе_душанбе_сешанбе_чоршанбе_панҷшанбе_ҷумъа_шанбе".split(
                "_",
              ),
            weekdaysShort: "яшб_дшб_сшб_чшб_пшб_ҷум_шнб".split("_"),
            weekdaysMin: "яш_дш_сш_чш_пш_ҷм_шб".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Имрӯз соати] LT",
              nextDay: "[Фардо соати] LT",
              lastDay: "[Дирӯз соати] LT",
              nextWeek: "dddd[и] [ҳафтаи оянда соати] LT",
              lastWeek: "dddd[и] [ҳафтаи гузашта соати] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "баъди %s",
              past: "%s пеш",
              s: "якчанд сония",
              m: "як дақиқа",
              mm: "%d дақиқа",
              h: "як соат",
              hh: "%d соат",
              d: "як рӯз",
              dd: "%d рӯз",
              M: "як моҳ",
              MM: "%d моҳ",
              y: "як сол",
              yy: "%d сол",
            },
            meridiemParse: /шаб|субҳ|рӯз|бегоҳ/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "шаб" === t
                  ? e < 4
                    ? e
                    : e + 12
                  : "субҳ" === t
                    ? e
                    : "рӯз" === t
                      ? e >= 11
                        ? e
                        : e + 12
                      : "бегоҳ" === t
                        ? e + 12
                        : void 0
              );
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "шаб"
                : e < 11
                  ? "субҳ"
                  : e < 16
                    ? "рӯз"
                    : e < 19
                      ? "бегоҳ"
                      : "шаб";
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(ум|юм)/,
            ordinal: function (e) {
              return e + (t[e] || t[e % 10] || t[e >= 100 ? 100 : null]);
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      9041: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("th", {
            months:
              "มกราคม_กุมภาพันธ์_มีนาคม_เมษายน_พฤษภาคม_มิถุนายน_กรกฎาคม_สิงหาคม_กันยายน_ตุลาคม_พฤศจิกายน_ธันวาคม".split(
                "_",
              ),
            monthsShort:
              "ม.ค._ก.พ._มี.ค._เม.ย._พ.ค._มิ.ย._ก.ค._ส.ค._ก.ย._ต.ค._พ.ย._ธ.ค.".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays: "อาทิตย์_จันทร์_อังคาร_พุธ_พฤหัสบดี_ศุกร์_เสาร์".split(
              "_",
            ),
            weekdaysShort: "อาทิตย์_จันทร์_อังคาร_พุธ_พฤหัส_ศุกร์_เสาร์".split(
              "_",
            ),
            weekdaysMin: "อา._จ._อ._พ._พฤ._ศ._ส.".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "H:mm",
              LTS: "H:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY เวลา H:mm",
              LLLL: "วันddddที่ D MMMM YYYY เวลา H:mm",
            },
            meridiemParse: /ก่อนเที่ยง|หลังเที่ยง/,
            isPM: function (e) {
              return "หลังเที่ยง" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "ก่อนเที่ยง" : "หลังเที่ยง";
            },
            calendar: {
              sameDay: "[วันนี้ เวลา] LT",
              nextDay: "[พรุ่งนี้ เวลา] LT",
              nextWeek: "dddd[หน้า เวลา] LT",
              lastDay: "[เมื่อวานนี้ เวลา] LT",
              lastWeek: "[วัน]dddd[ที่แล้ว เวลา] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "อีก %s",
              past: "%sที่แล้ว",
              s: "ไม่กี่วินาที",
              ss: "%d วินาที",
              m: "1 นาที",
              mm: "%d นาที",
              h: "1 ชั่วโมง",
              hh: "%d ชั่วโมง",
              d: "1 วัน",
              dd: "%d วัน",
              w: "1 สัปดาห์",
              ww: "%d สัปดาห์",
              M: "1 เดือน",
              MM: "%d เดือน",
              y: "1 ปี",
              yy: "%d ปี",
            },
          });
        })(n(381));
      },
      9005: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            1: "'inji",
            5: "'inji",
            8: "'inji",
            70: "'inji",
            80: "'inji",
            2: "'nji",
            7: "'nji",
            20: "'nji",
            50: "'nji",
            3: "'ünji",
            4: "'ünji",
            100: "'ünji",
            6: "'njy",
            9: "'unjy",
            10: "'unjy",
            30: "'unjy",
            60: "'ynjy",
            90: "'ynjy",
          };
          e.defineLocale("tk", {
            months:
              "Ýanwar_Fewral_Mart_Aprel_Maý_Iýun_Iýul_Awgust_Sentýabr_Oktýabr_Noýabr_Dekabr".split(
                "_",
              ),
            monthsShort:
              "Ýan_Few_Mar_Apr_Maý_Iýn_Iýl_Awg_Sen_Okt_Noý_Dek".split("_"),
            weekdays:
              "Ýekşenbe_Duşenbe_Sişenbe_Çarşenbe_Penşenbe_Anna_Şenbe".split(
                "_",
              ),
            weekdaysShort: "Ýek_Duş_Siş_Çar_Pen_Ann_Şen".split("_"),
            weekdaysMin: "Ýk_Dş_Sş_Çr_Pn_An_Şn".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[bugün sagat] LT",
              nextDay: "[ertir sagat] LT",
              nextWeek: "[indiki] dddd [sagat] LT",
              lastDay: "[düýn] LT",
              lastWeek: "[geçen] dddd [sagat] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s soň",
              past: "%s öň",
              s: "birnäçe sekunt",
              m: "bir minut",
              mm: "%d minut",
              h: "bir sagat",
              hh: "%d sagat",
              d: "bir gün",
              dd: "%d gün",
              M: "bir aý",
              MM: "%d aý",
              y: "bir ýyl",
              yy: "%d ýyl",
            },
            ordinal: function (e, n) {
              switch (n) {
                case "d":
                case "D":
                case "Do":
                case "DD":
                  return e;
                default:
                  if (0 === e) return e + "'unjy";
                  var r = e % 10;
                  return (
                    e + (t[r] || t[(e % 100) - r] || t[e >= 100 ? 100 : null])
                  );
              }
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      5768: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("tl-ph", {
            months:
              "Enero_Pebrero_Marso_Abril_Mayo_Hunyo_Hulyo_Agosto_Setyembre_Oktubre_Nobyembre_Disyembre".split(
                "_",
              ),
            monthsShort:
              "Ene_Peb_Mar_Abr_May_Hun_Hul_Ago_Set_Okt_Nob_Dis".split("_"),
            weekdays:
              "Linggo_Lunes_Martes_Miyerkules_Huwebes_Biyernes_Sabado".split(
                "_",
              ),
            weekdaysShort: "Lin_Lun_Mar_Miy_Huw_Biy_Sab".split("_"),
            weekdaysMin: "Li_Lu_Ma_Mi_Hu_Bi_Sab".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "MM/D/YYYY",
              LL: "MMMM D, YYYY",
              LLL: "MMMM D, YYYY HH:mm",
              LLLL: "dddd, MMMM DD, YYYY HH:mm",
            },
            calendar: {
              sameDay: "LT [ngayong araw]",
              nextDay: "[Bukas ng] LT",
              nextWeek: "LT [sa susunod na] dddd",
              lastDay: "LT [kahapon]",
              lastWeek: "LT [noong nakaraang] dddd",
              sameElse: "L",
            },
            relativeTime: {
              future: "sa loob ng %s",
              past: "%s ang nakalipas",
              s: "ilang segundo",
              ss: "%d segundo",
              m: "isang minuto",
              mm: "%d minuto",
              h: "isang oras",
              hh: "%d oras",
              d: "isang araw",
              dd: "%d araw",
              M: "isang buwan",
              MM: "%d buwan",
              y: "isang taon",
              yy: "%d taon",
            },
            dayOfMonthOrdinalParse: /\d{1,2}/,
            ordinal: function (e) {
              return e;
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      9444: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = "pagh_wa’_cha’_wej_loS_vagh_jav_Soch_chorgh_Hut".split("_");
          function n(e, n, r, a) {
            var s = (function (e) {
              var n = Math.floor((e % 1e3) / 100),
                r = Math.floor((e % 100) / 10),
                a = e % 10,
                s = "";
              return (
                n > 0 && (s += t[n] + "vatlh"),
                r > 0 && (s += ("" !== s ? " " : "") + t[r] + "maH"),
                a > 0 && (s += ("" !== s ? " " : "") + t[a]),
                "" === s ? "pagh" : s
              );
            })(e);
            switch (r) {
              case "ss":
                return s + " lup";
              case "mm":
                return s + " tup";
              case "hh":
                return s + " rep";
              case "dd":
                return s + " jaj";
              case "MM":
                return s + " jar";
              case "yy":
                return s + " DIS";
            }
          }
          e.defineLocale("tlh", {
            months:
              "tera’ jar wa’_tera’ jar cha’_tera’ jar wej_tera’ jar loS_tera’ jar vagh_tera’ jar jav_tera’ jar Soch_tera’ jar chorgh_tera’ jar Hut_tera’ jar wa’maH_tera’ jar wa’maH wa’_tera’ jar wa’maH cha’".split(
                "_",
              ),
            monthsShort:
              "jar wa’_jar cha’_jar wej_jar loS_jar vagh_jar jav_jar Soch_jar chorgh_jar Hut_jar wa’maH_jar wa’maH wa’_jar wa’maH cha’".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "lojmItjaj_DaSjaj_povjaj_ghItlhjaj_loghjaj_buqjaj_ghInjaj".split(
                "_",
              ),
            weekdaysShort:
              "lojmItjaj_DaSjaj_povjaj_ghItlhjaj_loghjaj_buqjaj_ghInjaj".split(
                "_",
              ),
            weekdaysMin:
              "lojmItjaj_DaSjaj_povjaj_ghItlhjaj_loghjaj_buqjaj_ghInjaj".split(
                "_",
              ),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[DaHjaj] LT",
              nextDay: "[wa’leS] LT",
              nextWeek: "LLL",
              lastDay: "[wa’Hu’] LT",
              lastWeek: "LLL",
              sameElse: "L",
            },
            relativeTime: {
              future: function (e) {
                var t = e;
                return -1 !== e.indexOf("jaj")
                  ? t.slice(0, -3) + "leS"
                  : -1 !== e.indexOf("jar")
                    ? t.slice(0, -3) + "waQ"
                    : -1 !== e.indexOf("DIS")
                      ? t.slice(0, -3) + "nem"
                      : t + " pIq";
              },
              past: function (e) {
                var t = e;
                return -1 !== e.indexOf("jaj")
                  ? t.slice(0, -3) + "Hu’"
                  : -1 !== e.indexOf("jar")
                    ? t.slice(0, -3) + "wen"
                    : -1 !== e.indexOf("DIS")
                      ? t.slice(0, -3) + "ben"
                      : t + " ret";
              },
              s: "puS lup",
              ss: n,
              m: "wa’ tup",
              mm: n,
              h: "wa’ rep",
              hh: n,
              d: "wa’ jaj",
              dd: n,
              M: "wa’ jar",
              MM: n,
              y: "wa’ DIS",
              yy: n,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      2397: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = {
            1: "'inci",
            5: "'inci",
            8: "'inci",
            70: "'inci",
            80: "'inci",
            2: "'nci",
            7: "'nci",
            20: "'nci",
            50: "'nci",
            3: "'üncü",
            4: "'üncü",
            100: "'üncü",
            6: "'ncı",
            9: "'uncu",
            10: "'uncu",
            30: "'uncu",
            60: "'ıncı",
            90: "'ıncı",
          };
          e.defineLocale("tr", {
            months:
              "Ocak_Şubat_Mart_Nisan_Mayıs_Haziran_Temmuz_Ağustos_Eylül_Ekim_Kasım_Aralık".split(
                "_",
              ),
            monthsShort:
              "Oca_Şub_Mar_Nis_May_Haz_Tem_Ağu_Eyl_Eki_Kas_Ara".split("_"),
            weekdays:
              "Pazar_Pazartesi_Salı_Çarşamba_Perşembe_Cuma_Cumartesi".split(
                "_",
              ),
            weekdaysShort: "Paz_Pts_Sal_Çar_Per_Cum_Cts".split("_"),
            weekdaysMin: "Pz_Pt_Sa_Ça_Pe_Cu_Ct".split("_"),
            meridiem: function (e, t, n) {
              return e < 12 ? (n ? "öö" : "ÖÖ") : n ? "ös" : "ÖS";
            },
            meridiemParse: /öö|ÖÖ|ös|ÖS/,
            isPM: function (e) {
              return "ös" === e || "ÖS" === e;
            },
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[bugün saat] LT",
              nextDay: "[yarın saat] LT",
              nextWeek: "[gelecek] dddd [saat] LT",
              lastDay: "[dün] LT",
              lastWeek: "[geçen] dddd [saat] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s sonra",
              past: "%s önce",
              s: "birkaç saniye",
              ss: "%d saniye",
              m: "bir dakika",
              mm: "%d dakika",
              h: "bir saat",
              hh: "%d saat",
              d: "bir gün",
              dd: "%d gün",
              w: "bir hafta",
              ww: "%d hafta",
              M: "bir ay",
              MM: "%d ay",
              y: "bir yıl",
              yy: "%d yıl",
            },
            ordinal: function (e, n) {
              switch (n) {
                case "d":
                case "D":
                case "Do":
                case "DD":
                  return e;
                default:
                  if (0 === e) return e + "'ıncı";
                  var r = e % 10;
                  return (
                    e + (t[r] || t[(e % 100) - r] || t[e >= 100 ? 100 : null])
                  );
              }
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      8254: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n, r) {
            var a = {
              s: ["viensas secunds", "'iensas secunds"],
              ss: [e + " secunds", e + " secunds"],
              m: ["'n míut", "'iens míut"],
              mm: [e + " míuts", e + " míuts"],
              h: ["'n þora", "'iensa þora"],
              hh: [e + " þoras", e + " þoras"],
              d: ["'n ziua", "'iensa ziua"],
              dd: [e + " ziuas", e + " ziuas"],
              M: ["'n mes", "'iens mes"],
              MM: [e + " mesen", e + " mesen"],
              y: ["'n ar", "'iens ar"],
              yy: [e + " ars", e + " ars"],
            };
            return r || t ? a[n][0] : a[n][1];
          }
          e.defineLocale("tzl", {
            months:
              "Januar_Fevraglh_Març_Avrïu_Mai_Gün_Julia_Guscht_Setemvar_Listopäts_Noemvar_Zecemvar".split(
                "_",
              ),
            monthsShort:
              "Jan_Fev_Mar_Avr_Mai_Gün_Jul_Gus_Set_Lis_Noe_Zec".split("_"),
            weekdays:
              "Súladi_Lúneçi_Maitzi_Márcuri_Xhúadi_Viénerçi_Sáturi".split("_"),
            weekdaysShort: "Súl_Lún_Mai_Már_Xhú_Vié_Sát".split("_"),
            weekdaysMin: "Sú_Lú_Ma_Má_Xh_Vi_Sá".split("_"),
            longDateFormat: {
              LT: "HH.mm",
              LTS: "HH.mm.ss",
              L: "DD.MM.YYYY",
              LL: "D. MMMM [dallas] YYYY",
              LLL: "D. MMMM [dallas] YYYY HH.mm",
              LLLL: "dddd, [li] D. MMMM [dallas] YYYY HH.mm",
            },
            meridiemParse: /d\'o|d\'a/i,
            isPM: function (e) {
              return "d'o" === e.toLowerCase();
            },
            meridiem: function (e, t, n) {
              return e > 11 ? (n ? "d'o" : "D'O") : n ? "d'a" : "D'A";
            },
            calendar: {
              sameDay: "[oxhi à] LT",
              nextDay: "[demà à] LT",
              nextWeek: "dddd [à] LT",
              lastDay: "[ieiri à] LT",
              lastWeek: "[sür el] dddd [lasteu à] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "osprei %s",
              past: "ja%s",
              s: t,
              ss: t,
              m: t,
              mm: t,
              h: t,
              hh: t,
              d: t,
              dd: t,
              M: t,
              MM: t,
              y: t,
              yy: t,
            },
            dayOfMonthOrdinalParse: /\d{1,2}\./,
            ordinal: "%d.",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      699: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("tzm-latn", {
            months:
              "innayr_brˤayrˤ_marˤsˤ_ibrir_mayyw_ywnyw_ywlywz_ɣwšt_šwtanbir_ktˤwbrˤ_nwwanbir_dwjnbir".split(
                "_",
              ),
            monthsShort:
              "innayr_brˤayrˤ_marˤsˤ_ibrir_mayyw_ywnyw_ywlywz_ɣwšt_šwtanbir_ktˤwbrˤ_nwwanbir_dwjnbir".split(
                "_",
              ),
            weekdays: "asamas_aynas_asinas_akras_akwas_asimwas_asiḍyas".split(
              "_",
            ),
            weekdaysShort:
              "asamas_aynas_asinas_akras_akwas_asimwas_asiḍyas".split("_"),
            weekdaysMin:
              "asamas_aynas_asinas_akras_akwas_asimwas_asiḍyas".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[asdkh g] LT",
              nextDay: "[aska g] LT",
              nextWeek: "dddd [g] LT",
              lastDay: "[assant g] LT",
              lastWeek: "dddd [g] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "dadkh s yan %s",
              past: "yan %s",
              s: "imik",
              ss: "%d imik",
              m: "minuḍ",
              mm: "%d minuḍ",
              h: "saɛa",
              hh: "%d tassaɛin",
              d: "ass",
              dd: "%d ossan",
              M: "ayowr",
              MM: "%d iyyirn",
              y: "asgas",
              yy: "%d isgasn",
            },
            week: { dow: 6, doy: 12 },
          });
        })(n(381));
      },
      1106: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("tzm", {
            months:
              "ⵉⵏⵏⴰⵢⵔ_ⴱⵕⴰⵢⵕ_ⵎⴰⵕⵚ_ⵉⴱⵔⵉⵔ_ⵎⴰⵢⵢⵓ_ⵢⵓⵏⵢⵓ_ⵢⵓⵍⵢⵓⵣ_ⵖⵓⵛⵜ_ⵛⵓⵜⴰⵏⴱⵉⵔ_ⴽⵟⵓⴱⵕ_ⵏⵓⵡⴰⵏⴱⵉⵔ_ⴷⵓⵊⵏⴱⵉⵔ".split(
                "_",
              ),
            monthsShort:
              "ⵉⵏⵏⴰⵢⵔ_ⴱⵕⴰⵢⵕ_ⵎⴰⵕⵚ_ⵉⴱⵔⵉⵔ_ⵎⴰⵢⵢⵓ_ⵢⵓⵏⵢⵓ_ⵢⵓⵍⵢⵓⵣ_ⵖⵓⵛⵜ_ⵛⵓⵜⴰⵏⴱⵉⵔ_ⴽⵟⵓⴱⵕ_ⵏⵓⵡⴰⵏⴱⵉⵔ_ⴷⵓⵊⵏⴱⵉⵔ".split(
                "_",
              ),
            weekdays: "ⴰⵙⴰⵎⴰⵙ_ⴰⵢⵏⴰⵙ_ⴰⵙⵉⵏⴰⵙ_ⴰⴽⵔⴰⵙ_ⴰⴽⵡⴰⵙ_ⴰⵙⵉⵎⵡⴰⵙ_ⴰⵙⵉⴹⵢⴰⵙ".split(
              "_",
            ),
            weekdaysShort:
              "ⴰⵙⴰⵎⴰⵙ_ⴰⵢⵏⴰⵙ_ⴰⵙⵉⵏⴰⵙ_ⴰⴽⵔⴰⵙ_ⴰⴽⵡⴰⵙ_ⴰⵙⵉⵎⵡⴰⵙ_ⴰⵙⵉⴹⵢⴰⵙ".split("_"),
            weekdaysMin:
              "ⴰⵙⴰⵎⴰⵙ_ⴰⵢⵏⴰⵙ_ⴰⵙⵉⵏⴰⵙ_ⴰⴽⵔⴰⵙ_ⴰⴽⵡⴰⵙ_ⴰⵙⵉⵎⵡⴰⵙ_ⴰⵙⵉⴹⵢⴰⵙ".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[ⴰⵙⴷⵅ ⴴ] LT",
              nextDay: "[ⴰⵙⴽⴰ ⴴ] LT",
              nextWeek: "dddd [ⴴ] LT",
              lastDay: "[ⴰⵚⴰⵏⵜ ⴴ] LT",
              lastWeek: "dddd [ⴴ] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "ⴷⴰⴷⵅ ⵙ ⵢⴰⵏ %s",
              past: "ⵢⴰⵏ %s",
              s: "ⵉⵎⵉⴽ",
              ss: "%d ⵉⵎⵉⴽ",
              m: "ⵎⵉⵏⵓⴺ",
              mm: "%d ⵎⵉⵏⵓⴺ",
              h: "ⵙⴰⵄⴰ",
              hh: "%d ⵜⴰⵙⵙⴰⵄⵉⵏ",
              d: "ⴰⵙⵙ",
              dd: "%d oⵙⵙⴰⵏ",
              M: "ⴰⵢoⵓⵔ",
              MM: "%d ⵉⵢⵢⵉⵔⵏ",
              y: "ⴰⵙⴳⴰⵙ",
              yy: "%d ⵉⵙⴳⴰⵙⵏ",
            },
            week: { dow: 6, doy: 12 },
          });
        })(n(381));
      },
      9288: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("ug-cn", {
            months:
              "يانۋار_فېۋرال_مارت_ئاپرېل_ماي_ئىيۇن_ئىيۇل_ئاۋغۇست_سېنتەبىر_ئۆكتەبىر_نويابىر_دېكابىر".split(
                "_",
              ),
            monthsShort:
              "يانۋار_فېۋرال_مارت_ئاپرېل_ماي_ئىيۇن_ئىيۇل_ئاۋغۇست_سېنتەبىر_ئۆكتەبىر_نويابىر_دېكابىر".split(
                "_",
              ),
            weekdays:
              "يەكشەنبە_دۈشەنبە_سەيشەنبە_چارشەنبە_پەيشەنبە_جۈمە_شەنبە".split(
                "_",
              ),
            weekdaysShort: "يە_دۈ_سە_چا_پە_جۈ_شە".split("_"),
            weekdaysMin: "يە_دۈ_سە_چا_پە_جۈ_شە".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY-MM-DD",
              LL: "YYYY-يىلىM-ئاينىڭD-كۈنى",
              LLL: "YYYY-يىلىM-ئاينىڭD-كۈنى، HH:mm",
              LLLL: "dddd، YYYY-يىلىM-ئاينىڭD-كۈنى، HH:mm",
            },
            meridiemParse: /يېرىم كېچە|سەھەر|چۈشتىن بۇرۇن|چۈش|چۈشتىن كېيىن|كەچ/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "يېرىم كېچە" === t || "سەھەر" === t || "چۈشتىن بۇرۇن" === t
                  ? e
                  : "چۈشتىن كېيىن" === t || "كەچ" === t
                    ? e + 12
                    : e >= 11
                      ? e
                      : e + 12
              );
            },
            meridiem: function (e, t, n) {
              var r = 100 * e + t;
              return r < 600
                ? "يېرىم كېچە"
                : r < 900
                  ? "سەھەر"
                  : r < 1130
                    ? "چۈشتىن بۇرۇن"
                    : r < 1230
                      ? "چۈش"
                      : r < 1800
                        ? "چۈشتىن كېيىن"
                        : "كەچ";
            },
            calendar: {
              sameDay: "[بۈگۈن سائەت] LT",
              nextDay: "[ئەتە سائەت] LT",
              nextWeek: "[كېلەركى] dddd [سائەت] LT",
              lastDay: "[تۆنۈگۈن] LT",
              lastWeek: "[ئالدىنقى] dddd [سائەت] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s كېيىن",
              past: "%s بۇرۇن",
              s: "نەچچە سېكونت",
              ss: "%d سېكونت",
              m: "بىر مىنۇت",
              mm: "%d مىنۇت",
              h: "بىر سائەت",
              hh: "%d سائەت",
              d: "بىر كۈن",
              dd: "%d كۈن",
              M: "بىر ئاي",
              MM: "%d ئاي",
              y: "بىر يىل",
              yy: "%d يىل",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(-كۈنى|-ئاي|-ھەپتە)/,
            ordinal: function (e, t) {
              switch (t) {
                case "d":
                case "D":
                case "DDD":
                  return e + "-كۈنى";
                case "w":
                case "W":
                  return e + "-ھەپتە";
                default:
                  return e;
              }
            },
            preparse: function (e) {
              return e.replace(/،/g, ",");
            },
            postformat: function (e) {
              return e.replace(/,/g, "،");
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      7691: function (e, t, n) {
        !(function (e) {
          "use strict";
          function t(e, t, n) {
            return "m" === n
              ? t
                ? "хвилина"
                : "хвилину"
              : "h" === n
                ? t
                  ? "година"
                  : "годину"
                : e +
                  " " +
                  ((r = +e),
                  (a = {
                    ss: t ? "секунда_секунди_секунд" : "секунду_секунди_секунд",
                    mm: t ? "хвилина_хвилини_хвилин" : "хвилину_хвилини_хвилин",
                    hh: t ? "година_години_годин" : "годину_години_годин",
                    dd: "день_дні_днів",
                    MM: "місяць_місяці_місяців",
                    yy: "рік_роки_років",
                  }[n].split("_")),
                  r % 10 == 1 && r % 100 != 11
                    ? a[0]
                    : r % 10 >= 2 &&
                        r % 10 <= 4 &&
                        (r % 100 < 10 || r % 100 >= 20)
                      ? a[1]
                      : a[2]);
            var r, a;
          }
          function n(e) {
            return function () {
              return e + "о" + (11 === this.hours() ? "б" : "") + "] LT";
            };
          }
          e.defineLocale("uk", {
            months: {
              format:
                "січня_лютого_березня_квітня_травня_червня_липня_серпня_вересня_жовтня_листопада_грудня".split(
                  "_",
                ),
              standalone:
                "січень_лютий_березень_квітень_травень_червень_липень_серпень_вересень_жовтень_листопад_грудень".split(
                  "_",
                ),
            },
            monthsShort:
              "січ_лют_бер_квіт_трав_черв_лип_серп_вер_жовт_лист_груд".split(
                "_",
              ),
            weekdays: function (e, t) {
              var n = {
                nominative:
                  "неділя_понеділок_вівторок_середа_четвер_п’ятниця_субота".split(
                    "_",
                  ),
                accusative:
                  "неділю_понеділок_вівторок_середу_четвер_п’ятницю_суботу".split(
                    "_",
                  ),
                genitive:
                  "неділі_понеділка_вівторка_середи_четверга_п’ятниці_суботи".split(
                    "_",
                  ),
              };
              return !0 === e
                ? n.nominative.slice(1, 7).concat(n.nominative.slice(0, 1))
                : e
                  ? n[
                      /(\[[ВвУу]\]) ?dddd/.test(t)
                        ? "accusative"
                        : /\[?(?:минулої|наступної)? ?\] ?dddd/.test(t)
                          ? "genitive"
                          : "nominative"
                    ][e.day()]
                  : n.nominative;
            },
            weekdaysShort: "нд_пн_вт_ср_чт_пт_сб".split("_"),
            weekdaysMin: "нд_пн_вт_ср_чт_пт_сб".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD.MM.YYYY",
              LL: "D MMMM YYYY р.",
              LLL: "D MMMM YYYY р., HH:mm",
              LLLL: "dddd, D MMMM YYYY р., HH:mm",
            },
            calendar: {
              sameDay: n("[Сьогодні "),
              nextDay: n("[Завтра "),
              lastDay: n("[Вчора "),
              nextWeek: n("[У] dddd ["),
              lastWeek: function () {
                switch (this.day()) {
                  case 0:
                  case 3:
                  case 5:
                  case 6:
                    return n("[Минулої] dddd [").call(this);
                  case 1:
                  case 2:
                  case 4:
                    return n("[Минулого] dddd [").call(this);
                }
              },
              sameElse: "L",
            },
            relativeTime: {
              future: "за %s",
              past: "%s тому",
              s: "декілька секунд",
              ss: t,
              m: t,
              mm: t,
              h: "годину",
              hh: t,
              d: "день",
              dd: t,
              M: "місяць",
              MM: t,
              y: "рік",
              yy: t,
            },
            meridiemParse: /ночі|ранку|дня|вечора/,
            isPM: function (e) {
              return /^(дня|вечора)$/.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 4
                ? "ночі"
                : e < 12
                  ? "ранку"
                  : e < 17
                    ? "дня"
                    : "вечора";
            },
            dayOfMonthOrdinalParse: /\d{1,2}-(й|го)/,
            ordinal: function (e, t) {
              switch (t) {
                case "M":
                case "d":
                case "DDD":
                case "w":
                case "W":
                  return e + "-й";
                case "D":
                  return e + "-го";
                default:
                  return e;
              }
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      3795: function (e, t, n) {
        !(function (e) {
          "use strict";
          var t = [
              "جنوری",
              "فروری",
              "مارچ",
              "اپریل",
              "مئی",
              "جون",
              "جولائی",
              "اگست",
              "ستمبر",
              "اکتوبر",
              "نومبر",
              "دسمبر",
            ],
            n = ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"];
          e.defineLocale("ur", {
            months: t,
            monthsShort: t,
            weekdays: n,
            weekdaysShort: n,
            weekdaysMin: n,
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd، D MMMM YYYY HH:mm",
            },
            meridiemParse: /صبح|شام/,
            isPM: function (e) {
              return "شام" === e;
            },
            meridiem: function (e, t, n) {
              return e < 12 ? "صبح" : "شام";
            },
            calendar: {
              sameDay: "[آج بوقت] LT",
              nextDay: "[کل بوقت] LT",
              nextWeek: "dddd [بوقت] LT",
              lastDay: "[گذشتہ روز بوقت] LT",
              lastWeek: "[گذشتہ] dddd [بوقت] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s بعد",
              past: "%s قبل",
              s: "چند سیکنڈ",
              ss: "%d سیکنڈ",
              m: "ایک منٹ",
              mm: "%d منٹ",
              h: "ایک گھنٹہ",
              hh: "%d گھنٹے",
              d: "ایک دن",
              dd: "%d دن",
              M: "ایک ماہ",
              MM: "%d ماہ",
              y: "ایک سال",
              yy: "%d سال",
            },
            preparse: function (e) {
              return e.replace(/،/g, ",");
            },
            postformat: function (e) {
              return e.replace(/,/g, "،");
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      588: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("uz-latn", {
            months:
              "Yanvar_Fevral_Mart_Aprel_May_Iyun_Iyul_Avgust_Sentabr_Oktabr_Noyabr_Dekabr".split(
                "_",
              ),
            monthsShort:
              "Yan_Fev_Mar_Apr_May_Iyun_Iyul_Avg_Sen_Okt_Noy_Dek".split("_"),
            weekdays:
              "Yakshanba_Dushanba_Seshanba_Chorshanba_Payshanba_Juma_Shanba".split(
                "_",
              ),
            weekdaysShort: "Yak_Dush_Sesh_Chor_Pay_Jum_Shan".split("_"),
            weekdaysMin: "Ya_Du_Se_Cho_Pa_Ju_Sha".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "D MMMM YYYY, dddd HH:mm",
            },
            calendar: {
              sameDay: "[Bugun soat] LT [da]",
              nextDay: "[Ertaga] LT [da]",
              nextWeek: "dddd [kuni soat] LT [da]",
              lastDay: "[Kecha soat] LT [da]",
              lastWeek: "[O'tgan] dddd [kuni soat] LT [da]",
              sameElse: "L",
            },
            relativeTime: {
              future: "Yaqin %s ichida",
              past: "Bir necha %s oldin",
              s: "soniya",
              ss: "%d soniya",
              m: "bir daqiqa",
              mm: "%d daqiqa",
              h: "bir soat",
              hh: "%d soat",
              d: "bir kun",
              dd: "%d kun",
              M: "bir oy",
              MM: "%d oy",
              y: "bir yil",
              yy: "%d yil",
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      6791: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("uz", {
            months:
              "январ_феврал_март_апрел_май_июн_июл_август_сентябр_октябр_ноябр_декабр".split(
                "_",
              ),
            monthsShort:
              "янв_фев_мар_апр_май_июн_июл_авг_сен_окт_ноя_дек".split("_"),
            weekdays:
              "Якшанба_Душанба_Сешанба_Чоршанба_Пайшанба_Жума_Шанба".split("_"),
            weekdaysShort: "Якш_Душ_Сеш_Чор_Пай_Жум_Шан".split("_"),
            weekdaysMin: "Як_Ду_Се_Чо_Па_Жу_Ша".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "D MMMM YYYY, dddd HH:mm",
            },
            calendar: {
              sameDay: "[Бугун соат] LT [да]",
              nextDay: "[Эртага] LT [да]",
              nextWeek: "dddd [куни соат] LT [да]",
              lastDay: "[Кеча соат] LT [да]",
              lastWeek: "[Утган] dddd [куни соат] LT [да]",
              sameElse: "L",
            },
            relativeTime: {
              future: "Якин %s ичида",
              past: "Бир неча %s олдин",
              s: "фурсат",
              ss: "%d фурсат",
              m: "бир дакика",
              mm: "%d дакика",
              h: "бир соат",
              hh: "%d соат",
              d: "бир кун",
              dd: "%d кун",
              M: "бир ой",
              MM: "%d ой",
              y: "бир йил",
              yy: "%d йил",
            },
            week: { dow: 1, doy: 7 },
          });
        })(n(381));
      },
      5666: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("vi", {
            months:
              "tháng 1_tháng 2_tháng 3_tháng 4_tháng 5_tháng 6_tháng 7_tháng 8_tháng 9_tháng 10_tháng 11_tháng 12".split(
                "_",
              ),
            monthsShort:
              "Thg 01_Thg 02_Thg 03_Thg 04_Thg 05_Thg 06_Thg 07_Thg 08_Thg 09_Thg 10_Thg 11_Thg 12".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "chủ nhật_thứ hai_thứ ba_thứ tư_thứ năm_thứ sáu_thứ bảy".split(
                "_",
              ),
            weekdaysShort: "CN_T2_T3_T4_T5_T6_T7".split("_"),
            weekdaysMin: "CN_T2_T3_T4_T5_T6_T7".split("_"),
            weekdaysParseExact: !0,
            meridiemParse: /sa|ch/i,
            isPM: function (e) {
              return /^ch$/i.test(e);
            },
            meridiem: function (e, t, n) {
              return e < 12 ? (n ? "sa" : "SA") : n ? "ch" : "CH";
            },
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "D MMMM [năm] YYYY",
              LLL: "D MMMM [năm] YYYY HH:mm",
              LLLL: "dddd, D MMMM [năm] YYYY HH:mm",
              l: "DD/M/YYYY",
              ll: "D MMM YYYY",
              lll: "D MMM YYYY HH:mm",
              llll: "ddd, D MMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[Hôm nay lúc] LT",
              nextDay: "[Ngày mai lúc] LT",
              nextWeek: "dddd [tuần tới lúc] LT",
              lastDay: "[Hôm qua lúc] LT",
              lastWeek: "dddd [tuần trước lúc] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "%s tới",
              past: "%s trước",
              s: "vài giây",
              ss: "%d giây",
              m: "một phút",
              mm: "%d phút",
              h: "một giờ",
              hh: "%d giờ",
              d: "một ngày",
              dd: "%d ngày",
              w: "một tuần",
              ww: "%d tuần",
              M: "một tháng",
              MM: "%d tháng",
              y: "một năm",
              yy: "%d năm",
            },
            dayOfMonthOrdinalParse: /\d{1,2}/,
            ordinal: function (e) {
              return e;
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      4378: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("x-pseudo", {
            months:
              "J~áñúá~rý_F~ébrú~árý_~Márc~h_Áp~ríl_~Máý_~Júñé~_Júl~ý_Áú~gúst~_Sép~témb~ér_Ó~ctób~ér_Ñ~óvém~bér_~Décé~mbér".split(
                "_",
              ),
            monthsShort:
              "J~áñ_~Féb_~Már_~Ápr_~Máý_~Júñ_~Júl_~Áúg_~Sép_~Óct_~Ñóv_~Déc".split(
                "_",
              ),
            monthsParseExact: !0,
            weekdays:
              "S~úñdá~ý_Mó~ñdáý~_Túé~sdáý~_Wéd~ñésd~áý_T~húrs~dáý_~Fríd~áý_S~átúr~dáý".split(
                "_",
              ),
            weekdaysShort: "S~úñ_~Móñ_~Túé_~Wéd_~Thú_~Frí_~Sát".split("_"),
            weekdaysMin: "S~ú_Mó~_Tú_~Wé_T~h_Fr~_Sá".split("_"),
            weekdaysParseExact: !0,
            longDateFormat: {
              LT: "HH:mm",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY HH:mm",
              LLLL: "dddd, D MMMM YYYY HH:mm",
            },
            calendar: {
              sameDay: "[T~ódá~ý át] LT",
              nextDay: "[T~ómó~rró~w át] LT",
              nextWeek: "dddd [át] LT",
              lastDay: "[Ý~ést~érdá~ý át] LT",
              lastWeek: "[L~ást] dddd [át] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "í~ñ %s",
              past: "%s á~gó",
              s: "á ~féw ~sécó~ñds",
              ss: "%d s~écóñ~ds",
              m: "á ~míñ~úté",
              mm: "%d m~íñú~tés",
              h: "á~ñ hó~úr",
              hh: "%d h~óúrs",
              d: "á ~dáý",
              dd: "%d d~áýs",
              M: "á ~móñ~th",
              MM: "%d m~óñt~hs",
              y: "á ~ýéár",
              yy: "%d ý~éárs",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(th|st|nd|rd)/,
            ordinal: function (e) {
              var t = e % 10;
              return (
                e +
                (1 == ~~((e % 100) / 10)
                  ? "th"
                  : 1 === t
                    ? "st"
                    : 2 === t
                      ? "nd"
                      : 3 === t
                        ? "rd"
                        : "th")
              );
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      5805: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("yo", {
            months:
              "Sẹ́rẹ́_Èrèlè_Ẹrẹ̀nà_Ìgbé_Èbibi_Òkùdu_Agẹmo_Ògún_Owewe_Ọ̀wàrà_Bélú_Ọ̀pẹ̀̀".split(
                "_",
              ),
            monthsShort:
              "Sẹ́r_Èrl_Ẹrn_Ìgb_Èbi_Òkù_Agẹ_Ògú_Owe_Ọ̀wà_Bél_Ọ̀pẹ̀̀".split("_"),
            weekdays: "Àìkú_Ajé_Ìsẹ́gun_Ọjọ́rú_Ọjọ́bọ_Ẹtì_Àbámẹ́ta".split("_"),
            weekdaysShort: "Àìk_Ajé_Ìsẹ́_Ọjr_Ọjb_Ẹtì_Àbá".split("_"),
            weekdaysMin: "Àì_Aj_Ìs_Ọr_Ọb_Ẹt_Àb".split("_"),
            longDateFormat: {
              LT: "h:mm A",
              LTS: "h:mm:ss A",
              L: "DD/MM/YYYY",
              LL: "D MMMM YYYY",
              LLL: "D MMMM YYYY h:mm A",
              LLLL: "dddd, D MMMM YYYY h:mm A",
            },
            calendar: {
              sameDay: "[Ònì ni] LT",
              nextDay: "[Ọ̀la ni] LT",
              nextWeek: "dddd [Ọsẹ̀ tón'bọ] [ni] LT",
              lastDay: "[Àna ni] LT",
              lastWeek: "dddd [Ọsẹ̀ tólọ́] [ni] LT",
              sameElse: "L",
            },
            relativeTime: {
              future: "ní %s",
              past: "%s kọjá",
              s: "ìsẹjú aayá die",
              ss: "aayá %d",
              m: "ìsẹjú kan",
              mm: "ìsẹjú %d",
              h: "wákati kan",
              hh: "wákati %d",
              d: "ọjọ́ kan",
              dd: "ọjọ́ %d",
              M: "osù kan",
              MM: "osù %d",
              y: "ọdún kan",
              yy: "ọdún %d",
            },
            dayOfMonthOrdinalParse: /ọjọ́\s\d{1,2}/,
            ordinal: "ọjọ́ %d",
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      3839: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("zh-cn", {
            months:
              "一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月".split(
                "_",
              ),
            monthsShort:
              "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
            weekdays: "星期日_星期一_星期二_星期三_星期四_星期五_星期六".split(
              "_",
            ),
            weekdaysShort: "周日_周一_周二_周三_周四_周五_周六".split("_"),
            weekdaysMin: "日_一_二_三_四_五_六".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY/MM/DD",
              LL: "YYYY年M月D日",
              LLL: "YYYY年M月D日Ah点mm分",
              LLLL: "YYYY年M月D日ddddAh点mm分",
              l: "YYYY/M/D",
              ll: "YYYY年M月D日",
              lll: "YYYY年M月D日 HH:mm",
              llll: "YYYY年M月D日dddd HH:mm",
            },
            meridiemParse: /凌晨|早上|上午|中午|下午|晚上/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "凌晨" === t || "早上" === t || "上午" === t
                  ? e
                  : "下午" === t || "晚上" === t
                    ? e + 12
                    : e >= 11
                      ? e
                      : e + 12
              );
            },
            meridiem: function (e, t, n) {
              var r = 100 * e + t;
              return r < 600
                ? "凌晨"
                : r < 900
                  ? "早上"
                  : r < 1130
                    ? "上午"
                    : r < 1230
                      ? "中午"
                      : r < 1800
                        ? "下午"
                        : "晚上";
            },
            calendar: {
              sameDay: "[今天]LT",
              nextDay: "[明天]LT",
              nextWeek: function (e) {
                return e.week() !== this.week() ? "[下]dddLT" : "[本]dddLT";
              },
              lastDay: "[昨天]LT",
              lastWeek: function (e) {
                return this.week() !== e.week() ? "[上]dddLT" : "[本]dddLT";
              },
              sameElse: "L",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(日|月|周)/,
            ordinal: function (e, t) {
              switch (t) {
                case "d":
                case "D":
                case "DDD":
                  return e + "日";
                case "M":
                  return e + "月";
                case "w":
                case "W":
                  return e + "周";
                default:
                  return e;
              }
            },
            relativeTime: {
              future: "%s后",
              past: "%s前",
              s: "几秒",
              ss: "%d 秒",
              m: "1 分钟",
              mm: "%d 分钟",
              h: "1 小时",
              hh: "%d 小时",
              d: "1 天",
              dd: "%d 天",
              w: "1 周",
              ww: "%d 周",
              M: "1 个月",
              MM: "%d 个月",
              y: "1 年",
              yy: "%d 年",
            },
            week: { dow: 1, doy: 4 },
          });
        })(n(381));
      },
      5726: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("zh-hk", {
            months:
              "一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月".split(
                "_",
              ),
            monthsShort:
              "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
            weekdays: "星期日_星期一_星期二_星期三_星期四_星期五_星期六".split(
              "_",
            ),
            weekdaysShort: "週日_週一_週二_週三_週四_週五_週六".split("_"),
            weekdaysMin: "日_一_二_三_四_五_六".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY/MM/DD",
              LL: "YYYY年M月D日",
              LLL: "YYYY年M月D日 HH:mm",
              LLLL: "YYYY年M月D日dddd HH:mm",
              l: "YYYY/M/D",
              ll: "YYYY年M月D日",
              lll: "YYYY年M月D日 HH:mm",
              llll: "YYYY年M月D日dddd HH:mm",
            },
            meridiemParse: /凌晨|早上|上午|中午|下午|晚上/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "凌晨" === t || "早上" === t || "上午" === t
                  ? e
                  : "中午" === t
                    ? e >= 11
                      ? e
                      : e + 12
                    : "下午" === t || "晚上" === t
                      ? e + 12
                      : void 0
              );
            },
            meridiem: function (e, t, n) {
              var r = 100 * e + t;
              return r < 600
                ? "凌晨"
                : r < 900
                  ? "早上"
                  : r < 1200
                    ? "上午"
                    : 1200 === r
                      ? "中午"
                      : r < 1800
                        ? "下午"
                        : "晚上";
            },
            calendar: {
              sameDay: "[今天]LT",
              nextDay: "[明天]LT",
              nextWeek: "[下]ddddLT",
              lastDay: "[昨天]LT",
              lastWeek: "[上]ddddLT",
              sameElse: "L",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(日|月|週)/,
            ordinal: function (e, t) {
              switch (t) {
                case "d":
                case "D":
                case "DDD":
                  return e + "日";
                case "M":
                  return e + "月";
                case "w":
                case "W":
                  return e + "週";
                default:
                  return e;
              }
            },
            relativeTime: {
              future: "%s後",
              past: "%s前",
              s: "幾秒",
              ss: "%d 秒",
              m: "1 分鐘",
              mm: "%d 分鐘",
              h: "1 小時",
              hh: "%d 小時",
              d: "1 天",
              dd: "%d 天",
              M: "1 個月",
              MM: "%d 個月",
              y: "1 年",
              yy: "%d 年",
            },
          });
        })(n(381));
      },
      9807: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("zh-mo", {
            months:
              "一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月".split(
                "_",
              ),
            monthsShort:
              "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
            weekdays: "星期日_星期一_星期二_星期三_星期四_星期五_星期六".split(
              "_",
            ),
            weekdaysShort: "週日_週一_週二_週三_週四_週五_週六".split("_"),
            weekdaysMin: "日_一_二_三_四_五_六".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "DD/MM/YYYY",
              LL: "YYYY年M月D日",
              LLL: "YYYY年M月D日 HH:mm",
              LLLL: "YYYY年M月D日dddd HH:mm",
              l: "D/M/YYYY",
              ll: "YYYY年M月D日",
              lll: "YYYY年M月D日 HH:mm",
              llll: "YYYY年M月D日dddd HH:mm",
            },
            meridiemParse: /凌晨|早上|上午|中午|下午|晚上/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "凌晨" === t || "早上" === t || "上午" === t
                  ? e
                  : "中午" === t
                    ? e >= 11
                      ? e
                      : e + 12
                    : "下午" === t || "晚上" === t
                      ? e + 12
                      : void 0
              );
            },
            meridiem: function (e, t, n) {
              var r = 100 * e + t;
              return r < 600
                ? "凌晨"
                : r < 900
                  ? "早上"
                  : r < 1130
                    ? "上午"
                    : r < 1230
                      ? "中午"
                      : r < 1800
                        ? "下午"
                        : "晚上";
            },
            calendar: {
              sameDay: "[今天] LT",
              nextDay: "[明天] LT",
              nextWeek: "[下]dddd LT",
              lastDay: "[昨天] LT",
              lastWeek: "[上]dddd LT",
              sameElse: "L",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(日|月|週)/,
            ordinal: function (e, t) {
              switch (t) {
                case "d":
                case "D":
                case "DDD":
                  return e + "日";
                case "M":
                  return e + "月";
                case "w":
                case "W":
                  return e + "週";
                default:
                  return e;
              }
            },
            relativeTime: {
              future: "%s內",
              past: "%s前",
              s: "幾秒",
              ss: "%d 秒",
              m: "1 分鐘",
              mm: "%d 分鐘",
              h: "1 小時",
              hh: "%d 小時",
              d: "1 天",
              dd: "%d 天",
              M: "1 個月",
              MM: "%d 個月",
              y: "1 年",
              yy: "%d 年",
            },
          });
        })(n(381));
      },
      4152: function (e, t, n) {
        !(function (e) {
          "use strict";
          e.defineLocale("zh-tw", {
            months:
              "一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月".split(
                "_",
              ),
            monthsShort:
              "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
            weekdays: "星期日_星期一_星期二_星期三_星期四_星期五_星期六".split(
              "_",
            ),
            weekdaysShort: "週日_週一_週二_週三_週四_週五_週六".split("_"),
            weekdaysMin: "日_一_二_三_四_五_六".split("_"),
            longDateFormat: {
              LT: "HH:mm",
              LTS: "HH:mm:ss",
              L: "YYYY/MM/DD",
              LL: "YYYY年M月D日",
              LLL: "YYYY年M月D日 HH:mm",
              LLLL: "YYYY年M月D日dddd HH:mm",
              l: "YYYY/M/D",
              ll: "YYYY年M月D日",
              lll: "YYYY年M月D日 HH:mm",
              llll: "YYYY年M月D日dddd HH:mm",
            },
            meridiemParse: /凌晨|早上|上午|中午|下午|晚上/,
            meridiemHour: function (e, t) {
              return (
                12 === e && (e = 0),
                "凌晨" === t || "早上" === t || "上午" === t
                  ? e
                  : "中午" === t
                    ? e >= 11
                      ? e
                      : e + 12
                    : "下午" === t || "晚上" === t
                      ? e + 12
                      : void 0
              );
            },
            meridiem: function (e, t, n) {
              var r = 100 * e + t;
              return r < 600
                ? "凌晨"
                : r < 900
                  ? "早上"
                  : r < 1130
                    ? "上午"
                    : r < 1230
                      ? "中午"
                      : r < 1800
                        ? "下午"
                        : "晚上";
            },
            calendar: {
              sameDay: "[今天] LT",
              nextDay: "[明天] LT",
              nextWeek: "[下]dddd LT",
              lastDay: "[昨天] LT",
              lastWeek: "[上]dddd LT",
              sameElse: "L",
            },
            dayOfMonthOrdinalParse: /\d{1,2}(日|月|週)/,
            ordinal: function (e, t) {
              switch (t) {
                case "d":
                case "D":
                case "DDD":
                  return e + "日";
                case "M":
                  return e + "月";
                case "w":
                case "W":
                  return e + "週";
                default:
                  return e;
              }
            },
            relativeTime: {
              future: "%s後",
              past: "%s前",
              s: "幾秒",
              ss: "%d 秒",
              m: "1 分鐘",
              mm: "%d 分鐘",
              h: "1 小時",
              hh: "%d 小時",
              d: "1 天",
              dd: "%d 天",
              M: "1 個月",
              MM: "%d 個月",
              y: "1 年",
              yy: "%d 年",
            },
          });
        })(n(381));
      },
      6700: (e, t, n) => {
        var r = {
          "./af": 2786,
          "./af.js": 2786,
          "./ar": 867,
          "./ar-dz": 4130,
          "./ar-dz.js": 4130,
          "./ar-kw": 6135,
          "./ar-kw.js": 6135,
          "./ar-ly": 6440,
          "./ar-ly.js": 6440,
          "./ar-ma": 7702,
          "./ar-ma.js": 7702,
          "./ar-sa": 6040,
          "./ar-sa.js": 6040,
          "./ar-tn": 7100,
          "./ar-tn.js": 7100,
          "./ar.js": 867,
          "./az": 1083,
          "./az.js": 1083,
          "./be": 9808,
          "./be.js": 9808,
          "./bg": 8338,
          "./bg.js": 8338,
          "./bm": 7438,
          "./bm.js": 7438,
          "./bn": 8905,
          "./bn-bd": 6225,
          "./bn-bd.js": 6225,
          "./bn.js": 8905,
          "./bo": 1560,
          "./bo.js": 1560,
          "./br": 1278,
          "./br.js": 1278,
          "./bs": 622,
          "./bs.js": 622,
          "./ca": 2468,
          "./ca.js": 2468,
          "./cs": 5822,
          "./cs.js": 5822,
          "./cv": 877,
          "./cv.js": 877,
          "./cy": 7373,
          "./cy.js": 7373,
          "./da": 4780,
          "./da.js": 4780,
          "./de": 9740,
          "./de-at": 217,
          "./de-at.js": 217,
          "./de-ch": 894,
          "./de-ch.js": 894,
          "./de.js": 9740,
          "./dv": 5300,
          "./dv.js": 5300,
          "./el": 837,
          "./el.js": 837,
          "./en-au": 8348,
          "./en-au.js": 8348,
          "./en-ca": 7925,
          "./en-ca.js": 7925,
          "./en-gb": 2243,
          "./en-gb.js": 2243,
          "./en-ie": 6436,
          "./en-ie.js": 6436,
          "./en-il": 7207,
          "./en-il.js": 7207,
          "./en-in": 4175,
          "./en-in.js": 4175,
          "./en-nz": 6319,
          "./en-nz.js": 6319,
          "./en-sg": 1662,
          "./en-sg.js": 1662,
          "./eo": 2915,
          "./eo.js": 2915,
          "./es": 7093,
          "./es-do": 5251,
          "./es-do.js": 5251,
          "./es-mx": 6112,
          "./es-mx.js": 6112,
          "./es-us": 1146,
          "./es-us.js": 1146,
          "./es.js": 7093,
          "./et": 5603,
          "./et.js": 5603,
          "./eu": 7763,
          "./eu.js": 7763,
          "./fa": 6959,
          "./fa.js": 6959,
          "./fi": 1897,
          "./fi.js": 1897,
          "./fil": 2549,
          "./fil.js": 2549,
          "./fo": 4694,
          "./fo.js": 4694,
          "./fr": 4470,
          "./fr-ca": 3049,
          "./fr-ca.js": 3049,
          "./fr-ch": 2330,
          "./fr-ch.js": 2330,
          "./fr.js": 4470,
          "./fy": 5044,
          "./fy.js": 5044,
          "./ga": 9295,
          "./ga.js": 9295,
          "./gd": 2101,
          "./gd.js": 2101,
          "./gl": 8794,
          "./gl.js": 8794,
          "./gom-deva": 7884,
          "./gom-deva.js": 7884,
          "./gom-latn": 3168,
          "./gom-latn.js": 3168,
          "./gu": 5349,
          "./gu.js": 5349,
          "./he": 4206,
          "./he.js": 4206,
          "./hi": 94,
          "./hi.js": 94,
          "./hr": 316,
          "./hr.js": 316,
          "./hu": 2138,
          "./hu.js": 2138,
          "./hy-am": 1423,
          "./hy-am.js": 1423,
          "./id": 9218,
          "./id.js": 9218,
          "./is": 135,
          "./is.js": 135,
          "./it": 626,
          "./it-ch": 150,
          "./it-ch.js": 150,
          "./it.js": 626,
          "./ja": 9183,
          "./ja.js": 9183,
          "./jv": 4286,
          "./jv.js": 4286,
          "./ka": 2105,
          "./ka.js": 2105,
          "./kk": 7772,
          "./kk.js": 7772,
          "./km": 8758,
          "./km.js": 8758,
          "./kn": 9282,
          "./kn.js": 9282,
          "./ko": 3730,
          "./ko.js": 3730,
          "./ku": 1408,
          "./ku.js": 1408,
          "./ky": 3291,
          "./ky.js": 3291,
          "./lb": 6841,
          "./lb.js": 6841,
          "./lo": 5466,
          "./lo.js": 5466,
          "./lt": 7010,
          "./lt.js": 7010,
          "./lv": 7595,
          "./lv.js": 7595,
          "./me": 9861,
          "./me.js": 9861,
          "./mi": 5493,
          "./mi.js": 5493,
          "./mk": 5966,
          "./mk.js": 5966,
          "./ml": 7341,
          "./ml.js": 7341,
          "./mn": 5115,
          "./mn.js": 5115,
          "./mr": 370,
          "./mr.js": 370,
          "./ms": 9847,
          "./ms-my": 1237,
          "./ms-my.js": 1237,
          "./ms.js": 9847,
          "./mt": 2126,
          "./mt.js": 2126,
          "./my": 6165,
          "./my.js": 6165,
          "./nb": 4924,
          "./nb.js": 4924,
          "./ne": 6744,
          "./ne.js": 6744,
          "./nl": 3901,
          "./nl-be": 9814,
          "./nl-be.js": 9814,
          "./nl.js": 3901,
          "./nn": 3877,
          "./nn.js": 3877,
          "./oc-lnc": 2135,
          "./oc-lnc.js": 2135,
          "./pa-in": 5858,
          "./pa-in.js": 5858,
          "./pl": 4495,
          "./pl.js": 4495,
          "./pt": 9520,
          "./pt-br": 7971,
          "./pt-br.js": 7971,
          "./pt.js": 9520,
          "./ro": 6459,
          "./ro.js": 6459,
          "./ru": 238,
          "./ru.js": 238,
          "./sd": 950,
          "./sd.js": 950,
          "./se": 490,
          "./se.js": 490,
          "./si": 124,
          "./si.js": 124,
          "./sk": 4249,
          "./sk.js": 4249,
          "./sl": 4985,
          "./sl.js": 4985,
          "./sq": 1104,
          "./sq.js": 1104,
          "./sr": 9131,
          "./sr-cyrl": 9915,
          "./sr-cyrl.js": 9915,
          "./sr.js": 9131,
          "./ss": 5893,
          "./ss.js": 5893,
          "./sv": 8760,
          "./sv.js": 8760,
          "./sw": 1172,
          "./sw.js": 1172,
          "./ta": 7333,
          "./ta.js": 7333,
          "./te": 3110,
          "./te.js": 3110,
          "./tet": 2095,
          "./tet.js": 2095,
          "./tg": 7321,
          "./tg.js": 7321,
          "./th": 9041,
          "./th.js": 9041,
          "./tk": 9005,
          "./tk.js": 9005,
          "./tl-ph": 5768,
          "./tl-ph.js": 5768,
          "./tlh": 9444,
          "./tlh.js": 9444,
          "./tr": 2397,
          "./tr.js": 2397,
          "./tzl": 8254,
          "./tzl.js": 8254,
          "./tzm": 1106,
          "./tzm-latn": 699,
          "./tzm-latn.js": 699,
          "./tzm.js": 1106,
          "./ug-cn": 9288,
          "./ug-cn.js": 9288,
          "./uk": 7691,
          "./uk.js": 7691,
          "./ur": 3795,
          "./ur.js": 3795,
          "./uz": 6791,
          "./uz-latn": 588,
          "./uz-latn.js": 588,
          "./uz.js": 6791,
          "./vi": 5666,
          "./vi.js": 5666,
          "./x-pseudo": 4378,
          "./x-pseudo.js": 4378,
          "./yo": 5805,
          "./yo.js": 5805,
          "./zh-cn": 3839,
          "./zh-cn.js": 3839,
          "./zh-hk": 5726,
          "./zh-hk.js": 5726,
          "./zh-mo": 9807,
          "./zh-mo.js": 9807,
          "./zh-tw": 4152,
          "./zh-tw.js": 4152,
        };
        function a(e) {
          var t = s(e);
          return n(t);
        }
        function s(e) {
          if (!n.o(r, e)) {
            var t = new Error("Cannot find module '" + e + "'");
            throw ((t.code = "MODULE_NOT_FOUND"), t);
          }
          return r[e];
        }
        ((a.keys = function () {
          return Object.keys(r);
        }),
          (a.resolve = s),
          (e.exports = a),
          (a.id = 6700));
      },
      381: function (e, t, n) {
        (e = n.nmd(e)).exports = (function () {
          "use strict";
          var t, r;
          function a() {
            return t.apply(null, arguments);
          }
          function s(e) {
            return (
              e instanceof Array ||
              "[object Array]" === Object.prototype.toString.call(e)
            );
          }
          function i(e) {
            return (
              null != e &&
              "[object Object]" === Object.prototype.toString.call(e)
            );
          }
          function o(e, t) {
            return Object.prototype.hasOwnProperty.call(e, t);
          }
          function u(e) {
            if (Object.getOwnPropertyNames)
              return 0 === Object.getOwnPropertyNames(e).length;
            var t;
            for (t in e) if (o(e, t)) return !1;
            return !0;
          }
          function d(e) {
            return void 0 === e;
          }
          function l(e) {
            return (
              "number" == typeof e ||
              "[object Number]" === Object.prototype.toString.call(e)
            );
          }
          function c(e) {
            return (
              e instanceof Date ||
              "[object Date]" === Object.prototype.toString.call(e)
            );
          }
          function _(e, t) {
            var n,
              r = [];
            for (n = 0; n < e.length; ++n) r.push(t(e[n], n));
            return r;
          }
          function m(e, t) {
            for (var n in t) o(t, n) && (e[n] = t[n]);
            return (
              o(t, "toString") && (e.toString = t.toString),
              o(t, "valueOf") && (e.valueOf = t.valueOf),
              e
            );
          }
          function h(e, t, n, r) {
            return Dt(e, t, n, r, !0).utc();
          }
          function f(e) {
            return (
              null == e._pf &&
                (e._pf = {
                  empty: !1,
                  unusedTokens: [],
                  unusedInput: [],
                  overflow: -2,
                  charsLeftOver: 0,
                  nullInput: !1,
                  invalidEra: null,
                  invalidMonth: null,
                  invalidFormat: !1,
                  userInvalidated: !1,
                  iso: !1,
                  parsedDateParts: [],
                  era: null,
                  meridiem: null,
                  rfc2822: !1,
                  weekdayMismatch: !1,
                }),
              e._pf
            );
          }
          function p(e) {
            if (null == e._isValid) {
              var t = f(e),
                n = r.call(t.parsedDateParts, function (e) {
                  return null != e;
                }),
                a =
                  !isNaN(e._d.getTime()) &&
                  t.overflow < 0 &&
                  !t.empty &&
                  !t.invalidEra &&
                  !t.invalidMonth &&
                  !t.invalidWeekday &&
                  !t.weekdayMismatch &&
                  !t.nullInput &&
                  !t.invalidFormat &&
                  !t.userInvalidated &&
                  (!t.meridiem || (t.meridiem && n));
              if (
                (e._strict &&
                  (a =
                    a &&
                    0 === t.charsLeftOver &&
                    0 === t.unusedTokens.length &&
                    void 0 === t.bigHour),
                null != Object.isFrozen && Object.isFrozen(e))
              )
                return a;
              e._isValid = a;
            }
            return e._isValid;
          }
          function y(e) {
            var t = h(NaN);
            return (null != e ? m(f(t), e) : (f(t).userInvalidated = !0), t);
          }
          r = Array.prototype.some
            ? Array.prototype.some
            : function (e) {
                var t,
                  n = Object(this),
                  r = n.length >>> 0;
                for (t = 0; t < r; t++)
                  if (t in n && e.call(this, n[t], t, n)) return !0;
                return !1;
              };
          var M = (a.momentProperties = []),
            L = !1;
          function g(e, t) {
            var n, r, a;
            if (
              (d(t._isAMomentObject) ||
                (e._isAMomentObject = t._isAMomentObject),
              d(t._i) || (e._i = t._i),
              d(t._f) || (e._f = t._f),
              d(t._l) || (e._l = t._l),
              d(t._strict) || (e._strict = t._strict),
              d(t._tzm) || (e._tzm = t._tzm),
              d(t._isUTC) || (e._isUTC = t._isUTC),
              d(t._offset) || (e._offset = t._offset),
              d(t._pf) || (e._pf = f(t)),
              d(t._locale) || (e._locale = t._locale),
              M.length > 0)
            )
              for (n = 0; n < M.length; n++)
                d((a = t[(r = M[n])])) || (e[r] = a);
            return e;
          }
          function Y(e) {
            (g(this, e),
              (this._d = new Date(null != e._d ? e._d.getTime() : NaN)),
              this.isValid() || (this._d = new Date(NaN)),
              !1 === L && ((L = !0), a.updateOffset(this), (L = !1)));
          }
          function v(e) {
            return e instanceof Y || (null != e && null != e._isAMomentObject);
          }
          function k(e) {
            !1 === a.suppressDeprecationWarnings &&
              "undefined" != typeof console &&
              console.warn &&
              console.warn("Deprecation warning: " + e);
          }
          function w(e, t) {
            var n = !0;
            return m(function () {
              if (
                (null != a.deprecationHandler && a.deprecationHandler(null, e),
                n)
              ) {
                var r,
                  s,
                  i,
                  u = [];
                for (s = 0; s < arguments.length; s++) {
                  if (((r = ""), "object" == typeof arguments[s])) {
                    for (i in ((r += "\n[" + s + "] "), arguments[0]))
                      o(arguments[0], i) &&
                        (r += i + ": " + arguments[0][i] + ", ");
                    r = r.slice(0, -2);
                  } else r = arguments[s];
                  u.push(r);
                }
                (k(
                  e +
                    "\nArguments: " +
                    Array.prototype.slice.call(u).join("") +
                    "\n" +
                    new Error().stack,
                ),
                  (n = !1));
              }
              return t.apply(this, arguments);
            }, t);
          }
          var D,
            b = {};
          function T(e, t) {
            (null != a.deprecationHandler && a.deprecationHandler(e, t),
              b[e] || (k(t), (b[e] = !0)));
          }
          function S(e) {
            return (
              ("undefined" != typeof Function && e instanceof Function) ||
              "[object Function]" === Object.prototype.toString.call(e)
            );
          }
          function x(e, t) {
            var n,
              r = m({}, e);
            for (n in t)
              o(t, n) &&
                (i(e[n]) && i(t[n])
                  ? ((r[n] = {}), m(r[n], e[n]), m(r[n], t[n]))
                  : null != t[n]
                    ? (r[n] = t[n])
                    : delete r[n]);
            for (n in e) o(e, n) && !o(t, n) && i(e[n]) && (r[n] = m({}, r[n]));
            return r;
          }
          function j(e) {
            null != e && this.set(e);
          }
          ((a.suppressDeprecationWarnings = !1),
            (a.deprecationHandler = null),
            (D = Object.keys
              ? Object.keys
              : function (e) {
                  var t,
                    n = [];
                  for (t in e) o(e, t) && n.push(t);
                  return n;
                }));
          function H(e, t, n) {
            var r = "" + Math.abs(e),
              a = t - r.length;
            return (
              (e >= 0 ? (n ? "+" : "") : "-") +
              Math.pow(10, Math.max(0, a)).toString().substr(1) +
              r
            );
          }
          var O =
              /(\[[^\[]*\])|(\\)?([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g,
            P = /(\[[^\[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g,
            E = {},
            A = {};
          function W(e, t, n, r) {
            var a = r;
            ("string" == typeof r &&
              (a = function () {
                return this[r]();
              }),
              e && (A[e] = a),
              t &&
                (A[t[0]] = function () {
                  return H(a.apply(this, arguments), t[1], t[2]);
                }),
              n &&
                (A[n] = function () {
                  return this.localeData().ordinal(a.apply(this, arguments), e);
                }));
          }
          function C(e, t) {
            return e.isValid()
              ? ((t = F(t, e.localeData())),
                (E[t] =
                  E[t] ||
                  (function (e) {
                    var t,
                      n,
                      r,
                      a = e.match(O);
                    for (t = 0, n = a.length; t < n; t++)
                      A[a[t]]
                        ? (a[t] = A[a[t]])
                        : (a[t] = (r = a[t]).match(/\[[\s\S]/)
                            ? r.replace(/^\[|\]$/g, "")
                            : r.replace(/\\/g, ""));
                    return function (t) {
                      var r,
                        s = "";
                      for (r = 0; r < n; r++)
                        s += S(a[r]) ? a[r].call(t, e) : a[r];
                      return s;
                    };
                  })(t)),
                E[t](e))
              : e.localeData().invalidDate();
          }
          function F(e, t) {
            var n = 5;
            function r(e) {
              return t.longDateFormat(e) || e;
            }
            for (P.lastIndex = 0; n >= 0 && P.test(e); )
              ((e = e.replace(P, r)), (P.lastIndex = 0), (n -= 1));
            return e;
          }
          var N = {};
          function R(e, t) {
            var n = e.toLowerCase();
            N[n] = N[n + "s"] = N[t] = e;
          }
          function z(e) {
            return "string" == typeof e ? N[e] || N[e.toLowerCase()] : void 0;
          }
          function I(e) {
            var t,
              n,
              r = {};
            for (n in e) o(e, n) && (t = z(n)) && (r[t] = e[n]);
            return r;
          }
          var q = {};
          function J(e, t) {
            q[e] = t;
          }
          function B(e) {
            return (e % 4 == 0 && e % 100 != 0) || e % 400 == 0;
          }
          function U(e) {
            return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
          }
          function K(e) {
            var t = +e,
              n = 0;
            return (0 !== t && isFinite(t) && (n = U(t)), n);
          }
          function G(e, t) {
            return function (n) {
              return null != n
                ? ($(this, e, n), a.updateOffset(this, t), this)
                : V(this, e);
            };
          }
          function V(e, t) {
            return e.isValid()
              ? e._d["get" + (e._isUTC ? "UTC" : "") + t]()
              : NaN;
          }
          function $(e, t, n) {
            e.isValid() &&
              !isNaN(n) &&
              ("FullYear" === t &&
              B(e.year()) &&
              1 === e.month() &&
              29 === e.date()
                ? ((n = K(n)),
                  e._d["set" + (e._isUTC ? "UTC" : "") + t](
                    n,
                    e.month(),
                    ve(n, e.month()),
                  ))
                : e._d["set" + (e._isUTC ? "UTC" : "") + t](n));
          }
          var Z,
            X = /\d/,
            Q = /\d\d/,
            ee = /\d{3}/,
            te = /\d{4}/,
            ne = /[+-]?\d{6}/,
            re = /\d\d?/,
            ae = /\d\d\d\d?/,
            se = /\d\d\d\d\d\d?/,
            ie = /\d{1,3}/,
            oe = /\d{1,4}/,
            ue = /[+-]?\d{1,6}/,
            de = /\d+/,
            le = /[+-]?\d+/,
            ce = /Z|[+-]\d\d:?\d\d/gi,
            _e = /Z|[+-]\d\d(?::?\d\d)?/gi,
            me =
              /[0-9]{0,256}['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFF07\uFF10-\uFFEF]{1,256}|[\u0600-\u06FF\/]{1,256}(\s*?[\u0600-\u06FF]{1,256}){1,2}/i;
          function he(e, t, n) {
            Z[e] = S(t)
              ? t
              : function (e, r) {
                  return e && n ? n : t;
                };
          }
          function fe(e, t) {
            return o(Z, e)
              ? Z[e](t._strict, t._locale)
              : new RegExp(
                  pe(
                    e
                      .replace("\\", "")
                      .replace(
                        /\\(\[)|\\(\])|\[([^\]\[]*)\]|\\(.)/g,
                        function (e, t, n, r, a) {
                          return t || n || r || a;
                        },
                      ),
                  ),
                );
          }
          function pe(e) {
            return e.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
          }
          Z = {};
          var ye = {};
          function Me(e, t) {
            var n,
              r = t;
            for (
              "string" == typeof e && (e = [e]),
                l(t) &&
                  (r = function (e, n) {
                    n[t] = K(e);
                  }),
                n = 0;
              n < e.length;
              n++
            )
              ye[e[n]] = r;
          }
          function Le(e, t) {
            Me(e, function (e, n, r, a) {
              ((r._w = r._w || {}), t(e, r._w, r, a));
            });
          }
          function ge(e, t, n) {
            null != t && o(ye, e) && ye[e](t, n._a, n, e);
          }
          var Ye;
          function ve(e, t) {
            if (isNaN(e) || isNaN(t)) return NaN;
            var n,
              r = ((t % (n = 12)) + n) % n;
            return (
              (e += (t - r) / 12),
              1 === r ? (B(e) ? 29 : 28) : 31 - ((r % 7) % 2)
            );
          }
          ((Ye = Array.prototype.indexOf
            ? Array.prototype.indexOf
            : function (e) {
                var t;
                for (t = 0; t < this.length; ++t) if (this[t] === e) return t;
                return -1;
              }),
            W("M", ["MM", 2], "Mo", function () {
              return this.month() + 1;
            }),
            W("MMM", 0, 0, function (e) {
              return this.localeData().monthsShort(this, e);
            }),
            W("MMMM", 0, 0, function (e) {
              return this.localeData().months(this, e);
            }),
            R("month", "M"),
            J("month", 8),
            he("M", re),
            he("MM", re, Q),
            he("MMM", function (e, t) {
              return t.monthsShortRegex(e);
            }),
            he("MMMM", function (e, t) {
              return t.monthsRegex(e);
            }),
            Me(["M", "MM"], function (e, t) {
              t[1] = K(e) - 1;
            }),
            Me(["MMM", "MMMM"], function (e, t, n, r) {
              var a = n._locale.monthsParse(e, r, n._strict);
              null != a ? (t[1] = a) : (f(n).invalidMonth = e);
            }));
          var ke =
              "January_February_March_April_May_June_July_August_September_October_November_December".split(
                "_",
              ),
            we = "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            De = /D[oD]?(\[[^\[\]]*\]|\s)+MMMM?/,
            be = me,
            Te = me;
          function Se(e, t, n) {
            var r,
              a,
              s,
              i = e.toLocaleLowerCase();
            if (!this._monthsParse)
              for (
                this._monthsParse = [],
                  this._longMonthsParse = [],
                  this._shortMonthsParse = [],
                  r = 0;
                r < 12;
                ++r
              )
                ((s = h([2e3, r])),
                  (this._shortMonthsParse[r] = this.monthsShort(
                    s,
                    "",
                  ).toLocaleLowerCase()),
                  (this._longMonthsParse[r] = this.months(
                    s,
                    "",
                  ).toLocaleLowerCase()));
            return n
              ? "MMM" === t
                ? -1 !== (a = Ye.call(this._shortMonthsParse, i))
                  ? a
                  : null
                : -1 !== (a = Ye.call(this._longMonthsParse, i))
                  ? a
                  : null
              : "MMM" === t
                ? -1 !== (a = Ye.call(this._shortMonthsParse, i)) ||
                  -1 !== (a = Ye.call(this._longMonthsParse, i))
                  ? a
                  : null
                : -1 !== (a = Ye.call(this._longMonthsParse, i)) ||
                    -1 !== (a = Ye.call(this._shortMonthsParse, i))
                  ? a
                  : null;
          }
          function xe(e, t) {
            var n;
            if (!e.isValid()) return e;
            if ("string" == typeof t)
              if (/^\d+$/.test(t)) t = K(t);
              else if (!l((t = e.localeData().monthsParse(t)))) return e;
            return (
              (n = Math.min(e.date(), ve(e.year(), t))),
              e._d["set" + (e._isUTC ? "UTC" : "") + "Month"](t, n),
              e
            );
          }
          function je(e) {
            return null != e
              ? (xe(this, e), a.updateOffset(this, !0), this)
              : V(this, "Month");
          }
          function He() {
            function e(e, t) {
              return t.length - e.length;
            }
            var t,
              n,
              r = [],
              a = [],
              s = [];
            for (t = 0; t < 12; t++)
              ((n = h([2e3, t])),
                r.push(this.monthsShort(n, "")),
                a.push(this.months(n, "")),
                s.push(this.months(n, "")),
                s.push(this.monthsShort(n, "")));
            for (r.sort(e), a.sort(e), s.sort(e), t = 0; t < 12; t++)
              ((r[t] = pe(r[t])), (a[t] = pe(a[t])));
            for (t = 0; t < 24; t++) s[t] = pe(s[t]);
            ((this._monthsRegex = new RegExp("^(" + s.join("|") + ")", "i")),
              (this._monthsShortRegex = this._monthsRegex),
              (this._monthsStrictRegex = new RegExp(
                "^(" + a.join("|") + ")",
                "i",
              )),
              (this._monthsShortStrictRegex = new RegExp(
                "^(" + r.join("|") + ")",
                "i",
              )));
          }
          function Oe(e) {
            return B(e) ? 366 : 365;
          }
          (W("Y", 0, 0, function () {
            var e = this.year();
            return e <= 9999 ? H(e, 4) : "+" + e;
          }),
            W(0, ["YY", 2], 0, function () {
              return this.year() % 100;
            }),
            W(0, ["YYYY", 4], 0, "year"),
            W(0, ["YYYYY", 5], 0, "year"),
            W(0, ["YYYYYY", 6, !0], 0, "year"),
            R("year", "y"),
            J("year", 1),
            he("Y", le),
            he("YY", re, Q),
            he("YYYY", oe, te),
            he("YYYYY", ue, ne),
            he("YYYYYY", ue, ne),
            Me(["YYYYY", "YYYYYY"], 0),
            Me("YYYY", function (e, t) {
              t[0] = 2 === e.length ? a.parseTwoDigitYear(e) : K(e);
            }),
            Me("YY", function (e, t) {
              t[0] = a.parseTwoDigitYear(e);
            }),
            Me("Y", function (e, t) {
              t[0] = parseInt(e, 10);
            }),
            (a.parseTwoDigitYear = function (e) {
              return K(e) + (K(e) > 68 ? 1900 : 2e3);
            }));
          var Pe = G("FullYear", !0);
          function Ee(e, t, n, r, a, s, i) {
            var o;
            return (
              e < 100 && e >= 0
                ? ((o = new Date(e + 400, t, n, r, a, s, i)),
                  isFinite(o.getFullYear()) && o.setFullYear(e))
                : (o = new Date(e, t, n, r, a, s, i)),
              o
            );
          }
          function Ae(e) {
            var t, n;
            return (
              e < 100 && e >= 0
                ? (((n = Array.prototype.slice.call(arguments))[0] = e + 400),
                  (t = new Date(Date.UTC.apply(null, n))),
                  isFinite(t.getUTCFullYear()) && t.setUTCFullYear(e))
                : (t = new Date(Date.UTC.apply(null, arguments))),
              t
            );
          }
          function We(e, t, n) {
            var r = 7 + t - n;
            return (-(7 + Ae(e, 0, r).getUTCDay() - t) % 7) + r - 1;
          }
          function Ce(e, t, n, r, a) {
            var s,
              i,
              o = 1 + 7 * (t - 1) + ((7 + n - r) % 7) + We(e, r, a);
            return (
              o <= 0
                ? (i = Oe((s = e - 1)) + o)
                : o > Oe(e)
                  ? ((s = e + 1), (i = o - Oe(e)))
                  : ((s = e), (i = o)),
              { year: s, dayOfYear: i }
            );
          }
          function Fe(e, t, n) {
            var r,
              a,
              s = We(e.year(), t, n),
              i = Math.floor((e.dayOfYear() - s - 1) / 7) + 1;
            return (
              i < 1
                ? (r = i + Ne((a = e.year() - 1), t, n))
                : i > Ne(e.year(), t, n)
                  ? ((r = i - Ne(e.year(), t, n)), (a = e.year() + 1))
                  : ((a = e.year()), (r = i)),
              { week: r, year: a }
            );
          }
          function Ne(e, t, n) {
            var r = We(e, t, n),
              a = We(e + 1, t, n);
            return (Oe(e) - r + a) / 7;
          }
          (W("w", ["ww", 2], "wo", "week"),
            W("W", ["WW", 2], "Wo", "isoWeek"),
            R("week", "w"),
            R("isoWeek", "W"),
            J("week", 5),
            J("isoWeek", 5),
            he("w", re),
            he("ww", re, Q),
            he("W", re),
            he("WW", re, Q),
            Le(["w", "ww", "W", "WW"], function (e, t, n, r) {
              t[r.substr(0, 1)] = K(e);
            }));
          function Re(e, t) {
            return e.slice(t, 7).concat(e.slice(0, t));
          }
          (W("d", 0, "do", "day"),
            W("dd", 0, 0, function (e) {
              return this.localeData().weekdaysMin(this, e);
            }),
            W("ddd", 0, 0, function (e) {
              return this.localeData().weekdaysShort(this, e);
            }),
            W("dddd", 0, 0, function (e) {
              return this.localeData().weekdays(this, e);
            }),
            W("e", 0, 0, "weekday"),
            W("E", 0, 0, "isoWeekday"),
            R("day", "d"),
            R("weekday", "e"),
            R("isoWeekday", "E"),
            J("day", 11),
            J("weekday", 11),
            J("isoWeekday", 11),
            he("d", re),
            he("e", re),
            he("E", re),
            he("dd", function (e, t) {
              return t.weekdaysMinRegex(e);
            }),
            he("ddd", function (e, t) {
              return t.weekdaysShortRegex(e);
            }),
            he("dddd", function (e, t) {
              return t.weekdaysRegex(e);
            }),
            Le(["dd", "ddd", "dddd"], function (e, t, n, r) {
              var a = n._locale.weekdaysParse(e, r, n._strict);
              null != a ? (t.d = a) : (f(n).invalidWeekday = e);
            }),
            Le(["d", "e", "E"], function (e, t, n, r) {
              t[r] = K(e);
            }));
          var ze =
              "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split(
                "_",
              ),
            Ie = "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            qe = "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
            Je = me,
            Be = me,
            Ue = me;
          function Ke(e, t, n) {
            var r,
              a,
              s,
              i = e.toLocaleLowerCase();
            if (!this._weekdaysParse)
              for (
                this._weekdaysParse = [],
                  this._shortWeekdaysParse = [],
                  this._minWeekdaysParse = [],
                  r = 0;
                r < 7;
                ++r
              )
                ((s = h([2e3, 1]).day(r)),
                  (this._minWeekdaysParse[r] = this.weekdaysMin(
                    s,
                    "",
                  ).toLocaleLowerCase()),
                  (this._shortWeekdaysParse[r] = this.weekdaysShort(
                    s,
                    "",
                  ).toLocaleLowerCase()),
                  (this._weekdaysParse[r] = this.weekdays(
                    s,
                    "",
                  ).toLocaleLowerCase()));
            return n
              ? "dddd" === t
                ? -1 !== (a = Ye.call(this._weekdaysParse, i))
                  ? a
                  : null
                : "ddd" === t
                  ? -1 !== (a = Ye.call(this._shortWeekdaysParse, i))
                    ? a
                    : null
                  : -1 !== (a = Ye.call(this._minWeekdaysParse, i))
                    ? a
                    : null
              : "dddd" === t
                ? -1 !== (a = Ye.call(this._weekdaysParse, i)) ||
                  -1 !== (a = Ye.call(this._shortWeekdaysParse, i)) ||
                  -1 !== (a = Ye.call(this._minWeekdaysParse, i))
                  ? a
                  : null
                : "ddd" === t
                  ? -1 !== (a = Ye.call(this._shortWeekdaysParse, i)) ||
                    -1 !== (a = Ye.call(this._weekdaysParse, i)) ||
                    -1 !== (a = Ye.call(this._minWeekdaysParse, i))
                    ? a
                    : null
                  : -1 !== (a = Ye.call(this._minWeekdaysParse, i)) ||
                      -1 !== (a = Ye.call(this._weekdaysParse, i)) ||
                      -1 !== (a = Ye.call(this._shortWeekdaysParse, i))
                    ? a
                    : null;
          }
          function Ge() {
            function e(e, t) {
              return t.length - e.length;
            }
            var t,
              n,
              r,
              a,
              s,
              i = [],
              o = [],
              u = [],
              d = [];
            for (t = 0; t < 7; t++)
              ((n = h([2e3, 1]).day(t)),
                (r = pe(this.weekdaysMin(n, ""))),
                (a = pe(this.weekdaysShort(n, ""))),
                (s = pe(this.weekdays(n, ""))),
                i.push(r),
                o.push(a),
                u.push(s),
                d.push(r),
                d.push(a),
                d.push(s));
            (i.sort(e),
              o.sort(e),
              u.sort(e),
              d.sort(e),
              (this._weekdaysRegex = new RegExp("^(" + d.join("|") + ")", "i")),
              (this._weekdaysShortRegex = this._weekdaysRegex),
              (this._weekdaysMinRegex = this._weekdaysRegex),
              (this._weekdaysStrictRegex = new RegExp(
                "^(" + u.join("|") + ")",
                "i",
              )),
              (this._weekdaysShortStrictRegex = new RegExp(
                "^(" + o.join("|") + ")",
                "i",
              )),
              (this._weekdaysMinStrictRegex = new RegExp(
                "^(" + i.join("|") + ")",
                "i",
              )));
          }
          function Ve() {
            return this.hours() % 12 || 12;
          }
          function $e(e, t) {
            W(e, 0, 0, function () {
              return this.localeData().meridiem(
                this.hours(),
                this.minutes(),
                t,
              );
            });
          }
          function Ze(e, t) {
            return t._meridiemParse;
          }
          (W("H", ["HH", 2], 0, "hour"),
            W("h", ["hh", 2], 0, Ve),
            W("k", ["kk", 2], 0, function () {
              return this.hours() || 24;
            }),
            W("hmm", 0, 0, function () {
              return "" + Ve.apply(this) + H(this.minutes(), 2);
            }),
            W("hmmss", 0, 0, function () {
              return (
                "" +
                Ve.apply(this) +
                H(this.minutes(), 2) +
                H(this.seconds(), 2)
              );
            }),
            W("Hmm", 0, 0, function () {
              return "" + this.hours() + H(this.minutes(), 2);
            }),
            W("Hmmss", 0, 0, function () {
              return (
                "" + this.hours() + H(this.minutes(), 2) + H(this.seconds(), 2)
              );
            }),
            $e("a", !0),
            $e("A", !1),
            R("hour", "h"),
            J("hour", 13),
            he("a", Ze),
            he("A", Ze),
            he("H", re),
            he("h", re),
            he("k", re),
            he("HH", re, Q),
            he("hh", re, Q),
            he("kk", re, Q),
            he("hmm", ae),
            he("hmmss", se),
            he("Hmm", ae),
            he("Hmmss", se),
            Me(["H", "HH"], 3),
            Me(["k", "kk"], function (e, t, n) {
              var r = K(e);
              t[3] = 24 === r ? 0 : r;
            }),
            Me(["a", "A"], function (e, t, n) {
              ((n._isPm = n._locale.isPM(e)), (n._meridiem = e));
            }),
            Me(["h", "hh"], function (e, t, n) {
              ((t[3] = K(e)), (f(n).bigHour = !0));
            }),
            Me("hmm", function (e, t, n) {
              var r = e.length - 2;
              ((t[3] = K(e.substr(0, r))),
                (t[4] = K(e.substr(r))),
                (f(n).bigHour = !0));
            }),
            Me("hmmss", function (e, t, n) {
              var r = e.length - 4,
                a = e.length - 2;
              ((t[3] = K(e.substr(0, r))),
                (t[4] = K(e.substr(r, 2))),
                (t[5] = K(e.substr(a))),
                (f(n).bigHour = !0));
            }),
            Me("Hmm", function (e, t, n) {
              var r = e.length - 2;
              ((t[3] = K(e.substr(0, r))), (t[4] = K(e.substr(r))));
            }),
            Me("Hmmss", function (e, t, n) {
              var r = e.length - 4,
                a = e.length - 2;
              ((t[3] = K(e.substr(0, r))),
                (t[4] = K(e.substr(r, 2))),
                (t[5] = K(e.substr(a))));
            }));
          var Xe = G("Hours", !0);
          var Qe,
            et = {
              calendar: {
                sameDay: "[Today at] LT",
                nextDay: "[Tomorrow at] LT",
                nextWeek: "dddd [at] LT",
                lastDay: "[Yesterday at] LT",
                lastWeek: "[Last] dddd [at] LT",
                sameElse: "L",
              },
              longDateFormat: {
                LTS: "h:mm:ss A",
                LT: "h:mm A",
                L: "MM/DD/YYYY",
                LL: "MMMM D, YYYY",
                LLL: "MMMM D, YYYY h:mm A",
                LLLL: "dddd, MMMM D, YYYY h:mm A",
              },
              invalidDate: "Invalid date",
              ordinal: "%d",
              dayOfMonthOrdinalParse: /\d{1,2}/,
              relativeTime: {
                future: "in %s",
                past: "%s ago",
                s: "a few seconds",
                ss: "%d seconds",
                m: "a minute",
                mm: "%d minutes",
                h: "an hour",
                hh: "%d hours",
                d: "a day",
                dd: "%d days",
                w: "a week",
                ww: "%d weeks",
                M: "a month",
                MM: "%d months",
                y: "a year",
                yy: "%d years",
              },
              months: ke,
              monthsShort: we,
              week: { dow: 0, doy: 6 },
              weekdays: ze,
              weekdaysMin: qe,
              weekdaysShort: Ie,
              meridiemParse: /[ap]\.?m?\.?/i,
            },
            tt = {},
            nt = {};
          function rt(e, t) {
            var n,
              r = Math.min(e.length, t.length);
            for (n = 0; n < r; n += 1) if (e[n] !== t[n]) return n;
            return r;
          }
          function at(e) {
            return e ? e.toLowerCase().replace("_", "-") : e;
          }
          function st(t) {
            var r = null;
            if (void 0 === tt[t] && e && e.exports)
              try {
                ((r = Qe._abbr), n(6700)("./" + t), it(r));
              } catch (e) {
                tt[t] = null;
              }
            return tt[t];
          }
          function it(e, t) {
            var n;
            return (
              e &&
                ((n = d(t) ? ut(e) : ot(e, t))
                  ? (Qe = n)
                  : "undefined" != typeof console &&
                    console.warn &&
                    console.warn(
                      "Locale " + e + " not found. Did you forget to load it?",
                    )),
              Qe._abbr
            );
          }
          function ot(e, t) {
            if (null !== t) {
              var n,
                r = et;
              if (((t.abbr = e), null != tt[e]))
                (T(
                  "defineLocaleOverride",
                  "use moment.updateLocale(localeName, config) to change an existing locale. moment.defineLocale(localeName, config) should only be used for creating a new locale See http://momentjs.com/guides/#/warnings/define-locale/ for more info.",
                ),
                  (r = tt[e]._config));
              else if (null != t.parentLocale)
                if (null != tt[t.parentLocale]) r = tt[t.parentLocale]._config;
                else {
                  if (null == (n = st(t.parentLocale)))
                    return (
                      nt[t.parentLocale] || (nt[t.parentLocale] = []),
                      nt[t.parentLocale].push({ name: e, config: t }),
                      null
                    );
                  r = n._config;
                }
              return (
                (tt[e] = new j(x(r, t))),
                nt[e] &&
                  nt[e].forEach(function (e) {
                    ot(e.name, e.config);
                  }),
                it(e),
                tt[e]
              );
            }
            return (delete tt[e], null);
          }
          function ut(e) {
            var t;
            if (
              (e && e._locale && e._locale._abbr && (e = e._locale._abbr), !e)
            )
              return Qe;
            if (!s(e)) {
              if ((t = st(e))) return t;
              e = [e];
            }
            return (function (e) {
              for (var t, n, r, a, s = 0; s < e.length; ) {
                for (
                  t = (a = at(e[s]).split("-")).length,
                    n = (n = at(e[s + 1])) ? n.split("-") : null;
                  t > 0;
                ) {
                  if ((r = st(a.slice(0, t).join("-")))) return r;
                  if (n && n.length >= t && rt(a, n) >= t - 1) break;
                  t--;
                }
                s++;
              }
              return Qe;
            })(e);
          }
          function dt(e) {
            var t,
              n = e._a;
            return (
              n &&
                -2 === f(e).overflow &&
                ((t =
                  n[1] < 0 || n[1] > 11
                    ? 1
                    : n[2] < 1 || n[2] > ve(n[0], n[1])
                      ? 2
                      : n[3] < 0 ||
                          n[3] > 24 ||
                          (24 === n[3] &&
                            (0 !== n[4] || 0 !== n[5] || 0 !== n[6]))
                        ? 3
                        : n[4] < 0 || n[4] > 59
                          ? 4
                          : n[5] < 0 || n[5] > 59
                            ? 5
                            : n[6] < 0 || n[6] > 999
                              ? 6
                              : -1),
                f(e)._overflowDayOfYear && (t < 0 || t > 2) && (t = 2),
                f(e)._overflowWeeks && -1 === t && (t = 7),
                f(e)._overflowWeekday && -1 === t && (t = 8),
                (f(e).overflow = t)),
              e
            );
          }
          var lt =
              /^\s*((?:[+-]\d{6}|\d{4})-(?:\d\d-\d\d|W\d\d-\d|W\d\d|\d\d\d|\d\d))(?:(T| )(\d\d(?::\d\d(?::\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|\s*Z)?)?$/,
            ct =
              /^\s*((?:[+-]\d{6}|\d{4})(?:\d\d\d\d|W\d\d\d|W\d\d|\d\d\d|\d\d|))(?:(T| )(\d\d(?:\d\d(?:\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|\s*Z)?)?$/,
            _t = /Z|[+-]\d\d(?::?\d\d)?/,
            mt = [
              ["YYYYYY-MM-DD", /[+-]\d{6}-\d\d-\d\d/],
              ["YYYY-MM-DD", /\d{4}-\d\d-\d\d/],
              ["GGGG-[W]WW-E", /\d{4}-W\d\d-\d/],
              ["GGGG-[W]WW", /\d{4}-W\d\d/, !1],
              ["YYYY-DDD", /\d{4}-\d{3}/],
              ["YYYY-MM", /\d{4}-\d\d/, !1],
              ["YYYYYYMMDD", /[+-]\d{10}/],
              ["YYYYMMDD", /\d{8}/],
              ["GGGG[W]WWE", /\d{4}W\d{3}/],
              ["GGGG[W]WW", /\d{4}W\d{2}/, !1],
              ["YYYYDDD", /\d{7}/],
              ["YYYYMM", /\d{6}/, !1],
              ["YYYY", /\d{4}/, !1],
            ],
            ht = [
              ["HH:mm:ss.SSSS", /\d\d:\d\d:\d\d\.\d+/],
              ["HH:mm:ss,SSSS", /\d\d:\d\d:\d\d,\d+/],
              ["HH:mm:ss", /\d\d:\d\d:\d\d/],
              ["HH:mm", /\d\d:\d\d/],
              ["HHmmss.SSSS", /\d\d\d\d\d\d\.\d+/],
              ["HHmmss,SSSS", /\d\d\d\d\d\d,\d+/],
              ["HHmmss", /\d\d\d\d\d\d/],
              ["HHmm", /\d\d\d\d/],
              ["HH", /\d\d/],
            ],
            ft = /^\/?Date\((-?\d+)/i,
            pt =
              /^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|([+-]\d{4}))$/,
            yt = {
              UT: 0,
              GMT: 0,
              EDT: -240,
              EST: -300,
              CDT: -300,
              CST: -360,
              MDT: -360,
              MST: -420,
              PDT: -420,
              PST: -480,
            };
          function Mt(e) {
            var t,
              n,
              r,
              a,
              s,
              i,
              o = e._i,
              u = lt.exec(o) || ct.exec(o);
            if (u) {
              for (f(e).iso = !0, t = 0, n = mt.length; t < n; t++)
                if (mt[t][1].exec(u[1])) {
                  ((a = mt[t][0]), (r = !1 !== mt[t][2]));
                  break;
                }
              if (null == a) return void (e._isValid = !1);
              if (u[3]) {
                for (t = 0, n = ht.length; t < n; t++)
                  if (ht[t][1].exec(u[3])) {
                    s = (u[2] || " ") + ht[t][0];
                    break;
                  }
                if (null == s) return void (e._isValid = !1);
              }
              if (!r && null != s) return void (e._isValid = !1);
              if (u[4]) {
                if (!_t.exec(u[4])) return void (e._isValid = !1);
                i = "Z";
              }
              ((e._f = a + (s || "") + (i || "")), kt(e));
            } else e._isValid = !1;
          }
          function Lt(e) {
            var t = parseInt(e, 10);
            return t <= 49 ? 2e3 + t : t <= 999 ? 1900 + t : t;
          }
          function gt(e) {
            var t,
              n,
              r,
              a,
              s,
              i,
              o,
              u,
              d = pt.exec(
                e._i
                  .replace(/\([^)]*\)|[\n\t]/g, " ")
                  .replace(/(\s\s+)/g, " ")
                  .replace(/^\s\s*/, "")
                  .replace(/\s\s*$/, ""),
              );
            if (d) {
              if (
                ((n = d[4]),
                (r = d[3]),
                (a = d[2]),
                (s = d[5]),
                (i = d[6]),
                (o = d[7]),
                (u = [
                  Lt(n),
                  we.indexOf(r),
                  parseInt(a, 10),
                  parseInt(s, 10),
                  parseInt(i, 10),
                ]),
                o && u.push(parseInt(o, 10)),
                (t = u),
                !(function (e, t, n) {
                  return (
                    !e ||
                    Ie.indexOf(e) === new Date(t[0], t[1], t[2]).getDay() ||
                    ((f(n).weekdayMismatch = !0), (n._isValid = !1), !1)
                  );
                })(d[1], t, e))
              )
                return;
              ((e._a = t),
                (e._tzm = (function (e, t, n) {
                  if (e) return yt[e];
                  if (t) return 0;
                  var r = parseInt(n, 10),
                    a = r % 100;
                  return ((r - a) / 100) * 60 + a;
                })(d[8], d[9], d[10])),
                (e._d = Ae.apply(null, e._a)),
                e._d.setUTCMinutes(e._d.getUTCMinutes() - e._tzm),
                (f(e).rfc2822 = !0));
            } else e._isValid = !1;
          }
          function Yt(e, t, n) {
            return null != e ? e : null != t ? t : n;
          }
          function vt(e) {
            var t,
              n,
              r,
              s,
              i,
              o = [];
            if (!e._d) {
              for (
                r = (function (e) {
                  var t = new Date(a.now());
                  return e._useUTC
                    ? [t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()]
                    : [t.getFullYear(), t.getMonth(), t.getDate()];
                })(e),
                  e._w &&
                    null == e._a[2] &&
                    null == e._a[1] &&
                    (function (e) {
                      var t, n, r, a, s, i, o, u, d;
                      (null != (t = e._w).GG || null != t.W || null != t.E
                        ? ((s = 1),
                          (i = 4),
                          (n = Yt(t.GG, e._a[0], Fe(bt(), 1, 4).year)),
                          (r = Yt(t.W, 1)),
                          ((a = Yt(t.E, 1)) < 1 || a > 7) && (u = !0))
                        : ((s = e._locale._week.dow),
                          (i = e._locale._week.doy),
                          (d = Fe(bt(), s, i)),
                          (n = Yt(t.gg, e._a[0], d.year)),
                          (r = Yt(t.w, d.week)),
                          null != t.d
                            ? ((a = t.d) < 0 || a > 6) && (u = !0)
                            : null != t.e
                              ? ((a = t.e + s),
                                (t.e < 0 || t.e > 6) && (u = !0))
                              : (a = s)),
                        r < 1 || r > Ne(n, s, i)
                          ? (f(e)._overflowWeeks = !0)
                          : null != u
                            ? (f(e)._overflowWeekday = !0)
                            : ((o = Ce(n, r, a, s, i)),
                              (e._a[0] = o.year),
                              (e._dayOfYear = o.dayOfYear)));
                    })(e),
                  null != e._dayOfYear &&
                    ((i = Yt(e._a[0], r[0])),
                    (e._dayOfYear > Oe(i) || 0 === e._dayOfYear) &&
                      (f(e)._overflowDayOfYear = !0),
                    (n = Ae(i, 0, e._dayOfYear)),
                    (e._a[1] = n.getUTCMonth()),
                    (e._a[2] = n.getUTCDate())),
                  t = 0;
                t < 3 && null == e._a[t];
                ++t
              )
                e._a[t] = o[t] = r[t];
              for (; t < 7; t++)
                e._a[t] = o[t] = null == e._a[t] ? (2 === t ? 1 : 0) : e._a[t];
              (24 === e._a[3] &&
                0 === e._a[4] &&
                0 === e._a[5] &&
                0 === e._a[6] &&
                ((e._nextDay = !0), (e._a[3] = 0)),
                (e._d = (e._useUTC ? Ae : Ee).apply(null, o)),
                (s = e._useUTC ? e._d.getUTCDay() : e._d.getDay()),
                null != e._tzm &&
                  e._d.setUTCMinutes(e._d.getUTCMinutes() - e._tzm),
                e._nextDay && (e._a[3] = 24),
                e._w &&
                  void 0 !== e._w.d &&
                  e._w.d !== s &&
                  (f(e).weekdayMismatch = !0));
            }
          }
          function kt(e) {
            if (e._f !== a.ISO_8601)
              if (e._f !== a.RFC_2822) {
                ((e._a = []), (f(e).empty = !0));
                var t,
                  n,
                  r,
                  s,
                  i,
                  o,
                  u = "" + e._i,
                  d = u.length,
                  l = 0;
                for (
                  r = F(e._f, e._locale).match(O) || [], t = 0;
                  t < r.length;
                  t++
                )
                  ((s = r[t]),
                    (n = (u.match(fe(s, e)) || [])[0]) &&
                      ((i = u.substr(0, u.indexOf(n))).length > 0 &&
                        f(e).unusedInput.push(i),
                      (u = u.slice(u.indexOf(n) + n.length)),
                      (l += n.length)),
                    A[s]
                      ? (n ? (f(e).empty = !1) : f(e).unusedTokens.push(s),
                        ge(s, n, e))
                      : e._strict && !n && f(e).unusedTokens.push(s));
                ((f(e).charsLeftOver = d - l),
                  u.length > 0 && f(e).unusedInput.push(u),
                  e._a[3] <= 12 &&
                    !0 === f(e).bigHour &&
                    e._a[3] > 0 &&
                    (f(e).bigHour = void 0),
                  (f(e).parsedDateParts = e._a.slice(0)),
                  (f(e).meridiem = e._meridiem),
                  (e._a[3] = (function (e, t, n) {
                    var r;
                    return null == n
                      ? t
                      : null != e.meridiemHour
                        ? e.meridiemHour(t, n)
                        : null != e.isPM
                          ? ((r = e.isPM(n)) && t < 12 && (t += 12),
                            r || 12 !== t || (t = 0),
                            t)
                          : t;
                  })(e._locale, e._a[3], e._meridiem)),
                  null !== (o = f(e).era) &&
                    (e._a[0] = e._locale.erasConvertYear(o, e._a[0])),
                  vt(e),
                  dt(e));
              } else gt(e);
            else Mt(e);
          }
          function wt(e) {
            var t = e._i,
              n = e._f;
            return (
              (e._locale = e._locale || ut(e._l)),
              null === t || (void 0 === n && "" === t)
                ? y({ nullInput: !0 })
                : ("string" == typeof t && (e._i = t = e._locale.preparse(t)),
                  v(t)
                    ? new Y(dt(t))
                    : (c(t)
                        ? (e._d = t)
                        : s(n)
                          ? (function (e) {
                              var t,
                                n,
                                r,
                                a,
                                s,
                                i,
                                o = !1;
                              if (0 === e._f.length)
                                return (
                                  (f(e).invalidFormat = !0),
                                  void (e._d = new Date(NaN))
                                );
                              for (a = 0; a < e._f.length; a++)
                                ((s = 0),
                                  (i = !1),
                                  (t = g({}, e)),
                                  null != e._useUTC && (t._useUTC = e._useUTC),
                                  (t._f = e._f[a]),
                                  kt(t),
                                  p(t) && (i = !0),
                                  (s += f(t).charsLeftOver),
                                  (s += 10 * f(t).unusedTokens.length),
                                  (f(t).score = s),
                                  o
                                    ? s < r && ((r = s), (n = t))
                                    : (null == r || s < r || i) &&
                                      ((r = s), (n = t), i && (o = !0)));
                              m(e, n || t);
                            })(e)
                          : n
                            ? kt(e)
                            : (function (e) {
                                var t = e._i;
                                d(t)
                                  ? (e._d = new Date(a.now()))
                                  : c(t)
                                    ? (e._d = new Date(t.valueOf()))
                                    : "string" == typeof t
                                      ? (function (e) {
                                          var t = ft.exec(e._i);
                                          null === t
                                            ? (Mt(e),
                                              !1 === e._isValid &&
                                                (delete e._isValid,
                                                gt(e),
                                                !1 === e._isValid &&
                                                  (delete e._isValid,
                                                  e._strict
                                                    ? (e._isValid = !1)
                                                    : a.createFromInputFallback(
                                                        e,
                                                      ))))
                                            : (e._d = new Date(+t[1]));
                                        })(e)
                                      : s(t)
                                        ? ((e._a = _(t.slice(0), function (e) {
                                            return parseInt(e, 10);
                                          })),
                                          vt(e))
                                        : i(t)
                                          ? (function (e) {
                                              if (!e._d) {
                                                var t = I(e._i),
                                                  n =
                                                    void 0 === t.day
                                                      ? t.date
                                                      : t.day;
                                                ((e._a = _(
                                                  [
                                                    t.year,
                                                    t.month,
                                                    n,
                                                    t.hour,
                                                    t.minute,
                                                    t.second,
                                                    t.millisecond,
                                                  ],
                                                  function (e) {
                                                    return e && parseInt(e, 10);
                                                  },
                                                )),
                                                  vt(e));
                                              }
                                            })(e)
                                          : l(t)
                                            ? (e._d = new Date(t))
                                            : a.createFromInputFallback(e);
                              })(e),
                      p(e) || (e._d = null),
                      e))
            );
          }
          function Dt(e, t, n, r, a) {
            var o,
              d = {};
            return (
              (!0 !== t && !1 !== t) || ((r = t), (t = void 0)),
              (!0 !== n && !1 !== n) || ((r = n), (n = void 0)),
              ((i(e) && u(e)) || (s(e) && 0 === e.length)) && (e = void 0),
              (d._isAMomentObject = !0),
              (d._useUTC = d._isUTC = a),
              (d._l = n),
              (d._i = e),
              (d._f = t),
              (d._strict = r),
              (o = new Y(dt(wt(d))))._nextDay &&
                (o.add(1, "d"), (o._nextDay = void 0)),
              o
            );
          }
          function bt(e, t, n, r) {
            return Dt(e, t, n, r, !1);
          }
          ((a.createFromInputFallback = w(
            "value provided is not in a recognized RFC2822 or ISO format. moment construction falls back to js Date(), which is not reliable across all browsers and versions. Non RFC2822/ISO date formats are discouraged. Please refer to http://momentjs.com/guides/#/warnings/js-date/ for more info.",
            function (e) {
              e._d = new Date(e._i + (e._useUTC ? " UTC" : ""));
            },
          )),
            (a.ISO_8601 = function () {}),
            (a.RFC_2822 = function () {}));
          var Tt = w(
              "moment().min is deprecated, use moment.max instead. http://momentjs.com/guides/#/warnings/min-max/",
              function () {
                var e = bt.apply(null, arguments);
                return this.isValid() && e.isValid()
                  ? e < this
                    ? this
                    : e
                  : y();
              },
            ),
            St = w(
              "moment().max is deprecated, use moment.min instead. http://momentjs.com/guides/#/warnings/min-max/",
              function () {
                var e = bt.apply(null, arguments);
                return this.isValid() && e.isValid()
                  ? e > this
                    ? this
                    : e
                  : y();
              },
            );
          function xt(e, t) {
            var n, r;
            if ((1 === t.length && s(t[0]) && (t = t[0]), !t.length))
              return bt();
            for (n = t[0], r = 1; r < t.length; ++r)
              (t[r].isValid() && !t[r][e](n)) || (n = t[r]);
            return n;
          }
          var jt = [
            "year",
            "quarter",
            "month",
            "week",
            "day",
            "hour",
            "minute",
            "second",
            "millisecond",
          ];
          function Ht(e) {
            var t = I(e),
              n = t.year || 0,
              r = t.quarter || 0,
              a = t.month || 0,
              s = t.week || t.isoWeek || 0,
              i = t.day || 0,
              u = t.hour || 0,
              d = t.minute || 0,
              l = t.second || 0,
              c = t.millisecond || 0;
            ((this._isValid = (function (e) {
              var t,
                n,
                r = !1;
              for (t in e)
                if (
                  o(e, t) &&
                  (-1 === Ye.call(jt, t) || (null != e[t] && isNaN(e[t])))
                )
                  return !1;
              for (n = 0; n < jt.length; ++n)
                if (e[jt[n]]) {
                  if (r) return !1;
                  parseFloat(e[jt[n]]) !== K(e[jt[n]]) && (r = !0);
                }
              return !0;
            })(t)),
              (this._milliseconds = +c + 1e3 * l + 6e4 * d + 1e3 * u * 60 * 60),
              (this._days = +i + 7 * s),
              (this._months = +a + 3 * r + 12 * n),
              (this._data = {}),
              (this._locale = ut()),
              this._bubble());
          }
          function Ot(e) {
            return e instanceof Ht;
          }
          function Pt(e) {
            return e < 0 ? -1 * Math.round(-1 * e) : Math.round(e);
          }
          function Et(e, t) {
            W(e, 0, 0, function () {
              var e = this.utcOffset(),
                n = "+";
              return (
                e < 0 && ((e = -e), (n = "-")),
                n + H(~~(e / 60), 2) + t + H(~~e % 60, 2)
              );
            });
          }
          (Et("Z", ":"),
            Et("ZZ", ""),
            he("Z", _e),
            he("ZZ", _e),
            Me(["Z", "ZZ"], function (e, t, n) {
              ((n._useUTC = !0), (n._tzm = Wt(_e, e)));
            }));
          var At = /([\+\-]|\d\d)/gi;
          function Wt(e, t) {
            var n,
              r,
              a = (t || "").match(e);
            return null === a
              ? null
              : 0 ===
                  (r =
                    60 *
                      (n = ((a[a.length - 1] || []) + "").match(At) || [
                        "-",
                        0,
                        0,
                      ])[1] +
                    K(n[2]))
                ? 0
                : "+" === n[0]
                  ? r
                  : -r;
          }
          function Ct(e, t) {
            var n, r;
            return t._isUTC
              ? ((n = t.clone()),
                (r =
                  (v(e) || c(e) ? e.valueOf() : bt(e).valueOf()) - n.valueOf()),
                n._d.setTime(n._d.valueOf() + r),
                a.updateOffset(n, !1),
                n)
              : bt(e).local();
          }
          function Ft(e) {
            return -Math.round(e._d.getTimezoneOffset());
          }
          function Nt() {
            return !!this.isValid() && this._isUTC && 0 === this._offset;
          }
          a.updateOffset = function () {};
          var Rt = /^(-|\+)?(?:(\d*)[. ])?(\d+):(\d+)(?::(\d+)(\.\d*)?)?$/,
            zt =
              /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/;
          function It(e, t) {
            var n,
              r,
              a,
              s,
              i,
              u,
              d = e,
              c = null;
            return (
              Ot(e)
                ? (d = { ms: e._milliseconds, d: e._days, M: e._months })
                : l(e) || !isNaN(+e)
                  ? ((d = {}), t ? (d[t] = +e) : (d.milliseconds = +e))
                  : (c = Rt.exec(e))
                    ? ((n = "-" === c[1] ? -1 : 1),
                      (d = {
                        y: 0,
                        d: K(c[2]) * n,
                        h: K(c[3]) * n,
                        m: K(c[4]) * n,
                        s: K(c[5]) * n,
                        ms: K(Pt(1e3 * c[6])) * n,
                      }))
                    : (c = zt.exec(e))
                      ? ((n = "-" === c[1] ? -1 : 1),
                        (d = {
                          y: qt(c[2], n),
                          M: qt(c[3], n),
                          w: qt(c[4], n),
                          d: qt(c[5], n),
                          h: qt(c[6], n),
                          m: qt(c[7], n),
                          s: qt(c[8], n),
                        }))
                      : null == d
                        ? (d = {})
                        : "object" == typeof d &&
                          ("from" in d || "to" in d) &&
                          ((s = bt(d.from)),
                          (i = bt(d.to)),
                          (a =
                            s.isValid() && i.isValid()
                              ? ((i = Ct(i, s)),
                                s.isBefore(i)
                                  ? (u = Jt(s, i))
                                  : (((u = Jt(i, s)).milliseconds =
                                      -u.milliseconds),
                                    (u.months = -u.months)),
                                u)
                              : { milliseconds: 0, months: 0 }),
                          ((d = {}).ms = a.milliseconds),
                          (d.M = a.months)),
              (r = new Ht(d)),
              Ot(e) && o(e, "_locale") && (r._locale = e._locale),
              Ot(e) && o(e, "_isValid") && (r._isValid = e._isValid),
              r
            );
          }
          function qt(e, t) {
            var n = e && parseFloat(e.replace(",", "."));
            return (isNaN(n) ? 0 : n) * t;
          }
          function Jt(e, t) {
            var n = {};
            return (
              (n.months = t.month() - e.month() + 12 * (t.year() - e.year())),
              e.clone().add(n.months, "M").isAfter(t) && --n.months,
              (n.milliseconds = +t - +e.clone().add(n.months, "M")),
              n
            );
          }
          function Bt(e, t) {
            return function (n, r) {
              var a;
              return (
                null === r ||
                  isNaN(+r) ||
                  (T(
                    t,
                    "moment()." +
                      t +
                      "(period, number) is deprecated. Please use moment()." +
                      t +
                      "(number, period). See http://momentjs.com/guides/#/warnings/add-inverted-param/ for more info.",
                  ),
                  (a = n),
                  (n = r),
                  (r = a)),
                Ut(this, It(n, r), e),
                this
              );
            };
          }
          function Ut(e, t, n, r) {
            var s = t._milliseconds,
              i = Pt(t._days),
              o = Pt(t._months);
            e.isValid() &&
              ((r = null == r || r),
              o && xe(e, V(e, "Month") + o * n),
              i && $(e, "Date", V(e, "Date") + i * n),
              s && e._d.setTime(e._d.valueOf() + s * n),
              r && a.updateOffset(e, i || o));
          }
          ((It.fn = Ht.prototype),
            (It.invalid = function () {
              return It(NaN);
            }));
          var Kt = Bt(1, "add"),
            Gt = Bt(-1, "subtract");
          function Vt(e) {
            return "string" == typeof e || e instanceof String;
          }
          function $t(e) {
            return (
              v(e) ||
              c(e) ||
              Vt(e) ||
              l(e) ||
              (function (e) {
                var t = s(e),
                  n = !1;
                return (
                  t &&
                    (n =
                      0 ===
                      e.filter(function (t) {
                        return !l(t) && Vt(e);
                      }).length),
                  t && n
                );
              })(e) ||
              (function (e) {
                var t,
                  n,
                  r = i(e) && !u(e),
                  a = !1,
                  s = [
                    "years",
                    "year",
                    "y",
                    "months",
                    "month",
                    "M",
                    "days",
                    "day",
                    "d",
                    "dates",
                    "date",
                    "D",
                    "hours",
                    "hour",
                    "h",
                    "minutes",
                    "minute",
                    "m",
                    "seconds",
                    "second",
                    "s",
                    "milliseconds",
                    "millisecond",
                    "ms",
                  ];
                for (t = 0; t < s.length; t += 1)
                  ((n = s[t]), (a = a || o(e, n)));
                return r && a;
              })(e) ||
              null == e
            );
          }
          function Zt(e) {
            var t,
              n = i(e) && !u(e),
              r = !1,
              a = [
                "sameDay",
                "nextDay",
                "lastDay",
                "nextWeek",
                "lastWeek",
                "sameElse",
              ];
            for (t = 0; t < a.length; t += 1) r = r || o(e, a[t]);
            return n && r;
          }
          function Xt(e, t) {
            if (e.date() < t.date()) return -Xt(t, e);
            var n = 12 * (t.year() - e.year()) + (t.month() - e.month()),
              r = e.clone().add(n, "months");
            return (
              -(
                n +
                (t - r < 0
                  ? (t - r) / (r - e.clone().add(n - 1, "months"))
                  : (t - r) / (e.clone().add(n + 1, "months") - r))
              ) || 0
            );
          }
          function Qt(e) {
            var t;
            return void 0 === e
              ? this._locale._abbr
              : (null != (t = ut(e)) && (this._locale = t), this);
          }
          ((a.defaultFormat = "YYYY-MM-DDTHH:mm:ssZ"),
            (a.defaultFormatUtc = "YYYY-MM-DDTHH:mm:ss[Z]"));
          var en = w(
            "moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.",
            function (e) {
              return void 0 === e ? this.localeData() : this.locale(e);
            },
          );
          function tn() {
            return this._locale;
          }
          var nn = 1e3,
            rn = 6e4,
            an = 36e5,
            sn = 126227808e5;
          function on(e, t) {
            return ((e % t) + t) % t;
          }
          function un(e, t, n) {
            return e < 100 && e >= 0
              ? new Date(e + 400, t, n) - sn
              : new Date(e, t, n).valueOf();
          }
          function dn(e, t, n) {
            return e < 100 && e >= 0
              ? Date.UTC(e + 400, t, n) - sn
              : Date.UTC(e, t, n);
          }
          function ln(e, t) {
            return t.erasAbbrRegex(e);
          }
          function cn() {
            var e,
              t,
              n = [],
              r = [],
              a = [],
              s = [],
              i = this.eras();
            for (e = 0, t = i.length; e < t; ++e)
              (r.push(pe(i[e].name)),
                n.push(pe(i[e].abbr)),
                a.push(pe(i[e].narrow)),
                s.push(pe(i[e].name)),
                s.push(pe(i[e].abbr)),
                s.push(pe(i[e].narrow)));
            ((this._erasRegex = new RegExp("^(" + s.join("|") + ")", "i")),
              (this._erasNameRegex = new RegExp("^(" + r.join("|") + ")", "i")),
              (this._erasAbbrRegex = new RegExp("^(" + n.join("|") + ")", "i")),
              (this._erasNarrowRegex = new RegExp(
                "^(" + a.join("|") + ")",
                "i",
              )));
          }
          function _n(e, t) {
            W(0, [e, e.length], 0, t);
          }
          function mn(e, t, n, r, a) {
            var s;
            return null == e
              ? Fe(this, r, a).year
              : (t > (s = Ne(e, r, a)) && (t = s),
                hn.call(this, e, t, n, r, a));
          }
          function hn(e, t, n, r, a) {
            var s = Ce(e, t, n, r, a),
              i = Ae(s.year, 0, s.dayOfYear);
            return (
              this.year(i.getUTCFullYear()),
              this.month(i.getUTCMonth()),
              this.date(i.getUTCDate()),
              this
            );
          }
          (W("N", 0, 0, "eraAbbr"),
            W("NN", 0, 0, "eraAbbr"),
            W("NNN", 0, 0, "eraAbbr"),
            W("NNNN", 0, 0, "eraName"),
            W("NNNNN", 0, 0, "eraNarrow"),
            W("y", ["y", 1], "yo", "eraYear"),
            W("y", ["yy", 2], 0, "eraYear"),
            W("y", ["yyy", 3], 0, "eraYear"),
            W("y", ["yyyy", 4], 0, "eraYear"),
            he("N", ln),
            he("NN", ln),
            he("NNN", ln),
            he("NNNN", function (e, t) {
              return t.erasNameRegex(e);
            }),
            he("NNNNN", function (e, t) {
              return t.erasNarrowRegex(e);
            }),
            Me(["N", "NN", "NNN", "NNNN", "NNNNN"], function (e, t, n, r) {
              var a = n._locale.erasParse(e, r, n._strict);
              a ? (f(n).era = a) : (f(n).invalidEra = e);
            }),
            he("y", de),
            he("yy", de),
            he("yyy", de),
            he("yyyy", de),
            he("yo", function (e, t) {
              return t._eraYearOrdinalRegex || de;
            }),
            Me(["y", "yy", "yyy", "yyyy"], 0),
            Me(["yo"], function (e, t, n, r) {
              var a;
              (n._locale._eraYearOrdinalRegex &&
                (a = e.match(n._locale._eraYearOrdinalRegex)),
                n._locale.eraYearOrdinalParse
                  ? (t[0] = n._locale.eraYearOrdinalParse(e, a))
                  : (t[0] = parseInt(e, 10)));
            }),
            W(0, ["gg", 2], 0, function () {
              return this.weekYear() % 100;
            }),
            W(0, ["GG", 2], 0, function () {
              return this.isoWeekYear() % 100;
            }),
            _n("gggg", "weekYear"),
            _n("ggggg", "weekYear"),
            _n("GGGG", "isoWeekYear"),
            _n("GGGGG", "isoWeekYear"),
            R("weekYear", "gg"),
            R("isoWeekYear", "GG"),
            J("weekYear", 1),
            J("isoWeekYear", 1),
            he("G", le),
            he("g", le),
            he("GG", re, Q),
            he("gg", re, Q),
            he("GGGG", oe, te),
            he("gggg", oe, te),
            he("GGGGG", ue, ne),
            he("ggggg", ue, ne),
            Le(["gggg", "ggggg", "GGGG", "GGGGG"], function (e, t, n, r) {
              t[r.substr(0, 2)] = K(e);
            }),
            Le(["gg", "GG"], function (e, t, n, r) {
              t[r] = a.parseTwoDigitYear(e);
            }),
            W("Q", 0, "Qo", "quarter"),
            R("quarter", "Q"),
            J("quarter", 7),
            he("Q", X),
            Me("Q", function (e, t) {
              t[1] = 3 * (K(e) - 1);
            }),
            W("D", ["DD", 2], "Do", "date"),
            R("date", "D"),
            J("date", 9),
            he("D", re),
            he("DD", re, Q),
            he("Do", function (e, t) {
              return e
                ? t._dayOfMonthOrdinalParse || t._ordinalParse
                : t._dayOfMonthOrdinalParseLenient;
            }),
            Me(["D", "DD"], 2),
            Me("Do", function (e, t) {
              t[2] = K(e.match(re)[0]);
            }));
          var fn = G("Date", !0);
          (W("DDD", ["DDDD", 3], "DDDo", "dayOfYear"),
            R("dayOfYear", "DDD"),
            J("dayOfYear", 4),
            he("DDD", ie),
            he("DDDD", ee),
            Me(["DDD", "DDDD"], function (e, t, n) {
              n._dayOfYear = K(e);
            }),
            W("m", ["mm", 2], 0, "minute"),
            R("minute", "m"),
            J("minute", 14),
            he("m", re),
            he("mm", re, Q),
            Me(["m", "mm"], 4));
          var pn = G("Minutes", !1);
          (W("s", ["ss", 2], 0, "second"),
            R("second", "s"),
            J("second", 15),
            he("s", re),
            he("ss", re, Q),
            Me(["s", "ss"], 5));
          var yn,
            Mn,
            Ln = G("Seconds", !1);
          for (
            W("S", 0, 0, function () {
              return ~~(this.millisecond() / 100);
            }),
              W(0, ["SS", 2], 0, function () {
                return ~~(this.millisecond() / 10);
              }),
              W(0, ["SSS", 3], 0, "millisecond"),
              W(0, ["SSSS", 4], 0, function () {
                return 10 * this.millisecond();
              }),
              W(0, ["SSSSS", 5], 0, function () {
                return 100 * this.millisecond();
              }),
              W(0, ["SSSSSS", 6], 0, function () {
                return 1e3 * this.millisecond();
              }),
              W(0, ["SSSSSSS", 7], 0, function () {
                return 1e4 * this.millisecond();
              }),
              W(0, ["SSSSSSSS", 8], 0, function () {
                return 1e5 * this.millisecond();
              }),
              W(0, ["SSSSSSSSS", 9], 0, function () {
                return 1e6 * this.millisecond();
              }),
              R("millisecond", "ms"),
              J("millisecond", 16),
              he("S", ie, X),
              he("SS", ie, Q),
              he("SSS", ie, ee),
              yn = "SSSS";
            yn.length <= 9;
            yn += "S"
          )
            he(yn, de);
          function gn(e, t) {
            t[6] = K(1e3 * ("0." + e));
          }
          for (yn = "S"; yn.length <= 9; yn += "S") Me(yn, gn);
          ((Mn = G("Milliseconds", !1)),
            W("z", 0, 0, "zoneAbbr"),
            W("zz", 0, 0, "zoneName"));
          var Yn = Y.prototype;
          function vn(e) {
            return e;
          }
          ((Yn.add = Kt),
            (Yn.calendar = function (e, t) {
              1 === arguments.length &&
                (arguments[0]
                  ? $t(arguments[0])
                    ? ((e = arguments[0]), (t = void 0))
                    : Zt(arguments[0]) && ((t = arguments[0]), (e = void 0))
                  : ((e = void 0), (t = void 0)));
              var n = e || bt(),
                r = Ct(n, this).startOf("day"),
                s = a.calendarFormat(this, r) || "sameElse",
                i = t && (S(t[s]) ? t[s].call(this, n) : t[s]);
              return this.format(
                i || this.localeData().calendar(s, this, bt(n)),
              );
            }),
            (Yn.clone = function () {
              return new Y(this);
            }),
            (Yn.diff = function (e, t, n) {
              var r, a, s;
              if (!this.isValid()) return NaN;
              if (!(r = Ct(e, this)).isValid()) return NaN;
              switch (
                ((a = 6e4 * (r.utcOffset() - this.utcOffset())), (t = z(t)))
              ) {
                case "year":
                  s = Xt(this, r) / 12;
                  break;
                case "month":
                  s = Xt(this, r);
                  break;
                case "quarter":
                  s = Xt(this, r) / 3;
                  break;
                case "second":
                  s = (this - r) / 1e3;
                  break;
                case "minute":
                  s = (this - r) / 6e4;
                  break;
                case "hour":
                  s = (this - r) / 36e5;
                  break;
                case "day":
                  s = (this - r - a) / 864e5;
                  break;
                case "week":
                  s = (this - r - a) / 6048e5;
                  break;
                default:
                  s = this - r;
              }
              return n ? s : U(s);
            }),
            (Yn.endOf = function (e) {
              var t, n;
              if (
                void 0 === (e = z(e)) ||
                "millisecond" === e ||
                !this.isValid()
              )
                return this;
              switch (((n = this._isUTC ? dn : un), e)) {
                case "year":
                  t = n(this.year() + 1, 0, 1) - 1;
                  break;
                case "quarter":
                  t =
                    n(this.year(), this.month() - (this.month() % 3) + 3, 1) -
                    1;
                  break;
                case "month":
                  t = n(this.year(), this.month() + 1, 1) - 1;
                  break;
                case "week":
                  t =
                    n(
                      this.year(),
                      this.month(),
                      this.date() - this.weekday() + 7,
                    ) - 1;
                  break;
                case "isoWeek":
                  t =
                    n(
                      this.year(),
                      this.month(),
                      this.date() - (this.isoWeekday() - 1) + 7,
                    ) - 1;
                  break;
                case "day":
                case "date":
                  t = n(this.year(), this.month(), this.date() + 1) - 1;
                  break;
                case "hour":
                  ((t = this._d.valueOf()),
                    (t +=
                      an -
                      on(t + (this._isUTC ? 0 : this.utcOffset() * rn), an) -
                      1));
                  break;
                case "minute":
                  ((t = this._d.valueOf()), (t += rn - on(t, rn) - 1));
                  break;
                case "second":
                  ((t = this._d.valueOf()), (t += nn - on(t, nn) - 1));
              }
              return (this._d.setTime(t), a.updateOffset(this, !0), this);
            }),
            (Yn.format = function (e) {
              e || (e = this.isUtc() ? a.defaultFormatUtc : a.defaultFormat);
              var t = C(this, e);
              return this.localeData().postformat(t);
            }),
            (Yn.from = function (e, t) {
              return this.isValid() &&
                ((v(e) && e.isValid()) || bt(e).isValid())
                ? It({ to: this, from: e }).locale(this.locale()).humanize(!t)
                : this.localeData().invalidDate();
            }),
            (Yn.fromNow = function (e) {
              return this.from(bt(), e);
            }),
            (Yn.to = function (e, t) {
              return this.isValid() &&
                ((v(e) && e.isValid()) || bt(e).isValid())
                ? It({ from: this, to: e }).locale(this.locale()).humanize(!t)
                : this.localeData().invalidDate();
            }),
            (Yn.toNow = function (e) {
              return this.to(bt(), e);
            }),
            (Yn.get = function (e) {
              return S(this[(e = z(e))]) ? this[e]() : this;
            }),
            (Yn.invalidAt = function () {
              return f(this).overflow;
            }),
            (Yn.isAfter = function (e, t) {
              var n = v(e) ? e : bt(e);
              return (
                !(!this.isValid() || !n.isValid()) &&
                ("millisecond" === (t = z(t) || "millisecond")
                  ? this.valueOf() > n.valueOf()
                  : n.valueOf() < this.clone().startOf(t).valueOf())
              );
            }),
            (Yn.isBefore = function (e, t) {
              var n = v(e) ? e : bt(e);
              return (
                !(!this.isValid() || !n.isValid()) &&
                ("millisecond" === (t = z(t) || "millisecond")
                  ? this.valueOf() < n.valueOf()
                  : this.clone().endOf(t).valueOf() < n.valueOf())
              );
            }),
            (Yn.isBetween = function (e, t, n, r) {
              var a = v(e) ? e : bt(e),
                s = v(t) ? t : bt(t);
              return (
                !!(this.isValid() && a.isValid() && s.isValid()) &&
                ("(" === (r = r || "()")[0]
                  ? this.isAfter(a, n)
                  : !this.isBefore(a, n)) &&
                (")" === r[1] ? this.isBefore(s, n) : !this.isAfter(s, n))
              );
            }),
            (Yn.isSame = function (e, t) {
              var n,
                r = v(e) ? e : bt(e);
              return (
                !(!this.isValid() || !r.isValid()) &&
                ("millisecond" === (t = z(t) || "millisecond")
                  ? this.valueOf() === r.valueOf()
                  : ((n = r.valueOf()),
                    this.clone().startOf(t).valueOf() <= n &&
                      n <= this.clone().endOf(t).valueOf()))
              );
            }),
            (Yn.isSameOrAfter = function (e, t) {
              return this.isSame(e, t) || this.isAfter(e, t);
            }),
            (Yn.isSameOrBefore = function (e, t) {
              return this.isSame(e, t) || this.isBefore(e, t);
            }),
            (Yn.isValid = function () {
              return p(this);
            }),
            (Yn.lang = en),
            (Yn.locale = Qt),
            (Yn.localeData = tn),
            (Yn.max = St),
            (Yn.min = Tt),
            (Yn.parsingFlags = function () {
              return m({}, f(this));
            }),
            (Yn.set = function (e, t) {
              if ("object" == typeof e) {
                var n,
                  r = (function (e) {
                    var t,
                      n = [];
                    for (t in e) o(e, t) && n.push({ unit: t, priority: q[t] });
                    return (
                      n.sort(function (e, t) {
                        return e.priority - t.priority;
                      }),
                      n
                    );
                  })((e = I(e)));
                for (n = 0; n < r.length; n++) this[r[n].unit](e[r[n].unit]);
              } else if (S(this[(e = z(e))])) return this[e](t);
              return this;
            }),
            (Yn.startOf = function (e) {
              var t, n;
              if (
                void 0 === (e = z(e)) ||
                "millisecond" === e ||
                !this.isValid()
              )
                return this;
              switch (((n = this._isUTC ? dn : un), e)) {
                case "year":
                  t = n(this.year(), 0, 1);
                  break;
                case "quarter":
                  t = n(this.year(), this.month() - (this.month() % 3), 1);
                  break;
                case "month":
                  t = n(this.year(), this.month(), 1);
                  break;
                case "week":
                  t = n(
                    this.year(),
                    this.month(),
                    this.date() - this.weekday(),
                  );
                  break;
                case "isoWeek":
                  t = n(
                    this.year(),
                    this.month(),
                    this.date() - (this.isoWeekday() - 1),
                  );
                  break;
                case "day":
                case "date":
                  t = n(this.year(), this.month(), this.date());
                  break;
                case "hour":
                  ((t = this._d.valueOf()),
                    (t -= on(
                      t + (this._isUTC ? 0 : this.utcOffset() * rn),
                      an,
                    )));
                  break;
                case "minute":
                  ((t = this._d.valueOf()), (t -= on(t, rn)));
                  break;
                case "second":
                  ((t = this._d.valueOf()), (t -= on(t, nn)));
              }
              return (this._d.setTime(t), a.updateOffset(this, !0), this);
            }),
            (Yn.subtract = Gt),
            (Yn.toArray = function () {
              var e = this;
              return [
                e.year(),
                e.month(),
                e.date(),
                e.hour(),
                e.minute(),
                e.second(),
                e.millisecond(),
              ];
            }),
            (Yn.toObject = function () {
              var e = this;
              return {
                years: e.year(),
                months: e.month(),
                date: e.date(),
                hours: e.hours(),
                minutes: e.minutes(),
                seconds: e.seconds(),
                milliseconds: e.milliseconds(),
              };
            }),
            (Yn.toDate = function () {
              return new Date(this.valueOf());
            }),
            (Yn.toISOString = function (e) {
              if (!this.isValid()) return null;
              var t = !0 !== e,
                n = t ? this.clone().utc() : this;
              return n.year() < 0 || n.year() > 9999
                ? C(
                    n,
                    t
                      ? "YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]"
                      : "YYYYYY-MM-DD[T]HH:mm:ss.SSSZ",
                  )
                : S(Date.prototype.toISOString)
                  ? t
                    ? this.toDate().toISOString()
                    : new Date(this.valueOf() + 60 * this.utcOffset() * 1e3)
                        .toISOString()
                        .replace("Z", C(n, "Z"))
                  : C(
                      n,
                      t
                        ? "YYYY-MM-DD[T]HH:mm:ss.SSS[Z]"
                        : "YYYY-MM-DD[T]HH:mm:ss.SSSZ",
                    );
            }),
            (Yn.inspect = function () {
              if (!this.isValid())
                return "moment.invalid(/* " + this._i + " */)";
              var e,
                t,
                n,
                r = "moment",
                a = "";
              return (
                this.isLocal() ||
                  ((r =
                    0 === this.utcOffset() ? "moment.utc" : "moment.parseZone"),
                  (a = "Z")),
                (e = "[" + r + '("]'),
                (t =
                  0 <= this.year() && this.year() <= 9999 ? "YYYY" : "YYYYYY"),
                "-MM-DD[T]HH:mm:ss.SSS",
                (n = a + '[")]'),
                this.format(e + t + "-MM-DD[T]HH:mm:ss.SSS" + n)
              );
            }),
            "undefined" != typeof Symbol &&
              null != Symbol.for &&
              (Yn[Symbol.for("nodejs.util.inspect.custom")] = function () {
                return "Moment<" + this.format() + ">";
              }),
            (Yn.toJSON = function () {
              return this.isValid() ? this.toISOString() : null;
            }),
            (Yn.toString = function () {
              return this.clone()
                .locale("en")
                .format("ddd MMM DD YYYY HH:mm:ss [GMT]ZZ");
            }),
            (Yn.unix = function () {
              return Math.floor(this.valueOf() / 1e3);
            }),
            (Yn.valueOf = function () {
              return this._d.valueOf() - 6e4 * (this._offset || 0);
            }),
            (Yn.creationData = function () {
              return {
                input: this._i,
                format: this._f,
                locale: this._locale,
                isUTC: this._isUTC,
                strict: this._strict,
              };
            }),
            (Yn.eraName = function () {
              var e,
                t,
                n,
                r = this.localeData().eras();
              for (e = 0, t = r.length; e < t; ++e) {
                if (
                  ((n = this.clone().startOf("day").valueOf()),
                  r[e].since <= n && n <= r[e].until)
                )
                  return r[e].name;
                if (r[e].until <= n && n <= r[e].since) return r[e].name;
              }
              return "";
            }),
            (Yn.eraNarrow = function () {
              var e,
                t,
                n,
                r = this.localeData().eras();
              for (e = 0, t = r.length; e < t; ++e) {
                if (
                  ((n = this.clone().startOf("day").valueOf()),
                  r[e].since <= n && n <= r[e].until)
                )
                  return r[e].narrow;
                if (r[e].until <= n && n <= r[e].since) return r[e].narrow;
              }
              return "";
            }),
            (Yn.eraAbbr = function () {
              var e,
                t,
                n,
                r = this.localeData().eras();
              for (e = 0, t = r.length; e < t; ++e) {
                if (
                  ((n = this.clone().startOf("day").valueOf()),
                  r[e].since <= n && n <= r[e].until)
                )
                  return r[e].abbr;
                if (r[e].until <= n && n <= r[e].since) return r[e].abbr;
              }
              return "";
            }),
            (Yn.eraYear = function () {
              var e,
                t,
                n,
                r,
                s = this.localeData().eras();
              for (e = 0, t = s.length; e < t; ++e)
                if (
                  ((n = s[e].since <= s[e].until ? 1 : -1),
                  (r = this.clone().startOf("day").valueOf()),
                  (s[e].since <= r && r <= s[e].until) ||
                    (s[e].until <= r && r <= s[e].since))
                )
                  return (this.year() - a(s[e].since).year()) * n + s[e].offset;
              return this.year();
            }),
            (Yn.year = Pe),
            (Yn.isLeapYear = function () {
              return B(this.year());
            }),
            (Yn.weekYear = function (e) {
              return mn.call(
                this,
                e,
                this.week(),
                this.weekday(),
                this.localeData()._week.dow,
                this.localeData()._week.doy,
              );
            }),
            (Yn.isoWeekYear = function (e) {
              return mn.call(this, e, this.isoWeek(), this.isoWeekday(), 1, 4);
            }),
            (Yn.quarter = Yn.quarters =
              function (e) {
                return null == e
                  ? Math.ceil((this.month() + 1) / 3)
                  : this.month(3 * (e - 1) + (this.month() % 3));
              }),
            (Yn.month = je),
            (Yn.daysInMonth = function () {
              return ve(this.year(), this.month());
            }),
            (Yn.week = Yn.weeks =
              function (e) {
                var t = this.localeData().week(this);
                return null == e ? t : this.add(7 * (e - t), "d");
              }),
            (Yn.isoWeek = Yn.isoWeeks =
              function (e) {
                var t = Fe(this, 1, 4).week;
                return null == e ? t : this.add(7 * (e - t), "d");
              }),
            (Yn.weeksInYear = function () {
              var e = this.localeData()._week;
              return Ne(this.year(), e.dow, e.doy);
            }),
            (Yn.weeksInWeekYear = function () {
              var e = this.localeData()._week;
              return Ne(this.weekYear(), e.dow, e.doy);
            }),
            (Yn.isoWeeksInYear = function () {
              return Ne(this.year(), 1, 4);
            }),
            (Yn.isoWeeksInISOWeekYear = function () {
              return Ne(this.isoWeekYear(), 1, 4);
            }),
            (Yn.date = fn),
            (Yn.day = Yn.days =
              function (e) {
                if (!this.isValid()) return null != e ? this : NaN;
                var t = this._isUTC ? this._d.getUTCDay() : this._d.getDay();
                return null != e
                  ? ((e = (function (e, t) {
                      return "string" != typeof e
                        ? e
                        : isNaN(e)
                          ? "number" == typeof (e = t.weekdaysParse(e))
                            ? e
                            : null
                          : parseInt(e, 10);
                    })(e, this.localeData())),
                    this.add(e - t, "d"))
                  : t;
              }),
            (Yn.weekday = function (e) {
              if (!this.isValid()) return null != e ? this : NaN;
              var t = (this.day() + 7 - this.localeData()._week.dow) % 7;
              return null == e ? t : this.add(e - t, "d");
            }),
            (Yn.isoWeekday = function (e) {
              if (!this.isValid()) return null != e ? this : NaN;
              if (null != e) {
                var t = (function (e, t) {
                  return "string" == typeof e
                    ? t.weekdaysParse(e) % 7 || 7
                    : isNaN(e)
                      ? null
                      : e;
                })(e, this.localeData());
                return this.day(this.day() % 7 ? t : t - 7);
              }
              return this.day() || 7;
            }),
            (Yn.dayOfYear = function (e) {
              var t =
                Math.round(
                  (this.clone().startOf("day") - this.clone().startOf("year")) /
                    864e5,
                ) + 1;
              return null == e ? t : this.add(e - t, "d");
            }),
            (Yn.hour = Yn.hours = Xe),
            (Yn.minute = Yn.minutes = pn),
            (Yn.second = Yn.seconds = Ln),
            (Yn.millisecond = Yn.milliseconds = Mn),
            (Yn.utcOffset = function (e, t, n) {
              var r,
                s = this._offset || 0;
              if (!this.isValid()) return null != e ? this : NaN;
              if (null != e) {
                if ("string" == typeof e) {
                  if (null === (e = Wt(_e, e))) return this;
                } else Math.abs(e) < 16 && !n && (e *= 60);
                return (
                  !this._isUTC && t && (r = Ft(this)),
                  (this._offset = e),
                  (this._isUTC = !0),
                  null != r && this.add(r, "m"),
                  s !== e &&
                    (!t || this._changeInProgress
                      ? Ut(this, It(e - s, "m"), 1, !1)
                      : this._changeInProgress ||
                        ((this._changeInProgress = !0),
                        a.updateOffset(this, !0),
                        (this._changeInProgress = null))),
                  this
                );
              }
              return this._isUTC ? s : Ft(this);
            }),
            (Yn.utc = function (e) {
              return this.utcOffset(0, e);
            }),
            (Yn.local = function (e) {
              return (
                this._isUTC &&
                  (this.utcOffset(0, e),
                  (this._isUTC = !1),
                  e && this.subtract(Ft(this), "m")),
                this
              );
            }),
            (Yn.parseZone = function () {
              if (null != this._tzm) this.utcOffset(this._tzm, !1, !0);
              else if ("string" == typeof this._i) {
                var e = Wt(ce, this._i);
                null != e ? this.utcOffset(e) : this.utcOffset(0, !0);
              }
              return this;
            }),
            (Yn.hasAlignedHourOffset = function (e) {
              return (
                !!this.isValid() &&
                ((e = e ? bt(e).utcOffset() : 0),
                (this.utcOffset() - e) % 60 == 0)
              );
            }),
            (Yn.isDST = function () {
              return (
                this.utcOffset() > this.clone().month(0).utcOffset() ||
                this.utcOffset() > this.clone().month(5).utcOffset()
              );
            }),
            (Yn.isLocal = function () {
              return !!this.isValid() && !this._isUTC;
            }),
            (Yn.isUtcOffset = function () {
              return !!this.isValid() && this._isUTC;
            }),
            (Yn.isUtc = Nt),
            (Yn.isUTC = Nt),
            (Yn.zoneAbbr = function () {
              return this._isUTC ? "UTC" : "";
            }),
            (Yn.zoneName = function () {
              return this._isUTC ? "Coordinated Universal Time" : "";
            }),
            (Yn.dates = w(
              "dates accessor is deprecated. Use date instead.",
              fn,
            )),
            (Yn.months = w(
              "months accessor is deprecated. Use month instead",
              je,
            )),
            (Yn.years = w(
              "years accessor is deprecated. Use year instead",
              Pe,
            )),
            (Yn.zone = w(
              "moment().zone is deprecated, use moment().utcOffset instead. http://momentjs.com/guides/#/warnings/zone/",
              function (e, t) {
                return null != e
                  ? ("string" != typeof e && (e = -e),
                    this.utcOffset(e, t),
                    this)
                  : -this.utcOffset();
              },
            )),
            (Yn.isDSTShifted = w(
              "isDSTShifted is deprecated. See http://momentjs.com/guides/#/warnings/dst-shifted/ for more information",
              function () {
                if (!d(this._isDSTShifted)) return this._isDSTShifted;
                var e,
                  t = {};
                return (
                  g(t, this),
                  (t = wt(t))._a
                    ? ((e = t._isUTC ? h(t._a) : bt(t._a)),
                      (this._isDSTShifted =
                        this.isValid() &&
                        (function (e, t, n) {
                          var r,
                            a = Math.min(e.length, t.length),
                            s = Math.abs(e.length - t.length),
                            i = 0;
                          for (r = 0; r < a; r++)
                            ((n && e[r] !== t[r]) ||
                              (!n && K(e[r]) !== K(t[r]))) &&
                              i++;
                          return i + s;
                        })(t._a, e.toArray()) > 0))
                    : (this._isDSTShifted = !1),
                  this._isDSTShifted
                );
              },
            )));
          var kn = j.prototype;
          function wn(e, t, n, r) {
            var a = ut(),
              s = h().set(r, t);
            return a[n](s, e);
          }
          function Dn(e, t, n) {
            if ((l(e) && ((t = e), (e = void 0)), (e = e || ""), null != t))
              return wn(e, t, n, "month");
            var r,
              a = [];
            for (r = 0; r < 12; r++) a[r] = wn(e, r, n, "month");
            return a;
          }
          function bn(e, t, n, r) {
            "boolean" == typeof e
              ? (l(t) && ((n = t), (t = void 0)), (t = t || ""))
              : ((n = t = e),
                (e = !1),
                l(t) && ((n = t), (t = void 0)),
                (t = t || ""));
            var a,
              s = ut(),
              i = e ? s._week.dow : 0,
              o = [];
            if (null != n) return wn(t, (n + i) % 7, r, "day");
            for (a = 0; a < 7; a++) o[a] = wn(t, (a + i) % 7, r, "day");
            return o;
          }
          ((kn.calendar = function (e, t, n) {
            var r = this._calendar[e] || this._calendar.sameElse;
            return S(r) ? r.call(t, n) : r;
          }),
            (kn.longDateFormat = function (e) {
              var t = this._longDateFormat[e],
                n = this._longDateFormat[e.toUpperCase()];
              return t || !n
                ? t
                : ((this._longDateFormat[e] = n
                    .match(O)
                    .map(function (e) {
                      return "MMMM" === e ||
                        "MM" === e ||
                        "DD" === e ||
                        "dddd" === e
                        ? e.slice(1)
                        : e;
                    })
                    .join("")),
                  this._longDateFormat[e]);
            }),
            (kn.invalidDate = function () {
              return this._invalidDate;
            }),
            (kn.ordinal = function (e) {
              return this._ordinal.replace("%d", e);
            }),
            (kn.preparse = vn),
            (kn.postformat = vn),
            (kn.relativeTime = function (e, t, n, r) {
              var a = this._relativeTime[n];
              return S(a) ? a(e, t, n, r) : a.replace(/%d/i, e);
            }),
            (kn.pastFuture = function (e, t) {
              var n = this._relativeTime[e > 0 ? "future" : "past"];
              return S(n) ? n(t) : n.replace(/%s/i, t);
            }),
            (kn.set = function (e) {
              var t, n;
              for (n in e)
                o(e, n) &&
                  (S((t = e[n])) ? (this[n] = t) : (this["_" + n] = t));
              ((this._config = e),
                (this._dayOfMonthOrdinalParseLenient = new RegExp(
                  (this._dayOfMonthOrdinalParse.source ||
                    this._ordinalParse.source) +
                    "|" +
                    /\d{1,2}/.source,
                )));
            }),
            (kn.eras = function (e, t) {
              var n,
                r,
                s,
                i = this._eras || ut("en")._eras;
              for (n = 0, r = i.length; n < r; ++n) {
                switch (typeof i[n].since) {
                  case "string":
                    ((s = a(i[n].since).startOf("day")),
                      (i[n].since = s.valueOf()));
                }
                switch (typeof i[n].until) {
                  case "undefined":
                    i[n].until = 1 / 0;
                    break;
                  case "string":
                    ((s = a(i[n].until).startOf("day").valueOf()),
                      (i[n].until = s.valueOf()));
                }
              }
              return i;
            }),
            (kn.erasParse = function (e, t, n) {
              var r,
                a,
                s,
                i,
                o,
                u = this.eras();
              for (e = e.toUpperCase(), r = 0, a = u.length; r < a; ++r)
                if (
                  ((s = u[r].name.toUpperCase()),
                  (i = u[r].abbr.toUpperCase()),
                  (o = u[r].narrow.toUpperCase()),
                  n)
                )
                  switch (t) {
                    case "N":
                    case "NN":
                    case "NNN":
                      if (i === e) return u[r];
                      break;
                    case "NNNN":
                      if (s === e) return u[r];
                      break;
                    case "NNNNN":
                      if (o === e) return u[r];
                  }
                else if ([s, i, o].indexOf(e) >= 0) return u[r];
            }),
            (kn.erasConvertYear = function (e, t) {
              var n = e.since <= e.until ? 1 : -1;
              return void 0 === t
                ? a(e.since).year()
                : a(e.since).year() + (t - e.offset) * n;
            }),
            (kn.erasAbbrRegex = function (e) {
              return (
                o(this, "_erasAbbrRegex") || cn.call(this),
                e ? this._erasAbbrRegex : this._erasRegex
              );
            }),
            (kn.erasNameRegex = function (e) {
              return (
                o(this, "_erasNameRegex") || cn.call(this),
                e ? this._erasNameRegex : this._erasRegex
              );
            }),
            (kn.erasNarrowRegex = function (e) {
              return (
                o(this, "_erasNarrowRegex") || cn.call(this),
                e ? this._erasNarrowRegex : this._erasRegex
              );
            }),
            (kn.months = function (e, t) {
              return e
                ? s(this._months)
                  ? this._months[e.month()]
                  : this._months[
                      (this._months.isFormat || De).test(t)
                        ? "format"
                        : "standalone"
                    ][e.month()]
                : s(this._months)
                  ? this._months
                  : this._months.standalone;
            }),
            (kn.monthsShort = function (e, t) {
              return e
                ? s(this._monthsShort)
                  ? this._monthsShort[e.month()]
                  : this._monthsShort[De.test(t) ? "format" : "standalone"][
                      e.month()
                    ]
                : s(this._monthsShort)
                  ? this._monthsShort
                  : this._monthsShort.standalone;
            }),
            (kn.monthsParse = function (e, t, n) {
              var r, a, s;
              if (this._monthsParseExact) return Se.call(this, e, t, n);
              for (
                this._monthsParse ||
                  ((this._monthsParse = []),
                  (this._longMonthsParse = []),
                  (this._shortMonthsParse = [])),
                  r = 0;
                r < 12;
                r++
              ) {
                if (
                  ((a = h([2e3, r])),
                  n &&
                    !this._longMonthsParse[r] &&
                    ((this._longMonthsParse[r] = new RegExp(
                      "^" + this.months(a, "").replace(".", "") + "$",
                      "i",
                    )),
                    (this._shortMonthsParse[r] = new RegExp(
                      "^" + this.monthsShort(a, "").replace(".", "") + "$",
                      "i",
                    ))),
                  n ||
                    this._monthsParse[r] ||
                    ((s =
                      "^" +
                      this.months(a, "") +
                      "|^" +
                      this.monthsShort(a, "")),
                    (this._monthsParse[r] = new RegExp(
                      s.replace(".", ""),
                      "i",
                    ))),
                  n && "MMMM" === t && this._longMonthsParse[r].test(e))
                )
                  return r;
                if (n && "MMM" === t && this._shortMonthsParse[r].test(e))
                  return r;
                if (!n && this._monthsParse[r].test(e)) return r;
              }
            }),
            (kn.monthsRegex = function (e) {
              return this._monthsParseExact
                ? (o(this, "_monthsRegex") || He.call(this),
                  e ? this._monthsStrictRegex : this._monthsRegex)
                : (o(this, "_monthsRegex") || (this._monthsRegex = Te),
                  this._monthsStrictRegex && e
                    ? this._monthsStrictRegex
                    : this._monthsRegex);
            }),
            (kn.monthsShortRegex = function (e) {
              return this._monthsParseExact
                ? (o(this, "_monthsRegex") || He.call(this),
                  e ? this._monthsShortStrictRegex : this._monthsShortRegex)
                : (o(this, "_monthsShortRegex") ||
                    (this._monthsShortRegex = be),
                  this._monthsShortStrictRegex && e
                    ? this._monthsShortStrictRegex
                    : this._monthsShortRegex);
            }),
            (kn.week = function (e) {
              return Fe(e, this._week.dow, this._week.doy).week;
            }),
            (kn.firstDayOfYear = function () {
              return this._week.doy;
            }),
            (kn.firstDayOfWeek = function () {
              return this._week.dow;
            }),
            (kn.weekdays = function (e, t) {
              var n = s(this._weekdays)
                ? this._weekdays
                : this._weekdays[
                    e && !0 !== e && this._weekdays.isFormat.test(t)
                      ? "format"
                      : "standalone"
                  ];
              return !0 === e ? Re(n, this._week.dow) : e ? n[e.day()] : n;
            }),
            (kn.weekdaysMin = function (e) {
              return !0 === e
                ? Re(this._weekdaysMin, this._week.dow)
                : e
                  ? this._weekdaysMin[e.day()]
                  : this._weekdaysMin;
            }),
            (kn.weekdaysShort = function (e) {
              return !0 === e
                ? Re(this._weekdaysShort, this._week.dow)
                : e
                  ? this._weekdaysShort[e.day()]
                  : this._weekdaysShort;
            }),
            (kn.weekdaysParse = function (e, t, n) {
              var r, a, s;
              if (this._weekdaysParseExact) return Ke.call(this, e, t, n);
              for (
                this._weekdaysParse ||
                  ((this._weekdaysParse = []),
                  (this._minWeekdaysParse = []),
                  (this._shortWeekdaysParse = []),
                  (this._fullWeekdaysParse = [])),
                  r = 0;
                r < 7;
                r++
              ) {
                if (
                  ((a = h([2e3, 1]).day(r)),
                  n &&
                    !this._fullWeekdaysParse[r] &&
                    ((this._fullWeekdaysParse[r] = new RegExp(
                      "^" + this.weekdays(a, "").replace(".", "\\.?") + "$",
                      "i",
                    )),
                    (this._shortWeekdaysParse[r] = new RegExp(
                      "^" +
                        this.weekdaysShort(a, "").replace(".", "\\.?") +
                        "$",
                      "i",
                    )),
                    (this._minWeekdaysParse[r] = new RegExp(
                      "^" + this.weekdaysMin(a, "").replace(".", "\\.?") + "$",
                      "i",
                    ))),
                  this._weekdaysParse[r] ||
                    ((s =
                      "^" +
                      this.weekdays(a, "") +
                      "|^" +
                      this.weekdaysShort(a, "") +
                      "|^" +
                      this.weekdaysMin(a, "")),
                    (this._weekdaysParse[r] = new RegExp(
                      s.replace(".", ""),
                      "i",
                    ))),
                  n && "dddd" === t && this._fullWeekdaysParse[r].test(e))
                )
                  return r;
                if (n && "ddd" === t && this._shortWeekdaysParse[r].test(e))
                  return r;
                if (n && "dd" === t && this._minWeekdaysParse[r].test(e))
                  return r;
                if (!n && this._weekdaysParse[r].test(e)) return r;
              }
            }),
            (kn.weekdaysRegex = function (e) {
              return this._weekdaysParseExact
                ? (o(this, "_weekdaysRegex") || Ge.call(this),
                  e ? this._weekdaysStrictRegex : this._weekdaysRegex)
                : (o(this, "_weekdaysRegex") || (this._weekdaysRegex = Je),
                  this._weekdaysStrictRegex && e
                    ? this._weekdaysStrictRegex
                    : this._weekdaysRegex);
            }),
            (kn.weekdaysShortRegex = function (e) {
              return this._weekdaysParseExact
                ? (o(this, "_weekdaysRegex") || Ge.call(this),
                  e ? this._weekdaysShortStrictRegex : this._weekdaysShortRegex)
                : (o(this, "_weekdaysShortRegex") ||
                    (this._weekdaysShortRegex = Be),
                  this._weekdaysShortStrictRegex && e
                    ? this._weekdaysShortStrictRegex
                    : this._weekdaysShortRegex);
            }),
            (kn.weekdaysMinRegex = function (e) {
              return this._weekdaysParseExact
                ? (o(this, "_weekdaysRegex") || Ge.call(this),
                  e ? this._weekdaysMinStrictRegex : this._weekdaysMinRegex)
                : (o(this, "_weekdaysMinRegex") ||
                    (this._weekdaysMinRegex = Ue),
                  this._weekdaysMinStrictRegex && e
                    ? this._weekdaysMinStrictRegex
                    : this._weekdaysMinRegex);
            }),
            (kn.isPM = function (e) {
              return "p" === (e + "").toLowerCase().charAt(0);
            }),
            (kn.meridiem = function (e, t, n) {
              return e > 11 ? (n ? "pm" : "PM") : n ? "am" : "AM";
            }),
            it("en", {
              eras: [
                {
                  since: "0001-01-01",
                  until: 1 / 0,
                  offset: 1,
                  name: "Anno Domini",
                  narrow: "AD",
                  abbr: "AD",
                },
                {
                  since: "0000-12-31",
                  until: -1 / 0,
                  offset: 1,
                  name: "Before Christ",
                  narrow: "BC",
                  abbr: "BC",
                },
              ],
              dayOfMonthOrdinalParse: /\d{1,2}(th|st|nd|rd)/,
              ordinal: function (e) {
                var t = e % 10;
                return (
                  e +
                  (1 === K((e % 100) / 10)
                    ? "th"
                    : 1 === t
                      ? "st"
                      : 2 === t
                        ? "nd"
                        : 3 === t
                          ? "rd"
                          : "th")
                );
              },
            }),
            (a.lang = w(
              "moment.lang is deprecated. Use moment.locale instead.",
              it,
            )),
            (a.langData = w(
              "moment.langData is deprecated. Use moment.localeData instead.",
              ut,
            )));
          var Tn = Math.abs;
          function Sn(e, t, n, r) {
            var a = It(t, n);
            return (
              (e._milliseconds += r * a._milliseconds),
              (e._days += r * a._days),
              (e._months += r * a._months),
              e._bubble()
            );
          }
          function xn(e) {
            return e < 0 ? Math.floor(e) : Math.ceil(e);
          }
          function jn(e) {
            return (4800 * e) / 146097;
          }
          function Hn(e) {
            return (146097 * e) / 4800;
          }
          function On(e) {
            return function () {
              return this.as(e);
            };
          }
          var Pn = On("ms"),
            En = On("s"),
            An = On("m"),
            Wn = On("h"),
            Cn = On("d"),
            Fn = On("w"),
            Nn = On("M"),
            Rn = On("Q"),
            zn = On("y");
          function In(e) {
            return function () {
              return this.isValid() ? this._data[e] : NaN;
            };
          }
          var qn = In("milliseconds"),
            Jn = In("seconds"),
            Bn = In("minutes"),
            Un = In("hours"),
            Kn = In("days"),
            Gn = In("months"),
            Vn = In("years");
          var $n = Math.round,
            Zn = { ss: 44, s: 45, m: 45, h: 22, d: 26, w: null, M: 11 };
          function Xn(e, t, n, r, a) {
            return a.relativeTime(t || 1, !!n, e, r);
          }
          var Qn = Math.abs;
          function er(e) {
            return (e > 0) - (e < 0) || +e;
          }
          function tr() {
            if (!this.isValid()) return this.localeData().invalidDate();
            var e,
              t,
              n,
              r,
              a,
              s,
              i,
              o,
              u = Qn(this._milliseconds) / 1e3,
              d = Qn(this._days),
              l = Qn(this._months),
              c = this.asSeconds();
            return c
              ? ((e = U(u / 60)),
                (t = U(e / 60)),
                (u %= 60),
                (e %= 60),
                (n = U(l / 12)),
                (l %= 12),
                (r = u ? u.toFixed(3).replace(/\.?0+$/, "") : ""),
                (a = c < 0 ? "-" : ""),
                (s = er(this._months) !== er(c) ? "-" : ""),
                (i = er(this._days) !== er(c) ? "-" : ""),
                (o = er(this._milliseconds) !== er(c) ? "-" : ""),
                a +
                  "P" +
                  (n ? s + n + "Y" : "") +
                  (l ? s + l + "M" : "") +
                  (d ? i + d + "D" : "") +
                  (t || e || u ? "T" : "") +
                  (t ? o + t + "H" : "") +
                  (e ? o + e + "M" : "") +
                  (u ? o + r + "S" : ""))
              : "P0D";
          }
          var nr = Ht.prototype;
          return (
            (nr.isValid = function () {
              return this._isValid;
            }),
            (nr.abs = function () {
              var e = this._data;
              return (
                (this._milliseconds = Tn(this._milliseconds)),
                (this._days = Tn(this._days)),
                (this._months = Tn(this._months)),
                (e.milliseconds = Tn(e.milliseconds)),
                (e.seconds = Tn(e.seconds)),
                (e.minutes = Tn(e.minutes)),
                (e.hours = Tn(e.hours)),
                (e.months = Tn(e.months)),
                (e.years = Tn(e.years)),
                this
              );
            }),
            (nr.add = function (e, t) {
              return Sn(this, e, t, 1);
            }),
            (nr.subtract = function (e, t) {
              return Sn(this, e, t, -1);
            }),
            (nr.as = function (e) {
              if (!this.isValid()) return NaN;
              var t,
                n,
                r = this._milliseconds;
              if ("month" === (e = z(e)) || "quarter" === e || "year" === e)
                switch (
                  ((t = this._days + r / 864e5), (n = this._months + jn(t)), e)
                ) {
                  case "month":
                    return n;
                  case "quarter":
                    return n / 3;
                  case "year":
                    return n / 12;
                }
              else
                switch (((t = this._days + Math.round(Hn(this._months))), e)) {
                  case "week":
                    return t / 7 + r / 6048e5;
                  case "day":
                    return t + r / 864e5;
                  case "hour":
                    return 24 * t + r / 36e5;
                  case "minute":
                    return 1440 * t + r / 6e4;
                  case "second":
                    return 86400 * t + r / 1e3;
                  case "millisecond":
                    return Math.floor(864e5 * t) + r;
                  default:
                    throw new Error("Unknown unit " + e);
                }
            }),
            (nr.asMilliseconds = Pn),
            (nr.asSeconds = En),
            (nr.asMinutes = An),
            (nr.asHours = Wn),
            (nr.asDays = Cn),
            (nr.asWeeks = Fn),
            (nr.asMonths = Nn),
            (nr.asQuarters = Rn),
            (nr.asYears = zn),
            (nr.valueOf = function () {
              return this.isValid()
                ? this._milliseconds +
                    864e5 * this._days +
                    (this._months % 12) * 2592e6 +
                    31536e6 * K(this._months / 12)
                : NaN;
            }),
            (nr._bubble = function () {
              var e,
                t,
                n,
                r,
                a,
                s = this._milliseconds,
                i = this._days,
                o = this._months,
                u = this._data;
              return (
                (s >= 0 && i >= 0 && o >= 0) ||
                  (s <= 0 && i <= 0 && o <= 0) ||
                  ((s += 864e5 * xn(Hn(o) + i)), (i = 0), (o = 0)),
                (u.milliseconds = s % 1e3),
                (e = U(s / 1e3)),
                (u.seconds = e % 60),
                (t = U(e / 60)),
                (u.minutes = t % 60),
                (n = U(t / 60)),
                (u.hours = n % 24),
                (i += U(n / 24)),
                (o += a = U(jn(i))),
                (i -= xn(Hn(a))),
                (r = U(o / 12)),
                (o %= 12),
                (u.days = i),
                (u.months = o),
                (u.years = r),
                this
              );
            }),
            (nr.clone = function () {
              return It(this);
            }),
            (nr.get = function (e) {
              return ((e = z(e)), this.isValid() ? this[e + "s"]() : NaN);
            }),
            (nr.milliseconds = qn),
            (nr.seconds = Jn),
            (nr.minutes = Bn),
            (nr.hours = Un),
            (nr.days = Kn),
            (nr.weeks = function () {
              return U(this.days() / 7);
            }),
            (nr.months = Gn),
            (nr.years = Vn),
            (nr.humanize = function (e, t) {
              if (!this.isValid()) return this.localeData().invalidDate();
              var n,
                r,
                a = !1,
                s = Zn;
              return (
                "object" == typeof e && ((t = e), (e = !1)),
                "boolean" == typeof e && (a = e),
                "object" == typeof t &&
                  ((s = Object.assign({}, Zn, t)),
                  null != t.s && null == t.ss && (s.ss = t.s - 1)),
                (r = (function (e, t, n, r) {
                  var a = It(e).abs(),
                    s = $n(a.as("s")),
                    i = $n(a.as("m")),
                    o = $n(a.as("h")),
                    u = $n(a.as("d")),
                    d = $n(a.as("M")),
                    l = $n(a.as("w")),
                    c = $n(a.as("y")),
                    _ =
                      (s <= n.ss && ["s", s]) ||
                      (s < n.s && ["ss", s]) ||
                      (i <= 1 && ["m"]) ||
                      (i < n.m && ["mm", i]) ||
                      (o <= 1 && ["h"]) ||
                      (o < n.h && ["hh", o]) ||
                      (u <= 1 && ["d"]) ||
                      (u < n.d && ["dd", u]);
                  return (
                    null != n.w &&
                      (_ = _ || (l <= 1 && ["w"]) || (l < n.w && ["ww", l])),
                    ((_ = _ ||
                      (d <= 1 && ["M"]) ||
                      (d < n.M && ["MM", d]) ||
                      (c <= 1 && ["y"]) || ["yy", c])[2] = t),
                    (_[3] = +e > 0),
                    (_[4] = r),
                    Xn.apply(null, _)
                  );
                })(this, !a, s, (n = this.localeData()))),
                a && (r = n.pastFuture(+this, r)),
                n.postformat(r)
              );
            }),
            (nr.toISOString = tr),
            (nr.toString = tr),
            (nr.toJSON = tr),
            (nr.locale = Qt),
            (nr.localeData = tn),
            (nr.toIsoString = w(
              "toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)",
              tr,
            )),
            (nr.lang = en),
            W("X", 0, 0, "unix"),
            W("x", 0, 0, "valueOf"),
            he("x", le),
            he("X", /[+-]?\d+(\.\d{1,3})?/),
            Me("X", function (e, t, n) {
              n._d = new Date(1e3 * parseFloat(e));
            }),
            Me("x", function (e, t, n) {
              n._d = new Date(K(e));
            }),
            (a.version = "2.29.1"),
            (t = bt),
            (a.fn = Yn),
            (a.min = function () {
              return xt("isBefore", [].slice.call(arguments, 0));
            }),
            (a.max = function () {
              return xt("isAfter", [].slice.call(arguments, 0));
            }),
            (a.now = function () {
              return Date.now ? Date.now() : +new Date();
            }),
            (a.utc = h),
            (a.unix = function (e) {
              return bt(1e3 * e);
            }),
            (a.months = function (e, t) {
              return Dn(e, t, "months");
            }),
            (a.isDate = c),
            (a.locale = it),
            (a.invalid = y),
            (a.duration = It),
            (a.isMoment = v),
            (a.weekdays = function (e, t, n) {
              return bn(e, t, n, "weekdays");
            }),
            (a.parseZone = function () {
              return bt.apply(null, arguments).parseZone();
            }),
            (a.localeData = ut),
            (a.isDuration = Ot),
            (a.monthsShort = function (e, t) {
              return Dn(e, t, "monthsShort");
            }),
            (a.weekdaysMin = function (e, t, n) {
              return bn(e, t, n, "weekdaysMin");
            }),
            (a.defineLocale = ot),
            (a.updateLocale = function (e, t) {
              if (null != t) {
                var n,
                  r,
                  a = et;
                (null != tt[e] && null != tt[e].parentLocale
                  ? tt[e].set(x(tt[e]._config, t))
                  : (null != (r = st(e)) && (a = r._config),
                    (t = x(a, t)),
                    null == r && (t.abbr = e),
                    ((n = new j(t)).parentLocale = tt[e]),
                    (tt[e] = n)),
                  it(e));
              } else
                null != tt[e] &&
                  (null != tt[e].parentLocale
                    ? ((tt[e] = tt[e].parentLocale), e === it() && it(e))
                    : null != tt[e] && delete tt[e]);
              return tt[e];
            }),
            (a.locales = function () {
              return D(tt);
            }),
            (a.weekdaysShort = function (e, t, n) {
              return bn(e, t, n, "weekdaysShort");
            }),
            (a.normalizeUnits = z),
            (a.relativeTimeRounding = function (e) {
              return void 0 === e
                ? $n
                : "function" == typeof e && (($n = e), !0);
            }),
            (a.relativeTimeThreshold = function (e, t) {
              return (
                void 0 !== Zn[e] &&
                (void 0 === t
                  ? Zn[e]
                  : ((Zn[e] = t), "s" === e && (Zn.ss = t - 1), !0))
              );
            }),
            (a.calendarFormat = function (e, t) {
              var n = e.diff(t, "days", !0);
              return n < -6
                ? "sameElse"
                : n < -1
                  ? "lastWeek"
                  : n < 0
                    ? "lastDay"
                    : n < 1
                      ? "sameDay"
                      : n < 2
                        ? "nextDay"
                        : n < 7
                          ? "nextWeek"
                          : "sameElse";
            }),
            (a.prototype = Yn),
            (a.HTML5_FMT = {
              DATETIME_LOCAL: "YYYY-MM-DDTHH:mm",
              DATETIME_LOCAL_SECONDS: "YYYY-MM-DDTHH:mm:ss",
              DATETIME_LOCAL_MS: "YYYY-MM-DDTHH:mm:ss.SSS",
              DATE: "YYYY-MM-DD",
              TIME: "HH:mm",
              TIME_SECONDS: "HH:mm:ss",
              TIME_MS: "HH:mm:ss.SSS",
              WEEK: "GGGG-[W]WW",
              MONTH: "YYYY-MM",
            }),
            a
          );
        })();
      },
    },
    t = {};
  function n(r) {
    var a = t[r];
    if (void 0 !== a) return a.exports;
    var s = (t[r] = { id: r, loaded: !1, exports: {} });
    return (e[r].call(s.exports, s, s.exports, n), (s.loaded = !0), s.exports);
  }
  ((n.n = (e) => {
    var t = e && e.__esModule ? () => e.default : () => e;
    return (n.d(t, { a: t }), t);
  }),
    (n.d = (e, t) => {
      for (var r in t)
        n.o(t, r) &&
          !n.o(e, r) &&
          Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (n.nmd = (e) => ((e.paths = []), e.children || (e.children = []), e)),
    (() => {
      "use strict";
      var e = n(9669),
        t = n.n(e),
        r = n(9755),
        a = n.n(r),
        s = function () {
          return (s =
            Object.assign ||
            function (e) {
              for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var a in (t = arguments[n]))
                  Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
              return e;
            }).apply(this, arguments);
        };
      function i() {
        for (var e = 0, t = 0, n = arguments.length; t < n; t++)
          e += arguments[t].length;
        var r = Array(e),
          a = 0;
        for (t = 0; t < n; t++)
          for (var s = arguments[t], i = 0, o = s.length; i < o; i++, a++)
            r[a] = s[i];
        return r;
      }
      var o = Object.keys,
        u = Array.isArray,
        d =
          "undefined" != typeof self
            ? self
            : "undefined" != typeof window
              ? window
              : global;
      function l(e, t) {
        return (
          "object" != typeof t ||
            o(t).forEach(function (n) {
              e[n] = t[n];
            }),
          e
        );
      }
      "undefined" == typeof Promise || d.Promise || (d.Promise = Promise);
      var c = Object.getPrototypeOf,
        _ = {}.hasOwnProperty;
      function m(e, t) {
        return _.call(e, t);
      }
      function h(e, t) {
        ("function" == typeof t && (t = t(c(e))),
          o(t).forEach(function (n) {
            p(e, n, t[n]);
          }));
      }
      var f = Object.defineProperty;
      function p(e, t, n, r) {
        f(
          e,
          t,
          l(
            n && m(n, "get") && "function" == typeof n.get
              ? { get: n.get, set: n.set, configurable: !0 }
              : { value: n, configurable: !0, writable: !0 },
            r,
          ),
        );
      }
      function y(e) {
        return {
          from: function (t) {
            return (
              (e.prototype = Object.create(t.prototype)),
              p(e.prototype, "constructor", e),
              { extend: h.bind(null, e.prototype) }
            );
          },
        };
      }
      var M = Object.getOwnPropertyDescriptor;
      function L(e, t) {
        var n;
        return M(e, t) || ((n = c(e)) && L(n, t));
      }
      var g = [].slice;
      function Y(e, t, n) {
        return g.call(e, t, n);
      }
      function v(e, t) {
        return t(e);
      }
      function k(e) {
        if (!e) throw new Error("Assertion Failed");
      }
      function w(e) {
        d.setImmediate ? setImmediate(e) : setTimeout(e, 0);
      }
      function D(e, t) {
        return e.reduce(function (e, n, r) {
          var a = t(n, r);
          return (a && (e[a[0]] = a[1]), e);
        }, {});
      }
      function b(e, t) {
        if (m(e, t)) return e[t];
        if (!t) return e;
        if ("string" != typeof t) {
          for (var n = [], r = 0, a = t.length; r < a; ++r) {
            var s = b(e, t[r]);
            n.push(s);
          }
          return n;
        }
        var i = t.indexOf(".");
        if (-1 !== i) {
          var o = e[t.substr(0, i)];
          return void 0 === o ? void 0 : b(o, t.substr(i + 1));
        }
      }
      function T(e, t, n) {
        if (
          e &&
          void 0 !== t &&
          (!("isFrozen" in Object) || !Object.isFrozen(e))
        )
          if ("string" != typeof t && "length" in t) {
            k("string" != typeof n && "length" in n);
            for (var r = 0, a = t.length; r < a; ++r) T(e, t[r], n[r]);
          } else {
            var s = t.indexOf(".");
            if (-1 !== s) {
              var i = t.substr(0, s),
                o = t.substr(s + 1);
              if ("" === o)
                void 0 === n
                  ? u(e) && !isNaN(parseInt(i))
                    ? e.splice(i, 1)
                    : delete e[i]
                  : (e[i] = n);
              else {
                var d = e[i];
                (d || (d = e[i] = {}), T(d, o, n));
              }
            } else
              void 0 === n
                ? u(e) && !isNaN(parseInt(t))
                  ? e.splice(t, 1)
                  : delete e[t]
                : (e[t] = n);
          }
      }
      function S(e, t) {
        "string" == typeof t
          ? T(e, t, void 0)
          : "length" in t &&
            [].map.call(t, function (t) {
              T(e, t, void 0);
            });
      }
      function x(e) {
        var t = {};
        for (var n in e) m(e, n) && (t[n] = e[n]);
        return t;
      }
      var j = [].concat;
      function H(e) {
        return j.apply([], e);
      }
      var O =
          "Boolean,String,Date,RegExp,Blob,File,FileList,ArrayBuffer,DataView,Uint8ClampedArray,ImageData,Map,Set"
            .split(",")
            .concat(
              H(
                [8, 16, 32, 64].map(function (e) {
                  return ["Int", "Uint", "Float"].map(function (t) {
                    return t + e + "Array";
                  });
                }),
              ),
            )
            .filter(function (e) {
              return d[e];
            }),
        P = O.map(function (e) {
          return d[e];
        }),
        E = D(O, function (e) {
          return [e, !0];
        });
      function A(e) {
        if (!e || "object" != typeof e) return e;
        var t;
        if (u(e)) {
          t = [];
          for (var n = 0, r = e.length; n < r; ++n) t.push(A(e[n]));
        } else if (P.indexOf(e.constructor) >= 0) t = e;
        else
          for (var a in ((t = e.constructor
            ? Object.create(e.constructor.prototype)
            : {}),
          e))
            m(e, a) && (t[a] = A(e[a]));
        return t;
      }
      var W = {}.toString;
      function C(e) {
        return W.call(e).slice(8, -1);
      }
      var F = function (e, t) {
        return "Array" === t
          ? "" +
              e.map(function (e) {
                return F(e, C(e));
              })
          : "ArrayBuffer" === t
            ? "" + new Uint8Array(e)
            : "Date" === t
              ? e.getTime()
              : ArrayBuffer.isView(e)
                ? "" + new Uint8Array(e.buffer)
                : e;
      };
      function N(e, t, n, r) {
        return (
          (n = n || {}),
          (r = r || ""),
          o(e).forEach(function (a) {
            if (m(t, a)) {
              var s = e[a],
                i = t[a];
              if ("object" == typeof s && "object" == typeof i && s && i) {
                var o = C(s),
                  u = C(i);
                o === u
                  ? E[o]
                    ? F(s, o) !== F(i, u) && (n[r + a] = t[a])
                    : N(s, i, n, r + a + ".")
                  : (n[r + a] = t[a]);
              } else s !== i && (n[r + a] = t[a]);
            } else n[r + a] = void 0;
          }),
          o(t).forEach(function (a) {
            m(e, a) || (n[r + a] = t[a]);
          }),
          n
        );
      }
      var R = "undefined" != typeof Symbol && Symbol.iterator,
        z = R
          ? function (e) {
              var t;
              return null != e && (t = e[R]) && t.apply(e);
            }
          : function () {
              return null;
            },
        I = {};
      function q(e) {
        var t, n, r, a;
        if (1 === arguments.length) {
          if (u(e)) return e.slice();
          if (this === I && "string" == typeof e) return [e];
          if ((a = z(e))) {
            for (n = []; !(r = a.next()).done; ) n.push(r.value);
            return n;
          }
          if (null == e) return [e];
          if ("number" == typeof (t = e.length)) {
            for (n = new Array(t); t--; ) n[t] = e[t];
            return n;
          }
          return [e];
        }
        for (t = arguments.length, n = new Array(t); t--; ) n[t] = arguments[t];
        return n;
      }
      var J =
          "undefined" != typeof Symbol
            ? function (e) {
                return "AsyncFunction" === e[Symbol.toStringTag];
              }
            : function () {
                return !1;
              },
        B =
          "undefined" != typeof location &&
          /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
      function U(e, t) {
        ((B = e), (K = t));
      }
      var K = function () {
          return !0;
        },
        G = !new Error("").stack;
      function V() {
        if (G)
          try {
            throw new Error();
          } catch (e) {
            return e;
          }
        return new Error();
      }
      function $(e, t) {
        var n = e.stack;
        return n
          ? ((t = t || 0),
            0 === n.indexOf(e.name) &&
              (t += (e.name + e.message).split("\n").length),
            n
              .split("\n")
              .slice(t)
              .filter(K)
              .map(function (e) {
                return "\n" + e;
              })
              .join(""))
          : "";
      }
      var Z = [
          "Unknown",
          "Constraint",
          "Data",
          "TransactionInactive",
          "ReadOnly",
          "Version",
          "NotFound",
          "InvalidState",
          "InvalidAccess",
          "Abort",
          "Timeout",
          "QuotaExceeded",
          "Syntax",
          "DataClone",
        ],
        X = [
          "Modify",
          "Bulk",
          "OpenFailed",
          "VersionChange",
          "Schema",
          "Upgrade",
          "InvalidTable",
          "MissingAPI",
          "NoSuchDatabase",
          "InvalidArgument",
          "SubTransaction",
          "Unsupported",
          "Internal",
          "DatabaseClosed",
          "PrematureCommit",
          "ForeignAwait",
        ].concat(Z),
        Q = {
          VersionChanged:
            "Database version changed by other database connection",
          DatabaseClosed: "Database has been closed",
          Abort: "Transaction aborted",
          TransactionInactive: "Transaction has already completed or failed",
        };
      function ee(e, t) {
        ((this._e = V()), (this.name = e), (this.message = t));
      }
      function te(e, t) {
        return (
          e +
          ". Errors: " +
          Object.keys(t)
            .map(function (e) {
              return t[e].toString();
            })
            .filter(function (e, t, n) {
              return n.indexOf(e) === t;
            })
            .join("\n")
        );
      }
      function ne(e, t, n, r) {
        ((this._e = V()),
          (this.failures = t),
          (this.failedKeys = r),
          (this.successCount = n),
          (this.message = te(e, t)));
      }
      function re(e, t) {
        ((this._e = V()),
          (this.name = "BulkError"),
          (this.failures = t),
          (this.message = te(e, t)));
      }
      (y(ee)
        .from(Error)
        .extend({
          stack: {
            get: function () {
              return (
                this._stack ||
                (this._stack = this.name + ": " + this.message + $(this._e, 2))
              );
            },
          },
          toString: function () {
            return this.name + ": " + this.message;
          },
        }),
        y(ne).from(ee),
        y(re).from(ee));
      var ae = X.reduce(function (e, t) {
          return ((e[t] = t + "Error"), e);
        }, {}),
        se = ee,
        ie = X.reduce(function (e, t) {
          var n = t + "Error";
          function r(e, r) {
            ((this._e = V()),
              (this.name = n),
              e
                ? "string" == typeof e
                  ? ((this.message = e + (r ? "\n " + r : "")),
                    (this.inner = r || null))
                  : "object" == typeof e &&
                    ((this.message = e.name + " " + e.message),
                    (this.inner = e))
                : ((this.message = Q[t] || n), (this.inner = null)));
          }
          return (y(r).from(se), (e[t] = r), e);
        }, {});
      ((ie.Syntax = SyntaxError),
        (ie.Type = TypeError),
        (ie.Range = RangeError));
      var oe = Z.reduce(function (e, t) {
          return ((e[t + "Error"] = ie[t]), e);
        }, {}),
        ue = X.reduce(function (e, t) {
          return (
            -1 === ["Syntax", "Type", "Range"].indexOf(t) &&
              (e[t + "Error"] = ie[t]),
            e
          );
        }, {});
      function de() {}
      function le(e) {
        return e;
      }
      function ce(e, t) {
        return null == e || e === le
          ? t
          : function (n) {
              return t(e(n));
            };
      }
      function _e(e, t) {
        return function () {
          (e.apply(this, arguments), t.apply(this, arguments));
        };
      }
      function me(e, t) {
        return e === de
          ? t
          : function () {
              var n = e.apply(this, arguments);
              void 0 !== n && (arguments[0] = n);
              var r = this.onsuccess,
                a = this.onerror;
              ((this.onsuccess = null), (this.onerror = null));
              var s = t.apply(this, arguments);
              return (
                r &&
                  (this.onsuccess = this.onsuccess ? _e(r, this.onsuccess) : r),
                a && (this.onerror = this.onerror ? _e(a, this.onerror) : a),
                void 0 !== s ? s : n
              );
            };
      }
      function he(e, t) {
        return e === de
          ? t
          : function () {
              e.apply(this, arguments);
              var n = this.onsuccess,
                r = this.onerror;
              ((this.onsuccess = this.onerror = null),
                t.apply(this, arguments),
                n &&
                  (this.onsuccess = this.onsuccess ? _e(n, this.onsuccess) : n),
                r && (this.onerror = this.onerror ? _e(r, this.onerror) : r));
            };
      }
      function fe(e, t) {
        return e === de
          ? t
          : function (n) {
              var r = e.apply(this, arguments);
              l(n, r);
              var a = this.onsuccess,
                s = this.onerror;
              ((this.onsuccess = null), (this.onerror = null));
              var i = t.apply(this, arguments);
              return (
                a &&
                  (this.onsuccess = this.onsuccess ? _e(a, this.onsuccess) : a),
                s && (this.onerror = this.onerror ? _e(s, this.onerror) : s),
                void 0 === r ? (void 0 === i ? void 0 : i) : l(r, i)
              );
            };
      }
      function pe(e, t) {
        return e === de
          ? t
          : function () {
              return (
                !1 !== t.apply(this, arguments) && e.apply(this, arguments)
              );
            };
      }
      function ye(e, t) {
        return e === de
          ? t
          : function () {
              var n = e.apply(this, arguments);
              if (n && "function" == typeof n.then) {
                for (
                  var r = this, a = arguments.length, s = new Array(a);
                  a--;
                )
                  s[a] = arguments[a];
                return n.then(function () {
                  return t.apply(r, s);
                });
              }
              return t.apply(this, arguments);
            };
      }
      ((ue.ModifyError = ne), (ue.DexieError = ee), (ue.BulkError = re));
      var Me = {},
        Le =
          "undefined" == typeof Promise
            ? []
            : (function () {
                var e = Promise.resolve();
                if ("undefined" == typeof crypto || !crypto.subtle)
                  return [e, e.__proto__, e];
                var t = crypto.subtle.digest("SHA-512", new Uint8Array([0]));
                return [t, t.__proto__, e];
              })(),
        ge = Le[0],
        Ye = Le[1],
        ve = Le[2],
        ke = Ye && Ye.then,
        we = ge && ge.constructor,
        De = !!ve,
        be = !1,
        Te = ve
          ? function () {
              ve.then($e);
            }
          : d.setImmediate
            ? setImmediate.bind(null, $e)
            : d.MutationObserver
              ? function () {
                  var e = document.createElement("div");
                  (new MutationObserver(function () {
                    ($e(), (e = null));
                  }).observe(e, { attributes: !0 }),
                    e.setAttribute("i", "1"));
                }
              : function () {
                  setTimeout($e, 0);
                },
        Se = function (e, t) {
          (Ce.push([e, t]), je && (Te(), (je = !1)));
        },
        xe = !0,
        je = !0,
        He = [],
        Oe = [],
        Pe = null,
        Ee = le,
        Ae = {
          id: "global",
          global: !0,
          ref: 0,
          unhandleds: [],
          onunhandled: Yt,
          pgp: !1,
          env: {},
          finalize: function () {
            this.unhandleds.forEach(function (e) {
              try {
                Yt(e[0], e[1]);
              } catch (e) {}
            });
          },
        },
        We = Ae,
        Ce = [],
        Fe = 0,
        Ne = [];
      function Re(e) {
        if ("object" != typeof this)
          throw new TypeError("Promises must be constructed via new");
        ((this._listeners = []), (this.onuncatched = de), (this._lib = !1));
        var t = (this._PSD = We);
        if (
          (B &&
            ((this._stackHolder = V()),
            (this._prev = null),
            (this._numPrev = 0)),
          "function" != typeof e)
        ) {
          if (e !== Me) throw new TypeError("Not a function");
          return (
            (this._state = arguments[1]),
            (this._value = arguments[2]),
            void (!1 === this._state && Je(this, this._value))
          );
        }
        ((this._state = null), (this._value = null), ++t.ref, qe(this, e));
      }
      var ze = {
        get: function () {
          var e = We,
            t = it;
          function n(n, r) {
            var a = this,
              s = !e.global && (e !== We || t !== it),
              i = s && !lt(),
              o = new Re(function (t, o) {
                Ue(a, new Ie(Mt(n, e, s, i), Mt(r, e, s, i), t, o, e));
              });
            return (B && Ve(o, this), o);
          }
          return ((n.prototype = Me), n);
        },
        set: function (e) {
          p(
            this,
            "then",
            e && e.prototype === Me
              ? ze
              : {
                  get: function () {
                    return e;
                  },
                  set: ze.set,
                },
          );
        },
      };
      function Ie(e, t, n, r, a) {
        ((this.onFulfilled = "function" == typeof e ? e : null),
          (this.onRejected = "function" == typeof t ? t : null),
          (this.resolve = n),
          (this.reject = r),
          (this.psd = a));
      }
      function qe(e, t) {
        try {
          t(
            function (t) {
              if (null === e._state) {
                if (t === e)
                  throw new TypeError(
                    "A promise cannot be resolved with itself.",
                  );
                var n = e._lib && Ze();
                (t && "function" == typeof t.then
                  ? qe(e, function (e, n) {
                      t instanceof Re ? t._then(e, n) : t.then(e, n);
                    })
                  : ((e._state = !0), (e._value = t), Be(e)),
                  n && Xe());
              }
            },
            Je.bind(null, e),
          );
        } catch (t) {
          Je(e, t);
        }
      }
      function Je(e, t) {
        if ((Oe.push(t), null === e._state)) {
          var n = e._lib && Ze();
          ((t = Ee(t)),
            (e._state = !1),
            (e._value = t),
            B &&
              null !== t &&
              "object" == typeof t &&
              !t._promise &&
              (function (n, r, a) {
                try {
                  (function () {
                    var n = L(t, "stack");
                    ((t._promise = e),
                      p(t, "stack", {
                        get: function () {
                          return be
                            ? n && (n.get ? n.get.apply(t) : n.value)
                            : e.stack;
                        },
                      }));
                  }).apply(null, void 0);
                } catch (e) {}
              })(),
            (function (e) {
              He.some(function (t) {
                return t._value === e._value;
              }) || He.push(e);
            })(e),
            Be(e),
            n && Xe());
        }
      }
      function Be(e) {
        var t = e._listeners;
        e._listeners = [];
        for (var n = 0, r = t.length; n < r; ++n) Ue(e, t[n]);
        var a = e._PSD;
        (--a.ref || a.finalize(),
          0 === Fe &&
            (++Fe,
            Se(function () {
              0 == --Fe && Qe();
            }, [])));
      }
      function Ue(e, t) {
        if (null !== e._state) {
          var n = e._state ? t.onFulfilled : t.onRejected;
          if (null === n) return (e._state ? t.resolve : t.reject)(e._value);
          (++t.psd.ref, ++Fe, Se(Ke, [n, e, t]));
        } else e._listeners.push(t);
      }
      function Ke(e, t, n) {
        try {
          Pe = t;
          var r,
            a = t._value;
          (t._state
            ? (r = e(a))
            : (Oe.length && (Oe = []),
              (r = e(a)),
              -1 === Oe.indexOf(a) &&
                (function (e) {
                  for (var t = He.length; t; )
                    if (He[--t]._value === e._value)
                      return void He.splice(t, 1);
                })(t)),
            n.resolve(r));
        } catch (e) {
          n.reject(e);
        } finally {
          ((Pe = null), 0 == --Fe && Qe(), --n.psd.ref || n.psd.finalize());
        }
      }
      function Ge(e, t, n) {
        if (t.length === n) return t;
        var r = "";
        if (!1 === e._state) {
          var a,
            s,
            i = e._value;
          (null != i
            ? ((a = i.name || "Error"), (s = i.message || i), (r = $(i, 0)))
            : ((a = i), (s = "")),
            t.push(a + (s ? ": " + s : "") + r));
        }
        return (
          B &&
            ((r = $(e._stackHolder, 2)) && -1 === t.indexOf(r) && t.push(r),
            e._prev && Ge(e._prev, t, n)),
          t
        );
      }
      function Ve(e, t) {
        var n = t ? t._numPrev + 1 : 0;
        n < 100 && ((e._prev = t), (e._numPrev = n));
      }
      function $e() {
        Ze() && Xe();
      }
      function Ze() {
        var e = xe;
        return ((xe = !1), (je = !1), e);
      }
      function Xe() {
        var e, t, n;
        do {
          for (; Ce.length > 0; )
            for (e = Ce, Ce = [], n = e.length, t = 0; t < n; ++t) {
              var r = e[t];
              r[0].apply(null, r[1]);
            }
        } while (Ce.length > 0);
        ((xe = !0), (je = !0));
      }
      function Qe() {
        var e = He;
        ((He = []),
          e.forEach(function (e) {
            e._PSD.onunhandled.call(null, e._value, e);
          }));
        for (var t = Ne.slice(0), n = t.length; n; ) t[--n]();
      }
      function et(e) {
        return new Re(Me, !1, e);
      }
      function tt(e, t) {
        var n = We;
        return function () {
          var r = Ze(),
            a = We;
          try {
            return (ht(n, !0), e.apply(this, arguments));
          } catch (e) {
            t && t(e);
          } finally {
            (ht(a, !1), r && Xe());
          }
        };
      }
      (h(Re.prototype, {
        then: ze,
        _then: function (e, t) {
          Ue(this, new Ie(null, null, e, t, We));
        },
        catch: function (e) {
          if (1 === arguments.length) return this.then(null, e);
          var t = arguments[0],
            n = arguments[1];
          return "function" == typeof t
            ? this.then(null, function (e) {
                return e instanceof t ? n(e) : et(e);
              })
            : this.then(null, function (e) {
                return e && e.name === t ? n(e) : et(e);
              });
        },
        finally: function (e) {
          return this.then(
            function (t) {
              return (e(), t);
            },
            function (t) {
              return (e(), et(t));
            },
          );
        },
        stack: {
          get: function () {
            if (this._stack) return this._stack;
            try {
              be = !0;
              var e = Ge(this, [], 20).join("\nFrom previous: ");
              return (null !== this._state && (this._stack = e), e);
            } finally {
              be = !1;
            }
          },
        },
        timeout: function (e, t) {
          var n = this;
          return e < 1 / 0
            ? new Re(function (r, a) {
                var s = setTimeout(function () {
                  return a(new ie.Timeout(t));
                }, e);
                n.then(r, a).finally(clearTimeout.bind(null, s));
              })
            : this;
        },
      }),
        "undefined" != typeof Symbol &&
          Symbol.toStringTag &&
          p(Re.prototype, Symbol.toStringTag, "Dexie.Promise"),
        (Ae.env = ft()),
        h(Re, {
          all: function () {
            var e = q.apply(null, arguments).map(ct);
            return new Re(function (t, n) {
              0 === e.length && t([]);
              var r = e.length;
              e.forEach(function (a, s) {
                return Re.resolve(a).then(function (n) {
                  ((e[s] = n), --r || t(e));
                }, n);
              });
            });
          },
          resolve: function (e) {
            if (e instanceof Re) return e;
            if (e && "function" == typeof e.then)
              return new Re(function (t, n) {
                e.then(t, n);
              });
            var t = new Re(Me, !0, e);
            return (Ve(t, Pe), t);
          },
          reject: et,
          race: function () {
            var e = q.apply(null, arguments).map(ct);
            return new Re(function (t, n) {
              e.map(function (e) {
                return Re.resolve(e).then(t, n);
              });
            });
          },
          PSD: {
            get: function () {
              return We;
            },
            set: function (e) {
              return (We = e);
            },
          },
          totalEchoes: {
            get: function () {
              return it;
            },
          },
          newPSD: ut,
          usePSD: pt,
          scheduler: {
            get: function () {
              return Se;
            },
            set: function (e) {
              Se = e;
            },
          },
          rejectionMapper: {
            get: function () {
              return Ee;
            },
            set: function (e) {
              Ee = e;
            },
          },
          follow: function (e, t) {
            return new Re(function (n, r) {
              return ut(
                function (t, n) {
                  var r = We;
                  ((r.unhandleds = []),
                    (r.onunhandled = n),
                    (r.finalize = _e(function () {
                      var e = this;
                      (Ne.push(function r() {
                        (0 === e.unhandleds.length ? t() : n(e.unhandleds[0]),
                          Ne.splice(Ne.indexOf(r), 1));
                      }),
                        ++Fe,
                        Se(function () {
                          0 == --Fe && Qe();
                        }, []));
                    }, r.finalize)),
                    e());
                },
                t,
                n,
                r,
              );
            });
          },
        }),
        we &&
          (we.allSettled &&
            p(Re, "allSettled", function () {
              var e = q.apply(null, arguments).map(ct);
              return new Re(function (t) {
                0 === e.length && t([]);
                var n = e.length,
                  r = new Array(n);
                e.forEach(function (e, a) {
                  return Re.resolve(e)
                    .then(
                      function (e) {
                        return (r[a] = { status: "fulfilled", value: e });
                      },
                      function (e) {
                        return (r[a] = { status: "rejected", reason: e });
                      },
                    )
                    .then(function () {
                      return --n || t(r);
                    });
                });
              });
            }),
          we.any &&
            "undefined" != typeof AggregateError &&
            p(Re, "any", function () {
              var e = q.apply(null, arguments).map(ct);
              return new Re(function (t, n) {
                0 === e.length && n(new AggregateError([]));
                var r = e.length,
                  a = new Array(r);
                e.forEach(function (e, s) {
                  return Re.resolve(e).then(
                    function (e) {
                      return t(e);
                    },
                    function (e) {
                      ((a[s] = e), --r || n(new AggregateError(a)));
                    },
                  );
                });
              });
            })));
      var nt = { awaits: 0, echoes: 0, id: 0 },
        rt = 0,
        at = [],
        st = 0,
        it = 0,
        ot = 0;
      function ut(e, t, n, r) {
        var a = We,
          s = Object.create(a);
        ((s.parent = a), (s.ref = 0), (s.global = !1), (s.id = ++ot));
        var i = Ae.env;
        ((s.env = De
          ? {
              Promise: Re,
              PromiseProp: { value: Re, configurable: !0, writable: !0 },
              all: Re.all,
              race: Re.race,
              allSettled: Re.allSettled,
              any: Re.any,
              resolve: Re.resolve,
              reject: Re.reject,
              nthen: Lt(i.nthen, s),
              gthen: Lt(i.gthen, s),
            }
          : {}),
          t && l(s, t),
          ++a.ref,
          (s.finalize = function () {
            --this.parent.ref || this.parent.finalize();
          }));
        var o = pt(s, e, n, r);
        return (0 === s.ref && s.finalize(), o);
      }
      function dt() {
        return (
          nt.id || (nt.id = ++rt),
          ++nt.awaits,
          (nt.echoes += 100),
          nt.id
        );
      }
      function lt() {
        return (
          !!nt.awaits &&
          (0 == --nt.awaits && (nt.id = 0), (nt.echoes = 100 * nt.awaits), !0)
        );
      }
      function ct(e) {
        return nt.echoes && e && e.constructor === we
          ? (dt(),
            e.then(
              function (e) {
                return (lt(), e);
              },
              function (e) {
                return (lt(), vt(e));
              },
            ))
          : e;
      }
      function _t(e) {
        (++it,
          (nt.echoes && 0 != --nt.echoes) || (nt.echoes = nt.id = 0),
          at.push(We),
          ht(e, !0));
      }
      function mt() {
        var e = at[at.length - 1];
        (at.pop(), ht(e, !1));
      }
      function ht(e, t) {
        var n = We;
        if (
          ((t ? !nt.echoes || (st++ && e === We) : !st || (--st && e === We)) ||
            yt(t ? _t.bind(null, e) : mt),
          e !== We && ((We = e), n === Ae && (Ae.env = ft()), De))
        ) {
          var r = Ae.env.Promise,
            a = e.env;
          ((Ye.then = a.nthen),
            (r.prototype.then = a.gthen),
            (n.global || e.global) &&
              (Object.defineProperty(d, "Promise", a.PromiseProp),
              (r.all = a.all),
              (r.race = a.race),
              (r.resolve = a.resolve),
              (r.reject = a.reject),
              a.allSettled && (r.allSettled = a.allSettled),
              a.any && (r.any = a.any)));
        }
      }
      function ft() {
        var e = d.Promise;
        return De
          ? {
              Promise: e,
              PromiseProp: Object.getOwnPropertyDescriptor(d, "Promise"),
              all: e.all,
              race: e.race,
              allSettled: e.allSettled,
              any: e.any,
              resolve: e.resolve,
              reject: e.reject,
              nthen: Ye.then,
              gthen: e.prototype.then,
            }
          : {};
      }
      function pt(e, t, n, r, a) {
        var s = We;
        try {
          return (ht(e, !0), t(n, r, a));
        } finally {
          ht(s, !1);
        }
      }
      function yt(e) {
        ke.call(ge, e);
      }
      function Mt(e, t, n, r) {
        return "function" != typeof e
          ? e
          : function () {
              var a = We;
              (n && dt(), ht(t, !0));
              try {
                return e.apply(this, arguments);
              } finally {
                (ht(a, !1), r && yt(lt));
              }
            };
      }
      function Lt(e, t) {
        return function (n, r) {
          return e.call(this, Mt(n, t), Mt(r, t));
        };
      }
      -1 === ("" + ke).indexOf("[native code]") && (dt = lt = de);
      var gt = "unhandledrejection";
      function Yt(e, t) {
        var n;
        try {
          n = t.onuncatched(e);
        } catch (e) {}
        if (!1 !== n)
          try {
            var r,
              a = { promise: t, reason: e };
            if (
              (d.document && document.createEvent
                ? ((r = document.createEvent("Event")).initEvent(gt, !0, !0),
                  l(r, a))
                : d.CustomEvent &&
                  l((r = new CustomEvent(gt, { detail: a })), a),
              r &&
                d.dispatchEvent &&
                (dispatchEvent(r),
                !d.PromiseRejectionEvent && d.onunhandledrejection))
            )
              try {
                d.onunhandledrejection(r);
              } catch (e) {}
            B &&
              r &&
              !r.defaultPrevented &&
              console.warn("Unhandled rejection: " + (e.stack || e));
          } catch (e) {}
      }
      var vt = Re.reject;
      function kt(e, t, n, r) {
        if (e._state.openComplete || We.letThrough) {
          var a = e._createTransaction(t, n, e._dbSchema);
          try {
            a.create();
          } catch (e) {
            return vt(e);
          }
          return a
            ._promise(t, function (e, t) {
              return ut(function () {
                return ((We.trans = a), r(e, t, a));
              });
            })
            .then(function (e) {
              return a._completion.then(function () {
                return e;
              });
            });
        }
        if (!e._state.isBeingOpened) {
          if (!e._options.autoOpen) return vt(new ie.DatabaseClosed());
          e.open().catch(de);
        }
        return e._state.dbReadyPromise.then(function () {
          return kt(e, t, n, r);
        });
      }
      var wt = "3.0.3",
        Dt = String.fromCharCode(65535),
        bt = -1 / 0,
        Tt =
          "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",
        St = "String expected.",
        xt = [],
        jt =
          "undefined" != typeof navigator &&
          /(MSIE|Trident|Edge)/.test(navigator.userAgent),
        Ht = jt,
        Ot = jt,
        Pt = function (e) {
          return !/(dexie\.js|dexie\.min\.js)/.test(e);
        },
        Et = "__dbnames",
        At = "readonly",
        Wt = "readwrite";
      function Ct(e, t) {
        return e
          ? t
            ? function () {
                return e.apply(this, arguments) && t.apply(this, arguments);
              }
            : e
          : t;
      }
      var Ft = {
        type: 3,
        lower: -1 / 0,
        lowerOpen: !1,
        upper: [[]],
        upperOpen: !1,
      };
      function Nt(e) {
        return function (t) {
          return (void 0 === b(t, e) && S((t = A(t)), e), t);
        };
      }
      var Rt = (function () {
        function e() {}
        return (
          (e.prototype._trans = function (e, t, n) {
            var r = this._tx || We.trans,
              a = this.name;
            function s(e, n, r) {
              if (!r.schema[a])
                throw new ie.NotFound(
                  "Table " + a + " not part of transaction",
                );
              return t(r.idbtrans, r);
            }
            var i = Ze();
            try {
              return r && r.db === this.db
                ? r === We.trans
                  ? r._promise(e, s, n)
                  : ut(
                      function () {
                        return r._promise(e, s, n);
                      },
                      { trans: r, transless: We.transless || We },
                    )
                : kt(this.db, e, [this.name], s);
            } finally {
              i && Xe();
            }
          }),
          (e.prototype.get = function (e, t) {
            var n = this;
            return e && e.constructor === Object
              ? this.where(e).first(t)
              : this._trans("readonly", function (t) {
                  return n.core.get({ trans: t, key: e }).then(function (e) {
                    return n.hook.reading.fire(e);
                  });
                }).then(t);
          }),
          (e.prototype.where = function (e) {
            if ("string" == typeof e) return new this.db.WhereClause(this, e);
            if (u(e))
              return new this.db.WhereClause(this, "[" + e.join("+") + "]");
            var t = o(e);
            if (1 === t.length) return this.where(t[0]).equals(e[t[0]]);
            var n = this.schema.indexes
              .concat(this.schema.primKey)
              .filter(function (e) {
                return (
                  e.compound &&
                  t.every(function (t) {
                    return e.keyPath.indexOf(t) >= 0;
                  }) &&
                  e.keyPath.every(function (e) {
                    return t.indexOf(e) >= 0;
                  })
                );
              })[0];
            if (n && this.db._maxKey !== Dt)
              return this.where(n.name).equals(
                n.keyPath.map(function (t) {
                  return e[t];
                }),
              );
            !n &&
              B &&
              console.warn(
                "The query " +
                  JSON.stringify(e) +
                  " on " +
                  this.name +
                  " would benefit of a compound index [" +
                  t.join("+") +
                  "]",
              );
            var r = this.schema.idxByName,
              a = this.db._deps.indexedDB;
            function s(e, t) {
              try {
                return 0 === a.cmp(e, t);
              } catch (e) {
                return !1;
              }
            }
            var i = t.reduce(
                function (t, n) {
                  var a = t[0],
                    i = t[1],
                    o = r[n],
                    d = e[n];
                  return [
                    a || o,
                    a || !o
                      ? Ct(
                          i,
                          o && o.multi
                            ? function (e) {
                                var t = b(e, n);
                                return (
                                  u(t) &&
                                  t.some(function (e) {
                                    return s(d, e);
                                  })
                                );
                              }
                            : function (e) {
                                return s(d, b(e, n));
                              },
                        )
                      : i,
                  ];
                },
                [null, null],
              ),
              d = i[0],
              l = i[1];
            return d
              ? this.where(d.name).equals(e[d.keyPath]).filter(l)
              : n
                ? this.filter(l)
                : this.where(t).equals("");
          }),
          (e.prototype.filter = function (e) {
            return this.toCollection().and(e);
          }),
          (e.prototype.count = function (e) {
            return this.toCollection().count(e);
          }),
          (e.prototype.offset = function (e) {
            return this.toCollection().offset(e);
          }),
          (e.prototype.limit = function (e) {
            return this.toCollection().limit(e);
          }),
          (e.prototype.each = function (e) {
            return this.toCollection().each(e);
          }),
          (e.prototype.toArray = function (e) {
            return this.toCollection().toArray(e);
          }),
          (e.prototype.toCollection = function () {
            return new this.db.Collection(new this.db.WhereClause(this));
          }),
          (e.prototype.orderBy = function (e) {
            return new this.db.Collection(
              new this.db.WhereClause(this, u(e) ? "[" + e.join("+") + "]" : e),
            );
          }),
          (e.prototype.reverse = function () {
            return this.toCollection().reverse();
          }),
          (e.prototype.mapToClass = function (e) {
            this.schema.mappedClass = e;
            var t = function (t) {
              if (!t) return t;
              var n = Object.create(e.prototype);
              for (var r in t)
                if (m(t, r))
                  try {
                    n[r] = t[r];
                  } catch (e) {}
              return n;
            };
            return (
              this.schema.readHook &&
                this.hook.reading.unsubscribe(this.schema.readHook),
              (this.schema.readHook = t),
              this.hook("reading", t),
              e
            );
          }),
          (e.prototype.defineClass = function () {
            return this.mapToClass(function (e) {
              l(this, e);
            });
          }),
          (e.prototype.add = function (e, t) {
            var n = this,
              r = this.schema.primKey,
              a = r.auto,
              s = r.keyPath,
              i = e;
            return (
              s && a && (i = Nt(s)(e)),
              this._trans("readwrite", function (e) {
                return n.core.mutate({
                  trans: e,
                  type: "add",
                  keys: null != t ? [t] : null,
                  values: [i],
                });
              })
                .then(function (e) {
                  return e.numFailures
                    ? Re.reject(e.failures[0])
                    : e.lastResult;
                })
                .then(function (t) {
                  if (s)
                    try {
                      T(e, s, t);
                    } catch (e) {}
                  return t;
                })
            );
          }),
          (e.prototype.update = function (e, t) {
            if ("object" != typeof t || u(t))
              throw new ie.InvalidArgument("Modifications must be an object.");
            if ("object" != typeof e || u(e))
              return this.where(":id").equals(e).modify(t);
            o(t).forEach(function (n) {
              T(e, n, t[n]);
            });
            var n = b(e, this.schema.primKey.keyPath);
            return void 0 === n
              ? vt(
                  new ie.InvalidArgument(
                    "Given object does not contain its primary key",
                  ),
                )
              : this.where(":id").equals(n).modify(t);
          }),
          (e.prototype.put = function (e, t) {
            var n = this,
              r = this.schema.primKey,
              a = r.auto,
              s = r.keyPath,
              i = e;
            return (
              s && a && (i = Nt(s)(e)),
              this._trans("readwrite", function (e) {
                return n.core.mutate({
                  trans: e,
                  type: "put",
                  values: [i],
                  keys: null != t ? [t] : null,
                });
              })
                .then(function (e) {
                  return e.numFailures
                    ? Re.reject(e.failures[0])
                    : e.lastResult;
                })
                .then(function (t) {
                  if (s)
                    try {
                      T(e, s, t);
                    } catch (e) {}
                  return t;
                })
            );
          }),
          (e.prototype.delete = function (e) {
            var t = this;
            return this._trans("readwrite", function (n) {
              return t.core.mutate({ trans: n, type: "delete", keys: [e] });
            }).then(function (e) {
              return e.numFailures ? Re.reject(e.failures[0]) : void 0;
            });
          }),
          (e.prototype.clear = function () {
            var e = this;
            return this._trans("readwrite", function (t) {
              return e.core.mutate({
                trans: t,
                type: "deleteRange",
                range: Ft,
              });
            }).then(function (e) {
              return e.numFailures ? Re.reject(e.failures[0]) : void 0;
            });
          }),
          (e.prototype.bulkGet = function (e) {
            var t = this;
            return this._trans("readonly", function (n) {
              return t.core.getMany({ keys: e, trans: n }).then(function (e) {
                return e.map(function (e) {
                  return t.hook.reading.fire(e);
                });
              });
            });
          }),
          (e.prototype.bulkAdd = function (e, t, n) {
            var r = this,
              a = Array.isArray(t) ? t : void 0,
              s = (n = n || (a ? void 0 : t)) ? n.allKeys : void 0;
            return this._trans("readwrite", function (t) {
              var n = r.schema.primKey,
                i = n.auto,
                o = n.keyPath;
              if (o && a)
                throw new ie.InvalidArgument(
                  "bulkAdd(): keys argument invalid on tables with inbound keys",
                );
              if (a && a.length !== e.length)
                throw new ie.InvalidArgument(
                  "Arguments objects and keys must have the same length",
                );
              var u = e.length,
                d = o && i ? e.map(Nt(o)) : e;
              return r.core
                .mutate({
                  trans: t,
                  type: "add",
                  keys: a,
                  values: d,
                  wantResults: s,
                })
                .then(function (e) {
                  var t = e.numFailures,
                    n = e.results,
                    a = e.lastResult,
                    i = e.failures;
                  if (0 === t) return s ? n : a;
                  throw new re(
                    r.name +
                      ".bulkAdd(): " +
                      t +
                      " of " +
                      u +
                      " operations failed",
                    Object.keys(i).map(function (e) {
                      return i[e];
                    }),
                  );
                });
            });
          }),
          (e.prototype.bulkPut = function (e, t, n) {
            var r = this,
              a = Array.isArray(t) ? t : void 0,
              s = (n = n || (a ? void 0 : t)) ? n.allKeys : void 0;
            return this._trans("readwrite", function (t) {
              var n = r.schema.primKey,
                i = n.auto,
                o = n.keyPath;
              if (o && a)
                throw new ie.InvalidArgument(
                  "bulkPut(): keys argument invalid on tables with inbound keys",
                );
              if (a && a.length !== e.length)
                throw new ie.InvalidArgument(
                  "Arguments objects and keys must have the same length",
                );
              var u = e.length,
                d = o && i ? e.map(Nt(o)) : e;
              return r.core
                .mutate({
                  trans: t,
                  type: "put",
                  keys: a,
                  values: d,
                  wantResults: s,
                })
                .then(function (e) {
                  var t = e.numFailures,
                    n = e.results,
                    a = e.lastResult,
                    i = e.failures;
                  if (0 === t) return s ? n : a;
                  throw new re(
                    r.name +
                      ".bulkPut(): " +
                      t +
                      " of " +
                      u +
                      " operations failed",
                    Object.keys(i).map(function (e) {
                      return i[e];
                    }),
                  );
                });
            });
          }),
          (e.prototype.bulkDelete = function (e) {
            var t = this,
              n = e.length;
            return this._trans("readwrite", function (n) {
              return t.core.mutate({ trans: n, type: "delete", keys: e });
            }).then(function (e) {
              var r = e.numFailures,
                a = e.lastResult,
                s = e.failures;
              if (0 === r) return a;
              throw new re(
                t.name +
                  ".bulkDelete(): " +
                  r +
                  " of " +
                  n +
                  " operations failed",
                s,
              );
            });
          }),
          e
        );
      })();
      function zt(e) {
        var t = {},
          n = function (n, r) {
            if (r) {
              for (var a = arguments.length, s = new Array(a - 1); --a; )
                s[a - 1] = arguments[a];
              return (t[n].subscribe.apply(null, s), e);
            }
            if ("string" == typeof n) return t[n];
          };
        n.addEventType = s;
        for (var r = 1, a = arguments.length; r < a; ++r) s(arguments[r]);
        return n;
        function s(e, r, a) {
          if ("object" == typeof e) return i(e);
          (r || (r = pe), a || (a = de));
          var s = {
            subscribers: [],
            fire: a,
            subscribe: function (e) {
              -1 === s.subscribers.indexOf(e) &&
                (s.subscribers.push(e), (s.fire = r(s.fire, e)));
            },
            unsubscribe: function (e) {
              ((s.subscribers = s.subscribers.filter(function (t) {
                return t !== e;
              })),
                (s.fire = s.subscribers.reduce(r, a)));
            },
          };
          return ((t[e] = n[e] = s), s);
        }
        function i(e) {
          o(e).forEach(function (t) {
            var n = e[t];
            if (u(n)) s(t, e[t][0], e[t][1]);
            else {
              if ("asap" !== n)
                throw new ie.InvalidArgument("Invalid event config");
              var r = s(t, le, function () {
                for (var e = arguments.length, t = new Array(e); e--; )
                  t[e] = arguments[e];
                r.subscribers.forEach(function (e) {
                  w(function () {
                    e.apply(null, t);
                  });
                });
              });
            }
          });
        }
      }
      function It(e, t) {
        return (y(t).from({ prototype: e }), t);
      }
      function qt(e, t) {
        return (
          !(e.filter || e.algorithm || e.or) &&
          (t ? e.justLimit : !e.replayFilter)
        );
      }
      function Jt(e, t) {
        e.filter = Ct(e.filter, t);
      }
      function Bt(e, t, n) {
        var r = e.replayFilter;
        ((e.replayFilter = r
          ? function () {
              return Ct(r(), t());
            }
          : t),
          (e.justLimit = n && !r));
      }
      function Ut(e, t) {
        if (e.isPrimKey) return t.primaryKey;
        var n = t.getIndexByKeyPath(e.index);
        if (!n)
          throw new ie.Schema(
            "KeyPath " +
              e.index +
              " on object store " +
              t.name +
              " is not indexed",
          );
        return n;
      }
      function Kt(e, t, n) {
        var r = Ut(e, t.schema);
        return t.openCursor({
          trans: n,
          values: !e.keysOnly,
          reverse: "prev" === e.dir,
          unique: !!e.unique,
          query: { index: r, range: e.range },
        });
      }
      function Gt(e, t, n, r) {
        var a = e.replayFilter ? Ct(e.filter, e.replayFilter()) : e.filter;
        if (e.or) {
          var s = {},
            i = function (e, n, r) {
              if (
                !a ||
                a(
                  n,
                  r,
                  function (e) {
                    return n.stop(e);
                  },
                  function (e) {
                    return n.fail(e);
                  },
                )
              ) {
                var i = n.primaryKey,
                  o = "" + i;
                ("[object ArrayBuffer]" === o && (o = "" + new Uint8Array(i)),
                  m(s, o) || ((s[o] = !0), t(e, n, r)));
              }
            };
          return Promise.all([
            e.or._iterate(i, n),
            Vt(Kt(e, r, n), e.algorithm, i, !e.keysOnly && e.valueMapper),
          ]);
        }
        return Vt(
          Kt(e, r, n),
          Ct(e.algorithm, a),
          t,
          !e.keysOnly && e.valueMapper,
        );
      }
      function Vt(e, t, n, r) {
        var a = tt(
          r
            ? function (e, t, a) {
                return n(r(e), t, a);
              }
            : n,
        );
        return e.then(function (e) {
          if (e)
            return e.start(function () {
              var n = function () {
                return e.continue();
              };
              ((t &&
                !t(
                  e,
                  function (e) {
                    return (n = e);
                  },
                  function (t) {
                    (e.stop(t), (n = de));
                  },
                  function (t) {
                    (e.fail(t), (n = de));
                  },
                )) ||
                a(e.value, e, function (e) {
                  return (n = e);
                }),
                n());
            });
        });
      }
      var $t = (function () {
        function e() {}
        return (
          (e.prototype._read = function (e, t) {
            var n = this._ctx;
            return n.error
              ? n.table._trans(null, vt.bind(null, n.error))
              : n.table._trans("readonly", e).then(t);
          }),
          (e.prototype._write = function (e) {
            var t = this._ctx;
            return t.error
              ? t.table._trans(null, vt.bind(null, t.error))
              : t.table._trans("readwrite", e, "locked");
          }),
          (e.prototype._addAlgorithm = function (e) {
            var t = this._ctx;
            t.algorithm = Ct(t.algorithm, e);
          }),
          (e.prototype._iterate = function (e, t) {
            return Gt(this._ctx, e, t, this._ctx.table.core);
          }),
          (e.prototype.clone = function (e) {
            var t = Object.create(this.constructor.prototype),
              n = Object.create(this._ctx);
            return (e && l(n, e), (t._ctx = n), t);
          }),
          (e.prototype.raw = function () {
            return ((this._ctx.valueMapper = null), this);
          }),
          (e.prototype.each = function (e) {
            var t = this._ctx;
            return this._read(function (n) {
              return Gt(t, e, n, t.table.core);
            });
          }),
          (e.prototype.count = function (e) {
            var t = this;
            return this._read(function (e) {
              var n = t._ctx,
                r = n.table.core;
              if (qt(n, !0))
                return r
                  .count({
                    trans: e,
                    query: { index: Ut(n, r.schema), range: n.range },
                  })
                  .then(function (e) {
                    return Math.min(e, n.limit);
                  });
              var a = 0;
              return Gt(
                n,
                function () {
                  return (++a, !1);
                },
                e,
                r,
              ).then(function () {
                return a;
              });
            }).then(e);
          }),
          (e.prototype.sortBy = function (e, t) {
            var n = e.split(".").reverse(),
              r = n[0],
              a = n.length - 1;
            function s(e, t) {
              return t ? s(e[n[t]], t - 1) : e[r];
            }
            var i = "next" === this._ctx.dir ? 1 : -1;
            function o(e, t) {
              var n = s(e, a),
                r = s(t, a);
              return n < r ? -i : n > r ? i : 0;
            }
            return this.toArray(function (e) {
              return e.sort(o);
            }).then(t);
          }),
          (e.prototype.toArray = function (e) {
            var t = this;
            return this._read(function (e) {
              var n = t._ctx;
              if ("next" === n.dir && qt(n, !0) && n.limit > 0) {
                var r = n.valueMapper,
                  a = Ut(n, n.table.core.schema);
                return n.table.core
                  .query({
                    trans: e,
                    limit: n.limit,
                    values: !0,
                    query: { index: a, range: n.range },
                  })
                  .then(function (e) {
                    var t = e.result;
                    return r ? t.map(r) : t;
                  });
              }
              var s = [];
              return Gt(
                n,
                function (e) {
                  return s.push(e);
                },
                e,
                n.table.core,
              ).then(function () {
                return s;
              });
            }, e);
          }),
          (e.prototype.offset = function (e) {
            var t = this._ctx;
            return (
              e <= 0 ||
                ((t.offset += e),
                qt(t)
                  ? Bt(t, function () {
                      var t = e;
                      return function (e, n) {
                        return (
                          0 === t ||
                          (1 === t
                            ? (--t, !1)
                            : (n(function () {
                                (e.advance(t), (t = 0));
                              }),
                              !1))
                        );
                      };
                    })
                  : Bt(t, function () {
                      var t = e;
                      return function () {
                        return --t < 0;
                      };
                    })),
              this
            );
          }),
          (e.prototype.limit = function (e) {
            return (
              (this._ctx.limit = Math.min(this._ctx.limit, e)),
              Bt(
                this._ctx,
                function () {
                  var t = e;
                  return function (e, n, r) {
                    return (--t <= 0 && n(r), t >= 0);
                  };
                },
                !0,
              ),
              this
            );
          }),
          (e.prototype.until = function (e, t) {
            return (
              Jt(this._ctx, function (n, r, a) {
                return !e(n.value) || (r(a), t);
              }),
              this
            );
          }),
          (e.prototype.first = function (e) {
            return this.limit(1)
              .toArray(function (e) {
                return e[0];
              })
              .then(e);
          }),
          (e.prototype.last = function (e) {
            return this.reverse().first(e);
          }),
          (e.prototype.filter = function (e) {
            var t, n;
            return (
              Jt(this._ctx, function (t) {
                return e(t.value);
              }),
              (t = this._ctx),
              (n = e),
              (t.isMatch = Ct(t.isMatch, n)),
              this
            );
          }),
          (e.prototype.and = function (e) {
            return this.filter(e);
          }),
          (e.prototype.or = function (e) {
            return new this.db.WhereClause(this._ctx.table, e, this);
          }),
          (e.prototype.reverse = function () {
            return (
              (this._ctx.dir = "prev" === this._ctx.dir ? "next" : "prev"),
              this._ondirectionchange && this._ondirectionchange(this._ctx.dir),
              this
            );
          }),
          (e.prototype.desc = function () {
            return this.reverse();
          }),
          (e.prototype.eachKey = function (e) {
            var t = this._ctx;
            return (
              (t.keysOnly = !t.isMatch),
              this.each(function (t, n) {
                e(n.key, n);
              })
            );
          }),
          (e.prototype.eachUniqueKey = function (e) {
            return ((this._ctx.unique = "unique"), this.eachKey(e));
          }),
          (e.prototype.eachPrimaryKey = function (e) {
            var t = this._ctx;
            return (
              (t.keysOnly = !t.isMatch),
              this.each(function (t, n) {
                e(n.primaryKey, n);
              })
            );
          }),
          (e.prototype.keys = function (e) {
            var t = this._ctx;
            t.keysOnly = !t.isMatch;
            var n = [];
            return this.each(function (e, t) {
              n.push(t.key);
            })
              .then(function () {
                return n;
              })
              .then(e);
          }),
          (e.prototype.primaryKeys = function (e) {
            var t = this._ctx;
            if ("next" === t.dir && qt(t, !0) && t.limit > 0)
              return this._read(function (e) {
                var n = Ut(t, t.table.core.schema);
                return t.table.core.query({
                  trans: e,
                  values: !1,
                  limit: t.limit,
                  query: { index: n, range: t.range },
                });
              })
                .then(function (e) {
                  return e.result;
                })
                .then(e);
            t.keysOnly = !t.isMatch;
            var n = [];
            return this.each(function (e, t) {
              n.push(t.primaryKey);
            })
              .then(function () {
                return n;
              })
              .then(e);
          }),
          (e.prototype.uniqueKeys = function (e) {
            return ((this._ctx.unique = "unique"), this.keys(e));
          }),
          (e.prototype.firstKey = function (e) {
            return this.limit(1)
              .keys(function (e) {
                return e[0];
              })
              .then(e);
          }),
          (e.prototype.lastKey = function (e) {
            return this.reverse().firstKey(e);
          }),
          (e.prototype.distinct = function () {
            var e = this._ctx,
              t = e.index && e.table.schema.idxByName[e.index];
            if (!t || !t.multi) return this;
            var n = {};
            return (
              Jt(this._ctx, function (e) {
                var t = e.primaryKey.toString(),
                  r = m(n, t);
                return ((n[t] = !0), !r);
              }),
              this
            );
          }),
          (e.prototype.modify = function (e) {
            var t = this,
              n = this._ctx;
            return this._write(function (r) {
              var a;
              if ("function" == typeof e) a = e;
              else {
                var s = o(e),
                  i = s.length;
                a = function (t) {
                  for (var n = !1, r = 0; r < i; ++r) {
                    var a = s[r],
                      o = e[a];
                    b(t, a) !== o && (T(t, a, o), (n = !0));
                  }
                  return n;
                };
              }
              var u = n.table.core,
                d = u.schema.primaryKey,
                l = d.outbound,
                c = d.extractKey,
                _ = "testmode" in Rn ? 1 : 2e3,
                m = t.db.core.cmp,
                h = [],
                f = 0,
                p = [],
                y = function (e, t) {
                  var n = t.failures,
                    r = t.numFailures;
                  f += e - r;
                  for (var a = 0, s = o(n); a < s.length; a++) {
                    var i = s[a];
                    h.push(n[i]);
                  }
                };
              return t
                .clone()
                .primaryKeys()
                .then(function (e) {
                  var t = function (n) {
                    var s = Math.min(_, e.length - n);
                    return u
                      .getMany({ trans: r, keys: e.slice(n, n + s) })
                      .then(function (i) {
                        for (
                          var o = [], d = [], h = l ? [] : null, f = [], p = 0;
                          p < s;
                          ++p
                        ) {
                          var M = i[p],
                            L = { value: A(M), primKey: e[n + p] };
                          !1 !== a.call(L, L.value, L) &&
                            (null == L.value
                              ? f.push(e[n + p])
                              : l || 0 === m(c(M), c(L.value))
                                ? (d.push(L.value), l && h.push(e[n + p]))
                                : (f.push(e[n + p]), o.push(L.value)));
                        }
                        return Promise.resolve(
                          o.length > 0 &&
                            u
                              .mutate({ trans: r, type: "add", values: o })
                              .then(function (e) {
                                for (var t in e.failures)
                                  f.splice(parseInt(t), 1);
                                y(o.length, e);
                              }),
                        )
                          .then(function (e) {
                            return (
                              d.length > 0 &&
                              u
                                .mutate({
                                  trans: r,
                                  type: "put",
                                  keys: h,
                                  values: d,
                                })
                                .then(function (e) {
                                  return y(d.length, e);
                                })
                            );
                          })
                          .then(function () {
                            return (
                              f.length > 0 &&
                              u
                                .mutate({ trans: r, type: "delete", keys: f })
                                .then(function (e) {
                                  return y(f.length, e);
                                })
                            );
                          })
                          .then(function () {
                            return e.length > n + s && t(n + _);
                          });
                      });
                  };
                  return t(0).then(function () {
                    if (h.length > 0)
                      throw new ne(
                        "Error modifying one or more objects",
                        h,
                        f,
                        p,
                      );
                    return e.length;
                  });
                });
            });
          }),
          (e.prototype.delete = function () {
            var e = this._ctx,
              t = e.range;
            return qt(e) && ((e.isPrimKey && !Ot) || 3 === t.type)
              ? this._write(function (n) {
                  var r = e.table.core.schema.primaryKey,
                    a = t;
                  return e.table.core
                    .count({ trans: n, query: { index: r, range: a } })
                    .then(function (t) {
                      return e.table.core
                        .mutate({ trans: n, type: "deleteRange", range: a })
                        .then(function (e) {
                          var n = e.failures,
                            r = (e.lastResult, e.results, e.numFailures);
                          if (r)
                            throw new ne(
                              "Could not delete some values",
                              Object.keys(n).map(function (e) {
                                return n[e];
                              }),
                              t - r,
                            );
                          return t - r;
                        });
                    });
                })
              : this.modify(function (e, t) {
                  return (t.value = null);
                });
          }),
          e
        );
      })();
      function Zt(e, t) {
        return e < t ? -1 : e === t ? 0 : 1;
      }
      function Xt(e, t) {
        return e > t ? -1 : e === t ? 0 : 1;
      }
      function Qt(e, t, n) {
        var r = e instanceof sn ? new e.Collection(e) : e;
        return ((r._ctx.error = n ? new n(t) : new TypeError(t)), r);
      }
      function en(e) {
        return new e.Collection(e, function () {
          return an("");
        }).limit(0);
      }
      function tn(e, t, n, r, a, s) {
        for (var i = Math.min(e.length, r.length), o = -1, u = 0; u < i; ++u) {
          var d = t[u];
          if (d !== r[u])
            return a(e[u], n[u]) < 0
              ? e.substr(0, u) + n[u] + n.substr(u + 1)
              : a(e[u], r[u]) < 0
                ? e.substr(0, u) + r[u] + n.substr(u + 1)
                : o >= 0
                  ? e.substr(0, o) + t[o] + n.substr(o + 1)
                  : null;
          a(e[u], d) < 0 && (o = u);
        }
        return i < r.length && "next" === s
          ? e + n.substr(e.length)
          : i < e.length && "prev" === s
            ? e.substr(0, n.length)
            : o < 0
              ? null
              : e.substr(0, o) + r[o] + n.substr(o + 1);
      }
      function nn(e, t, n, r) {
        var a,
          s,
          i,
          o,
          u,
          d,
          l,
          c = n.length;
        if (
          !n.every(function (e) {
            return "string" == typeof e;
          })
        )
          return Qt(e, St);
        function _(e) {
          ((a = (function (e) {
            return "next" === e
              ? function (e) {
                  return e.toUpperCase();
                }
              : function (e) {
                  return e.toLowerCase();
                };
          })(e)),
            (s = (function (e) {
              return "next" === e
                ? function (e) {
                    return e.toLowerCase();
                  }
                : function (e) {
                    return e.toUpperCase();
                  };
            })(e)),
            (i = "next" === e ? Zt : Xt));
          var t = n
            .map(function (e) {
              return { lower: s(e), upper: a(e) };
            })
            .sort(function (e, t) {
              return i(e.lower, t.lower);
            });
          ((o = t.map(function (e) {
            return e.upper;
          })),
            (u = t.map(function (e) {
              return e.lower;
            })),
            (d = e),
            (l = "next" === e ? "" : r));
        }
        _("next");
        var m = new e.Collection(e, function () {
          return rn(o[0], u[c - 1] + r);
        });
        m._ondirectionchange = function (e) {
          _(e);
        };
        var h = 0;
        return (
          m._addAlgorithm(function (e, n, r) {
            var a = e.key;
            if ("string" != typeof a) return !1;
            var _ = s(a);
            if (t(_, u, h)) return !0;
            for (var m = null, f = h; f < c; ++f) {
              var p = tn(a, _, o[f], u[f], i, d);
              null === p && null === m
                ? (h = f + 1)
                : (null === m || i(m, p) > 0) && (m = p);
            }
            return (
              n(
                null !== m
                  ? function () {
                      e.continue(m + l);
                    }
                  : r,
              ),
              !1
            );
          }),
          m
        );
      }
      function rn(e, t, n, r) {
        return { type: 2, lower: e, upper: t, lowerOpen: n, upperOpen: r };
      }
      function an(e) {
        return { type: 1, lower: e, upper: e };
      }
      var sn = (function () {
        function e() {}
        return (
          Object.defineProperty(e.prototype, "Collection", {
            get: function () {
              return this._ctx.table.db.Collection;
            },
            enumerable: !0,
            configurable: !0,
          }),
          (e.prototype.between = function (e, t, n, r) {
            ((n = !1 !== n), (r = !0 === r));
            try {
              return this._cmp(e, t) > 0 ||
                (0 === this._cmp(e, t) && (n || r) && (!n || !r))
                ? en(this)
                : new this.Collection(this, function () {
                    return rn(e, t, !n, !r);
                  });
            } catch (e) {
              return Qt(this, Tt);
            }
          }),
          (e.prototype.equals = function (e) {
            return null == e
              ? Qt(this, Tt)
              : new this.Collection(this, function () {
                  return an(e);
                });
          }),
          (e.prototype.above = function (e) {
            return null == e
              ? Qt(this, Tt)
              : new this.Collection(this, function () {
                  return rn(e, void 0, !0);
                });
          }),
          (e.prototype.aboveOrEqual = function (e) {
            return null == e
              ? Qt(this, Tt)
              : new this.Collection(this, function () {
                  return rn(e, void 0, !1);
                });
          }),
          (e.prototype.below = function (e) {
            return null == e
              ? Qt(this, Tt)
              : new this.Collection(this, function () {
                  return rn(void 0, e, !1, !0);
                });
          }),
          (e.prototype.belowOrEqual = function (e) {
            return null == e
              ? Qt(this, Tt)
              : new this.Collection(this, function () {
                  return rn(void 0, e);
                });
          }),
          (e.prototype.startsWith = function (e) {
            return "string" != typeof e
              ? Qt(this, St)
              : this.between(e, e + Dt, !0, !0);
          }),
          (e.prototype.startsWithIgnoreCase = function (e) {
            return "" === e
              ? this.startsWith(e)
              : nn(
                  this,
                  function (e, t) {
                    return 0 === e.indexOf(t[0]);
                  },
                  [e],
                  Dt,
                );
          }),
          (e.prototype.equalsIgnoreCase = function (e) {
            return nn(
              this,
              function (e, t) {
                return e === t[0];
              },
              [e],
              "",
            );
          }),
          (e.prototype.anyOfIgnoreCase = function () {
            var e = q.apply(I, arguments);
            return 0 === e.length
              ? en(this)
              : nn(
                  this,
                  function (e, t) {
                    return -1 !== t.indexOf(e);
                  },
                  e,
                  "",
                );
          }),
          (e.prototype.startsWithAnyOfIgnoreCase = function () {
            var e = q.apply(I, arguments);
            return 0 === e.length
              ? en(this)
              : nn(
                  this,
                  function (e, t) {
                    return t.some(function (t) {
                      return 0 === e.indexOf(t);
                    });
                  },
                  e,
                  Dt,
                );
          }),
          (e.prototype.anyOf = function () {
            var e = this,
              t = q.apply(I, arguments),
              n = this._cmp;
            try {
              t.sort(n);
            } catch (e) {
              return Qt(this, Tt);
            }
            if (0 === t.length) return en(this);
            var r = new this.Collection(this, function () {
              return rn(t[0], t[t.length - 1]);
            });
            r._ondirectionchange = function (r) {
              ((n = "next" === r ? e._ascending : e._descending), t.sort(n));
            };
            var a = 0;
            return (
              r._addAlgorithm(function (e, r, s) {
                for (var i = e.key; n(i, t[a]) > 0; )
                  if (++a === t.length) return (r(s), !1);
                return (
                  0 === n(i, t[a]) ||
                  (r(function () {
                    e.continue(t[a]);
                  }),
                  !1)
                );
              }),
              r
            );
          }),
          (e.prototype.notEqual = function (e) {
            return this.inAnyRange(
              [
                [bt, e],
                [e, this.db._maxKey],
              ],
              { includeLowers: !1, includeUppers: !1 },
            );
          }),
          (e.prototype.noneOf = function () {
            var e = q.apply(I, arguments);
            if (0 === e.length) return new this.Collection(this);
            try {
              e.sort(this._ascending);
            } catch (e) {
              return Qt(this, Tt);
            }
            var t = e.reduce(function (e, t) {
              return e ? e.concat([[e[e.length - 1][1], t]]) : [[bt, t]];
            }, null);
            return (
              t.push([e[e.length - 1], this.db._maxKey]),
              this.inAnyRange(t, { includeLowers: !1, includeUppers: !1 })
            );
          }),
          (e.prototype.inAnyRange = function (e, t) {
            var n = this,
              r = this._cmp,
              a = this._ascending,
              s = this._descending,
              i = this._min,
              o = this._max;
            if (0 === e.length) return en(this);
            if (
              !e.every(function (e) {
                return void 0 !== e[0] && void 0 !== e[1] && a(e[0], e[1]) <= 0;
              })
            )
              return Qt(
                this,
                "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",
                ie.InvalidArgument,
              );
            var u,
              d = !t || !1 !== t.includeLowers,
              l = t && !0 === t.includeUppers,
              c = a;
            function _(e, t) {
              return c(e[0], t[0]);
            }
            try {
              (u = e.reduce(function (e, t) {
                for (var n = 0, a = e.length; n < a; ++n) {
                  var s = e[n];
                  if (r(t[0], s[1]) < 0 && r(t[1], s[0]) > 0) {
                    ((s[0] = i(s[0], t[0])), (s[1] = o(s[1], t[1])));
                    break;
                  }
                }
                return (n === a && e.push(t), e);
              }, [])).sort(_);
            } catch (e) {
              return Qt(this, Tt);
            }
            var m = 0,
              h = l
                ? function (e) {
                    return a(e, u[m][1]) > 0;
                  }
                : function (e) {
                    return a(e, u[m][1]) >= 0;
                  },
              f = d
                ? function (e) {
                    return s(e, u[m][0]) > 0;
                  }
                : function (e) {
                    return s(e, u[m][0]) >= 0;
                  },
              p = h,
              y = new this.Collection(this, function () {
                return rn(u[0][0], u[u.length - 1][1], !d, !l);
              });
            return (
              (y._ondirectionchange = function (e) {
                ("next" === e ? ((p = h), (c = a)) : ((p = f), (c = s)),
                  u.sort(_));
              }),
              y._addAlgorithm(function (e, t, r) {
                for (var s = e.key; p(s); )
                  if (++m === u.length) return (t(r), !1);
                return (
                  !!(function (e) {
                    return !h(e) && !f(e);
                  })(s) ||
                  (0 === n._cmp(s, u[m][1]) ||
                    0 === n._cmp(s, u[m][0]) ||
                    t(function () {
                      c === a ? e.continue(u[m][0]) : e.continue(u[m][1]);
                    }),
                  !1)
                );
              }),
              y
            );
          }),
          (e.prototype.startsWithAnyOf = function () {
            var e = q.apply(I, arguments);
            return e.every(function (e) {
              return "string" == typeof e;
            })
              ? 0 === e.length
                ? en(this)
                : this.inAnyRange(
                    e.map(function (e) {
                      return [e, e + Dt];
                    }),
                  )
              : Qt(this, "startsWithAnyOf() only works with strings");
          }),
          e
        );
      })();
      function on(e) {
        return 1 === e.length ? e[0] : e;
      }
      function un(e) {
        try {
          return (e.only([[]]), [[]]);
        } catch (e) {
          return Dt;
        }
      }
      function dn(e) {
        return tt(function (t) {
          return (ln(t), e(t.target.error), !1);
        });
      }
      function ln(e) {
        (e.stopPropagation && e.stopPropagation(),
          e.preventDefault && e.preventDefault());
      }
      var cn = (function () {
        function e() {}
        return (
          (e.prototype._lock = function () {
            return (
              k(!We.global),
              ++this._reculock,
              1 !== this._reculock || We.global || (We.lockOwnerFor = this),
              this
            );
          }),
          (e.prototype._unlock = function () {
            if ((k(!We.global), 0 == --this._reculock))
              for (
                We.global || (We.lockOwnerFor = null);
                this._blockedFuncs.length > 0 && !this._locked();
              ) {
                var e = this._blockedFuncs.shift();
                try {
                  pt(e[1], e[0]);
                } catch (e) {}
              }
            return this;
          }),
          (e.prototype._locked = function () {
            return this._reculock && We.lockOwnerFor !== this;
          }),
          (e.prototype.create = function (e) {
            var t = this;
            if (!this.mode) return this;
            var n = this.db.idbdb,
              r = this.db._state.dbOpenError;
            if ((k(!this.idbtrans), !e && !n))
              switch (r && r.name) {
                case "DatabaseClosedError":
                  throw new ie.DatabaseClosed(r);
                case "MissingAPIError":
                  throw new ie.MissingAPI(r.message, r);
                default:
                  throw new ie.OpenFailed(r);
              }
            if (!this.active) throw new ie.TransactionInactive();
            return (
              k(null === this._completion._state),
              ((e = this.idbtrans =
                e || n.transaction(on(this.storeNames), this.mode)).onerror =
                tt(function (n) {
                  (ln(n), t._reject(e.error));
                })),
              (e.onabort = tt(function (n) {
                (ln(n),
                  t.active && t._reject(new ie.Abort(e.error)),
                  (t.active = !1),
                  t.on("abort").fire(n));
              })),
              (e.oncomplete = tt(function () {
                ((t.active = !1), t._resolve());
              })),
              this
            );
          }),
          (e.prototype._promise = function (e, t, n) {
            var r = this;
            if ("readwrite" === e && "readwrite" !== this.mode)
              return vt(new ie.ReadOnly("Transaction is readonly"));
            if (!this.active) return vt(new ie.TransactionInactive());
            if (this._locked())
              return new Re(function (a, s) {
                r._blockedFuncs.push([
                  function () {
                    r._promise(e, t, n).then(a, s);
                  },
                  We,
                ]);
              });
            if (n)
              return ut(function () {
                var e = new Re(function (e, n) {
                  r._lock();
                  var a = t(e, n, r);
                  a && a.then && a.then(e, n);
                });
                return (
                  e.finally(function () {
                    return r._unlock();
                  }),
                  (e._lib = !0),
                  e
                );
              });
            var a = new Re(function (e, n) {
              var a = t(e, n, r);
              a && a.then && a.then(e, n);
            });
            return ((a._lib = !0), a);
          }),
          (e.prototype._root = function () {
            return this.parent ? this.parent._root() : this;
          }),
          (e.prototype.waitFor = function (e) {
            var t = this._root(),
              n = Re.resolve(e);
            if (t._waitingFor)
              t._waitingFor = t._waitingFor.then(function () {
                return n;
              });
            else {
              ((t._waitingFor = n), (t._waitingQueue = []));
              var r = t.idbtrans.objectStore(t.storeNames[0]);
              !(function e() {
                for (++t._spinCount; t._waitingQueue.length; )
                  t._waitingQueue.shift()();
                t._waitingFor && (r.get(-1 / 0).onsuccess = e);
              })();
            }
            var a = t._waitingFor;
            return new Re(function (e, r) {
              n.then(
                function (n) {
                  return t._waitingQueue.push(tt(e.bind(null, n)));
                },
                function (e) {
                  return t._waitingQueue.push(tt(r.bind(null, e)));
                },
              ).finally(function () {
                t._waitingFor === a && (t._waitingFor = null);
              });
            });
          }),
          (e.prototype.abort = function () {
            (this.active && this._reject(new ie.Abort()), (this.active = !1));
          }),
          (e.prototype.table = function (e) {
            var t = this._memoizedTables || (this._memoizedTables = {});
            if (m(t, e)) return t[e];
            var n = this.schema[e];
            if (!n)
              throw new ie.NotFound("Table " + e + " not part of transaction");
            var r = new this.db.Table(e, n, this);
            return ((r.core = this.db.core.table(e)), (t[e] = r), r);
          }),
          e
        );
      })();
      function _n(e, t, n, r, a, s, i) {
        return {
          name: e,
          keyPath: t,
          unique: n,
          multi: r,
          auto: a,
          compound: s,
          src: (n && !i ? "&" : "") + (r ? "*" : "") + (a ? "++" : "") + mn(t),
        };
      }
      function mn(e) {
        return "string" == typeof e
          ? e
          : e
            ? "[" + [].join.call(e, "+") + "]"
            : "";
      }
      function hn(e, t, n) {
        return {
          name: e,
          primKey: t,
          indexes: n,
          mappedClass: null,
          idxByName: D(n, function (e) {
            return [e.name, e];
          }),
        };
      }
      function fn(e) {
        return null == e
          ? function () {}
          : "string" == typeof e
            ? (function (e) {
                return 1 === e.split(".").length
                  ? function (t) {
                      return t[e];
                    }
                  : function (t) {
                      return b(t, e);
                    };
              })(e)
            : function (t) {
                return b(t, e);
              };
      }
      function pn(e, t) {
        return "delete" === t.type
          ? t.keys
          : t.keys || t.values.map(e.extractKey);
      }
      function yn(e) {
        return [].slice.call(e);
      }
      var Mn = 0;
      function Ln(e) {
        return null == e
          ? ":id"
          : "string" == typeof e
            ? e
            : "[" + e.join("+") + "]";
      }
      function gn(e, t, n, r) {
        var a = t.cmp.bind(t);
        function s(e) {
          if (3 === e.type) return null;
          if (4 === e.type)
            throw new Error("Cannot convert never type to IDBKeyRange");
          var t = e.lower,
            r = e.upper,
            a = e.lowerOpen,
            s = e.upperOpen;
          return void 0 === t
            ? void 0 === r
              ? null
              : n.upperBound(r, !!s)
            : void 0 === r
              ? n.lowerBound(t, !!a)
              : n.bound(t, r, !!a, !!s);
        }
        var o = (function (e, t) {
            var n = yn(e.objectStoreNames);
            return {
              schema: {
                name: e.name,
                tables: n
                  .map(function (e) {
                    return t.objectStore(e);
                  })
                  .map(function (e) {
                    var t = e.keyPath,
                      n = e.autoIncrement,
                      r = u(t),
                      a = null == t,
                      s = {},
                      i = {
                        name: e.name,
                        primaryKey: {
                          name: null,
                          isPrimaryKey: !0,
                          outbound: a,
                          compound: r,
                          keyPath: t,
                          autoIncrement: n,
                          unique: !0,
                          extractKey: fn(t),
                        },
                        indexes: yn(e.indexNames)
                          .map(function (t) {
                            return e.index(t);
                          })
                          .map(function (e) {
                            var t = e.name,
                              n = e.unique,
                              r = e.multiEntry,
                              a = e.keyPath,
                              i = {
                                name: t,
                                compound: u(a),
                                keyPath: a,
                                unique: n,
                                multiEntry: r,
                                extractKey: fn(a),
                              };
                            return ((s[Ln(a)] = i), i);
                          }),
                        getIndexByKeyPath: function (e) {
                          return s[Ln(e)];
                        },
                      };
                    return (
                      (s[":id"] = i.primaryKey),
                      null != t && (s[Ln(t)] = i.primaryKey),
                      i
                    );
                  }),
              },
              hasGetAll:
                n.length > 0 &&
                "getAll" in t.objectStore(n[0]) &&
                !(
                  "undefined" != typeof navigator &&
                  /Safari/.test(navigator.userAgent) &&
                  !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
                  [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604
                ),
            };
          })(e, r),
          d = o.schema,
          l = o.hasGetAll,
          c = d.tables.map(function (e) {
            return (function (e) {
              var t = e.name;
              return {
                name: t,
                schema: e,
                mutate: function (n) {
                  var r = n.trans,
                    a = n.type,
                    o = n.keys,
                    u = n.values,
                    d = n.range,
                    l = n.wantResults;
                  return new Promise(function (n, c) {
                    n = tt(n);
                    var _ = r.objectStore(t),
                      m = null == _.keyPath,
                      h = "put" === a || "add" === a;
                    if (!h && "delete" !== a && "deleteRange" !== a)
                      throw new Error("Invalid operation type: " + a);
                    var f = (o || u || { length: 1 }).length;
                    if (o && u && o.length !== u.length)
                      throw new Error(
                        "Given keys array must have same length as given values array.",
                      );
                    if (0 === f)
                      return n({
                        numFailures: 0,
                        failures: {},
                        results: [],
                        lastResult: void 0,
                      });
                    var p,
                      y =
                        l &&
                        i(
                          o ||
                            pn(e.primaryKey, { type: a, keys: o, values: u }),
                        ),
                      M = [],
                      L = 0,
                      g = function (e) {
                        (++L,
                          ln(e),
                          y && (y[e.target._reqno] = void 0),
                          (M[e.target._reqno] = e.target.error));
                      },
                      Y = function (e) {
                        var t = e.target;
                        y[t._reqno] = t.result;
                      };
                    if ("deleteRange" === a) {
                      if (4 === d.type)
                        return n({
                          numFailures: L,
                          failures: M,
                          results: y,
                          lastResult: void 0,
                        });
                      p = 3 === d.type ? _.clear() : _.delete(s(d));
                    } else {
                      var v = h ? (m ? [u, o] : [u, null]) : [o, null],
                        k = v[0],
                        w = v[1];
                      if (h)
                        for (var D = 0; D < f; ++D)
                          (((p =
                            w && void 0 !== w[D]
                              ? _[a](k[D], w[D])
                              : _[a](k[D]))._reqno = D),
                            y && void 0 === y[D] && (p.onsuccess = Y),
                            (p.onerror = g));
                      else
                        for (D = 0; D < f; ++D)
                          (((p = _[a](k[D]))._reqno = D), (p.onerror = g));
                    }
                    var b = function (e) {
                      var t = e.target.result;
                      (y && (y[f - 1] = t),
                        n({
                          numFailures: L,
                          failures: M,
                          results: y,
                          lastResult: t,
                        }));
                    };
                    ((p.onerror = function (e) {
                      (g(e), b(e));
                    }),
                      (p.onsuccess = b));
                  });
                },
                getMany: function (e) {
                  var n = e.trans,
                    r = e.keys;
                  return new Promise(function (e, a) {
                    e = tt(e);
                    for (
                      var s,
                        i = n.objectStore(t),
                        o = r.length,
                        u = new Array(o),
                        d = 0,
                        l = 0,
                        c = function (t) {
                          var n = t.target;
                          ((u[n._pos] = n.result), ++l === d && e(u));
                        },
                        _ = dn(a),
                        m = 0;
                      m < o;
                      ++m
                    )
                      null != r[m] &&
                        (((s = i.get(r[m]))._pos = m),
                        (s.onsuccess = c),
                        (s.onerror = _),
                        ++d);
                    0 === d && e(u);
                  });
                },
                get: function (e) {
                  var n = e.trans,
                    r = e.key;
                  return new Promise(function (e, a) {
                    e = tt(e);
                    var s = n.objectStore(t).get(r);
                    ((s.onsuccess = function (t) {
                      return e(t.target.result);
                    }),
                      (s.onerror = dn(a)));
                  });
                },
                query: (function (e) {
                  return function (n) {
                    return new Promise(function (r, a) {
                      r = tt(r);
                      var i = n.trans,
                        o = n.values,
                        u = n.limit,
                        d = n.query,
                        l = u === 1 / 0 ? void 0 : u,
                        c = d.index,
                        _ = d.range,
                        m = i.objectStore(t),
                        h = c.isPrimaryKey ? m : m.index(c.name),
                        f = s(_);
                      if (0 === u) return r({ result: [] });
                      if (e) {
                        var p = o ? h.getAll(f, l) : h.getAllKeys(f, l);
                        ((p.onsuccess = function (e) {
                          return r({ result: e.target.result });
                        }),
                          (p.onerror = dn(a)));
                      } else {
                        var y = 0,
                          M =
                            o || !("openKeyCursor" in h)
                              ? h.openCursor(f)
                              : h.openKeyCursor(f),
                          L = [];
                        ((M.onsuccess = function (e) {
                          var t = M.result;
                          return t
                            ? (L.push(o ? t.value : t.primaryKey),
                              ++y === u ? r({ result: L }) : void t.continue())
                            : r({ result: L });
                        }),
                          (M.onerror = dn(a)));
                      }
                    });
                  };
                })(l),
                openCursor: function (e) {
                  var n = e.trans,
                    r = e.values,
                    a = e.query,
                    i = e.reverse,
                    o = e.unique;
                  return new Promise(function (e, u) {
                    e = tt(e);
                    var d = a.index,
                      l = a.range,
                      c = n.objectStore(t),
                      _ = d.isPrimaryKey ? c : c.index(d.name),
                      m = i
                        ? o
                          ? "prevunique"
                          : "prev"
                        : o
                          ? "nextunique"
                          : "next",
                      h =
                        r || !("openKeyCursor" in _)
                          ? _.openCursor(s(l), m)
                          : _.openKeyCursor(s(l), m);
                    ((h.onerror = dn(u)),
                      (h.onsuccess = tt(function (t) {
                        var r = h.result;
                        if (r) {
                          ((r.___id = ++Mn), (r.done = !1));
                          var a = r.continue.bind(r),
                            s = r.continuePrimaryKey;
                          s && (s = s.bind(r));
                          var i = r.advance.bind(r),
                            o = function () {
                              throw new Error("Cursor not stopped");
                            };
                          ((r.trans = n),
                            (r.stop =
                              r.continue =
                              r.continuePrimaryKey =
                              r.advance =
                                function () {
                                  throw new Error("Cursor not started");
                                }),
                            (r.fail = tt(u)),
                            (r.next = function () {
                              var e = this,
                                t = 1;
                              return this.start(function () {
                                return t-- ? e.continue() : e.stop();
                              }).then(function () {
                                return e;
                              });
                            }),
                            (r.start = function (e) {
                              var t = new Promise(function (e, t) {
                                  ((e = tt(e)),
                                    (h.onerror = dn(t)),
                                    (r.fail = t),
                                    (r.stop = function (t) {
                                      ((r.stop =
                                        r.continue =
                                        r.continuePrimaryKey =
                                        r.advance =
                                          o),
                                        e(t));
                                    }));
                                }),
                                n = function () {
                                  if (h.result)
                                    try {
                                      e();
                                    } catch (e) {
                                      r.fail(e);
                                    }
                                  else
                                    ((r.done = !0),
                                      (r.start = function () {
                                        throw new Error(
                                          "Cursor behind last entry",
                                        );
                                      }),
                                      r.stop());
                                };
                              return (
                                (h.onsuccess = tt(function (e) {
                                  ((h.onsuccess = n), n());
                                })),
                                (r.continue = a),
                                (r.continuePrimaryKey = s),
                                (r.advance = i),
                                n(),
                                t
                              );
                            }),
                            e(r));
                        } else e(null);
                      }, u)));
                  });
                },
                count: function (e) {
                  var n = e.query,
                    r = e.trans,
                    a = n.index,
                    i = n.range;
                  return new Promise(function (e, n) {
                    var o = r.objectStore(t),
                      u = a.isPrimaryKey ? o : o.index(a.name),
                      d = s(i),
                      l = d ? u.count(d) : u.count();
                    ((l.onsuccess = tt(function (t) {
                      return e(t.target.result);
                    })),
                      (l.onerror = dn(n)));
                  });
                },
              };
            })(e);
          }),
          _ = {};
        return (
          c.forEach(function (e) {
            return (_[e.name] = e);
          }),
          {
            stack: "dbcore",
            transaction: e.transaction.bind(e),
            table: function (e) {
              if (!_[e]) throw new Error("Table '" + e + "' not found");
              return _[e];
            },
            cmp: a,
            MIN_KEY: -1 / 0,
            MAX_KEY: un(n),
            schema: d,
          }
        );
      }
      function Yn(e, t) {
        var n = t.db,
          r = (function (e, t, n, r) {
            var a = n.IDBKeyRange;
            return {
              dbcore: (function (e, t) {
                return t.reduce(function (e, t) {
                  var n = t.create;
                  return s(s({}, e), n(e));
                }, e);
              })(gn(t, n.indexedDB, a, r), e.dbcore),
            };
          })(e._middlewares, n, e._deps, t);
        ((e.core = r.dbcore),
          e.tables.forEach(function (t) {
            var n = t.name;
            e.core.schema.tables.some(function (e) {
              return e.name === n;
            }) &&
              ((t.core = e.core.table(n)),
              e[n] instanceof e.Table && (e[n].core = t.core));
          }));
      }
      function vn(e, t, n, r) {
        n.forEach(function (n) {
          var a = r[n];
          t.forEach(function (t) {
            var r = L(t, n);
            (!r || ("value" in r && void 0 === r.value)) &&
              (t === e.Transaction.prototype || t instanceof e.Transaction
                ? p(t, n, {
                    get: function () {
                      return this.table(n);
                    },
                    set: function (e) {
                      f(this, n, {
                        value: e,
                        writable: !0,
                        configurable: !0,
                        enumerable: !0,
                      });
                    },
                  })
                : (t[n] = new e.Table(n, a)));
          });
        });
      }
      function kn(e, t) {
        t.forEach(function (t) {
          for (var n in t) t[n] instanceof e.Table && delete t[n];
        });
      }
      function wn(e, t) {
        return e._cfg.version - t._cfg.version;
      }
      function Dn(e, t) {
        var n,
          r = { del: [], add: [], change: [] };
        for (n in e) t[n] || r.del.push(n);
        for (n in t) {
          var a = e[n],
            s = t[n];
          if (a) {
            var i = {
              name: n,
              def: s,
              recreate: !1,
              del: [],
              add: [],
              change: [],
            };
            if (
              "" + (a.primKey.keyPath || "") !=
                "" + (s.primKey.keyPath || "") ||
              (a.primKey.auto !== s.primKey.auto && !jt)
            )
              ((i.recreate = !0), r.change.push(i));
            else {
              var o = a.idxByName,
                u = s.idxByName,
                d = void 0;
              for (d in o) u[d] || i.del.push(d);
              for (d in u) {
                var l = o[d],
                  c = u[d];
                l ? l.src !== c.src && i.change.push(c) : i.add.push(c);
              }
              (i.del.length > 0 || i.add.length > 0 || i.change.length > 0) &&
                r.change.push(i);
            }
          } else r.add.push([n, s]);
        }
        return r;
      }
      function bn(e, t, n, r) {
        var a = e.db.createObjectStore(
          t,
          n.keyPath
            ? { keyPath: n.keyPath, autoIncrement: n.auto }
            : { autoIncrement: n.auto },
        );
        return (
          r.forEach(function (e) {
            return Tn(a, e);
          }),
          a
        );
      }
      function Tn(e, t) {
        e.createIndex(t.name, t.keyPath, {
          unique: t.unique,
          multiEntry: t.multi,
        });
      }
      function Sn(e, t, n) {
        var r = {};
        return (
          Y(t.objectStoreNames, 0).forEach(function (e) {
            for (
              var t = n.objectStore(e),
                a = t.keyPath,
                s = _n(
                  mn(a),
                  a || "",
                  !1,
                  !1,
                  !!t.autoIncrement,
                  a && "string" != typeof a,
                  !0,
                ),
                i = [],
                o = 0;
              o < t.indexNames.length;
              ++o
            ) {
              var u = t.index(t.indexNames[o]);
              a = u.keyPath;
              var d = _n(
                u.name,
                a,
                !!u.unique,
                !!u.multiEntry,
                !1,
                a && "string" != typeof a,
                !1,
              );
              i.push(d);
            }
            r[e] = hn(e, s, i);
          }),
          r
        );
      }
      function xn(e, t, n) {
        for (var r = n.db.objectStoreNames, a = 0; a < r.length; ++a) {
          var s = r[a],
            i = n.objectStore(s);
          e._hasGetAll = "getAll" in i;
          for (var o = 0; o < i.indexNames.length; ++o) {
            var u = i.indexNames[o],
              l = i.index(u).keyPath,
              c = "string" == typeof l ? l : "[" + Y(l).join("+") + "]";
            if (t[s]) {
              var _ = t[s].idxByName[c];
              _ &&
                ((_.name = u),
                delete t[s].idxByName[c],
                (t[s].idxByName[u] = _));
            }
          }
        }
        "undefined" != typeof navigator &&
          /Safari/.test(navigator.userAgent) &&
          !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
          d.WorkerGlobalScope &&
          d instanceof d.WorkerGlobalScope &&
          [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604 &&
          (e._hasGetAll = !1);
      }
      var jn,
        Hn = (function () {
          function e() {}
          return (
            (e.prototype._parseStoresSpec = function (e, t) {
              o(e).forEach(function (n) {
                if (null !== e[n]) {
                  var r = e[n].split(",").map(function (e, t) {
                      var n = (e = e.trim()).replace(/([&*]|\+\+)/g, ""),
                        r = /^\[/.test(n)
                          ? n.match(/^\[(.*)\]$/)[1].split("+")
                          : n;
                      return _n(
                        n,
                        r || null,
                        /\&/.test(e),
                        /\*/.test(e),
                        /\+\+/.test(e),
                        u(r),
                        0 === t,
                      );
                    }),
                    a = r.shift();
                  if (a.multi)
                    throw new ie.Schema("Primary key cannot be multi-valued");
                  (r.forEach(function (e) {
                    if (e.auto)
                      throw new ie.Schema(
                        "Only primary key can be marked as autoIncrement (++)",
                      );
                    if (!e.keyPath)
                      throw new ie.Schema(
                        "Index must have a name and cannot be an empty string",
                      );
                  }),
                    (t[n] = hn(n, a, r)));
                }
              });
            }),
            (e.prototype.stores = function (e) {
              var t = this.db;
              this._cfg.storesSource = this._cfg.storesSource
                ? l(this._cfg.storesSource, e)
                : e;
              var n = t._versions,
                r = {},
                a = {};
              return (
                n.forEach(function (e) {
                  (l(r, e._cfg.storesSource),
                    (a = e._cfg.dbschema = {}),
                    e._parseStoresSpec(r, a));
                }),
                (t._dbSchema = a),
                kn(t, [t._allTables, t, t.Transaction.prototype]),
                vn(
                  t,
                  [t._allTables, t, t.Transaction.prototype, this._cfg.tables],
                  o(a),
                  a,
                ),
                (t._storeNames = o(a)),
                this
              );
            }),
            (e.prototype.upgrade = function (e) {
              return ((this._cfg.contentUpgrade = e), this);
            }),
            e
          );
        })();
      function On(e) {
        return ut(function () {
          return ((We.letThrough = !0), e());
        });
      }
      function Pn(e) {
        var t = e._state,
          n = e._deps.indexedDB;
        if (t.isBeingOpened || e.idbdb)
          return t.dbReadyPromise.then(function () {
            return t.dbOpenError ? vt(t.dbOpenError) : e;
          });
        (B && (t.openCanceller._stackHolder = V()),
          (t.isBeingOpened = !0),
          (t.dbOpenError = null),
          (t.openComplete = !1));
        var r = t.dbReadyResolve,
          a = null;
        return Re.race([
          t.openCanceller,
          new Re(function (r, s) {
            if (!n)
              throw new ie.MissingAPI(
                "indexedDB API not found. If using IE10+, make sure to run your code on a server URL (not locally). If using old Safari versions, make sure to include indexedDB polyfill.",
              );
            var i = e.name,
              u = t.autoSchema
                ? n.open(i)
                : n.open(i, Math.round(10 * e.verno));
            if (!u) throw new ie.MissingAPI("IndexedDB API not available");
            ((u.onerror = dn(s)),
              (u.onblocked = tt(e._fireOnBlocked)),
              (u.onupgradeneeded = tt(function (r) {
                if (
                  ((a = u.transaction),
                  t.autoSchema && !e._options.allowEmptyDB)
                ) {
                  ((u.onerror = ln), a.abort(), u.result.close());
                  var d = n.deleteDatabase(i);
                  d.onsuccess = d.onerror = tt(function () {
                    s(new ie.NoSuchDatabase("Database " + i + " doesnt exist"));
                  });
                } else {
                  a.onerror = dn(s);
                  var l = r.oldVersion > Math.pow(2, 62) ? 0 : r.oldVersion;
                  ((e.idbdb = u.result),
                    (function (e, t, n, r) {
                      var a = e._dbSchema,
                        s = e._createTransaction("readwrite", e._storeNames, a);
                      (s.create(n), s._completion.catch(r));
                      var i = s._reject.bind(s),
                        u = We.transless || We;
                      ut(function () {
                        ((We.trans = s),
                          (We.transless = u),
                          0 === t
                            ? (o(a).forEach(function (e) {
                                bn(n, e, a[e].primKey, a[e].indexes);
                              }),
                              Yn(e, n),
                              Re.follow(function () {
                                return e.on.populate.fire(s);
                              }).catch(i))
                            : (function (e, t, n, r) {
                                var a = [],
                                  s = e._versions,
                                  i = (e._dbSchema = Sn(0, e.idbdb, r)),
                                  u = !1;
                                return (
                                  s
                                    .filter(function (e) {
                                      return e._cfg.version >= t;
                                    })
                                    .forEach(function (s) {
                                      (a.push(function () {
                                        var a = i,
                                          d = s._cfg.dbschema;
                                        (xn(e, a, r),
                                          xn(e, d, r),
                                          (i = e._dbSchema = d));
                                        var l = Dn(a, d);
                                        (l.add.forEach(function (e) {
                                          bn(
                                            r,
                                            e[0],
                                            e[1].primKey,
                                            e[1].indexes,
                                          );
                                        }),
                                          l.change.forEach(function (e) {
                                            if (e.recreate)
                                              throw new ie.Upgrade(
                                                "Not yet support for changing primary key",
                                              );
                                            var t = r.objectStore(e.name);
                                            (e.add.forEach(function (e) {
                                              return Tn(t, e);
                                            }),
                                              e.change.forEach(function (e) {
                                                (t.deleteIndex(e.name),
                                                  Tn(t, e));
                                              }),
                                              e.del.forEach(function (e) {
                                                return t.deleteIndex(e);
                                              }));
                                          }));
                                        var c = s._cfg.contentUpgrade;
                                        if (c && s._cfg.version > t) {
                                          (Yn(e, r),
                                            (n._memoizedTables = {}),
                                            (u = !0));
                                          var _ = x(d);
                                          (l.del.forEach(function (e) {
                                            _[e] = a[e];
                                          }),
                                            kn(e, [e.Transaction.prototype]),
                                            vn(
                                              e,
                                              [e.Transaction.prototype],
                                              o(_),
                                              _,
                                            ),
                                            (n.schema = _));
                                          var m,
                                            h = J(c);
                                          h && dt();
                                          var f = Re.follow(function () {
                                            if ((m = c(n)) && h) {
                                              var e = lt.bind(null, null);
                                              m.then(e, e);
                                            }
                                          });
                                          return m &&
                                            "function" == typeof m.then
                                            ? Re.resolve(m)
                                            : f.then(function () {
                                                return m;
                                              });
                                        }
                                      }),
                                        a.push(function (t) {
                                          ((u && Ht) ||
                                            (function (e, t) {
                                              for (
                                                var n = 0;
                                                n <
                                                t.db.objectStoreNames.length;
                                                ++n
                                              ) {
                                                var r =
                                                  t.db.objectStoreNames[n];
                                                null == e[r] &&
                                                  t.db.deleteObjectStore(r);
                                              }
                                            })(s._cfg.dbschema, t),
                                            kn(e, [e.Transaction.prototype]),
                                            vn(
                                              e,
                                              [e.Transaction.prototype],
                                              e._storeNames,
                                              e._dbSchema,
                                            ),
                                            (n.schema = e._dbSchema));
                                        }));
                                    }),
                                  (function e() {
                                    return a.length
                                      ? Re.resolve(a.shift()(n.idbtrans)).then(
                                          e,
                                        )
                                      : Re.resolve();
                                  })().then(function () {
                                    var e, t;
                                    ((t = r),
                                      o((e = i)).forEach(function (n) {
                                        t.db.objectStoreNames.contains(n) ||
                                          bn(t, n, e[n].primKey, e[n].indexes);
                                      }));
                                  })
                                );
                              })(e, t, s, n).catch(i));
                      });
                    })(e, l / 10, a, s));
                }
              }, s)),
              (u.onsuccess = tt(function () {
                a = null;
                var n = (e.idbdb = u.result),
                  s = Y(n.objectStoreNames);
                if (s.length > 0)
                  try {
                    var d = n.transaction(on(s), "readonly");
                    (t.autoSchema
                      ? (function (e, t, n) {
                          e.verno = t.version / 10;
                          var r = (e._dbSchema = Sn(0, t, n));
                          ((e._storeNames = Y(t.objectStoreNames, 0)),
                            vn(e, [e._allTables], o(r), r));
                        })(e, n, d)
                      : (xn(e, e._dbSchema, d),
                        (function (e, t) {
                          var n = Dn(Sn(0, e.idbdb, t), e._dbSchema);
                          return !(
                            n.add.length ||
                            n.change.some(function (e) {
                              return e.add.length || e.change.length;
                            })
                          );
                        })(e, d) ||
                          console.warn(
                            "Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Some queries may fail.",
                          )),
                      Yn(e, d));
                  } catch (e) {}
                (xt.push(e),
                  (n.onversionchange = tt(function (n) {
                    ((t.vcFired = !0), e.on("versionchange").fire(n));
                  })),
                  jn.add(i),
                  r());
              }, s)));
          }),
        ])
          .then(function () {
            return (
              (t.onReadyBeingFired = []),
              Re.resolve(On(e.on.ready.fire)).then(function e() {
                if (t.onReadyBeingFired.length > 0) {
                  var n = t.onReadyBeingFired.reduce(ye, de);
                  return (
                    (t.onReadyBeingFired = []),
                    Re.resolve(On(n)).then(e)
                  );
                }
              })
            );
          })
          .finally(function () {
            t.onReadyBeingFired = null;
          })
          .then(function () {
            return ((t.isBeingOpened = !1), e);
          })
          .catch(function (n) {
            try {
              a && a.abort();
            } catch (e) {}
            return (
              (t.isBeingOpened = !1),
              e.close(),
              (t.dbOpenError = n),
              vt(t.dbOpenError)
            );
          })
          .finally(function () {
            ((t.openComplete = !0), r());
          });
      }
      function En(e) {
        var t = function (t) {
            return e.next(t);
          },
          n = a(t),
          r = a(function (t) {
            return e.throw(t);
          });
        function a(e) {
          return function (t) {
            var a = e(t),
              s = a.value;
            return a.done
              ? s
              : s && "function" == typeof s.then
                ? s.then(n, r)
                : u(s)
                  ? Promise.all(s).then(n, r)
                  : n(s);
          };
        }
        return a(t)();
      }
      function An(e, t, n) {
        var r = arguments.length;
        if (r < 2) throw new ie.InvalidArgument("Too few arguments");
        for (var a = new Array(r - 1); --r; ) a[r - 1] = arguments[r];
        n = a.pop();
        var s = H(a);
        return [e, s, n];
      }
      function Wn(e, t, n, r, a) {
        return Re.resolve().then(function () {
          var s = We.transless || We,
            i = e._createTransaction(t, n, e._dbSchema, r),
            o = { trans: i, transless: s };
          r ? (i.idbtrans = r.idbtrans) : i.create();
          var u,
            d = J(a);
          d && dt();
          var l = Re.follow(function () {
            if ((u = a.call(i, i)))
              if (d) {
                var e = lt.bind(null, null);
                u.then(e, e);
              } else
                "function" == typeof u.next &&
                  "function" == typeof u.throw &&
                  (u = En(u));
          }, o);
          return (
            u && "function" == typeof u.then
              ? Re.resolve(u).then(function (e) {
                  return i.active
                    ? e
                    : vt(
                        new ie.PrematureCommit(
                          "Transaction committed too early. See http://bit.ly/2kdckMn",
                        ),
                      );
                })
              : l.then(function () {
                  return u;
                })
          )
            .then(function (e) {
              return (
                r && i._resolve(),
                i._completion.then(function () {
                  return e;
                })
              );
            })
            .catch(function (e) {
              return (i._reject(e), vt(e));
            });
        });
      }
      function Cn(e, t, n) {
        for (var r = u(e) ? e.slice() : [e], a = 0; a < n; ++a) r.push(t);
        return r;
      }
      var Fn = {
          stack: "dbcore",
          name: "VirtualIndexMiddleware",
          level: 1,
          create: function (e) {
            return s(s({}, e), {
              table: function (t) {
                var n = e.table(t),
                  r = n.schema,
                  a = {},
                  i = [];
                function o(e, t, n) {
                  var r = Ln(e),
                    u = (a[r] = a[r] || []),
                    d = null == e ? 0 : "string" == typeof e ? 1 : e.length,
                    l = t > 0,
                    c = s(s({}, n), {
                      isVirtual: l,
                      isPrimaryKey: !l && n.isPrimaryKey,
                      keyTail: t,
                      keyLength: d,
                      extractKey: fn(e),
                      unique: !l && n.unique,
                    });
                  return (
                    u.push(c),
                    c.isPrimaryKey || i.push(c),
                    d > 1 && o(2 === d ? e[0] : e.slice(0, d - 1), t + 1, n),
                    u.sort(function (e, t) {
                      return e.keyTail - t.keyTail;
                    }),
                    c
                  );
                }
                var u = o(r.primaryKey.keyPath, 0, r.primaryKey);
                a[":id"] = [u];
                for (var d = 0, l = r.indexes; d < l.length; d++) {
                  var c = l[d];
                  o(c.keyPath, 0, c);
                }
                function _(t) {
                  var n,
                    r,
                    a = t.query.index;
                  return a.isVirtual
                    ? s(s({}, t), {
                        query: {
                          index: a,
                          range:
                            ((n = t.query.range),
                            (r = a.keyTail),
                            {
                              type: 1 === n.type ? 2 : n.type,
                              lower: Cn(
                                n.lower,
                                n.lowerOpen ? e.MAX_KEY : e.MIN_KEY,
                                r,
                              ),
                              lowerOpen: !0,
                              upper: Cn(
                                n.upper,
                                n.upperOpen ? e.MIN_KEY : e.MAX_KEY,
                                r,
                              ),
                              upperOpen: !0,
                            }),
                        },
                      })
                    : t;
                }
                return s(s({}, n), {
                  schema: s(s({}, r), {
                    primaryKey: u,
                    indexes: i,
                    getIndexByKeyPath: function (e) {
                      var t = a[Ln(e)];
                      return t && t[0];
                    },
                  }),
                  count: function (e) {
                    return n.count(_(e));
                  },
                  query: function (e) {
                    return n.query(_(e));
                  },
                  openCursor: function (t) {
                    var r = t.query.index,
                      a = r.keyTail,
                      s = r.isVirtual,
                      i = r.keyLength;
                    return s
                      ? n.openCursor(_(t)).then(function (n) {
                          return (
                            n &&
                            (function (n) {
                              return Object.create(n, {
                                continue: {
                                  value: function (r) {
                                    null != r
                                      ? n.continue(
                                          Cn(
                                            r,
                                            t.reverse ? e.MAX_KEY : e.MIN_KEY,
                                            a,
                                          ),
                                        )
                                      : t.unique
                                        ? n.continue(
                                            Cn(
                                              n.key,
                                              t.reverse ? e.MIN_KEY : e.MAX_KEY,
                                              a,
                                            ),
                                          )
                                        : n.continue();
                                  },
                                },
                                continuePrimaryKey: {
                                  value: function (t, r) {
                                    n.continuePrimaryKey(
                                      Cn(t, e.MAX_KEY, a),
                                      r,
                                    );
                                  },
                                },
                                key: {
                                  get: function () {
                                    var e = n.key;
                                    return 1 === i ? e[0] : e.slice(0, i);
                                  },
                                },
                                value: {
                                  get: function () {
                                    return n.value;
                                  },
                                },
                              });
                            })(n)
                          );
                        })
                      : n.openCursor(t);
                  },
                });
              },
            });
          },
        },
        Nn = {
          stack: "dbcore",
          name: "HooksMiddleware",
          level: 2,
          create: function (e) {
            return s(s({}, e), {
              table: function (t) {
                var n = e.table(t),
                  r = n.schema.primaryKey;
                return s(s({}, n), {
                  mutate: function (e) {
                    var a = We.trans,
                      o = a.table(t).hook,
                      u = o.deleting,
                      d = o.creating,
                      l = o.updating;
                    switch (e.type) {
                      case "add":
                        if (d.fire === de) break;
                        return a._promise(
                          "readwrite",
                          function () {
                            return c(e);
                          },
                          !0,
                        );
                      case "put":
                        if (d.fire === de && l.fire === de) break;
                        return a._promise(
                          "readwrite",
                          function () {
                            return c(e);
                          },
                          !0,
                        );
                      case "delete":
                        if (u.fire === de) break;
                        return a._promise(
                          "readwrite",
                          function () {
                            return c(e);
                          },
                          !0,
                        );
                      case "deleteRange":
                        if (u.fire === de) break;
                        return a._promise(
                          "readwrite",
                          function () {
                            return (function (e) {
                              return _(e.trans, e.range, 1e4);
                            })(e);
                          },
                          !0,
                        );
                    }
                    return n.mutate(e);
                    function c(e) {
                      var t = We.trans,
                        a = e.keys || pn(r, e);
                      if (!a) throw new Error("Keys missing");
                      return (
                        "delete" !==
                          (e =
                            "add" === e.type || "put" === e.type
                              ? s(s({}, e), { keys: a, wantResults: !0 })
                              : s({}, e)).type && (e.values = i(e.values)),
                        e.keys && (e.keys = i(e.keys)),
                        (function (e, t, n) {
                          return "add" === t.type
                            ? Promise.resolve(new Array(t.values.length))
                            : e.getMany({ trans: t.trans, keys: n });
                        })(n, e, a).then(function (s) {
                          var i = a.map(function (n, a) {
                            var i = s[a],
                              o = { onerror: null, onsuccess: null };
                            if ("delete" === e.type) u.fire.call(o, n, i, t);
                            else if ("add" === e.type || void 0 === i) {
                              var c = d.fire.call(o, n, e.values[a], t);
                              null == n &&
                                null != c &&
                                ((n = c),
                                (e.keys[a] = n),
                                r.outbound || T(e.values[a], r.keyPath, n));
                            } else {
                              var _ = N(i, e.values[a]),
                                h = l.fire.call(o, _, n, i, t);
                              if (h) {
                                var f = e.values[a];
                                Object.keys(h).forEach(function (e) {
                                  m(f, e) ? (f[e] = h[e]) : T(f, e, h[e]);
                                });
                              }
                            }
                            return o;
                          });
                          return n
                            .mutate(e)
                            .then(function (t) {
                              for (
                                var n = t.failures,
                                  r = t.results,
                                  o = t.numFailures,
                                  u = t.lastResult,
                                  d = 0;
                                d < a.length;
                                ++d
                              ) {
                                var l = r ? r[d] : a[d],
                                  c = i[d];
                                null == l
                                  ? c.onerror && c.onerror(n[d])
                                  : c.onsuccess &&
                                    c.onsuccess(
                                      "put" === e.type && s[d]
                                        ? e.values[d]
                                        : l,
                                    );
                              }
                              return {
                                failures: n,
                                results: r,
                                numFailures: o,
                                lastResult: u,
                              };
                            })
                            .catch(function (e) {
                              return (
                                i.forEach(function (t) {
                                  return t.onerror && t.onerror(e);
                                }),
                                Promise.reject(e)
                              );
                            });
                        })
                      );
                    }
                    function _(e, t, a) {
                      return n
                        .query({
                          trans: e,
                          values: !1,
                          query: { index: r, range: t },
                          limit: a,
                        })
                        .then(function (n) {
                          var r = n.result;
                          return c({ type: "delete", keys: r, trans: e }).then(
                            function (n) {
                              return n.numFailures > 0
                                ? Promise.reject(n.failures[0])
                                : r.length < a
                                  ? {
                                      failures: [],
                                      numFailures: 0,
                                      lastResult: void 0,
                                    }
                                  : _(
                                      e,
                                      s(s({}, t), {
                                        lower: r[r.length - 1],
                                        lowerOpen: !0,
                                      }),
                                      a,
                                    );
                            },
                          );
                        });
                    }
                  },
                });
              },
            });
          },
        },
        Rn = (function () {
          function e(t, n) {
            var r = this;
            ((this._middlewares = {}), (this.verno = 0));
            var a = e.dependencies;
            ((this._options = n =
              s(
                {
                  addons: e.addons,
                  autoOpen: !0,
                  indexedDB: a.indexedDB,
                  IDBKeyRange: a.IDBKeyRange,
                },
                n,
              )),
              (this._deps = {
                indexedDB: n.indexedDB,
                IDBKeyRange: n.IDBKeyRange,
              }));
            var i = n.addons;
            ((this._dbSchema = {}),
              (this._versions = []),
              (this._storeNames = []),
              (this._allTables = {}),
              (this.idbdb = null));
            var o,
              u = {
                dbOpenError: null,
                isBeingOpened: !1,
                onReadyBeingFired: null,
                openComplete: !1,
                dbReadyResolve: de,
                dbReadyPromise: null,
                cancelOpen: de,
                openCanceller: null,
                autoSchema: !0,
              };
            ((u.dbReadyPromise = new Re(function (e) {
              u.dbReadyResolve = e;
            })),
              (u.openCanceller = new Re(function (e, t) {
                u.cancelOpen = t;
              })),
              (this._state = u),
              (this.name = t),
              (this.on = zt(this, "populate", "blocked", "versionchange", {
                ready: [ye, de],
              })),
              (this.on.ready.subscribe = v(
                this.on.ready.subscribe,
                function (t) {
                  return function (n, a) {
                    e.vip(function () {
                      var e = r._state;
                      if (e.openComplete)
                        (e.dbOpenError || Re.resolve().then(n), a && t(n));
                      else if (e.onReadyBeingFired)
                        (e.onReadyBeingFired.push(n), a && t(n));
                      else {
                        t(n);
                        var s = r;
                        a ||
                          t(function e() {
                            (s.on.ready.unsubscribe(n),
                              s.on.ready.unsubscribe(e));
                          });
                      }
                    });
                  };
                },
              )),
              (this.Collection =
                ((o = this),
                It($t.prototype, function (e, t) {
                  this.db = o;
                  var n = Ft,
                    r = null;
                  if (t)
                    try {
                      n = t();
                    } catch (e) {
                      r = e;
                    }
                  var a = e._ctx,
                    s = a.table,
                    i = s.hook.reading.fire;
                  this._ctx = {
                    table: s,
                    index: a.index,
                    isPrimKey:
                      !a.index ||
                      (s.schema.primKey.keyPath &&
                        a.index === s.schema.primKey.name),
                    range: n,
                    keysOnly: !1,
                    dir: "next",
                    unique: "",
                    algorithm: null,
                    filter: null,
                    replayFilter: null,
                    justLimit: !0,
                    isMatch: null,
                    offset: 0,
                    limit: 1 / 0,
                    error: r,
                    or: a.or,
                    valueMapper: i !== le ? i : null,
                  };
                }))),
              (this.Table = (function (e) {
                return It(Rt.prototype, function (t, n, r) {
                  ((this.db = e),
                    (this._tx = r),
                    (this.name = t),
                    (this.schema = n),
                    (this.hook = e._allTables[t]
                      ? e._allTables[t].hook
                      : zt(null, {
                          creating: [me, de],
                          reading: [ce, le],
                          updating: [fe, de],
                          deleting: [he, de],
                        })));
                });
              })(this)),
              (this.Transaction = (function (e) {
                return It(cn.prototype, function (t, n, r, a) {
                  var s = this;
                  ((this.db = e),
                    (this.mode = t),
                    (this.storeNames = n),
                    (this.schema = r),
                    (this.idbtrans = null),
                    (this.on = zt(this, "complete", "error", "abort")),
                    (this.parent = a || null),
                    (this.active = !0),
                    (this._reculock = 0),
                    (this._blockedFuncs = []),
                    (this._resolve = null),
                    (this._reject = null),
                    (this._waitingFor = null),
                    (this._waitingQueue = null),
                    (this._spinCount = 0),
                    (this._completion = new Re(function (e, t) {
                      ((s._resolve = e), (s._reject = t));
                    })),
                    this._completion.then(
                      function () {
                        ((s.active = !1), s.on.complete.fire());
                      },
                      function (e) {
                        var t = s.active;
                        return (
                          (s.active = !1),
                          s.on.error.fire(e),
                          s.parent
                            ? s.parent._reject(e)
                            : t && s.idbtrans && s.idbtrans.abort(),
                          vt(e)
                        );
                      },
                    ));
                });
              })(this)),
              (this.Version = (function (e) {
                return It(Hn.prototype, function (t) {
                  ((this.db = e),
                    (this._cfg = {
                      version: t,
                      storesSource: null,
                      dbschema: {},
                      tables: {},
                      contentUpgrade: null,
                    }));
                });
              })(this)),
              (this.WhereClause = (function (e) {
                return It(sn.prototype, function (t, n, r) {
                  ((this.db = e),
                    (this._ctx = {
                      table: t,
                      index: ":id" === n ? null : n,
                      or: r,
                    }));
                  var a = e._deps.indexedDB;
                  if (!a) throw new ie.MissingAPI("indexedDB API missing");
                  ((this._cmp = this._ascending = a.cmp.bind(a)),
                    (this._descending = function (e, t) {
                      return a.cmp(t, e);
                    }),
                    (this._max = function (e, t) {
                      return a.cmp(e, t) > 0 ? e : t;
                    }),
                    (this._min = function (e, t) {
                      return a.cmp(e, t) < 0 ? e : t;
                    }),
                    (this._IDBKeyRange = e._deps.IDBKeyRange));
                });
              })(this)),
              this.on("versionchange", function (e) {
                (e.newVersion > 0
                  ? console.warn(
                      "Another connection wants to upgrade database '" +
                        r.name +
                        "'. Closing db now to resume the upgrade.",
                    )
                  : console.warn(
                      "Another connection wants to delete database '" +
                        r.name +
                        "'. Closing db now to resume the delete request.",
                    ),
                  r.close());
              }),
              this.on("blocked", function (e) {
                !e.newVersion || e.newVersion < e.oldVersion
                  ? console.warn("Dexie.delete('" + r.name + "') was blocked")
                  : console.warn(
                      "Upgrade '" +
                        r.name +
                        "' blocked by other connection holding version " +
                        e.oldVersion / 10,
                    );
              }),
              (this._maxKey = un(n.IDBKeyRange)),
              (this._createTransaction = function (e, t, n, a) {
                return new r.Transaction(e, t, n, a);
              }),
              (this._fireOnBlocked = function (e) {
                (r.on("blocked").fire(e),
                  xt
                    .filter(function (e) {
                      return e.name === r.name && e !== r && !e._state.vcFired;
                    })
                    .map(function (t) {
                      return t.on("versionchange").fire(e);
                    }));
              }),
              this.use(Fn),
              this.use(Nn),
              i.forEach(function (e) {
                return e(r);
              }));
          }
          return (
            (e.prototype.version = function (e) {
              if (isNaN(e) || e < 0.1)
                throw new ie.Type("Given version is not a positive number");
              if (
                ((e = Math.round(10 * e) / 10),
                this.idbdb || this._state.isBeingOpened)
              )
                throw new ie.Schema("Cannot add version when database is open");
              this.verno = Math.max(this.verno, e);
              var t = this._versions,
                n = t.filter(function (t) {
                  return t._cfg.version === e;
                })[0];
              return (
                n ||
                ((n = new this.Version(e)),
                t.push(n),
                t.sort(wn),
                n.stores({}),
                (this._state.autoSchema = !1),
                n)
              );
            }),
            (e.prototype._whenReady = function (e) {
              var t = this;
              return this._state.openComplete || We.letThrough
                ? e()
                : new Re(function (e, n) {
                    if (!t._state.isBeingOpened) {
                      if (!t._options.autoOpen)
                        return void n(new ie.DatabaseClosed());
                      t.open().catch(de);
                    }
                    t._state.dbReadyPromise.then(e, n);
                  }).then(e);
            }),
            (e.prototype.use = function (e) {
              var t = e.stack,
                n = e.create,
                r = e.level,
                a = e.name;
              a && this.unuse({ stack: t, name: a });
              var s = this._middlewares[t] || (this._middlewares[t] = []);
              return (
                s.push({
                  stack: t,
                  create: n,
                  level: null == r ? 10 : r,
                  name: a,
                }),
                s.sort(function (e, t) {
                  return e.level - t.level;
                }),
                this
              );
            }),
            (e.prototype.unuse = function (e) {
              var t = e.stack,
                n = e.name,
                r = e.create;
              return (
                t &&
                  this._middlewares[t] &&
                  (this._middlewares[t] = this._middlewares[t].filter(
                    function (e) {
                      return r ? e.create !== r : !!n && e.name !== n;
                    },
                  )),
                this
              );
            }),
            (e.prototype.open = function () {
              return Pn(this);
            }),
            (e.prototype.close = function () {
              var e = xt.indexOf(this),
                t = this._state;
              if ((e >= 0 && xt.splice(e, 1), this.idbdb)) {
                try {
                  this.idbdb.close();
                } catch (e) {}
                this.idbdb = null;
              }
              ((this._options.autoOpen = !1),
                (t.dbOpenError = new ie.DatabaseClosed()),
                t.isBeingOpened && t.cancelOpen(t.dbOpenError),
                (t.dbReadyPromise = new Re(function (e) {
                  t.dbReadyResolve = e;
                })),
                (t.openCanceller = new Re(function (e, n) {
                  t.cancelOpen = n;
                })));
            }),
            (e.prototype.delete = function () {
              var e = this,
                t = arguments.length > 0,
                n = this._state;
              return new Re(function (r, a) {
                var s = function () {
                  e.close();
                  var t = e._deps.indexedDB.deleteDatabase(e.name);
                  ((t.onsuccess = tt(function () {
                    (jn.remove(e.name), r());
                  })),
                    (t.onerror = dn(a)),
                    (t.onblocked = e._fireOnBlocked));
                };
                if (t)
                  throw new ie.InvalidArgument(
                    "Arguments not allowed in db.delete()",
                  );
                n.isBeingOpened ? n.dbReadyPromise.then(s) : s();
              });
            }),
            (e.prototype.backendDB = function () {
              return this.idbdb;
            }),
            (e.prototype.isOpen = function () {
              return null !== this.idbdb;
            }),
            (e.prototype.hasBeenClosed = function () {
              var e = this._state.dbOpenError;
              return e && "DatabaseClosed" === e.name;
            }),
            (e.prototype.hasFailed = function () {
              return null !== this._state.dbOpenError;
            }),
            (e.prototype.dynamicallyOpened = function () {
              return this._state.autoSchema;
            }),
            Object.defineProperty(e.prototype, "tables", {
              get: function () {
                var e = this;
                return o(this._allTables).map(function (t) {
                  return e._allTables[t];
                });
              },
              enumerable: !0,
              configurable: !0,
            }),
            (e.prototype.transaction = function () {
              var e = An.apply(this, arguments);
              return this._transaction.apply(this, e);
            }),
            (e.prototype._transaction = function (e, t, n) {
              var r = this,
                a = We.trans;
              (a && a.db === this && -1 === e.indexOf("!")) || (a = null);
              var s,
                i,
                o = -1 !== e.indexOf("?");
              e = e.replace("!", "").replace("?", "");
              try {
                if (
                  ((i = t.map(function (e) {
                    var t = e instanceof r.Table ? e.name : e;
                    if ("string" != typeof t)
                      throw new TypeError(
                        "Invalid table argument to Dexie.transaction(). Only Table or String are allowed",
                      );
                    return t;
                  })),
                  "r" == e || e === At)
                )
                  s = At;
                else {
                  if ("rw" != e && e != Wt)
                    throw new ie.InvalidArgument(
                      "Invalid transaction mode: " + e,
                    );
                  s = Wt;
                }
                if (a) {
                  if (a.mode === At && s === Wt) {
                    if (!o)
                      throw new ie.SubTransaction(
                        "Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY",
                      );
                    a = null;
                  }
                  (a &&
                    i.forEach(function (e) {
                      if (a && -1 === a.storeNames.indexOf(e)) {
                        if (!o)
                          throw new ie.SubTransaction(
                            "Table " +
                              e +
                              " not included in parent transaction.",
                          );
                        a = null;
                      }
                    }),
                    o && a && !a.active && (a = null));
                }
              } catch (e) {
                return a
                  ? a._promise(null, function (t, n) {
                      n(e);
                    })
                  : vt(e);
              }
              var u = Wn.bind(null, this, s, i, a, n);
              return a
                ? a._promise(s, u, "lock")
                : We.trans
                  ? pt(We.transless, function () {
                      return r._whenReady(u);
                    })
                  : this._whenReady(u);
            }),
            (e.prototype.table = function (e) {
              if (!m(this._allTables, e))
                throw new ie.InvalidTable("Table " + e + " does not exist");
              return this._allTables[e];
            }),
            e
          );
        })(),
        zn = Rn;
      (h(
        zn,
        s(s({}, ue), {
          delete: function (e) {
            return new zn(e).delete();
          },
          exists: function (e) {
            return new zn(e, { addons: [] })
              .open()
              .then(function (e) {
                return (e.close(), !0);
              })
              .catch("NoSuchDatabaseError", function () {
                return !1;
              });
          },
          getDatabaseNames: function (e) {
            return jn ? jn.getDatabaseNames().then(e) : Re.resolve([]);
          },
          defineClass: function () {
            return function (e) {
              l(this, e);
            };
          },
          ignoreTransaction: function (e) {
            return We.trans ? pt(We.transless, e) : e();
          },
          vip: On,
          async: function (e) {
            return function () {
              try {
                var t = En(e.apply(this, arguments));
                return t && "function" == typeof t.then ? t : Re.resolve(t);
              } catch (e) {
                return vt(e);
              }
            };
          },
          spawn: function (e, t, n) {
            try {
              var r = En(e.apply(n, t || []));
              return r && "function" == typeof r.then ? r : Re.resolve(r);
            } catch (e) {
              return vt(e);
            }
          },
          currentTransaction: {
            get: function () {
              return We.trans || null;
            },
          },
          waitFor: function (e, t) {
            var n = Re.resolve(
              "function" == typeof e ? zn.ignoreTransaction(e) : e,
            ).timeout(t || 6e4);
            return We.trans ? We.trans.waitFor(n) : n;
          },
          Promise: Re,
          debug: {
            get: function () {
              return B;
            },
            set: function (e) {
              U(
                e,
                "dexie" === e
                  ? function () {
                      return !0;
                    }
                  : Pt,
              );
            },
          },
          derive: y,
          extend: l,
          props: h,
          override: v,
          Events: zt,
          getByKeyPath: b,
          setByKeyPath: T,
          delByKeyPath: S,
          shallowClone: x,
          deepClone: A,
          getObjectDiff: N,
          asap: w,
          minKey: bt,
          addons: [],
          connections: xt,
          errnames: ae,
          dependencies: (function () {
            try {
              return {
                indexedDB:
                  d.indexedDB ||
                  d.mozIndexedDB ||
                  d.webkitIndexedDB ||
                  d.msIndexedDB,
                IDBKeyRange: d.IDBKeyRange || d.webkitIDBKeyRange,
              };
            } catch (e) {
              return { indexedDB: null, IDBKeyRange: null };
            }
          })(),
          semVer: wt,
          version: wt
            .split(".")
            .map(function (e) {
              return parseInt(e);
            })
            .reduce(function (e, t, n) {
              return e + t / Math.pow(10, 2 * n);
            }),
          default: zn,
          Dexie: zn,
        }),
      ),
        (zn.maxKey = un(zn.dependencies.IDBKeyRange)),
        (function (e) {
          try {
            jn = (function (e) {
              var t,
                n = e && "function" == typeof e.databases;
              if (!n) {
                var r = new Rn(Et, { addons: [] });
                (r.version(1).stores({ dbnames: "name" }),
                  (t = r.table("dbnames")));
              }
              return {
                getDatabaseNames: function () {
                  return n
                    ? Re.resolve(e.databases()).then(function (e) {
                        return e
                          .map(function (e) {
                            return e.name;
                          })
                          .filter(function (e) {
                            return e !== Et;
                          });
                      })
                    : t.toCollection().primaryKeys();
                },
                add: function (e) {
                  return !n && e !== Et && t.put({ name: e }).catch(de);
                },
                remove: function (e) {
                  return !n && e !== Et && t.delete(e).catch(de);
                },
              };
            })(e);
          } catch (e) {}
        })(Rn.dependencies.indexedDB),
        (Re.rejectionMapper = function (e, t) {
          if (
            !e ||
            e instanceof ee ||
            e instanceof TypeError ||
            e instanceof SyntaxError ||
            !e.name ||
            !oe[e.name]
          )
            return e;
          var n = new oe[e.name](t || e.message, e);
          return (
            "stack" in e &&
              p(n, "stack", {
                get: function () {
                  return this.inner.stack;
                },
              }),
            n
          );
        }),
        U(B, Pt));
      const In = Rn;
      n(381);
      const qn = "category",
        Jn = "users";
      let Bn = null;
      const Un = (e, t) =>
          new Promise((n, r) => {
            (e || r(!1),
              $n(e, t)
                .then((e) => {
                  (console.save(e, `${t}.json`), n(!0));
                })
                .catch((e) => {
                  (console.error("Something went wrong during export:", e),
                    n(!1));
                }));
          }),
        Kn = async (e, t, n) => {
          (n && e.online_users.put(t), e.users.put(t));
        },
        Gn = async (e, n) => {
          try {
            const r = e.name,
              s =
                e.url +
                (n
                  ? "?source=toggle_filters&ref=seller_level%3Ana%7Cis_seller_online%3Atrue&filter=new"
                  : "?source=sorting_by&ref=seller_level%3Ana&filter=new");
            console.log("--- crn_dev --- usersInitUrl:", s);
            const i = await (async function (e) {
              Qn("Fetching page count");
              const n = await t().get(e);
              (await nr(rr()), Qn("..."));
              const r = a()(n.data),
                s = a()(
                  "div.results-info > div.number-of-results > span",
                  r,
                ).html();
              let i = 0;
              if (s) {
                const e = parseInt(s.replace(/,/g, "")),
                  t = Math.ceil(e / 48);
                i = Math.min(t, 20);
              }
              return i;
            })(s);
            let o = [];
            const u = await Vn(s, r);
            ((o = [...o, ...u]), er(`1/${i}`));
            for (let t = 2; t <= i; t++) {
              const a =
                  e.url +
                  (n
                    ? "?source=pagination&ref=seller_level%3Ana%7Cis_seller_online%3Atrue&filter=new&page="
                    : "?source=pagination&ref=seller_level%3Ana&filter=new&page=") +
                  String(t),
                s = await Vn(a, r);
              ((o = [...o, ...s]), er(`${t}/${i}`));
            }
            for (const e of o) Kn(Bn, e, n);
          } catch (e) {
            console.error(e);
          }
        };
      async function Vn(e, n) {
        Qn(`Fetching users of ${n}`);
        const r = await t().get(e);
        (await nr(rr()), Qn("..."));
        const a = r.data,
          s = '"seller_name":"',
          i = '"seller_id":',
          o = '"seller_country":"',
          u = '"seller_img":"',
          d = '"seller_online":',
          l = '"buying_review_rating_count":',
          c = '"buying_review_rating":',
          _ = [];
        let m = a.indexOf(s, 0);
        for (; m >= 0; ) {
          const e = m,
            t = a.indexOf('",', m + s.length),
            n = a.indexOf(i, e),
            r = a.indexOf(",", n + i.length),
            h = a.indexOf(o, e),
            f = a.indexOf('",', h + o.length),
            p = a.indexOf(u, e),
            y = a.indexOf('",', p + u.length),
            M = a.indexOf(d, e),
            L = a.indexOf(",", M + d.length),
            g = a.indexOf(l, e),
            Y = a.indexOf(",", g + l.length),
            v = a.indexOf(c, e),
            k = a.indexOf(",", v + c.length);
          (_.push({
            username: [m + s.length, t],
            userId: [n + i.length, r],
            country: [h + o.length, f],
            avatar: [p + u.length, y],
            online: [M + d.length, L],
            rateCount: [g + l.length, Y],
            rateScore: [v + c.length, k],
          }),
            (m = a.indexOf(s, m + 1)));
        }
        const h = [];
        for (const e of _) {
          const t = a.slice(e.username[0], e.username[1]),
            r = parseInt(a.slice(e.userId[0], e.userId[1])),
            s = a.slice(e.country[0], e.country[1]),
            i = a.slice(e.avatar[0], e.avatar[1]),
            o = a.slice(e.online[0], e.online[1]),
            u = parseInt(a.slice(e.rateCount[0], e.rateCount[1])),
            d = parseFloat(a.slice(e.rateScore[0], e.rateScore[1]).slice(0, 3));
          h.push({
            category: n,
            username: t,
            user_id: r,
            country: s,
            avatar: i,
            online: o,
            rate_count: u,
            rate_score: d,
          });
        }
        return h;
      }
      const $n = (e, t) =>
        new Promise((n, r) => {
          const a = e.tables.map((e) => e.name);
          0 !== a.length && a.includes(t)
            ? e
                .table(t)
                .toArray()
                .then((e) => {
                  const r = { [`${t}`]: e };
                  n(JSON.stringify(r, null, 2));
                })
                .catch((e) => {
                  r(e);
                })
            : n(JSON.stringify({}));
        });
      function Zn() {
        document.querySelector(".loading").style.display = "block";
      }
      function Xn() {
        document.querySelector(".loading").style.display = "none";
      }
      function Qn(e) {
        (a()("#current-status").html(e), tr("#current-status"));
      }
      function er(e) {
        (a()("#current-progress").html(e), tr("#current-progress"));
      }
      function tr(e) {
        (a()(e).css("background-color", "lightgreen"),
          setTimeout(() => {
            a()(e).css("background-color", "white");
          }, 300));
      }
      function nr(e) {
        return new Promise((t) => setTimeout(t, e));
      }
      function rr() {
        return 7777 + Math.floor(7777 * Math.random());
      }
      (!(function (e) {
        e.save = function (t, n) {
          if (t) {
            (n || (n = "console.json"),
              "object" == typeof t && (t = JSON.stringify(t, null, 2)));
            var r = new Blob([t], { type: "text/json" }),
              a = document.createEvent("MouseEvents"),
              s = document.createElement("a");
            ((s.download = n),
              (s.href = window.URL.createObjectURL(r)),
              (s.dataset.downloadurl = ["text/json", s.download, s.href].join(
                ":",
              )),
              a.initMouseEvent(
                "click",
                !0,
                !1,
                window,
                0,
                0,
                0,
                0,
                0,
                !1,
                !1,
                !1,
                !1,
                0,
                null,
              ),
              s.dispatchEvent(a));
          } else e.error("Console.save: No data");
        };
      })(console),
        Xn(),
        (Bn = new In("Fiverr")),
        Bn.version(1).stores({ users: "username, userId" }),
        Bn.version(1).stores({ online_users: "username, userId" }),
        Bn.version(1).stores({ category: "++id" }),
        Bn.version(1).stores({ date: "++id" }),
        chrome.runtime.onMessage.addListener((e, t, n) => {}),
        a()("#refresh-category").on("click", (e) => {
          (e.preventDefault(),
            (async function () {
              Zn();
              try {
                Qn("Fetching categories");
                const e = await t().get("https://pro.fiverr.com/categories");
                (await nr(rr()), Qn("..."));
                const n = e.data;
                Xn();
                const r = a()(n),
                  s = a()("div.main-content li > a", r),
                  i = [];
                (s &&
                  s.each(function () {
                    const e = a()(this).html(),
                      t = `https://pro.fiverr.com${a()(this).attr("href")}`;
                    i.push({ name: e, url: t });
                  }),
                  (async (e, t) => {
                    (await e.category.clear(),
                      e.category
                        .bulkPut(t)
                        .then(function (e) {
                          console.log(`Success to add ${t.length} categories`);
                        })
                        .catch(In.BulkError, function (e) {
                          console.error(
                            `Some categories did not succeed. However, ${t.length - e.failures.length} categories was added successfully`,
                          );
                        }));
                  })(Bn, i));
              } catch (e) {
                (Xn(), console.error(e));
              }
            })());
        }),
        a()("#export-category").on("click", (e) => {
          (e.preventDefault(), Un(Bn, qn));
        }),
        a()("#clear-all").on("click", (e) => {
          var t;
          (e.preventDefault(),
            Qn("Clearing all tables"),
            (t = Bn).category.clear(),
            t.date.clear(),
            t.online_users.clear(),
            t.users.clear(),
            Qn("..."));
        }),
        a()("#update-users").on("click", (e) => {
          (e.preventDefault(),
            (async function () {
              const e = a()("#category-check").is(":checked"),
                t = a()("#online-check").is(":checked"),
                n = a()("#category-input").val(),
                r = n ? parseInt(n) : 0;
              Zn();
              try {
                const n = await ((i = Bn),
                  new Promise((e, t) => {
                    i.table(qn)
                      .toArray()
                      .then((t) => {
                        e(t);
                      })
                      .catch((t) => {
                        e([]);
                      });
                  })),
                  o = n.length;
                (er("0/0"),
                  t &&
                    (await (async (e) => {
                      await e.online_users.clear();
                    })(Bn)));
                for (let i = e ? r : 0; i < o; i++) {
                  let r = Math.floor(Math.random() * o);
                  (e && (r = i),
                    (s = `(Cur:${r}/All:${o}) ${n[r].name}`),
                    a()("#current-category").html(s),
                    tr("#current-category"),
                    await Gn(n[r], t));
                }
                Xn();
              } catch (e) {
                Xn();
              }
              var s, i;
            })());
        }),
        a()("#export-users").on("click", (e) => {
          e.preventDefault();
          const t = a()("#online-check").is(":checked");
          Un(Bn, t ? "online_users" : Jn);
        }),
        a()("#update-date").on("click", (e) => {
          e.preventDefault();
        }),
        a()("#export-date").on("click", (e) => {
          (e.preventDefault(), Un(Bn, "date"));
        }),
        a()("#export-main").on("click", (e) => {
          e.preventDefault();
          const t = a()("#count-input").val(),
            n = t ? parseInt(t) : 1;
          var r, s;
          ((r = Bn),
            (s = 1e3 * n),
            new Promise((e, t) => {
              (r || t(!1),
                ((e, t) =>
                  new Promise((n, r) => {
                    const a = e.tables.map((e) => e.name);
                    0 !== a.length && a.includes(Jn)
                      ? e
                          .table(Jn)
                          .orderBy("userId")
                          .reverse()
                          .limit(t)
                          .toArray()
                          .then((e) => {
                            const t = { main: e };
                            n(JSON.stringify(t, null, 2));
                          })
                          .catch((e) => {
                            r(e);
                          })
                      : n(JSON.stringify({}));
                  }))(r, s)
                  .then((t) => {
                    (console.save(t, "main.json"), e(!0));
                  })
                  .catch((t) => {
                    (console.error("Something went wrong during export:", t),
                      e(!1));
                  }));
            }));
        }),
        a()("#start-contact").on("click", (e) => {
          e.preventDefault();
        }));
    })());
})();
