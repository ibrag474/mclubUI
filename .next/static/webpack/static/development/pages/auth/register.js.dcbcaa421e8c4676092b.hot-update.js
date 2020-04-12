webpackHotUpdate("static/development/pages/auth/register.js",{

/***/ "./components/auth/passwordInput.js":
/*!******************************************!*\
  !*** ./components/auth/passwordInput.js ***!
  \******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return PasswordInput; });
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







var __jsx = react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement;

function _createSuper(Derived) { return function () { var Super = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return Object(_babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }



function checkPswd(pswd, repswd) {
  var data = {};

  if (pswd.length < 8) {
    data.text = 'Slaptažodis per trumpas, ' + (8 - pswd.length) + ' liko simbolių.';
    data.color = 'red';
  } else if (repswd.length == 0) {
    data.text = 'Tinkamas slaptažodis.';
    data.color = 'green';
  } else {
    if (repswd === pswd) {
      data.text = 'Slaptažodžiai sutampa.';
      data.color = 'green';
    } else {
      data.text = 'Slaptažodžiai nesutampa!';
      data.color = 'red';
    }
  }

  return data;
}

var PasswordInput = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__["default"])(PasswordInput, _React$Component);

  var _super = _createSuper(PasswordInput);

  function PasswordInput(props) {
    var _this;

    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, PasswordInput);

    _this = _super.call(this, props);
    _this.handlePswdChange = _this.handlePswdChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.handleRePswdChange = _this.handleRePswdChange.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    return _this;
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(PasswordInput, [{
    key: "handlePswdChange",
    value: function handlePswdChange(event) {
      this.props.onPswdChange(event.currentTarget.value);
    }
  }, {
    key: "handleRePswdChange",
    value: function handleRePswdChange(event) {
      this.props.onRePswdChange(event.currentTarget.value);
    }
  }, {
    key: "render",
    value: function render() {
      var pswd = this.props.pswd;
      var repswd = this.props.repswd;
      var pswdData = checkPswd(pswd, repswd);
      var inputStyle = {
        margin: '0px 0px'
      };
      return __jsx("div", {
        className: "jsx-1851355535"
      }, __jsx("input", {
        style: inputStyle,
        id: "pswd",
        name: "password",
        type: "password",
        placeholder: "Password",
        onChange: this.handlePswdChange,
        defaultValue: pswd,
        required: true,
        className: "jsx-1851355535"
      }), __jsx("p", {
        style: {
          color: pswdData.color
        },
        className: "jsx-1851355535" + " " + "pswdInfo"
      }, pswdData.text), __jsx("input", {
        type: "password",
        placeholder: "\u012Eveskite slapta\u017Eod\u012F dar kart\u0105",
        onChange: this.handleRePswdChange,
        defaultValue: repswd,
        required: true,
        className: "jsx-1851355535"
      }), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: "1851355535"
      }, ".pswdInfo.jsx-1851355535{font-size:10px;}input.jsx-1851355535{float:left;width:280px;padding:10px;margin-bottom:10px;border:none;border-radius:15px;background:#e0eaeb;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2licmFnaW0vbWNsdWJVSS9jb21wb25lbnRzL2F1dGgvcGFzc3dvcmRJbnB1dC5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUErQ2dCLEFBR3NCLEFBSUosV0FDQyxJQUpiLFFBS2MsYUFDTSxtQkFDUCxZQUNPLG1CQUNBLG1CQUNwQiIsImZpbGUiOiIvaG9tZS9pYnJhZ2ltL21jbHViVUkvY29tcG9uZW50cy9hdXRoL3Bhc3N3b3JkSW5wdXQuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5cbmZ1bmN0aW9uIGNoZWNrUHN3ZChwc3dkLCByZXBzd2QpIHtcblx0bGV0IGRhdGEgPSB7fTtcblx0aWYgKHBzd2QubGVuZ3RoIDwgOCkge1xuXHRcdGRhdGEudGV4dCA9ICdTbGFwdGHFvm9kaXMgcGVyIHRydW1wYXMsICcgKyAoOCAtIHBzd2QubGVuZ3RoKSArICcgbGlrbyBzaW1ib2xpxbMuJztcblx0XHRkYXRhLmNvbG9yID0gJ3JlZCc7XG5cdH0gZWxzZSBpZiAocmVwc3dkLmxlbmd0aCA9PSAwKXtcblx0XHRkYXRhLnRleHQgPSAnVGlua2FtYXMgc2xhcHRhxb5vZGlzLic7XG5cdFx0ZGF0YS5jb2xvciA9ICdncmVlbic7XG5cdH0gZWxzZSB7XG5cdFx0aWYgKHJlcHN3ZCA9PT0gcHN3ZCkge1xuXHRcdFx0ZGF0YS50ZXh0ID0gJ1NsYXB0YcW+b2TFvmlhaSBzdXRhbXBhLic7XG5cdFx0XHRkYXRhLmNvbG9yID0gJ2dyZWVuJztcblx0XHR9IGVsc2Uge1xuXHRcdFx0ZGF0YS50ZXh0ID0gJ1NsYXB0YcW+b2TFvmlhaSBuZXN1dGFtcGEhJztcblx0XHRcdGRhdGEuY29sb3IgPSAncmVkJztcblx0XHR9XG5cdH1cblx0cmV0dXJuIGRhdGE7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBhc3N3b3JkSW5wdXQgZXh0ZW5kcyBSZWFjdC5Db21wb25lbnQge1xuXHRjb25zdHJ1Y3Rvcihwcm9wcykge1xuXHRcdHN1cGVyKHByb3BzKTtcblx0XHR0aGlzLmhhbmRsZVBzd2RDaGFuZ2UgPSB0aGlzLmhhbmRsZVBzd2RDaGFuZ2UuYmluZCh0aGlzKTtcblx0XHR0aGlzLmhhbmRsZVJlUHN3ZENoYW5nZSA9IHRoaXMuaGFuZGxlUmVQc3dkQ2hhbmdlLmJpbmQodGhpcyk7XG5cdH1cblx0XG5cdGhhbmRsZVBzd2RDaGFuZ2UoZXZlbnQpIHtcblx0XHR0aGlzLnByb3BzLm9uUHN3ZENoYW5nZShldmVudC5jdXJyZW50VGFyZ2V0LnZhbHVlKTtcblx0fVxuXHRcblx0aGFuZGxlUmVQc3dkQ2hhbmdlKGV2ZW50KSB7XG5cdFx0dGhpcy5wcm9wcy5vblJlUHN3ZENoYW5nZShldmVudC5jdXJyZW50VGFyZ2V0LnZhbHVlKTtcblx0fVxuXHRcblx0cmVuZGVyKCkge1xuXHRcdGNvbnN0IHBzd2QgPSB0aGlzLnByb3BzLnBzd2Q7XG5cdFx0Y29uc3QgcmVwc3dkID0gdGhpcy5wcm9wcy5yZXBzd2Q7XG5cdFx0Y29uc3QgcHN3ZERhdGEgPSBjaGVja1Bzd2QocHN3ZCwgcmVwc3dkKTtcblx0XHRjb25zdCBpbnB1dFN0eWxlID0ge21hcmdpbjogJzBweCAwcHgnfTtcblx0XHRyZXR1cm4gKFxuICAgICAgICAgICAgPGRpdj5cblx0XHRcdCAgICA8aW5wdXQgc3R5bGU9IHtpbnB1dFN0eWxlfSBpZD1cInBzd2RcIiBuYW1lPVwicGFzc3dvcmRcIiB0eXBlPVwicGFzc3dvcmRcIiBwbGFjZWhvbGRlcj1cIlBhc3N3b3JkXCIgb25DaGFuZ2U9e3RoaXMuaGFuZGxlUHN3ZENoYW5nZX0gZGVmYXVsdFZhbHVlPXtwc3dkfSByZXF1aXJlZCAvPlxuXHRcdFx0ICAgIDxwIGNsYXNzTmFtZT1cInBzd2RJbmZvXCIgc3R5bGU9e3tjb2xvcjogcHN3ZERhdGEuY29sb3J9fT57cHN3ZERhdGEudGV4dH08L3A+XG4gICAgICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJwYXNzd29yZFwiIHBsYWNlaG9sZGVyPVwixK52ZXNraXRlIHNsYXB0YcW+b2TEryBkYXIga2FydMSFXCIgb25DaGFuZ2U9e3RoaXMuaGFuZGxlUmVQc3dkQ2hhbmdlfSBkZWZhdWx0VmFsdWU9e3JlcHN3ZH0gcmVxdWlyZWQgLz5cblx0XHRcdFx0PHN0eWxlIGpzeD57YFxuXHRcdFx0XHRcdC5wc3dkSW5mbyB7XG5cdFx0XHRcdFx0XHRmb250LXNpemU6IDEwcHg7XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0aW5wdXQge1xuXHRcdFx0XHRcdFx0ZmxvYXQ6IGxlZnQ7XG5cdFx0XHRcdFx0XHR3aWR0aDogMjgwcHg7XG5cdFx0XHRcdFx0XHRwYWRkaW5nOiAxMHB4O1xuXHRcdFx0XHRcdFx0bWFyZ2luLWJvdHRvbTogMTBweDtcblx0XHRcdFx0XHRcdGJvcmRlcjogbm9uZTtcblx0XHRcdFx0XHRcdGJvcmRlci1yYWRpdXM6IDE1cHg7XG5cdFx0XHRcdFx0XHRiYWNrZ3JvdW5kOiAjZTBlYWViO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0YH08L3N0eWxlPlxuXHRcdFx0PC9kaXY+XG4gICAgICAgIClcbiAgICB9XG59Il19 */\n/*@ sourceURL=/home/ibragim/mclubUI/components/auth/passwordInput.js */"));
    }
  }]);

  return PasswordInput;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);



/***/ })

})
//# sourceMappingURL=register.js.dcbcaa421e8c4676092b.hot-update.js.map