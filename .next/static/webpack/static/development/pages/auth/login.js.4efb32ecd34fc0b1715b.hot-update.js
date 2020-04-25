webpackHotUpdate("static/development/pages/auth/login.js",{

/***/ "./api/api.js":
/*!********************!*\
  !*** ./api/api.js ***!
  \********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/router */ "./node_modules/next/dist/client/router.js");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _token__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./token */ "./api/token.js");



var axiosInstance = axios__WEBPACK_IMPORTED_MODULE_0___default.a.create({
  baseURL: "http://localhost:8080/"
});
axiosInstance.interceptors.request.use(function (config) {
  var token = new _token__WEBPACK_IMPORTED_MODULE_2__["default"]();
  config.headers.token = token.getToken();
  return config;
});
axiosInstance.interceptors.response.use(function (response) {
  return response;
}, function (error) {
  console.log(error.response);
  alert(error.response.data.error.message);

  if (error.response.status == 401) {
    var token = new _token__WEBPACK_IMPORTED_MODULE_2__["default"]();
    token.removeToken();
    var pathname = next_router__WEBPACK_IMPORTED_MODULE_1___default.a.pathname;

    if (pathname != '/auth/login') {
      next_router__WEBPACK_IMPORTED_MODULE_1___default.a.pushRoute('login');
    }
  }

  return Promise.reject(error);
});
/* harmony default export */ __webpack_exports__["default"] = (axiosInstance);

/***/ })

})
//# sourceMappingURL=login.js.4efb32ecd34fc0b1715b.hot-update.js.map