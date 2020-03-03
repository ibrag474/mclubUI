webpackHotUpdate("static/development/pages/my-adverts.js",{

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
/* harmony import */ var next_cookies__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-cookies */ "./node_modules/next-cookies/index.js");
/* harmony import */ var next_cookies__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_cookies__WEBPACK_IMPORTED_MODULE_0__);

function setToken() {}
function getToken(context) {
  context.getInitialProps();

  if (next_cookies__WEBPACK_IMPORTED_MODULE_0___default()(ctx).auth) {
    return next_cookies__WEBPACK_IMPORTED_MODULE_0___default()(ctx).auth;
  }
}

/***/ })

})
//# sourceMappingURL=my-adverts.js.08ed77bc208e3aa06036.hot-update.js.map