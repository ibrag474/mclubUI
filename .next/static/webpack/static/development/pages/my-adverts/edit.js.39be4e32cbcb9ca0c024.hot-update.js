webpackHotUpdate("static/development/pages/my-adverts/edit.js",{

/***/ "./components/adverts/advertForm.js":
/*!******************************************!*\
  !*** ./components/adverts/advertForm.js ***!
  \******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return AdvertForm; });
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");






var _jsxFileName = "/home/ibragim/mclubUI/components/adverts/advertForm.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;



var EditAdvertForm = /*#__PURE__*/function (_AdvertForm) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(EditAdvertForm, _AdvertForm);

  function EditAdvertForm() {
    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, EditAdvertForm);

    return Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(EditAdvertForm).apply(this, arguments));
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(EditAdvertForm, [{
    key: "render",
    value: function render() {
      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 7
        },
        __self: this
      }, __jsx("form", {
        onSubmit: this.handleOnSubmit,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 8
        },
        __self: this
      }, __jsx("input", {
        name: "title",
        type: "text",
        placeholder: "Antra\u0161t\u0117",
        defaultValue: this.state.title,
        onChange: this.handleTitleChange,
        required: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 9
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 9
        },
        __self: this
      }), __jsx("textarea", {
        rows: "5",
        cols: "50",
        name: "description",
        type: "text",
        placeholder: "Apra\u0161ymas",
        defaultValue: this.state.description,
        onChange: this.handleDescriptionChange,
        required: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 10
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 11
        },
        __self: this
      }), __jsx("input", {
        name: "priceincents",
        type: "text",
        placeholder: "Kaina",
        defaultValue: this.state.priceincents,
        onChange: this.handlePriceChange,
        required: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 11
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 12
        },
        __self: this
      }), __jsx("input", {
        type: "submit",
        value: "Paskelbti",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 12
        },
        __self: this
      })));
    }
  }]);

  return EditAdvertForm;
}(AdvertForm);

var AdvertForm = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(AdvertForm, _React$Component);

  function AdvertForm(props) {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, AdvertForm);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(AdvertForm).call(this, props));
    _this.handleTitleChange = _this.handleTitleChange.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__["default"])(_this));
    _this.handleDescriptionChange = _this.handleDescriptionChange.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__["default"])(_this));
    _this.handlePriceChange = _this.handlePriceChange.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__["default"])(_this));
    _this.handleCategory = _this.handleCategory.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__["default"])(_this));
    _this.handleOnSubmit = _this.handleOnSubmit.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__["default"])(_this));
    _this.state = {
      title: "",
      description: "",
      priceincents: "",
      category: 0
    };
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(AdvertForm, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;

      if (this.props.advertid != null) {
        Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_7__["getAdvert"])(this.props.advertid, function (res) {
          _this2.setState({
            title: res.title,
            description: res.description,
            priceincents: res.priceincents,
            category: res.category
          });
        });
      }
    }
  }, {
    key: "handleTitleChange",
    value: function handleTitleChange(e) {
      this.setState({
        title: e.currentTarget.value
      });
    }
  }, {
    key: "handleDescriptionChange",
    value: function handleDescriptionChange(e) {
      this.setState({
        description: e.currentTarget.value
      });
    }
  }, {
    key: "handlePriceChange",
    value: function handlePriceChange(e) {
      this.setState({
        priceincents: e.currentTarget.value * 100
      });
    }
  }, {
    key: "handleCategory",
    value: function handleCategory(e) {
      this.setState({
        category: e.currentTarget.value
      });
    }
  }, {
    key: "handleOnSubmit",
    value: function handleOnSubmit(e) {
      e.preventDefault();
      this.props.onFormSubmit(this.state);
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 66
        },
        __self: this
      }, __jsx("form", {
        onSubmit: this.handleOnSubmit,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 67
        },
        __self: this
      }, __jsx("input", {
        name: "title",
        type: "text",
        placeholder: "Antra\u0161t\u0117",
        defaultValue: this.state.title,
        onChange: this.handleTitleChange,
        required: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 68
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 68
        },
        __self: this
      }), __jsx("textarea", {
        rows: "5",
        cols: "50",
        name: "description",
        type: "text",
        placeholder: "Apra\u0161ymas",
        defaultValue: this.state.description,
        onChange: this.handleDescriptionChange,
        required: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 69
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 70
        },
        __self: this
      }), __jsx("input", {
        name: "priceincents",
        type: "text",
        placeholder: "Kaina",
        defaultValue: this.state.priceincents,
        onChange: this.handlePriceChange,
        required: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 70
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 71
        },
        __self: this
      }), __jsx("select", {
        name: "category",
        onChange: this.handleCategory,
        required: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 71
        },
        __self: this
      }, __jsx("option", {
        value: 0,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 72
        },
        __self: this
      }, "Kategorija 1"), __jsx("option", {
        value: 1,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 73
        },
        __self: this
      }, "Kategorija 2")), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 74
        },
        __self: this
      }), __jsx("input", {
        type: "submit",
        value: "Paskelbti",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 75
        },
        __self: this
      })));
    }
  }]);

  return AdvertForm;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);



/***/ })

})
//# sourceMappingURL=edit.js.39be4e32cbcb9ca0c024.hot-update.js.map