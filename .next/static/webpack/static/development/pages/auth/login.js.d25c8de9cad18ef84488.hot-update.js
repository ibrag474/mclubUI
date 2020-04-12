webpackHotUpdate("static/development/pages/auth/login.js",{

/***/ "./components/auth/loginForm.js":
/*!**************************************!*\
  !*** ./components/auth/loginForm.js ***!
  \**************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return LoginForm; });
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
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../routes */ "./routes.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_routes__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _api_authAPI__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../api/authAPI */ "./api/authAPI.js");
/* harmony import */ var _api_token__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../api/token */ "./api/token.js");
/* harmony import */ var _styles_header__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../styles/header */ "./styles/header.js");







var __jsx = react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement;

function _createSuper(Derived) { return function () { var Super = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return Object(_babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }







var LoginForm = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__["default"])(LoginForm, _React$Component);

  var _super = _createSuper(LoginForm);

  function LoginForm() {
    var _this;

    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, LoginForm);

    _this = _super.call(this);
    _this.token = new _api_token__WEBPACK_IMPORTED_MODULE_10__["default"]();
    _this.handleEmailChange = _this.handleEmailChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handlePasswordChange = _this.handlePasswordChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handleSubmit = _this.handleSubmit.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.state = {
      email: "",
      password: ""
    };
    return _this;
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(LoginForm, [{
    key: "handleEmailChange",
    value: function handleEmailChange(e) {
      this.setState({
        email: e.currentTarget.value
      });
    }
  }, {
    key: "handlePasswordChange",
    value: function handlePasswordChange(e) {
      this.setState({
        password: e.currentTarget.value
      });
    }
  }, {
    key: "handleSubmit",
    value: function handleSubmit(e) {
      var _this2 = this;

      e.preventDefault();

      if (this.state.email == "" || this.state.password == "") {
        this.setState({
          email: e.currentTarget.elements.email.value,
          password: e.currentTarget.elements.password.value
        });
        Object(_api_authAPI__WEBPACK_IMPORTED_MODULE_9__["login"])({
          email: e.currentTarget.elements.email.value,
          password: e.currentTarget.elements.password.value
        }, function (res) {
          _this2.token.setToken(res.token);
        });
      } else {
        Object(_api_authAPI__WEBPACK_IMPORTED_MODULE_9__["login"])(this.state, function (res) {
          _this2.token.setToken(res.token);

          _routes__WEBPACK_IMPORTED_MODULE_8__["Router"].pushRoute('my-adverts');
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", {
        className: "jsx-142430309" + " " + "callToLoginDiv"
      }, __jsx("h1", {
        className: "jsx-142430309"
      }, "Prisijungti"), __jsx("form", {
        onSubmit: this.handleSubmit,
        className: "jsx-142430309"
      }, __jsx("input", {
        name: "email",
        type: "email",
        placeholder: "El. pa\u0161tas",
        onChange: this.handleEmailChange,
        required: true,
        className: "jsx-142430309"
      }), __jsx("br", {
        className: "jsx-142430309"
      }), __jsx("input", {
        name: "password",
        type: "password",
        placeholder: "Slapta\u017Eodis",
        onChange: this.handlePasswordChange,
        required: true,
        className: "jsx-142430309"
      }), __jsx("br", {
        className: "jsx-142430309"
      }), __jsx("input", {
        type: "submit",
        value: "Prisijungti",
        className: "jsx-142430309"
      })), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: "142430309"
      }, ".callToLoginDiv.jsx-142430309{margin:auto;float:left;padding:30px 0px 0px 70px;}.callToLoginDiv.jsx-142430309>form.jsx-142430309{float:left;}.callToLoginDiv.jsx-142430309>form.jsx-142430309>input[type=email].jsx-142430309,input[type=password].jsx-142430309{float:left;width:300px;padding:10px;margin-bottom:10px;border:none;border-radius:15px;}.callToLoginDiv.jsx-142430309>form.jsx-142430309>input[type=submit].jsx-142430309{float:left;background:#9bbabf;padding:10px 30px 10px 30px;color:#272b2e;border-radius:15px;border:none;font-size:14px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2licmFnaW0vbWNsdWJVSS9jb21wb25lbnRzL2F1dGgvbG9naW5Gb3JtLmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQXFEd0IsQUFHaUMsQUFNRCxBQUlBLEFBU0EsV0FaZixBQUlnQixBQVNPLENBbkJSLFdBQ2UsQUFVYixPQVNlLE1BUlQsYUFWdkIsTUFXZ0IsR0FRRSxTQVBLLEtBUUEsY0FQdkIsS0FRZ0IsWUFDRyxlQUNuQiIsImZpbGUiOiIvaG9tZS9pYnJhZ2ltL21jbHViVUkvY29tcG9uZW50cy9hdXRoL2xvZ2luRm9ybS5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcbmltcG9ydCB7Um91dGVyfSBmcm9tICcuLi8uLi9yb3V0ZXMnXG5pbXBvcnQge2xvZ2lufSBmcm9tICcuLi8uLi9hcGkvYXV0aEFQSSdcbmltcG9ydCBUb2tlbiBmcm9tICcuLi8uLi9hcGkvdG9rZW4nXG5pbXBvcnQge2ludHJvfSBmcm9tICcuLi8uLi9zdHlsZXMvaGVhZGVyJ1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBMb2dpbkZvcm0gZXh0ZW5kcyBSZWFjdC5Db21wb25lbnQge1xuICAgIGNvbnN0cnVjdG9yKCkge1xuICAgICAgICBzdXBlcigpXG4gICAgICAgIHRoaXMudG9rZW4gPSBuZXcgVG9rZW4oKVxuICAgICAgICB0aGlzLmhhbmRsZUVtYWlsQ2hhbmdlID0gdGhpcy5oYW5kbGVFbWFpbENoYW5nZS5iaW5kKHRoaXMpXG4gICAgICAgIHRoaXMuaGFuZGxlUGFzc3dvcmRDaGFuZ2UgPSB0aGlzLmhhbmRsZVBhc3N3b3JkQ2hhbmdlLmJpbmQodGhpcylcbiAgICAgICAgdGhpcy5oYW5kbGVTdWJtaXQgPSB0aGlzLmhhbmRsZVN1Ym1pdC5iaW5kKHRoaXMpXG4gICAgICAgIHRoaXMuc3RhdGUgPSB7ZW1haWw6IFwiXCIsIHBhc3N3b3JkOiBcIlwifVxuICAgIH1cblxuXG4gICAgaGFuZGxlRW1haWxDaGFuZ2UoZSkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHtlbWFpbDogZS5jdXJyZW50VGFyZ2V0LnZhbHVlfSlcbiAgICB9XG5cbiAgICBoYW5kbGVQYXNzd29yZENoYW5nZShlKSB7XG4gICAgICAgIHRoaXMuc2V0U3RhdGUoe3Bhc3N3b3JkOiBlLmN1cnJlbnRUYXJnZXQudmFsdWV9KVxuICAgIH1cblxuICAgIGhhbmRsZVN1Ym1pdChlKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKVxuICAgICAgICBpZiAodGhpcy5zdGF0ZS5lbWFpbCA9PSBcIlwiIHx8IHRoaXMuc3RhdGUucGFzc3dvcmQgPT0gXCJcIikge1xuICAgICAgICAgICAgdGhpcy5zZXRTdGF0ZSh7XG4gICAgICAgICAgICAgICAgZW1haWw6IGUuY3VycmVudFRhcmdldC5lbGVtZW50cy5lbWFpbC52YWx1ZSxcbiAgICAgICAgICAgICAgICBwYXNzd29yZDogZS5jdXJyZW50VGFyZ2V0LmVsZW1lbnRzLnBhc3N3b3JkLnZhbHVlXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgbG9naW4oe2VtYWlsOiBlLmN1cnJlbnRUYXJnZXQuZWxlbWVudHMuZW1haWwudmFsdWUsXG4gICAgICAgICAgICAgICAgcGFzc3dvcmQ6IGUuY3VycmVudFRhcmdldC5lbGVtZW50cy5wYXNzd29yZC52YWx1ZX0sIHJlcyA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy50b2tlbi5zZXRUb2tlbihyZXMudG9rZW4pXG4gICAgICAgICAgICB9KVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgbG9naW4odGhpcy5zdGF0ZSwgcmVzID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLnRva2VuLnNldFRva2VuKHJlcy50b2tlbilcbiAgICAgICAgICAgICAgICBSb3V0ZXIucHVzaFJvdXRlKCdteS1hZHZlcnRzJylcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZW5kZXIoKSB7XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImNhbGxUb0xvZ2luRGl2XCI+XG4gICAgICAgICAgICAgICAgPGgxPlByaXNpanVuZ3RpPC9oMT5cbiAgICAgICAgICAgICAgICA8Zm9ybSBvblN1Ym1pdD17dGhpcy5oYW5kbGVTdWJtaXR9PlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgbmFtZT1cImVtYWlsXCIgdHlwZT1cImVtYWlsXCIgcGxhY2Vob2xkZXI9XCJFbC4gcGHFoXRhc1wiIG9uQ2hhbmdlPXt0aGlzLmhhbmRsZUVtYWlsQ2hhbmdlfSByZXF1aXJlZC8+PGJyLz5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0IG5hbWU9XCJwYXNzd29yZFwiIHR5cGU9XCJwYXNzd29yZFwiIHBsYWNlaG9sZGVyPVwiU2xhcHRhxb5vZGlzXCIgb25DaGFuZ2U9e3RoaXMuaGFuZGxlUGFzc3dvcmRDaGFuZ2V9IHJlcXVpcmVkLz48YnIvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgdHlwZT1cInN1Ym1pdFwiIHZhbHVlPVwiUHJpc2lqdW5ndGlcIi8+XG4gICAgICAgICAgICAgICAgPC9mb3JtPlxuICAgICAgICAgICAgPHN0eWxlIGpzeD57YFxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiB7XG4gICAgICAgICAgICAgICAgICAgIG1hcmdpbjogYXV0bztcbiAgICAgICAgICAgICAgICAgICAgZmxvYXQ6IGxlZnQ7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDMwcHggMHB4IDBweCA3MHB4O1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiA+IGZvcm0ge1xuICAgICAgICAgICAgICAgICAgICBmbG9hdDogbGVmdDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAuY2FsbFRvTG9naW5EaXYgPiBmb3JtID4gaW5wdXRbdHlwZT1lbWFpbF0sIGlucHV0W3R5cGU9cGFzc3dvcmRdIHtcbiAgICAgICAgICAgICAgICAgICAgZmxvYXQ6IGxlZnQ7XG4gICAgICAgICAgICAgICAgICAgIHdpZHRoOiAzMDBweDtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMTBweDtcbiAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiBub25lO1xuICAgICAgICAgICAgICAgICAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiA+IGZvcm0gPiBpbnB1dFt0eXBlPXN1Ym1pdF0ge1xuICAgICAgICAgICAgICAgICAgICBmbG9hdDogbGVmdDtcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogIzliYmFiZjtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMTBweCAzMHB4IDEwcHggMzBweDtcbiAgICAgICAgICAgICAgICAgICAgY29sb3I6ICMyNzJiMmU7XG4gICAgICAgICAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDE1cHg7XG4gICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgZm9udC1zaXplOiAxNHB4O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGB9PC9zdHlsZT5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICApXG4gICAgfVxufSJdfQ== */\n/*@ sourceURL=/home/ibragim/mclubUI/components/auth/loginForm.js */"));
    }
  }]);

  return LoginForm;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);



/***/ })

})
//# sourceMappingURL=login.js.d25c8de9cad18ef84488.hot-update.js.map