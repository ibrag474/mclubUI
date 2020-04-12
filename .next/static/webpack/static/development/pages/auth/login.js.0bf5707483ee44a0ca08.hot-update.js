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
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _header_head__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../header/head */ "./components/header/head.js");
/* harmony import */ var _header_menu__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../header/menu */ "./components/header/menu.js");






var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;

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
      return [__jsx(_header_head__WEBPACK_IMPORTED_MODULE_7__["default"], {
        key: 0,
        title: this.state.title
      }), __jsx(_header_menu__WEBPACK_IMPORTED_MODULE_8__["default"], {
        key: 1
      })];
    }
  }]);

  return HeaderMin;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);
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
      return __jsx("div", {
        className: "jsx-1252507297" + " " + "intro"
      }, __jsx("div", {
        className: "jsx-1252507297" + " " + "container"
      }, __jsx(_header_head__WEBPACK_IMPORTED_MODULE_7__["default"], {
        title: this.state.title
      }), __jsx(_header_menu__WEBPACK_IMPORTED_MODULE_8__["default"], null), __jsx("h1", {
        className: "jsx-1252507297"
      }, this.state.title)), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_5___default.a, {
        id: "1252507297"
      }, ".intro.jsx-1252507297{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;width:100%;min-height:220px;float:left;background-image:linear-gradient(to right,#9bbabf,#fceed5);margin-bottom:20px;}.intro.jsx-1252507297>div.container.jsx-1252507297>h1.jsx-1252507297{margin:0;width:100%;text-align:center;font-style:italic;font-weight:normal;color:#272b2e;}.container.jsx-1252507297{display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;max-width:1366px;width:90%;margin:auto;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2licmFnaW0vbWNsdWJVSS9jb21wb25lbnRzL2hlYWRlci9oZWFkZXIuanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBaUNnQyxBQUdzQyxBQVNKLEFBU0ksU0FSRixXQUNPLGtCQUNBLGtCQUNDLGtCQVpSLEFBa0JNLENBTEgsVUFaRyxJQWFyQixFQUtjLFVBQ0UsQ0FsQkQsV0FDa0QsQUFrQmpFLDJEQWpCdUIsbUJBQ3ZCIiwiZmlsZSI6Ii9ob21lL2licmFnaW0vbWNsdWJVSS9jb21wb25lbnRzL2hlYWRlci9oZWFkZXIuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXG5pbXBvcnQgSGVhZCBmcm9tICcuLi9oZWFkZXIvaGVhZCdcbmltcG9ydCBNZW51IGZyb20gJy4uL2hlYWRlci9tZW51J1xuXG5leHBvcnQgY2xhc3MgSGVhZGVyTWluIGV4dGVuZHMgUmVhY3QuQ29tcG9uZW50IHtcbiAgICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgICAgICBzdXBlcihwcm9wcylcbiAgICAgICAgdGhpcy5zdGF0ZSA9IHt0aXRsZTogdGhpcy5wcm9wcy50aXRsZX1cbiAgICB9XG5cbiAgICBjb21wb25lbnREaWRVcGRhdGUoKSB7XG4gICAgICAgIGlmKHRoaXMuc3RhdGUudGl0bGUgIT09IHRoaXMucHJvcHMudGl0bGUpIHtcbiAgICAgICAgICAgIHRoaXMuc2V0U3RhdGUoe3RpdGxlOiB0aGlzLnByb3BzLnRpdGxlfSlcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJlbmRlcigpIHtcbiAgICAgICAgcmV0dXJuIFtcbiAgICAgICAgICAgIDxIZWFkIGtleT17MH0gdGl0bGU9e3RoaXMuc3RhdGUudGl0bGV9Lz4sXG4gICAgICAgICAgICA8TWVudSBrZXk9ezF9Lz5cbiAgICAgICAgXVxuICAgIH1cbn1cblxuZXhwb3J0IGNsYXNzIEhlYWRlckZvclBhZ2VzIGV4dGVuZHMgSGVhZGVyTWluIHtcbiAgICByZW5kZXIoKSB7XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbnRyb1wiPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImNvbnRhaW5lclwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPEhlYWQgdGl0bGU9e3RoaXMuc3RhdGUudGl0bGV9Lz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxNZW51Lz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxoMT57dGhpcy5zdGF0ZS50aXRsZX08L2gxPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPHN0eWxlIGpzeD57YFxuICAgICAgICAgICAgICAgICAgICAuaW50cm8ge1xuICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICAgICAgICAgICAgICAgICAgbWluLWhlaWdodDogMjIwcHg7XG4gICAgICAgICAgICAgICAgICAgICAgICBmbG9hdDogbGVmdDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudCh0byByaWdodCwgIzliYmFiZiwgI2ZjZWVkNSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmludHJvID4gZGl2LmNvbnRhaW5lciA+IGgxIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC1zdHlsZTogaXRhbGljO1xuICAgICAgICAgICAgICAgICAgICAgICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiAjMjcyYjJlO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgLmNvbnRhaW5lciB7XG4gICAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgICAgICAgICAgICAgbWF4LXdpZHRoOiAxMzY2cHg7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogOTAlO1xuICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luOiBhdXRvO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGB9PC9zdHlsZT5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKVxuICAgIH1cbn0iXX0= */\n/*@ sourceURL=/home/ibragim/mclubUI/components/header/header.js */"));
    }
  }]);

  return HeaderForPages;
}(HeaderMin);

/***/ })

})
//# sourceMappingURL=login.js.0bf5707483ee44a0ca08.hot-update.js.map