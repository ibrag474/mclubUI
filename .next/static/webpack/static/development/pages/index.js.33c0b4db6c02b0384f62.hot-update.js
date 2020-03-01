webpackHotUpdate("static/development/pages/index.js",{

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

/* harmony default export */ __webpack_exports__["default"] = (axios__WEBPACK_IMPORTED_MODULE_0___default.a.create({
  baseURL: "http://192.168.1.235:8080/"
}));
axios__WEBPACK_IMPORTED_MODULE_0___default.a.interceptors.request.use(function (config) {
  // Do something before request is sent
  return config;
}, null);

/***/ })

})
//# sourceMappingURL=index.js.33c0b4db6c02b0384f62.hot-update.js.map