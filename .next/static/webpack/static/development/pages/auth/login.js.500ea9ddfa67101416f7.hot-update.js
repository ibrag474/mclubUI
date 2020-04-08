webpackHotUpdate("static/development/pages/auth/login.js",{

/***/ "./api/token.js":
/*!**********************!*\
  !*** ./api/token.js ***!
  \**********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Token; });
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var react_cookie__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-cookie */ "./node_modules/react-cookie/es6/index.js");




var Token = /*#__PURE__*/function () {
  function Token() {
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, Token);

    this.cookies = new react_cookie__WEBPACK_IMPORTED_MODULE_2__["Cookies"]();
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(Token, [{
    key: "removeToken",
    value: function removeToken() {
      this.cookies.remove('auth', {
        path: "/",
        domain: ".localhost"
      });
    }
  }, {
    key: "setToken",
    value: function setToken(token) {
      this.cookies.set('auth', token, {
        path: '/',
        maxAge: 9895,
        sameSite: "strict"
      });
    }
  }, {
    key: "getToken",
    value: function getToken() {
      if (this.cookies.get('auth')) {
        return this.cookies.get('auth');
      }
    }
  }]);

  return Token;
}();



/***/ })

})
//# sourceMappingURL=login.js.500ea9ddfa67101416f7.hot-update.js.map