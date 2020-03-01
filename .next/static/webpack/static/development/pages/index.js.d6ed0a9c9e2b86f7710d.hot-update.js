webpackHotUpdate("static/development/pages/index.js",{

/***/ "./api/auth.js":
/*!*********************!*\
  !*** ./api/auth.js ***!
  \*********************/
/*! exports provided: setToken, getToken */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setToken", function() { return setToken; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getToken", function() { return getToken; });
function setToken() {}
function getToken() {
  if (cookies(ctx).auth) {
    return cookies(ctx).auth;
  }
}

/***/ })

})
//# sourceMappingURL=index.js.d6ed0a9c9e2b86f7710d.hot-update.js.map