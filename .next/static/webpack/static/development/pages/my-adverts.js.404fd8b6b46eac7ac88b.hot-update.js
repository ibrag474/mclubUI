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
/* harmony import */ var react_cookie__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-cookie */ "./node_modules/react-cookie/es6/index.js");

function setToken() {}
function getToken(context) {
  var cookies = new react_cookie__WEBPACK_IMPORTED_MODULE_0__["Cookies"]();

  if (cookies.get('auth')) {
    return cookies.get('auth');
  }
}

/***/ })

})
//# sourceMappingURL=my-adverts.js.404fd8b6b46eac7ac88b.hot-update.js.map