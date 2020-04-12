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
        className: "jsx-1829018985" + " " + "callToLoginDiv"
      }, __jsx("form", {
        onSubmit: this.handleSubmit,
        className: "jsx-1829018985"
      }, __jsx("input", {
        name: "name",
        type: "text",
        placeholder: "Vardas",
        onChange: this.handleNameChange,
        required: true,
        className: "jsx-1829018985"
      }), __jsx("input", {
        name: "surname",
        type: "text",
        placeholder: "Pavard\u0117",
        onChange: this.handleSurnameChange,
        required: true,
        className: "jsx-1829018985"
      }), __jsx("br", {
        className: "jsx-1829018985"
      }), __jsx("input", {
        name: "email",
        type: "email",
        placeholder: "El. pa\u0161tas",
        onChange: this.handleEmailChange,
        required: true,
        className: "jsx-1829018985"
      }), __jsx("br", {
        className: "jsx-1829018985"
      }), __jsx("input", {
        name: "phone",
        type: "text",
        placeholder: "Telefono numeris",
        onChange: this.handlePhoneChange,
        required: true,
        className: "jsx-1829018985"
      }), __jsx(_components_auth_passwordInput__WEBPACK_IMPORTED_MODULE_10__["default"], {
        pswd: this.state.password,
        repswd: this.state.repassword,
        onPswdChange: this.handlePswdChange,
        onRePswdChange: this.handleRePswdChange
      }), __jsx("input", {
        type: "submit",
        value: "Sukurti paskyr\u0105",
        className: "jsx-1829018985"
      })), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: "1829018985"
      }, ".callToLoginDiv.jsx-1829018985{margin:auto;width:300px;}.callToLoginDiv.jsx-1829018985>form.jsx-1829018985{float:left;}.callToLoginDiv.jsx-1829018985>form.jsx-1829018985>input[type=email].jsx-1829018985,input[type=text].jsx-1829018985,input[type=password].jsx-1829018985{float:left;width:280px;padding:10px;margin-bottom:10px;border:none;border-radius:15px;background:#e0eaeb;}.callToLoginDiv.jsx-1829018985>form.jsx-1829018985>input[type=submit].jsx-1829018985{float:left;background:#9bbabf;padding:10px 30px 10px 30px;color:#272b2e;border-radius:15px;border:none;font-size:14px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2licmFnaW0vbWNsdWJVSS9wYWdlcy9hdXRoL3JlZ2lzdGVyLmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQXFFNEIsQUFHaUMsQUFLRCxBQUlBLEFBVUEsV0FiZixBQUlnQixBQVVPLENBbkJQLFdBVUMsQ0FUakIsTUFtQmdDLE1BVFQsbUJBQ1AsR0FTRSxTQVJLLEtBU0EsY0FSQSxLQVNQLFlBQ0csRUFUbkIsYUFVQSIsImZpbGUiOiIvaG9tZS9pYnJhZ2ltL21jbHViVUkvcGFnZXMvYXV0aC9yZWdpc3Rlci5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcbmltcG9ydCBSb3V0ZXIgZnJvbSAnbmV4dC9yb3V0ZXInXG5pbXBvcnQge3JlZ2lzdGVyfSBmcm9tICcuLi8uLi9hcGkvYXV0aEFQSSdcbmltcG9ydCBQYXNzd29yZElucHV0IGZyb20gJy4uLy4uL2NvbXBvbmVudHMvYXV0aC9wYXNzd29yZElucHV0J1xuaW1wb3J0IHtIZWFkZXJGb3JQYWdlc30gZnJvbSAnLi4vLi4vY29tcG9uZW50cy9oZWFkZXIvaGVhZGVyJ1xuXG5TdHJpbmcucHJvdG90eXBlLmNhcGl0YWxpemUgPSBmdW5jdGlvbigpIHtcbiAgICByZXR1cm4gdGhpcy5jaGFyQXQoMCkudG9VcHBlckNhc2UoKSArIHRoaXMuc2xpY2UoMSk7XG59XG5cbmNsYXNzIFJlZ2lzdGVyIGV4dGVuZHMgUmVhY3QuQ29tcG9uZW50IHtcbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgc3VwZXIoKVxuICAgICAgICB0aGlzLmhhbmRsZU5hbWVDaGFuZ2UgPSB0aGlzLmhhbmRsZU5hbWVDaGFuZ2UuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLmhhbmRsZVN1cm5hbWVDaGFuZ2UgPSB0aGlzLmhhbmRsZVN1cm5hbWVDaGFuZ2UuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLmhhbmRsZUVtYWlsQ2hhbmdlID0gdGhpcy5oYW5kbGVFbWFpbENoYW5nZS5iaW5kKHRoaXMpXG4gICAgICAgIHRoaXMuaGFuZGxlUHN3ZENoYW5nZSA9IHRoaXMuaGFuZGxlUHN3ZENoYW5nZS5iaW5kKHRoaXMpXG4gICAgICAgIHRoaXMuaGFuZGxlUmVQc3dkQ2hhbmdlID0gdGhpcy5oYW5kbGVSZVBzd2RDaGFuZ2UuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLmhhbmRsZVBob25lQ2hhbmdlID0gdGhpcy5oYW5kbGVQaG9uZUNoYW5nZS5iaW5kKHRoaXMpXG4gICAgICAgIHRoaXMuaGFuZGxlU3VibWl0ID0gdGhpcy5oYW5kbGVTdWJtaXQuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLnN0YXRlID0ge2VtYWlsOiBcIlwiLCBwYXNzd29yZDogXCJcIiwgcmVwYXNzd29yZDogXCJcIiwgbmFtZTogXCJcIiwgc3VybmFtZTogXCJcIiwgcGhvbmU6IFwiXCJ9XG4gICAgfVxuXG4gICAgaGFuZGxlTmFtZUNoYW5nZShlKSB7XG4gICAgICAgIHRoaXMuc2V0U3RhdGUoe25hbWU6IGUuY3VycmVudFRhcmdldC52YWx1ZX0pXG4gICAgfVxuXG4gICAgaGFuZGxlU3VybmFtZUNoYW5nZShlKSB7XG4gICAgICAgIHRoaXMuc2V0U3RhdGUoe3N1cm5hbWU6IGUuY3VycmVudFRhcmdldC52YWx1ZX0pXG4gICAgfVxuXG4gICAgaGFuZGxlRW1haWxDaGFuZ2UoZSkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHtlbWFpbDogZS5jdXJyZW50VGFyZ2V0LnZhbHVlfSlcbiAgICB9XG5cbiAgICBoYW5kbGVQc3dkQ2hhbmdlKHBzd2QpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7cGFzc3dvcmQ6IHBzd2R9KVxuICAgIH1cblxuICAgIGhhbmRsZVJlUHN3ZENoYW5nZShwc3dkKSB7XG4gICAgICAgIHRoaXMuc2V0U3RhdGUoe3JlcGFzc3dvcmQ6IHBzd2R9KVxuICAgIH1cblxuICAgIGhhbmRsZVBob25lQ2hhbmdlKGUpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7cGhvbmU6IGUuY3VycmVudFRhcmdldC52YWx1ZX0pXG4gICAgfVxuXG4gICAgaGFuZGxlU3VibWl0KGUpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICAgIGlmICh0aGlzLnN0YXRlLnJlcGFzc3dvcmQgPT09IHRoaXMuc3RhdGUucGFzc3dvcmQgJiYgdGhpcy5zdGF0ZS5wYXNzd29yZC5sZW5ndGggPj0gOCkge1xuXHRcdFx0dGhpcy5zdGF0ZS5uYW1lID0gdGhpcy5zdGF0ZS5uYW1lLmNhcGl0YWxpemUoKVxuICAgICAgICAgICAgdGhpcy5zdGF0ZS5zdXJuYW1lID0gdGhpcy5zdGF0ZS5zdXJuYW1lLmNhcGl0YWxpemUoKVxuICAgICAgICAgICAgcmVnaXN0ZXIodGhpcy5zdGF0ZSwgcmVzID0+IHtcbiAgICAgICAgICAgICAgICBSb3V0ZXIucHVzaFJvdXRlKCdsb2dpbicpXG4gICAgICAgICAgICB9KVxuXHRcdH1cbiAgICB9XG5cbiAgICByZW5kZXIoKSB7XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImNhbGxUb0xvZ2luRGl2XCI+XG4gICAgICAgICAgICAgICAgPGZvcm0gb25TdWJtaXQ9e3RoaXMuaGFuZGxlU3VibWl0fT5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0IG5hbWU9XCJuYW1lXCIgdHlwZT1cInRleHRcIiBwbGFjZWhvbGRlcj1cIlZhcmRhc1wiIG9uQ2hhbmdlPXt0aGlzLmhhbmRsZU5hbWVDaGFuZ2V9IHJlcXVpcmVkLz5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0IG5hbWU9XCJzdXJuYW1lXCIgdHlwZT1cInRleHRcIiBwbGFjZWhvbGRlcj1cIlBhdmFyZMSXXCIgb25DaGFuZ2U9e3RoaXMuaGFuZGxlU3VybmFtZUNoYW5nZX0gcmVxdWlyZWQvPjxici8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dCBuYW1lPVwiZW1haWxcIiB0eXBlPVwiZW1haWxcIiBwbGFjZWhvbGRlcj1cIkVsLiBwYcWhdGFzXCIgb25DaGFuZ2U9e3RoaXMuaGFuZGxlRW1haWxDaGFuZ2V9IHJlcXVpcmVkLz48YnIvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgbmFtZT1cInBob25lXCIgdHlwZT1cInRleHRcIiBwbGFjZWhvbGRlcj1cIlRlbGVmb25vIG51bWVyaXNcIiBvbkNoYW5nZT17dGhpcy5oYW5kbGVQaG9uZUNoYW5nZX0gcmVxdWlyZWQvPlxuICAgICAgICAgICAgICAgICAgICA8UGFzc3dvcmRJbnB1dCBwc3dkPXt0aGlzLnN0YXRlLnBhc3N3b3JkfSByZXBzd2Q9e3RoaXMuc3RhdGUucmVwYXNzd29yZH0gb25Qc3dkQ2hhbmdlPXt0aGlzLmhhbmRsZVBzd2RDaGFuZ2V9IG9uUmVQc3dkQ2hhbmdlPXt0aGlzLmhhbmRsZVJlUHN3ZENoYW5nZX0vPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgdHlwZT1cInN1Ym1pdFwiIHZhbHVlPVwiU3VrdXJ0aSBwYXNreXLEhVwiLz5cbiAgICAgICAgICAgICAgICA8L2Zvcm0+XG4gICAgICAgICAgICAgICAgPHN0eWxlIGpzeD57YFxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiB7XG4gICAgICAgICAgICAgICAgICAgIG1hcmdpbjogYXV0bztcbiAgICAgICAgICAgICAgICAgICAgd2lkdGg6IDMwMHB4O1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiA+IGZvcm0ge1xuICAgICAgICAgICAgICAgICAgICBmbG9hdDogbGVmdDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAuY2FsbFRvTG9naW5EaXYgPiBmb3JtID4gaW5wdXRbdHlwZT1lbWFpbF0sIGlucHV0W3R5cGU9dGV4dF0sIGlucHV0W3R5cGU9cGFzc3dvcmRdIHtcbiAgICAgICAgICAgICAgICAgICAgZmxvYXQ6IGxlZnQ7XG4gICAgICAgICAgICAgICAgICAgIHdpZHRoOiAyODBweDtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMTBweDtcbiAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiBub25lO1xuICAgICAgICAgICAgICAgICAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiAjZTBlYWViO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiA+IGZvcm0gPiBpbnB1dFt0eXBlPXN1Ym1pdF0ge1xuICAgICAgICAgICAgICAgICAgICBmbG9hdDogbGVmdDtcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogIzliYmFiZjtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMTBweCAzMHB4IDEwcHggMzBweDtcbiAgICAgICAgICAgICAgICAgICAgY29sb3I6ICMyNzJiMmU7XG4gICAgICAgICAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDE1cHg7XG4gICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgZm9udC1zaXplOiAxNHB4O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGB9PC9zdHlsZT5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICApXG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCAoKSA9PiB7XG4gICAgcmV0dXJuIFtcbiAgICAgICAgPEhlYWRlckZvclBhZ2VzIGtleT17MH0gdGl0bGU9XCJTdWt1cnRpIHBhc2t5csSFXCIvPixcbiAgICAgICAgPFJlZ2lzdGVyIGtleT17MX0gLz5cbiAgICBdXG59Il19 */\n/*@ sourceURL=/home/ibragim/mclubUI/pages/auth/register.js */"));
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
//# sourceMappingURL=register.js.8d87945e09345c7e061b.hot-update.js.map