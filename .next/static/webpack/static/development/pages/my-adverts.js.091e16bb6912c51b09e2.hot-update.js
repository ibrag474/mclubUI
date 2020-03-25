webpackHotUpdate("static/development/pages/my-adverts.js",{

/***/ "./pages/my-adverts/index.js":
/*!***********************************!*\
  !*** ./pages/my-adverts/index.js ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _components_adverts_advertSearch__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../components/adverts/advertSearch */ "./components/adverts/advertSearch.js");
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! next/link */ "./node_modules/next/link.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");






var _jsxFileName = "/home/ibragim/mclubUI/pages/my-adverts/index.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;






var MyAdvertsList = /*#__PURE__*/function (_AdvertsList) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(MyAdvertsList, _AdvertsList);

  function MyAdvertsList(props) {
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, MyAdvertsList);

    return Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(MyAdvertsList).call(this, props));
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(MyAdvertsList, [{
    key: "render",
    value: function render() {
      var _this = this;

      return this.state.adverts.map(function (advert) {
        return __jsx("div", {
          key: advert.advertid,
          __source: {
            fileName: _jsxFileName,
            lineNumber: 14
          },
          __self: this
        }, __jsx("h3", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 15
          },
          __self: this
        }, advert.title), __jsx("p", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 16
          },
          __self: this
        }, advert.description), __jsx("p", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 17
          },
          __self: this
        }, advert.priceincents / 100), __jsx("p", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 18
          },
          __self: this
        }, advert.category), __jsx(next_link__WEBPACK_IMPORTED_MODULE_9___default.a, {
          href: "/my-adverts/edit?id=".concat(advert.advertid),
          __source: {
            fileName: _jsxFileName,
            lineNumber: 19
          },
          __self: this
        }, __jsx("a", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 20
          },
          __self: this
        }, "Redaguoti")), __jsx("a", {
          href: "#delete",
          style: {
            marginLeft: '10px'
          },
          onClick: function onClick(e) {
            _this.props.onAdvertDelete(e, advert.advertid);
          },
          __source: {
            fileName: _jsxFileName,
            lineNumber: 22
          },
          __self: this
        }, "I\u0161trinti"));
      });
    }
  }]);

  return MyAdvertsList;
}(_components_adverts_advertSearch__WEBPACK_IMPORTED_MODULE_7__["AdvertsList"]);

var MyAdverts = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(MyAdverts, _React$Component);

  function MyAdverts() {
    var _this2;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, MyAdverts);

    _this2 = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(MyAdverts).call(this));
    _this2.handleDelete = _this2.handleDelete.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__["default"])(_this2));
    _this2.state = {
      adverts: []
    };
    return _this2;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(MyAdverts, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this3 = this;

      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__["getMyAdverts"])(function (res) {
        _this3.setState({
          adverts: res
        });
      });
    }
  }, {
    key: "handleDelete",
    value: function handleDelete(e, advertid) {
      var _this4 = this;

      e.preventDefault();
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__["deleteAdvert"])(advertid, function (res) {
        var noDeletedElement = _this4.state.adverts.filter(function (advert) {
          return advert.advertid !== advertid;
        });

        _this4.setState({
          adverts: noDeletedElement
        });
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this5 = this;

      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 51
        },
        __self: this
      }, __jsx("h1", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 52
        },
        __self: this
      }, "Mano skelbimai"), __jsx(next_link__WEBPACK_IMPORTED_MODULE_9___default.a, {
        href: "/my-adverts/add",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 53
        },
        __self: this
      }, __jsx("a", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 54
        },
        __self: this
      }, "\u012Ed\u0117ti skelbim\u0105")), __jsx(MyAdvertsList, {
        onAdvertDelete: function onAdvertDelete(e, advertid) {
          _this5.handleDelete(e, advertid);
        },
        adverts: this.state.adverts,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 56
        },
        __self: this
      }));
    }
  }]);

  return MyAdverts;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);

/* harmony default export */ __webpack_exports__["default"] = (function () {
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_10__["default"], {
    key: 0,
    title: "Mano skelbimai",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 64
    },
    __self: this
  }), __jsx(MyAdverts, {
    key: 1,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 65
    },
    __self: this
  })];
});

/***/ })

})
//# sourceMappingURL=my-adverts.js.091e16bb6912c51b09e2.hot-update.js.map