webpackHotUpdate("static/development/pages/my-adverts/edit.js",{

/***/ "./components/adverts/advertImage.js":
/*!*******************************************!*\
  !*** ./components/adverts/advertImage.js ***!
  \*******************************************/
/*! exports provided: AdvertAddImgForm, ManageImages */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdvertAddImgForm", function() { return AdvertAddImgForm; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ManageImages", function() { return ManageImages; });
/* harmony import */ var _babel_runtime_corejs2_core_js_array_from__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime-corejs2/core-js/array/from */ "./node_modules/@babel/runtime-corejs2/core-js/array/from.js");
/* harmony import */ var _babel_runtime_corejs2_core_js_array_from__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_corejs2_core_js_array_from__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime-corejs2/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/createClass */ "./node_modules/@babel/runtime-corejs2/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime-corejs2/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime-corejs2/helpers/esm/getPrototypeOf.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime-corejs2/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime-corejs2/helpers/esm/inherits */ "./node_modules/@babel/runtime-corejs2/helpers/esm/inherits.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");







var _jsxFileName = "/home/ibragim/mclubUI/components/adverts/advertImage.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement;



 // add advert

var AdvertAddImgForm = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(AdvertAddImgForm, _React$Component);

  function AdvertAddImgForm(props) {
    var _this2;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, AdvertAddImgForm);

    _this2 = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(AdvertAddImgForm).call(this, props));
    _this2.handleFileSelection = _this2.handleFileSelection.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this2));
    _this2.state = {
      files: [],
      expectedQuantity: 0
    };
    return _this2;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(AdvertAddImgForm, [{
    key: "handleFileSelection",
    value: function handleFileSelection(e) {
      var _this3 = this;

      var upload = e.currentTarget.files;
      var invalid = false;

      _babel_runtime_corejs2_core_js_array_from__WEBPACK_IMPORTED_MODULE_0___default()(upload).forEach(function (file) {
        if (file.type !== "image/jpeg") invalid = true;
      });

      if (!invalid) {
        this.setState({
          expectedQuantity: upload.length
        });

        var _loop = function _loop(i) {
          var reader = new FileReader();
          reader.readAsDataURL(upload[i]);
          var _this = _this3;

          reader.onload = function () {
            var files = _this.state.files;
            files.push(reader.result.split(',')[1]);

            _this.setState({
              files: files
            });
          };
        };

        for (var i = 0; i < upload.length; i++) {
          _loop(i);
        }
      } else {
        alert("Neteisingas failo formatas!");
      }
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate() {
      if (this.state.expectedQuantity == this.state.files.length && this.state.files.length > 0) {
        this.props.onImagesUpload(this.state.files);
        this.setState({
          files: [],
          expectedQuantity: 0
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 47
        },
        __self: this
      }, __jsx("input", {
        type: "file",
        multiple: true,
        onChange: this.handleFileSelection,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 48
        },
        __self: this
      }));
    }
  }]);

  return AdvertAddImgForm;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component); // edit advert

