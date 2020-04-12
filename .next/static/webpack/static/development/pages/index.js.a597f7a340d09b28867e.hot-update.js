webpackHotUpdate("static/development/pages/index.js",{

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
        className: "jsx-3113039553" + " " + "intro"
      }, __jsx("div", {
        className: "jsx-3113039553" + " " + "container"
      }, __jsx(_header_head__WEBPACK_IMPORTED_MODULE_7__["default"], {
        title: this.state.title
      }), __jsx(_header_menu__WEBPACK_IMPORTED_MODULE_8__["default"], null), __jsx("h1", {
        className: "jsx-3113039553"
      }, this.state.title)), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_5___default.a, {
        id: "3113039553"
      }, "body.jsx-3113039553{margin:0;}.intro.jsx-3113039553{width:100%;float:left;background-image:linear-gradient(to right,#9bbabf,#fceed5);padding-bottom:80px;margin-bottom:20px;}.intro.jsx-3113039553>div.container.jsx-3113039553>h1.jsx-3113039553{margin:0;width:100%;text-align:center;font-style:italic;font-weight:normal;color:#272b2e;}.container.jsx-3113039553{max-width:1366px;width:90%;margin:auto;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2licmFnaW0vbWNsdWJVSS9jb21wb25lbnRzL2hlYWRlci9oZWFkZXIuanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBaUNnQyxBQUlvQixBQUVnQixBQVFGLEFBU1EsU0FuQnJCLEFBV2UsRUFSQSxNQWlCRCxHQVJRLEVBUjJDLEtBaUJqRCxXQVJNLENBU3RCLGlCQVJ1QixtQkFDTCxNQVZNLFFBV3hCLFlBVnVCLG1CQUN2QiIsImZpbGUiOiIvaG9tZS9pYnJhZ2ltL21jbHViVUkvY29tcG9uZW50cy9oZWFkZXIvaGVhZGVyLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0IGZyb20gJ3JlYWN0J1xuaW1wb3J0IEhlYWQgZnJvbSAnLi4vaGVhZGVyL2hlYWQnXG5pbXBvcnQgTWVudSBmcm9tICcuLi9oZWFkZXIvbWVudSdcblxuZXhwb3J0IGNsYXNzIEhlYWRlck1pbiBleHRlbmRzIFJlYWN0LkNvbXBvbmVudCB7XG4gICAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICAgICAgc3VwZXIocHJvcHMpXG4gICAgICAgIHRoaXMuc3RhdGUgPSB7dGl0bGU6IHRoaXMucHJvcHMudGl0bGV9XG4gICAgfVxuXG4gICAgY29tcG9uZW50RGlkVXBkYXRlKCkge1xuICAgICAgICBpZih0aGlzLnN0YXRlLnRpdGxlICE9PSB0aGlzLnByb3BzLnRpdGxlKSB7XG4gICAgICAgICAgICB0aGlzLnNldFN0YXRlKHt0aXRsZTogdGhpcy5wcm9wcy50aXRsZX0pXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZW5kZXIoKSB7XG4gICAgICAgIHJldHVybiBbXG4gICAgICAgICAgICA8SGVhZCBrZXk9ezB9IHRpdGxlPXt0aGlzLnN0YXRlLnRpdGxlfS8+LFxuICAgICAgICAgICAgPE1lbnUga2V5PXsxfS8+XG4gICAgICAgIF1cbiAgICB9XG59XG5cbmV4cG9ydCBjbGFzcyBIZWFkZXJGb3JQYWdlcyBleHRlbmRzIEhlYWRlck1pbiB7XG4gICAgcmVuZGVyKCkge1xuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW50cm9cIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjb250YWluZXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxIZWFkIHRpdGxlPXt0aGlzLnN0YXRlLnRpdGxlfS8+XG4gICAgICAgICAgICAgICAgICAgICAgICA8TWVudS8+XG4gICAgICAgICAgICAgICAgICAgICAgICA8aDE+e3RoaXMuc3RhdGUudGl0bGV9PC9oMT5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxzdHlsZSBqc3g+e2BcbiAgICAgICAgICAgICAgICAgICAgYm9keXtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1hcmdpbjogMFxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIC5pbnRybyB7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGZsb2F0OiBsZWZ0O1xuICAgICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCAjOWJiYWJmLCAjZmNlZWQ1KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhZGRpbmctYm90dG9tOiA4MHB4O1xuICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5pbnRybyA+IGRpdi5jb250YWluZXIgPiBoMSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogIzI3MmIyZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIC5jb250YWluZXIge1xuICAgICAgICAgICAgICAgICAgICAgICAgbWF4LXdpZHRoOiAxMzY2cHg7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogOTAlO1xuICAgICAgICAgICAgICAgICAgICAgICAgbWFyZ2luOiBhdXRvO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGB9PC9zdHlsZT5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKVxuICAgIH1cbn0iXX0= */\n/*@ sourceURL=/home/ibragim/mclubUI/components/header/header.js */"));
    }
  }]);

  return HeaderForPages;
}(HeaderMin);

/***/ })

})
//# sourceMappingURL=index.js.a597f7a340d09b28867e.hot-update.js.map