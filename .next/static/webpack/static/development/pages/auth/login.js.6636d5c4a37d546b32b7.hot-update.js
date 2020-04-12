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
        className: "jsx-2308879360" + " " + "callToLoginDiv"
      }, __jsx("h1", {
        className: "jsx-2308879360"
      }, "Prisijungti"), __jsx("form", {
        onSubmit: this.handleSubmit,
        className: "jsx-2308879360"
      }, __jsx("input", {
        name: "email",
        type: "email",
        placeholder: "El. pa\u0161tas",
        onChange: this.handleEmailChange,
        required: true,
        className: "jsx-2308879360"
      }), __jsx("br", {
        className: "jsx-2308879360"
      }), __jsx("input", {
        name: "password",
        type: "password",
        placeholder: "Slapta\u017Eodis",
        onChange: this.handlePasswordChange,
        required: true,
        className: "jsx-2308879360"
      }), __jsx("br", {
        className: "jsx-2308879360"
      }), __jsx("input", {
        type: "submit",
        value: "Prisijungti",
        className: "jsx-2308879360"
      })), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: "2308879360"
      }, ".callToLoginDiv.jsx-2308879360{margin:auto;padding:30px 0px 0px 70px;}.callToLoginDiv.jsx-2308879360>form.jsx-2308879360{float:left;}.callToLoginDiv.jsx-2308879360>form.jsx-2308879360>input[type=email].jsx-2308879360,input[type=password].jsx-2308879360{float:left;width:300px;padding:10px;margin-bottom:10px;border:none;border-radius:15px;}.callToLoginDiv.jsx-2308879360>form.jsx-2308879360>input[type=submit].jsx-2308879360{float:left;background:#9bbabf;padding:10px 30px 10px 30px;color:#272b2e;border-radius:15px;border:none;font-size:14px;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2licmFnaW0vbWNsdWJVSS9jb21wb25lbnRzL2F1dGgvbG9naW5Gb3JtLmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQXFEd0IsQUFHaUMsQUFLRCxBQUlBLEFBU0EsV0FaZixBQUlnQixBQVNPLENBbEJPLFdBVWIsT0FTZSxNQVJULEVBVnZCLGlCQVdnQixHQVFFLFNBUEssS0FRQSxjQVB2QixLQVFnQixZQUNHLGVBQ25CIiwiZmlsZSI6Ii9ob21lL2licmFnaW0vbWNsdWJVSS9jb21wb25lbnRzL2F1dGgvbG9naW5Gb3JtLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuaW1wb3J0IHtSb3V0ZXJ9IGZyb20gJy4uLy4uL3JvdXRlcydcbmltcG9ydCB7bG9naW59IGZyb20gJy4uLy4uL2FwaS9hdXRoQVBJJ1xuaW1wb3J0IFRva2VuIGZyb20gJy4uLy4uL2FwaS90b2tlbidcbmltcG9ydCB7aW50cm99IGZyb20gJy4uLy4uL3N0eWxlcy9oZWFkZXInXG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExvZ2luRm9ybSBleHRlbmRzIFJlYWN0LkNvbXBvbmVudCB7XG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKClcbiAgICAgICAgdGhpcy50b2tlbiA9IG5ldyBUb2tlbigpXG4gICAgICAgIHRoaXMuaGFuZGxlRW1haWxDaGFuZ2UgPSB0aGlzLmhhbmRsZUVtYWlsQ2hhbmdlLmJpbmQodGhpcylcbiAgICAgICAgdGhpcy5oYW5kbGVQYXNzd29yZENoYW5nZSA9IHRoaXMuaGFuZGxlUGFzc3dvcmRDaGFuZ2UuYmluZCh0aGlzKVxuICAgICAgICB0aGlzLmhhbmRsZVN1Ym1pdCA9IHRoaXMuaGFuZGxlU3VibWl0LmJpbmQodGhpcylcbiAgICAgICAgdGhpcy5zdGF0ZSA9IHtlbWFpbDogXCJcIiwgcGFzc3dvcmQ6IFwiXCJ9XG4gICAgfVxuXG5cbiAgICBoYW5kbGVFbWFpbENoYW5nZShlKSB7XG4gICAgICAgIHRoaXMuc2V0U3RhdGUoe2VtYWlsOiBlLmN1cnJlbnRUYXJnZXQudmFsdWV9KVxuICAgIH1cblxuICAgIGhhbmRsZVBhc3N3b3JkQ2hhbmdlKGUpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7cGFzc3dvcmQ6IGUuY3VycmVudFRhcmdldC52YWx1ZX0pXG4gICAgfVxuXG4gICAgaGFuZGxlU3VibWl0KGUpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICAgIGlmICh0aGlzLnN0YXRlLmVtYWlsID09IFwiXCIgfHwgdGhpcy5zdGF0ZS5wYXNzd29yZCA9PSBcIlwiKSB7XG4gICAgICAgICAgICB0aGlzLnNldFN0YXRlKHtcbiAgICAgICAgICAgICAgICBlbWFpbDogZS5jdXJyZW50VGFyZ2V0LmVsZW1lbnRzLmVtYWlsLnZhbHVlLFxuICAgICAgICAgICAgICAgIHBhc3N3b3JkOiBlLmN1cnJlbnRUYXJnZXQuZWxlbWVudHMucGFzc3dvcmQudmFsdWVcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICBsb2dpbih7ZW1haWw6IGUuY3VycmVudFRhcmdldC5lbGVtZW50cy5lbWFpbC52YWx1ZSxcbiAgICAgICAgICAgICAgICBwYXNzd29yZDogZS5jdXJyZW50VGFyZ2V0LmVsZW1lbnRzLnBhc3N3b3JkLnZhbHVlfSwgcmVzID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLnRva2VuLnNldFRva2VuKHJlcy50b2tlbilcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBsb2dpbih0aGlzLnN0YXRlLCByZXMgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMudG9rZW4uc2V0VG9rZW4ocmVzLnRva2VuKVxuICAgICAgICAgICAgICAgIFJvdXRlci5wdXNoUm91dGUoJ215LWFkdmVydHMnKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJlbmRlcigpIHtcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY2FsbFRvTG9naW5EaXZcIj5cbiAgICAgICAgICAgICAgICA8aDE+UHJpc2lqdW5ndGk8L2gxPlxuICAgICAgICAgICAgICAgIDxmb3JtIG9uU3VibWl0PXt0aGlzLmhhbmRsZVN1Ym1pdH0+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dCBuYW1lPVwiZW1haWxcIiB0eXBlPVwiZW1haWxcIiBwbGFjZWhvbGRlcj1cIkVsLiBwYcWhdGFzXCIgb25DaGFuZ2U9e3RoaXMuaGFuZGxlRW1haWxDaGFuZ2V9IHJlcXVpcmVkLz48YnIvPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgbmFtZT1cInBhc3N3b3JkXCIgdHlwZT1cInBhc3N3b3JkXCIgcGxhY2Vob2xkZXI9XCJTbGFwdGHFvm9kaXNcIiBvbkNoYW5nZT17dGhpcy5oYW5kbGVQYXNzd29yZENoYW5nZX0gcmVxdWlyZWQvPjxici8+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwic3VibWl0XCIgdmFsdWU9XCJQcmlzaWp1bmd0aVwiLz5cbiAgICAgICAgICAgICAgICA8L2Zvcm0+XG4gICAgICAgICAgICA8c3R5bGUganN4PntgXG4gICAgICAgICAgICAgICAgLmNhbGxUb0xvZ2luRGl2IHtcbiAgICAgICAgICAgICAgICAgICAgbWFyZ2luOiBhdXRvO1xuICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAzMHB4IDBweCAwcHggNzBweDtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAuY2FsbFRvTG9naW5EaXYgPiBmb3JtIHtcbiAgICAgICAgICAgICAgICAgICAgZmxvYXQ6IGxlZnQ7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgLmNhbGxUb0xvZ2luRGl2ID4gZm9ybSA+IGlucHV0W3R5cGU9ZW1haWxdLCBpbnB1dFt0eXBlPXBhc3N3b3JkXSB7XG4gICAgICAgICAgICAgICAgICAgIGZsb2F0OiBsZWZ0O1xuICAgICAgICAgICAgICAgICAgICB3aWR0aDogMzAwcHg7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDEwcHg7XG4gICAgICAgICAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gICAgICAgICAgICAgICAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyLXJhZGl1czogMTVweDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAuY2FsbFRvTG9naW5EaXYgPiBmb3JtID4gaW5wdXRbdHlwZT1zdWJtaXRdIHtcbiAgICAgICAgICAgICAgICAgICAgZmxvYXQ6IGxlZnQ7XG4gICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQ6ICM5YmJhYmY7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IDEwcHggMzBweCAxMHB4IDMwcHg7XG4gICAgICAgICAgICAgICAgICAgIGNvbG9yOiAjMjcyYjJlO1xuICAgICAgICAgICAgICAgICAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgICAgICAgICAgICAgICAgICBib3JkZXI6IG5vbmU7XG4gICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBgfTwvc3R5bGU+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKVxuICAgIH1cbn0iXX0= */\n/*@ sourceURL=/home/ibragim/mclubUI/components/auth/loginForm.js */"));
    }
  }]);

  return LoginForm;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);



/***/ })

})
//# sourceMappingURL=login.js.6636d5c4a37d546b32b7.hot-update.js.map