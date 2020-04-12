webpackHotUpdate("static/development/pages/auth/login.js",{

/***/ "./components/header/header.js":
/*!*************************************!*\
  !*** ./components/header/header.js ***!
  \*************************************/
/*! exports provided: HeaderMin, HeaderForPages */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HeaderMin", function() { return HeaderMin; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HeaderForPages", function() { return HeaderForPages; });
/* harmony import */ var _babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/esm/createClass */ "./node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/esm/inherits */ "./node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _header_head__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../header/head */ "./components/header/head.js");
/* harmony import */ var _header_menu__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../header/menu */ "./components/header/menu.js");





var __jsx = react__WEBPACK_IMPORTED_MODULE_5___default.a.createElement;

function _createSuper(Derived) { return function () { var Super = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return Object(_babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }




var HeaderMin = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(HeaderMin, _React$Component);

  var _super = _createSuper(HeaderMin);

  function HeaderMin(props) {
    var _this;

    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, HeaderMin);

    _this = _super.call(this, props);
    _this.state = {
      title: _this.props.title
    };
    return _this;
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(HeaderMin, [{
    key: "componentDidUpdate",
    value: function componentDidUpdate() {
      if (this.state.title !== this.props.title) {
        this.setState({
          title: this.props.title
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      return [__jsx(_header_head__WEBPACK_IMPORTED_MODULE_6__["default"], {
        key: 0,
        title: this.state.title
      }), __jsx(_header_menu__WEBPACK_IMPORTED_MODULE_7__["default"], {
        key: 1
      })];
    }
  }]);

  return HeaderMin;
}(react__WEBPACK_IMPORTED_MODULE_5___default.a.Component);
var HeaderForPages = /*#__PURE__*/function (_HeaderMin) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(HeaderForPages, _HeaderMin);

  var _super2 = _createSuper(HeaderForPages);

  function HeaderForPages() {
    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, HeaderForPages);

    return _super2.apply(this, arguments);
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(HeaderForPages, [{
    key: "render",
    value: function render() {
      return __jsx("div", null, __jsx(_header_head__WEBPACK_IMPORTED_MODULE_6__["default"], {
        title: this.state.title
      }), __jsx(_header_menu__WEBPACK_IMPORTED_MODULE_7__["default"], null));
    }
  }]);

  return HeaderForPages;
}(HeaderMin);

/***/ }),

/***/ "./pages/auth/login.js":
/*!*****************************!*\
  !*** ./pages/auth/login.js ***!
  \*****************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");
/* harmony import */ var _components_auth_loginForm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/auth/loginForm */ "./components/auth/loginForm.js");
/* harmony import */ var _styles_header__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../styles/header */ "./styles/header.js");

var __jsx = react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement;




/* harmony default export */ __webpack_exports__["default"] = (function () {
  return __jsx("div", {
    className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_4__["global"].__hash) + " " + "container"
  }, __jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_2__["HeaderForPages"], {
    title: "Prisijungti"
  }), ",", __jsx(_components_auth_loginForm__WEBPACK_IMPORTED_MODULE_3__["default"], null), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default.a, {
    id: _styles_header__WEBPACK_IMPORTED_MODULE_4__["global"].__hash
  }, _styles_header__WEBPACK_IMPORTED_MODULE_4__["global"]));
});

/***/ })

})
//# sourceMappingURL=login.js.80d84af04ceff2132055.hot-update.js.map