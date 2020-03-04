webpackHotUpdate("static/development/pages/my-adverts.js",{

/***/ "./components/adverts/advertSearch.js":
/*!********************************************!*\
  !*** ./components/adverts/advertSearch.js ***!
  \********************************************/
/*! exports provided: AdvertsList, default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdvertsList", function() { return AdvertsList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return AdvertSearch; });
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");






var _jsxFileName = "/home/ibragim/mclubUI/components/adverts/advertSearch.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;


var AdvertsList = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(AdvertsList, _React$Component);

  function AdvertsList(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, AdvertsList);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__["default"])(AdvertsList).call(this, props));
    _this.handleDelete = _this.handleDelete.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this));
    _this.state = {
      adverts: []
    };
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(AdvertsList, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this.setState({
        adverts: this.props.adverts
      });
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate() {
      if (this.state.adverts != this.props.adverts) this.setState({
        adverts: this.props.adverts
      });
    }
  }, {
    key: "handleDelete",
    value: function handleDelete(e, advertid) {
      var _this2 = this;

      e.preventDefault();
      console.log(advertid);
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_7__["deleteAdvert"])(advertid, function (res) {});
      var noDeletedElement = this.state.adverts.filter(function (advert) {
        return advert.advertid !== advertid;
      });
      console.log(noDeletedElement);
      this.setState({
        adverts: noDeletedElement
      }, function () {
        return console.log(_this2.state);
      });
    }
  }, {
    key: "render",
    value: function render() {
      return this.state.adverts.map(function (advert) {
        return __jsx("div", {
          key: advert.advertid,
          __source: {
            fileName: _jsxFileName,
            lineNumber: 33
          },
          __self: this
        }, __jsx("h3", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 34
          },
          __self: this
        }, advert.title), __jsx("p", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 35
          },
          __self: this
        }, advert.description), __jsx("p", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 36
          },
          __self: this
        }, advert.priceincents));
      });
    }
  }]);

  return AdvertsList;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);

var AdvertSearch = /*#__PURE__*/function (_React$Component2) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(AdvertSearch, _React$Component2);

  function AdvertSearch() {
    var _this3;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, AdvertSearch);

    _this3 = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__["default"])(AdvertSearch).call(this));
    _this3.state = {
      searchQuery: "",
      searchResults: []
    };
    _this3.handleSearch = _this3.handleSearch.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this3));
    _this3.handleSearchQuery = _this3.handleSearchQuery.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this3));
    return _this3;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(AdvertSearch, [{
    key: "handleSearchQuery",
    value: function handleSearchQuery(e) {
      this.setState({
        searchQuery: e.currentTarget.value
      });
    }
  }, {
    key: "handleSearch",
    value: function handleSearch(e) {
      var _this4 = this;

      e.preventDefault();
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_7__["searchAdverts"])(this.state.searchQuery, function (res) {
        _this4.setState({
          searchResults: res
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
          lineNumber: 63
        },
        __self: this
      }, __jsx("input", {
        type: "text",
        placeholder: "Paie\u0161ka",
        onChange: function onChange(e) {
          _this5.handleSearchQuery(e);
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 64
        },
        __self: this
      }), __jsx("button", {
        onClick: function onClick(e) {
          _this5.handleSearch(e);
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 65
        },
        __self: this
      }, "Ie\u0161koti"), __jsx(AdvertsList, {
        adverts: this.state.searchResults,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 66
        },
        __self: this
      }));
    }
  }]);

  return AdvertSearch;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);



/***/ })

})
//# sourceMappingURL=my-adverts.js.fbabee1507b277eb1520.hot-update.js.map