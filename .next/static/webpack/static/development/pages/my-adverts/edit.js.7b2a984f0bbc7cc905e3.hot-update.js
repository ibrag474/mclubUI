webpackHotUpdate("static/development/pages/my-adverts/edit.js",{

/***/ "./pages/my-adverts/edit.js":
/*!**********************************!*\
  !*** ./pages/my-adverts/edit.js ***!
  \**********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! next/router */ "./node_modules/next/dist/client/router.js");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");
/* harmony import */ var _components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/adverts/advertForm */ "./components/adverts/advertForm.js");
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");
/* harmony import */ var _components_adverts_advertImage__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/adverts/advertImage */ "./components/adverts/advertImage.js");






var _jsxFileName = "/home/ibragim/mclubUI/pages/my-adverts/edit.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;








var EditAdvertForm = /*#__PURE__*/function (_AdvertForm) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(EditAdvertForm, _AdvertForm);

  function EditAdvertForm() {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, EditAdvertForm);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__["default"])(EditAdvertForm).call(this));
    _this.loadManagePhotos = _this.loadManagePhotos.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this));
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(EditAdvertForm, [{
    key: "loadManagePhotos",
    value: function loadManagePhotos() {
      this.setState({
        manageImagesClicked: true
      });
    }
  }, {
    key: "render",
    value: function render() {
      console.log(this.state.priceincents / 100);
      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 22
        },
        __self: this
      }, __jsx("form", {
        onSubmit: this.handleOnSubmit,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 23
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
          lineNumber: 24
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 24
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
          lineNumber: 25
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 26
        },
        __self: this
      }), __jsx("input", {
        name: "priceincents",
        type: "text",
        placeholder: "Kaina",
        defaultValue: this.state.priceincents / 100,
        onChange: this.handlePriceChange,
        required: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 26
        },
        __self: this
      }), __jsx("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 27
        },
        __self: this
      }), __jsx("input", {
        type: "submit",
        value: "Paskelbti",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 27
        },
        __self: this
      })), this.state.manageImagesClicked ? __jsx(_components_adverts_advertImage__WEBPACK_IMPORTED_MODULE_11__["ManageImages"], {
        images: this.state.images,
        advertid: this.props.advertid,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 31
        },
        __self: this
      }) : __jsx("button", {
        onClick: this.loadManagePhotos,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 31
        },
        __self: this
      }, "Tvarkyti nuotraukas"));
    }
  }]);

  return EditAdvertForm;
}(_components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_9__["default"]);

var EditAdvert = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(EditAdvert, _React$Component);

  function EditAdvert(props) {
    var _this2;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, EditAdvert);

    _this2 = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__["default"])(EditAdvert).call(this, props));
    _this2.handleOnSubmit = _this2.handleOnSubmit.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this2));
    _this2.state = {
      query: {},
      manageImagesClicked: false
    };
    return _this2;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(EditAdvert, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this.setState({
        query: this.props.query
      });
    }
  }, {
    key: "handleOnSubmit",
    value: function handleOnSubmit(advert) {
      var params = advert;
      params.advertid = this.props.query.id;
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__["editAdvert"])(params, function (res) {
        next_router__WEBPACK_IMPORTED_MODULE_7___default.a.push('/my-adverts');
      });
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 59
        },
        __self: this
      }, __jsx("h1", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 60
        },
        __self: this
      }, "Redaguojamas skelbimas [ID=", this.state.query.id, "]"), __jsx(EditAdvertForm, {
        onFormSubmit: this.handleOnSubmit,
        advertid: this.props.query.id,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 61
        },
        __self: this
      }));
    }
  }]);

  return EditAdvert;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);

/* harmony default export */ __webpack_exports__["default"] = (function () {
  var router = Object(next_router__WEBPACK_IMPORTED_MODULE_7__["useRouter"])();
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_10__["default"], {
    key: 0,
    title: "Redaguoti skelbim\u0105",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 70
    },
    __self: this
  }), __jsx(EditAdvert, {
    key: 1,
    query: router.query,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 71
    },
    __self: this
  })];
});

/***/ })

})
//# sourceMappingURL=edit.js.7b2a984f0bbc7cc905e3.hot-update.js.map