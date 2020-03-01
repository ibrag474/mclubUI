webpackHotUpdate("static/development/pages/index.js",{

/***/ "./api/auth.js":
/*!*********************!*\
  !*** ./api/auth.js ***!
  \*********************/
/*! exports provided: setToken, getToken, login */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setToken", function() { return setToken; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getToken", function() { return getToken; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "login", function() { return login; });
function setToken() {}
function getToken() {
  if (cookies(ctx).auth) {
    return cookies(ctx).auth;
  }
}
function login() {
  API.post('/auth/login', {
    email: credentials.email,
    password: credentials.password
  }).then(function (res) {
    callback(res.data.success);
  });
}

/***/ })

})
//# sourceMappingURL=index.js.5f89c41ec6aa8eac31de.hot-update.js.map