webpackHotUpdate("static/development/pages/my-adverts/add.js",{

/***/ "./pages/my-adverts/add.js":
/*!*********************************!*\
  !*** ./pages/my-adverts/add.js ***!
  \*********************************/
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
/* harmony import */ var _components_adverts_advertAddImgForm__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/adverts/advertAddImgForm */ "./components/adverts/advertAddImgForm.js");
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");






var _jsxFileName = "/home/ibragim/mclubUI/pages/my-adverts/add.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;







var AddAdvert = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(AddAdvert, _React$Component);

  function AddAdvert() {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, AddAdvert);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__["default"])(AddAdvert).call(this));
    _this.handleOnSubmit = _this.handleOnSubmit.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this));
    _this.handleImages = _this.handleImages.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this));
    _this.state = {
      images: []
    };
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(AddAdvert, [{
    key: "handleOnSubmit",
    value: function handleOnSubmit(adv) {
      var advert = adv;
      advert.images = this.state.images;
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__["postAdvert"])(advert, function (res) {
        next_router__WEBPACK_IMPORTED_MODULE_7___default.a.push('/my-adverts');
      });
    }
  }, {
    key: "handleImages",
    value: function handleImages(images) {
      if (this.state.images != images) {
        this.setState({
          images: images
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 32
        },
        __self: this
      }, __jsx("h1", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 33
        },
        __self: this
      }, "\u012Ekelti skelbim\u0105"), __jsx(_components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_9__["default"], {
        onFormSubmit: this.handleOnSubmit,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 34
        },
        __self: this
      }), __jsx(_components_adverts_advertAddImgForm__WEBPACK_IMPORTED_MODULE_10__["default"], {
        onImagesUpload: this.handleImages,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 35
        },
        __self: this
      }));
    }
  }]);

  return AddAdvert;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);

/* harmony default export */ __webpack_exports__["default"] = (function () {
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_11__["default"], {
    key: 0,
    title: "Prid\u0117ti skelbim\u0105",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 43
    },
    __self: this
  }), __jsx(AddAdvert, {
    key: 1,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 44
    },
    __self: this
  })];
});

/***/ })

})
//# sourceMappingURL=add.js.278490f520cb42dd989a.hot-update.js.map