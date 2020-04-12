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
        className: "jsx-1595937447" + " " + "callToLoginDiv"
      }, __jsx("form", {
        onSubmit: this.handleSubmit,
        className: "jsx-1595937447"
      }, __jsx("input", {
        name: "email",
        type: "email",
        placeholder: "El. pa\u0161tas",
        onChange: this.handleEmailChange,
        required: true,
        className: "jsx-1595937447"
      }), __jsx("br", {
        className: "jsx-1595937447"
      }), __jsx("input", {
        name: "password",
        type: "password",
        placeholder: "Slapta\u017Eodis",
        onChange: this.handlePasswordChange,
        required: true,
        className: "jsx-1595937447"
      }), __jsx("br", {
        className: "jsx-1595937447"
      }), __jsx("input", {
        type: "submit",
        value: "Prisijungti",
        className: "jsx-1595937447"
      })), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: "1595937447"
      }, ".callToLoginDiv.jsx-1595937447{margin:auto;width:300px;padding:30px 0px 0px 70px;}.callToLoginDiv.jsx-1595937447>form.jsx-1595937447{float:left;}.callToLoginDiv.jsx-1595937447>form.jsx-1595937447>input[type=email].jsx-1595937447,input[type=password].jsx-1595937447{float:left;width:300px;padding:10px;margin-bottom:10px;border:none;border-radius:15px;background:#9bbabf;}.callToLoginDiv.jsx-1595937447>form.jsx-1595937447>input[type=submit].jsx-1595937447{float:left;background:#9bbabf;padding:10px 30px 10px 30px;color:#272b2e;border-radius:15px;border:none;font-size:14px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2licmFnaW0vbWNsdWJVSS9jb21wb25lbnRzL2F1dGgvbG9naW5Gb3JtLmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQW9Ed0IsQUFHaUMsQUFNRCxBQUlBLEFBVUEsV0FiZixBQUlnQixBQVVPLENBcEJQLFdBV0MsQ0FWYSxNQW9CRSxNQVRULGNBVnZCLEtBV2dCLEdBU0UsU0FSSyxLQVNBLGNBUkEsS0FTUCxZQUNHLEVBVG5CLGFBVUEiLCJmaWxlIjoiL2hvbWUvaWJyYWdpbS9tY2x1YlVJL2NvbXBvbmVudHMvYXV0aC9sb2dpbkZvcm0uanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5pbXBvcnQge1JvdXRlcn0gZnJvbSAnLi4vLi4vcm91dGVzJ1xuaW1wb3J0IHtsb2dpbn0gZnJvbSAnLi4vLi4vYXBpL2F1dGhBUEknXG5pbXBvcnQgVG9rZW4gZnJvbSAnLi4vLi4vYXBpL3Rva2VuJ1xuaW1wb3J0IHtpbnRyb30gZnJvbSAnLi4vLi4vc3R5bGVzL2hlYWRlcidcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTG9naW5Gb3JtIGV4dGVuZHMgUmVhY3QuQ29tcG9uZW50IHtcbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgc3VwZXIoKVxuICAgICAgICB0aGlzLnRva2VuID0gbmV3IFRva2VuKClcbiAgICAgICAgdGhpcy5oYW5kbGVFbWFpbENoYW5nZSA9IHRoaXMuaGFuZGxlRW1haWxDaGFuZ2UuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLmhhbmRsZVBhc3N3b3JkQ2hhbmdlID0gdGhpcy5oYW5kbGVQYXNzd29yZENoYW5nZS5iaW5kKHRoaXMpXG4gICAgICAgIHRoaXMuaGFuZGxlU3VibWl0ID0gdGhpcy5oYW5kbGVTdWJtaXQuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLnN0YXRlID0ge2VtYWlsOiBcIlwiLCBwYXNzd29yZDogXCJcIn1cbiAgICB9XG5cblxuICAgIGhhbmRsZUVtYWlsQ2hhbmdlKGUpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7ZW1haWw6IGUuY3VycmVudFRhcmdldC52YWx1ZX0pXG4gICAgfVxuXG4gICAgaGFuZGxlUGFzc3dvcmRDaGFuZ2UoZSkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHtwYXNzd29yZDogZS5jdXJyZW50VGFyZ2V0LnZhbHVlfSlcbiAgICB9XG5cbiAgICBoYW5kbGVTdWJtaXQoZSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KClcbiAgICAgICAgaWYgKHRoaXMuc3RhdGUuZW1haWwgPT0gXCJcIiB8fCB0aGlzLnN0YXRlLnBhc3N3b3JkID09IFwiXCIpIHtcbiAgICAgICAgICAgIHRoaXMuc2V0U3RhdGUoe1xuICAgICAgICAgICAgICAgIGVtYWlsOiBlLmN1cnJlbnRUYXJnZXQuZWxlbWVudHMuZW1haWwudmFsdWUsXG4gICAgICAgICAgICAgICAgcGFzc3dvcmQ6IGUuY3VycmVudFRhcmdldC5lbGVtZW50cy5wYXNzd29yZC52YWx1ZVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIGxvZ2luKHtlbWFpbDogZS5jdXJyZW50VGFyZ2V0LmVsZW1lbnRzLmVtYWlsLnZhbHVlLFxuICAgICAgICAgICAgICAgIHBhc3N3b3JkOiBlLmN1cnJlbnRUYXJnZXQuZWxlbWVudHMucGFzc3dvcmQudmFsdWV9LCByZXMgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMudG9rZW4uc2V0VG9rZW4ocmVzLnRva2VuKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGxvZ2luKHRoaXMuc3RhdGUsIHJlcyA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy50b2tlbi5zZXRUb2tlbihyZXMudG9rZW4pXG4gICAgICAgICAgICAgICAgUm91dGVyLnB1c2hSb3V0ZSgnbXktYWR2ZXJ0cycpXG4gICAgICAgICAgICB9KVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmVuZGVyKCkge1xuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjYWxsVG9Mb2dpbkRpdlwiPlxuICAgICAgICAgICAgICAgIDxmb3JtIG9uU3VibWl0PXt0aGlzLmhhbmRsZVN1Ym1pdH0+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dCBuYW1lPVwiZW1haWxcIiB0eXBlPVwiZW1haWxcIiBwbGFjZWhvbGRlcj1cIkVsLiBwYcWhdGFzXCIgb25DaGFuZ2U9e3RoaXMuaGFuZGxlRW1haWxDaGFuZ2V9IHJlcXVpcmVkLz48YnIvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgbmFtZT1cInBhc3N3b3JkXCIgdHlwZT1cInBhc3N3b3JkXCIgcGxhY2Vob2xkZXI9XCJTbGFwdGHFvm9kaXNcIiBvbkNoYW5nZT17dGhpcy5oYW5kbGVQYXNzd29yZENoYW5nZX0gcmVxdWlyZWQvPjxici8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwic3VibWl0XCIgdmFsdWU9XCJQcmlzaWp1bmd0aVwiLz5cbiAgICAgICAgICAgICAgICA8L2Zvcm0+XG4gICAgICAgICAgICA8c3R5bGUganN4PntgXG4gICAgICAgICAgICAgICAgLmNhbGxUb0xvZ2luRGl2IHtcbiAgICAgICAgICAgICAgICAgICAgbWFyZ2luOiBhdXRvO1xuICAgICAgICAgICAgICAgICAgICB3aWR0aDogMzAwcHg7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDMwcHggMHB4IDBweCA3MHB4O1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiA+IGZvcm0ge1xuICAgICAgICAgICAgICAgICAgICBmbG9hdDogbGVmdDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAuY2FsbFRvTG9naW5EaXYgPiBmb3JtID4gaW5wdXRbdHlwZT1lbWFpbF0sIGlucHV0W3R5cGU9cGFzc3dvcmRdIHtcbiAgICAgICAgICAgICAgICAgICAgZmxvYXQ6IGxlZnQ7XG4gICAgICAgICAgICAgICAgICAgIHdpZHRoOiAzMDBweDtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMTBweDtcbiAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiBub25lO1xuICAgICAgICAgICAgICAgICAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiAjOWJiYWJmO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIC5jYWxsVG9Mb2dpbkRpdiA+IGZvcm0gPiBpbnB1dFt0eXBlPXN1Ym1pdF0ge1xuICAgICAgICAgICAgICAgICAgICBmbG9hdDogbGVmdDtcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogIzliYmFiZjtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogMTBweCAzMHB4IDEwcHggMzBweDtcbiAgICAgICAgICAgICAgICAgICAgY29sb3I6ICMyNzJiMmU7XG4gICAgICAgICAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDE1cHg7XG4gICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgZm9udC1zaXplOiAxNHB4O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGB9PC9zdHlsZT5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICApXG4gICAgfVxufSJdfQ== */\n/*@ sourceURL=/home/ibragim/mclubUI/components/auth/loginForm.js */"));
    }
  }]);

  return LoginForm;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);



/***/ })

})
//# sourceMappingURL=login.js.a4414eb25770f03f964f.hot-update.js.map