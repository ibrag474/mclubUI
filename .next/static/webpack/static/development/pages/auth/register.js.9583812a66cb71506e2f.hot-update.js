webpackHotUpdate("static/development/pages/auth/register.js",{

/***/ "./pages/auth/register.js":
/*!********************************!*\
  !*** ./pages/auth/register.js ***!
  \********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/esm/createClass */ "./node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/esm/inherits */ "./node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! next/router */ "./node_modules/next/dist/client/router.js");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _api_authAPI__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../api/authAPI */ "./api/authAPI.js");
/* harmony import */ var _components_auth_passwordInput__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/auth/passwordInput */ "./components/auth/passwordInput.js");
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");






var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;

function _createSuper(Derived) { return function () { var Super = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return Object(_babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }







String.prototype.capitalize = function () {
  return this.charAt(0).toUpperCase() + this.slice(1);
};

var Register = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__["default"])(Register, _React$Component);

  var _super = _createSuper(Register);

  function Register() {
    var _this;

    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, Register);

    _this = _super.call(this);
    _this.handleNameChange = _this.handleNameChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handleSurnameChange = _this.handleSurnameChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handleEmailChange = _this.handleEmailChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handlePswdChange = _this.handlePswdChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handleRePswdChange = _this.handleRePswdChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handlePhoneChange = _this.handlePhoneChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handleSubmit = _this.handleSubmit.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.state = {
      email: "",
      password: "",
      repassword: "",
      name: "",
      surname: "",
      phone: ""
    };
    return _this;
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(Register, [{
    key: "handleNameChange",
    value: function handleNameChange(e) {
      this.setState({
        name: e.currentTarget.value
      });
    }
  }, {
    key: "handleSurnameChange",
    value: function handleSurnameChange(e) {
      this.setState({
        surname: e.currentTarget.value
      });
    }
  }, {
    key: "handleEmailChange",
    value: function handleEmailChange(e) {
      this.setState({
        email: e.currentTarget.value
      });
    }
  }, {
    key: "handlePswdChange",
    value: function handlePswdChange(pswd) {
      this.setState({
        password: pswd
      });
    }
  }, {
    key: "handleRePswdChange",
    value: function handleRePswdChange(pswd) {
      this.setState({
        repassword: pswd
      });
    }
  }, {
    key: "handlePhoneChange",
    value: function handlePhoneChange(e) {
      this.setState({
        phone: e.currentTarget.value
      });
    }
  }, {
    key: "handleSubmit",
    value: function handleSubmit(e) {
      e.preventDefault();

      if (this.state.repassword === this.state.password && this.state.password.length >= 8) {
        this.state.name = this.state.name.capitalize();
        this.state.surname = this.state.surname.capitalize();
        Object(_api_authAPI__WEBPACK_IMPORTED_MODULE_8__["register"])(this.state, function (res) {
          next_router__WEBPACK_IMPORTED_MODULE_7___default.a.pushRoute('login');
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", null, __jsx("h1", null, "Sukurti paskyr\u0105"), __jsx("form", {
        onSubmit: this.handleSubmit
      }, __jsx("input", {
        name: "name",
        type: "text",
        placeholder: "Vardas",
        onChange: this.handleNameChange,
        required: true
      }), __jsx("input", {
        name: "surname",
        type: "text",
        placeholder: "Pavard\u0117",
        onChange: this.handleSurnameChange,
        required: true
      }), __jsx("br", null), __jsx("input", {
        name: "email",
        type: "email",
        placeholder: "El. pa\u0161tas",
        onChange: this.handleEmailChange,
        required: true
      }), __jsx("br", null), __jsx("input", {
        name: "phone",
        type: "text",
        placeholder: "Telefono numeris",
        onChange: this.handlePhoneChange,
        required: true
      }), __jsx(_components_auth_passwordInput__WEBPACK_IMPORTED_MODULE_9__["default"], {
        pswd: this.state.password,
        repswd: this.state.repassword,
        onPswdChange: this.handlePswdChange,
        onRePswdChange: this.handleRePswdChange
      }), __jsx("input", {
        type: "submit",
        value: "Sukurti paskyr\u0105"
      })));
    }
  }]);

  return Register;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);

/* harmony default export */ __webpack_exports__["default"] = (function () {
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_10__["default"], {
    key: 0,
    title: "Sukurti paskyr\u0105"
  }), __jsx(Register, {
    key: 1
  })];
});

/***/ })

})
//# sourceMappingURL=register.js.9583812a66cb71506e2f.hot-update.js.map