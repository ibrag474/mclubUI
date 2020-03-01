webpackHotUpdate("static/development/pages/login.js",{

/***/ "./api/authAPI.js":
/*!************************!*\
  !*** ./api/authAPI.js ***!
  \************************/
/*! exports provided: login */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "login", function() { return login; });
/* harmony import */ var _api_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/api */ "./api/api.js");

function login(credentials, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/auth/login', {
    email: credentials.email,
    password: credentials.password
  }).then(function (res) {
    callback(res.data.success);
  });
}

/***/ })

})
//# sourceMappingURL=login.js.220ab23ccc70cc1b1ca9.hot-update.js.map