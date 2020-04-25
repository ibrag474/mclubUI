webpackHotUpdate("static/development/pages/auth/login.js",{

/***/ "./api/authAPI.js":
/*!************************!*\
  !*** ./api/authAPI.js ***!
  \************************/
/*! exports provided: login, register, confirmEmail */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "login", function() { return login; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "register", function() { return register; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "confirmEmail", function() { return confirmEmail; });
/* harmony import */ var _api_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/api */ "./api/api.js");

function login(credentials, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/auth/login', {
    email: credentials.email,
    password: credentials.password
  }).then(function (res) {
    callback(res.data.success);
  })["catch"](function (error) {
    console.log(error);
  });
}
function register(credentials, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/auth/register', {
    email: credentials.email,
    password: credentials.password,
    name: credentials.name,
    surname: credentials.surname,
    phone: credentials.phone
  }).then(function (res) {
    callback(res.data.success);
  });
}
function confirmEmail(code, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/auth/confirm_email', {
    code: code
  }).then(function (res) {
    callback({
      success: {}
    });
  });
}

/***/ })

})
//# sourceMappingURL=login.js.6d3d87bb3428b41655fb.hot-update.js.map