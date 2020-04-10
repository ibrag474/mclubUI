webpackHotUpdate("static/development/pages/my-adverts/edit.js",{

/***/ "./pages/my-adverts/edit.js":
/*!**********************************!*\
  !*** ./pages/my-adverts/edit.js ***!
  \**********************************/
/*! exports provided: __N_SSG, default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__N_SSG", function() { return __N_SSG; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "./node_modules/@babel/runtime/regenerator/index.js");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/esm/createClass */ "./node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime/helpers/esm/inherits */ "./node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babel/runtime/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! next/router */ "./node_modules/next/dist/client/router.js");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");
/* harmony import */ var _components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/adverts/advertForm */ "./components/adverts/advertForm.js");
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");
/* harmony import */ var _components_adverts_advertImage__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../components/adverts/advertImage */ "./components/adverts/advertImage.js");







var __jsx = react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement;

function _createSuper(Derived) { return function () { var Super = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__["default"])(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_6__["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return Object(_babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_5__["default"])(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }









var EditAdvertForm = /*#__PURE__*/function (_AdvertForm) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_4__["default"])(EditAdvertForm, _AdvertForm);

  var _super = _createSuper(EditAdvertForm);

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(EditAdvertForm, null, [{
    key: "getInitialProps",
    value: function getInitialProps(_ref) {
      var _this2 = this;

      var req, res, isServer;
      return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.async(function getInitialProps$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
              req = _ref.req, res = _ref.res;
              console.log("initial");
              isServer = !!req.query.id;

              if (isServer) {
                Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_9__["getAdvert"])(this.props.advertid, function (res) {
                  _this2.setState({
                    title: res.title,
                    description: res.description,
                    priceincents: res.priceincents / 100,
                    category: res.category,
                    images: res.images
                  });
                });
              }

            case 4:
            case "end":
              return _context.stop();
          }
        }
      }, null, this, null, Promise);
    }
  }]);

  function EditAdvertForm() {
    var _this;

    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, EditAdvertForm);

    _this = _super.call(this);
    _this.loadManagePhotos = _this.loadManagePhotos.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    return _this;
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(EditAdvertForm, [{
    key: "loadManagePhotos",
    value: function loadManagePhotos() {
      this.setState({
        manageImagesClicked: true
      });
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", null, __jsx("form", {
        onSubmit: this.handleOnSubmit
      }, __jsx("input", {
        name: "title",
        type: "text",
        placeholder: "Antra\u0161t\u0117",
        defaultValue: this.state.title,
        onChange: this.handleTitleChange,
        required: true
      }), __jsx("br", null), __jsx("textarea", {
        rows: "5",
        cols: "50",
        name: "description",
        type: "text",
        placeholder: "Apra\u0161ymas",
        defaultValue: this.state.description,
        onChange: this.handleDescriptionChange,
        required: true
      }), __jsx("br", null), __jsx("input", {
        name: "priceincents",
        type: "text",
        placeholder: "Kaina",
        defaultValue: this.state.priceincents,
        onChange: this.handlePriceChange,
        required: true
      }), __jsx("br", null), __jsx("input", {
        type: "submit",
        value: "Paskelbti"
      })), this.state.manageImagesClicked ? __jsx(_components_adverts_advertImage__WEBPACK_IMPORTED_MODULE_12__["ManageImages"], {
        images: this.state.images,
        advertid: this.props.advertid
      }) : __jsx("button", {
        onClick: this.loadManagePhotos
      }, "Tvarkyti nuotraukas"));
    }
  }]);

  return EditAdvertForm;
}(_components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_10__["default"]);

var EditAdvert = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_4__["default"])(EditAdvert, _React$Component);

  var _super2 = _createSuper(EditAdvert);

  function EditAdvert(props) {
    var _this3;

    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, EditAdvert);

    _this3 = _super2.call(this, props);
    _this3.handleOnSubmit = _this3.handleOnSubmit.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this3));
    _this3.state = {
      query: {},
      manageImagesClicked: false
    };
    return _this3;
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(EditAdvert, [{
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
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_9__["editAdvert"])(params, function (res) {
        next_router__WEBPACK_IMPORTED_MODULE_8___default.a.pushRoute('my-adverts');
      });
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", null, __jsx("h1", null, "Redaguojamas skelbimas [ID=", this.state.query.id, "]"), __jsx(EditAdvertForm, {
        onFormSubmit: this.handleOnSubmit,
        advertid: this.props.query.id
      }));
    }
  }]);

  return EditAdvert;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);

var __N_SSG = true;
/* harmony default export */ __webpack_exports__["default"] = (function () {
  var router = Object(next_router__WEBPACK_IMPORTED_MODULE_8__["useRouter"])();
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_11__["default"], {
    key: 0,
    title: "Redaguoti skelbim\u0105"
  }), __jsx(EditAdvert, {
    key: 1,
    query: router.query
  })];
});

/***/ })

})
//# sourceMappingURL=edit.js.2beca4ca61ae7a3b7bdd.hot-update.js.map