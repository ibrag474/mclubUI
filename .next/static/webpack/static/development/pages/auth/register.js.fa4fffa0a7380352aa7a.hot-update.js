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
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! next/router */ "./node_modules/next/dist/client/router.js");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _api_authAPI__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../api/authAPI */ "./api/authAPI.js");
/* harmony import */ var _components_auth_passwordInput__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/auth/passwordInput */ "./components/auth/passwordInput.js");
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");







var __jsx = react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement;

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
        Object(_api_authAPI__WEBPACK_IMPORTED_MODULE_9__["register"])(this.state, function (res) {
          next_router__WEBPACK_IMPORTED_MODULE_8___default.a.pushRoute('login');
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", {
        className: "jsx-3545550599" + " " + "callToLoginDiv"
      }, __jsx("form", {
        onSubmit: this.handleSubmit,
        className: "jsx-3545550599"
      }, __jsx("input", {
        name: "name",
        type: "text",
        placeholder: "Vardas",
        onChange: this.handleNameChange,
        required: true,
        className: "jsx-3545550599"
      }), __jsx("input", {
        name: "surname",
        type: "text",
        placeholder: "Pavard\u0117",
        onChange: this.handleSurnameChange,
        required: true,
        className: "jsx-3545550599"
      }), __jsx("br", {
        className: "jsx-3545550599"
      }), __jsx("input", {
        name: "email",
        type: "email",
        placeholder: "El. pa\u0161tas",
        onChange: this.handleEmailChange,
        required: true,
        className: "jsx-3545550599"
      }), __jsx("br", {
        className: "jsx-3545550599"
      }), __jsx("input", {
        name: "phone",
        type: "text",
        placeholder: "Telefono numeris",
        onChange: this.handlePhoneChange,
        required: true,
        className: "jsx-3545550599"
      }), __jsx(_components_auth_passwordInput__WEBPACK_IMPORTED_MODULE_10__["default"], {
        pswd: this.state.password,
        repswd: this.state.repassword,
        onPswdChange: this.handlePswdChange,
        onRePswdChange: this.handleRePswdChange
      }), __jsx("input", {
        type: "submit",
        value: "Sukurti paskyr\u0105",
        className: "jsx-3545550599"
      })), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: "3545550599"
      }, ".callToLoginDiv.jsx-3545550599{margin:auto;width:300px;padding:30px 0px 0px 70px;}.callToLoginDiv.jsx-3545550599>form.jsx-3545550599{float:left;}.callToLoginDiv.jsx-3545550599>form.jsx-3545550599>input.jsx-3545550599{float:left;width:300px;padding:10px;margin-bottom:10px;border:none;border-radius:15px;background:#e0eaeb;}.callToLoginDiv.jsx-3545550599>form.jsx-3545550599>input[type=submit].jsx-3545550599{float:left;background:#9bbabf;padding:10px 30px 10px 30px;color:#272b2e;border-radius:15px;border:none;font-size:14px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2licmFnaW0vbWNsdWJVSS9wYWdlcy9hdXRoL3JlZ2lzdGVyLmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQXFFNEIsQUFHaUMsQUFNRCxBQUlBLEFBVUEsV0FiZixBQUlnQixBQVVPLENBcEJQLFdBV0MsQ0FWYSxNQW9CRSxNQVRULGNBVnZCLEtBV2dCLEdBU0UsU0FSSyxLQVNBLGNBUkEsS0FTUCxZQUNHLEVBVG5CLGFBVUEiLCJmaWxlIjoiL2hvbWUvaWJyYWdpbS9tY2x1YlVJL3BhZ2VzL2F1dGgvcmVnaXN0ZXIuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5pbXBvcnQgUm91dGVyIGZyb20gJ25leHQvcm91dGVyJ1xuaW1wb3J0IHtyZWdpc3Rlcn0gZnJvbSAnLi4vLi4vYXBpL2F1dGhBUEknXG5pbXBvcnQgUGFzc3dvcmRJbnB1dCBmcm9tICcuLi8uLi9jb21wb25lbnRzL2F1dGgvcGFzc3dvcmRJbnB1dCdcbmltcG9ydCB7SGVhZGVyRm9yUGFnZXN9IGZyb20gJy4uLy4uL2NvbXBvbmVudHMvaGVhZGVyL2hlYWRlcidcblxuU3RyaW5nLnByb3RvdHlwZS5jYXBpdGFsaXplID0gZnVuY3Rpb24oKSB7XG4gICAgcmV0dXJuIHRoaXMuY2hhckF0KDApLnRvVXBwZXJDYXNlKCkgKyB0aGlzLnNsaWNlKDEpO1xufVxuXG5jbGFzcyBSZWdpc3RlciBleHRlbmRzIFJlYWN0LkNvbXBvbmVudCB7XG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKClcbiAgICAgICAgdGhpcy5oYW5kbGVOYW1lQ2hhbmdlID0gdGhpcy5oYW5kbGVOYW1lQ2hhbmdlLmJpbmQodGhpcylcbiAgICAgICAgdGhpcy5oYW5kbGVTdXJuYW1lQ2hhbmdlID0gdGhpcy5oYW5kbGVTdXJuYW1lQ2hhbmdlLmJpbmQodGhpcylcbiAgICAgICAgdGhpcy5oYW5kbGVFbWFpbENoYW5nZSA9IHRoaXMuaGFuZGxlRW1haWxDaGFuZ2UuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLmhhbmRsZVBzd2RDaGFuZ2UgPSB0aGlzLmhhbmRsZVBzd2RDaGFuZ2UuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLmhhbmRsZVJlUHN3ZENoYW5nZSA9IHRoaXMuaGFuZGxlUmVQc3dkQ2hhbmdlLmJpbmQodGhpcylcbiAgICAgICAgdGhpcy5oYW5kbGVQaG9uZUNoYW5nZSA9IHRoaXMuaGFuZGxlUGhvbmVDaGFuZ2UuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLmhhbmRsZVN1Ym1pdCA9IHRoaXMuaGFuZGxlU3VibWl0LmJpbmQodGhpcylcbiAgICAgICAgdGhpcy5zdGF0ZSA9IHtlbWFpbDogXCJcIiwgcGFzc3dvcmQ6IFwiXCIsIHJlcGFzc3dvcmQ6IFwiXCIsIG5hbWU6IFwiXCIsIHN1cm5hbWU6IFwiXCIsIHBob25lOiBcIlwifVxuICAgIH1cblxuICAgIGhhbmRsZU5hbWVDaGFuZ2UoZSkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHtuYW1lOiBlLmN1cnJlbnRUYXJnZXQudmFsdWV9KVxuICAgIH1cblxuICAgIGhhbmRsZVN1cm5hbWVDaGFuZ2UoZSkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHtzdXJuYW1lOiBlLmN1cnJlbnRUYXJnZXQudmFsdWV9KVxuICAgIH1cblxuICAgIGhhbmRsZUVtYWlsQ2hhbmdlKGUpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7ZW1haWw6IGUuY3VycmVudFRhcmdldC52YWx1ZX0pXG4gICAgfVxuXG4gICAgaGFuZGxlUHN3ZENoYW5nZShwc3dkKSB7XG4gICAgICAgIHRoaXMuc2V0U3RhdGUoe3Bhc3N3b3JkOiBwc3dkfSlcbiAgICB9XG5cbiAgICBoYW5kbGVSZVBzd2RDaGFuZ2UocHN3ZCkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHtyZXBhc3N3b3JkOiBwc3dkfSlcbiAgICB9XG5cbiAgICBoYW5kbGVQaG9uZUNoYW5nZShlKSB7XG4gICAgICAgIHRoaXMuc2V0U3RhdGUoe3Bob25lOiBlLmN1cnJlbnRUYXJnZXQudmFsdWV9KVxuICAgIH1cblxuICAgIGhhbmRsZVN1Ym1pdChlKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKVxuICAgICAgICBpZiAodGhpcy5zdGF0ZS5yZXBhc3N3b3JkID09PSB0aGlzLnN0YXRlLnBhc3N3b3JkICYmIHRoaXMuc3RhdGUucGFzc3dvcmQubGVuZ3RoID49IDgpIHtcblx0XHRcdHRoaXMuc3RhdGUubmFtZSA9IHRoaXMuc3RhdGUubmFtZS5jYXBpdGFsaXplKClcbiAgICAgICAgICAgIHRoaXMuc3RhdGUuc3VybmFtZSA9IHRoaXMuc3RhdGUuc3VybmFtZS5jYXBpdGFsaXplKClcbiAgICAgICAgICAgIHJlZ2lzdGVyKHRoaXMuc3RhdGUsIHJlcyA9PiB7XG4gICAgICAgICAgICAgICAgUm91dGVyLnB1c2hSb3V0ZSgnbG9naW4nKVxuICAgICAgICAgICAgfSlcblx0XHR9XG4gICAgfVxuXG4gICAgcmVuZGVyKCkge1xuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjYWxsVG9Mb2dpbkRpdlwiPlxuICAgICAgICAgICAgICAgIDxmb3JtIG9uU3VibWl0PXt0aGlzLmhhbmRsZVN1Ym1pdH0+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dCBuYW1lPVwibmFtZVwiIHR5cGU9XCJ0ZXh0XCIgcGxhY2Vob2xkZXI9XCJWYXJkYXNcIiBvbkNoYW5nZT17dGhpcy5oYW5kbGVOYW1lQ2hhbmdlfSByZXF1aXJlZC8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dCBuYW1lPVwic3VybmFtZVwiIHR5cGU9XCJ0ZXh0XCIgcGxhY2Vob2xkZXI9XCJQYXZhcmTEl1wiIG9uQ2hhbmdlPXt0aGlzLmhhbmRsZVN1cm5hbWVDaGFuZ2V9IHJlcXVpcmVkLz48YnIvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgbmFtZT1cImVtYWlsXCIgdHlwZT1cImVtYWlsXCIgcGxhY2Vob2xkZXI9XCJFbC4gcGHFoXRhc1wiIG9uQ2hhbmdlPXt0aGlzLmhhbmRsZUVtYWlsQ2hhbmdlfSByZXF1aXJlZC8+PGJyLz5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0IG5hbWU9XCJwaG9uZVwiIHR5cGU9XCJ0ZXh0XCIgcGxhY2Vob2xkZXI9XCJUZWxlZm9ubyBudW1lcmlzXCIgb25DaGFuZ2U9e3RoaXMuaGFuZGxlUGhvbmVDaGFuZ2V9IHJlcXVpcmVkLz5cbiAgICAgICAgICAgICAgICAgICAgPFBhc3N3b3JkSW5wdXQgcHN3ZD17dGhpcy5zdGF0ZS5wYXNzd29yZH0gcmVwc3dkPXt0aGlzLnN0YXRlLnJlcGFzc3dvcmR9IG9uUHN3ZENoYW5nZT17dGhpcy5oYW5kbGVQc3dkQ2hhbmdlfSBvblJlUHN3ZENoYW5nZT17dGhpcy5oYW5kbGVSZVBzd2RDaGFuZ2V9Lz5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJzdWJtaXRcIiB2YWx1ZT1cIlN1a3VydGkgcGFza3lyxIVcIi8+XG4gICAgICAgICAgICAgICAgPC9mb3JtPlxuICAgICAgICAgICAgICAgIDxzdHlsZSBqc3g+e2BcbiAgICAgICAgICAgICAgICAuY2FsbFRvTG9naW5EaXYge1xuICAgICAgICAgICAgICAgICAgICBtYXJnaW46IGF1dG87XG4gICAgICAgICAgICAgICAgICAgIHdpZHRoOiAzMDBweDtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMzBweCAwcHggMHB4IDcwcHg7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgLmNhbGxUb0xvZ2luRGl2ID4gZm9ybSB7XG4gICAgICAgICAgICAgICAgICAgIGZsb2F0OiBsZWZ0O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiA+IGZvcm0gPiBpbnB1dCB7XG4gICAgICAgICAgICAgICAgICAgIGZsb2F0OiBsZWZ0O1xuICAgICAgICAgICAgICAgICAgICB3aWR0aDogMzAwcHg7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDEwcHg7XG4gICAgICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyLXJhZGl1czogMTVweDtcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogI2UwZWFlYjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAuY2FsbFRvTG9naW5EaXYgPiBmb3JtID4gaW5wdXRbdHlwZT1zdWJtaXRdIHtcbiAgICAgICAgICAgICAgICAgICAgZmxvYXQ6IGxlZnQ7XG4gICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQ6ICM5YmJhYmY7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDEwcHggMzBweCAxMHB4IDMwcHg7XG4gICAgICAgICAgICAgICAgICAgIGNvbG9yOiAjMjcyYjJlO1xuICAgICAgICAgICAgICAgICAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgICAgICAgICAgICAgICAgICBib3JkZXI6IG5vbmU7XG4gICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBgfTwvc3R5bGU+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKVxuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgKCkgPT4ge1xuICAgIHJldHVybiBbXG4gICAgICAgIDxIZWFkZXJGb3JQYWdlcyBrZXk9ezB9IHRpdGxlPVwiU3VrdXJ0aSBwYXNreXLEhVwiLz4sXG4gICAgICAgIDxSZWdpc3RlciBrZXk9ezF9IC8+XG4gICAgXVxufSJdfQ== */\n/*@ sourceURL=/home/ibragim/mclubUI/pages/auth/register.js */"));
    }
  }]);

  return Register;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);

/* harmony default export */ __webpack_exports__["default"] = (function () {
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_11__["HeaderForPages"], {
    key: 0,
    title: "Sukurti paskyr\u0105"
  }), __jsx(Register, {
    key: 1
  })];
});

/***/ })

})
//# sourceMappingURL=register.js.fa4fffa0a7380352aa7a.hot-update.js.map