var ManageImages = /*#__PURE__*/function (_React$Component2) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(ManageImages, _React$Component2);

  function ManageImages(props) {
    var _this4;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, ManageImages);

    _this4 = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(ManageImages).call(this, props));
    _this4.handleImageDelete = _this4.handleImageDelete.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this4));
    _this4.handleImageUploadBtn = _this4.handleImageUploadBtn.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this4));
    _this4.uploadImages = _this4.uploadImages.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this4));
    _this4.handleImgReorder = _this4.handleImgReorder.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this4));
    _this4.state = {
      images: _this4.props.images,
      advertid: _this4.props.advertid,
      showAddImgForm: false
    };
    return _this4;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(ManageImages, [{
    key: "handleImageUploadBtn",
    value: function handleImageUploadBtn() {
      this.setState({
        showAddImgForm: true
      });
    }
  }, {
    key: "handleImageDelete",
    value: function handleImageDelete(imgIndex) {
      var _this5 = this;

      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__["deleteAdvertImage"])(this.state.advertid, imgIndex, function (res) {
        var newImagesList = [];

        for (var i = 0; i < _this5.state.images.length; i++) {
          if (i != imgIndex) {
            newImagesList.push(_this5.state.images[i]);
          }
        }

        _this5.setState({
          images: newImagesList
        });
      });
    }
  }, {
    key: "uploadImages",
    value: function uploadImages(images) {
      var _this6 = this;

      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__["addAdditionalAdvertImage"])(this.state.advertid, images, function (res) {
        var newImagesList = _this6.state.images;
        console.log(newImagesList);
        newImagesList = newImagesList.concat(images);

        _this6.setState({
          images: newImagesList
        });
      });
    }
  }, {
    key: "handleImgReorder",
    value: function handleImgReorder(direction, imgIndex) {
      function send(context, order) {
        var imagesCopy = context.state.images;
        Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__["reorderAdvertImages"])(context.state.advertid, order, function (res) {
          var temp;

          for (var key in order) {
            temp = imagesCopy[key];
            imagesCopy[key] = imagesCopy[order[key]];
            imagesCopy[order[key]] = temp;
          }

          context.setState({
            images: imagesCopy
          });
        });
      }

      var order = new Object();

      if (direction == 1) {
        if (imgIndex > 0) {
          order[imgIndex] = imgIndex - 1;
          send(this, order);
        }
      } else if (direction == 0) {
        if (imgIndex < this.state.images.length) {
          order[imgIndex] = imgIndex + 1;
          send(this, order);
        }
      }
    }
  }, {
    key: "render",
    value: function render() {
      var _this7 = this;

      return [this.state.showAddImgForm ? __jsx(AdvertAddAdditionalImgForm, {
        onImagesUpload: this.uploadImages,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 123
        },
        __self: this
      }) : __jsx("button", {
        onClick: this.handleImageUploadBtn,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 123
        },
        __self: this
      }, "Prid\u0117ti"), this.state.images.map(function (image, index) {
        return __jsx("div", {
          __source: {
            fileName: _jsxFileName,
            lineNumber: 126
          },
          __self: this
        }, __jsx("img", {
          width: "200px",
          src: "data:image/jpeg;base64,".concat(image),
          __source: {
            fileName: _jsxFileName,
            lineNumber: 127
          },
          __self: this
        }), __jsx("button", {
          onClick: function onClick() {
            _this7.handleImgReorder(1, index);
          },
          __source: {
            fileName: _jsxFileName,
            lineNumber: 128
          },
          __self: this
        }, "Pirmyn"), __jsx("button", {
          onClick: function onClick() {
            _this7.handleImgReorder(0, index);
          },
          __source: {
            fileName: _jsxFileName,
            lineNumber: 129
          },
          __self: this
        }, "Atgal"), __jsx("button", {
          onClick: function onClick() {
            _this7.handleImageDelete(index);
          },
          __source: {
            fileName: _jsxFileName,
            lineNumber: 130
          },
          __self: this
        }, "I\u0161trinti"));
      })];
    }
  }]);

  return ManageImages;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);

var AdvertAddAdditionalImgForm = /*#__PURE__*/function (_React$Component3) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_6__["default"])(AdvertAddAdditionalImgForm, _React$Component3);

  function AdvertAddAdditionalImgForm(props) {
    var _this8;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, AdvertAddAdditionalImgForm);

    _this8 = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_3__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_4__["default"])(AdvertAddAdditionalImgForm).call(this, props));
    _this8.saveImages = _this8.saveImages.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this8));
    _this8.handleImages = _this8.handleImages.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_5__["default"])(_this8));
    _this8.state = {
      images: []
    };
    return _this8;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(AdvertAddAdditionalImgForm, [{
    key: "handleImages",
    value: function handleImages(images) {
      if (this.state.images != images) {
        this.setState({
          images: images
        });
      }
    }
  }, {
    key: "saveImages",
    value: function saveImages() {
      this.props.onImagesUpload(this.state.images);
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 158
        },
        __self: this
      }, __jsx(AdvertAddImgForm, {
        onImagesUpload: this.handleImages,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 159
        },
        __self: this
      }), __jsx("button", {
        onClick: this.saveImages,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 160
        },
        __self: this
      }, "I\u0161saugoti"));
    }
  }]);

  return AdvertAddAdditionalImgForm;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);

/***/ })

})
//# sourceMappingURL=edit.js.ba1d48f60ede29e489de.hot-update.js.map