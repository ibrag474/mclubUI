webpackHotUpdate("static/development/pages/my-adverts.js",{

/***/ "./pages/my-adverts/index.js":
/*!***********************************!*\
  !*** ./pages/my-adverts/index.js ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/esm/createClass */ "./node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/esm/inherits */ "./node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _components_adverts_advertSearch__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../components/adverts/advertSearch */ "./components/adverts/advertSearch.js");
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../routes */ "./routes.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(_routes__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");






var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;

function _createSuper(Derived) { return function () { var Super = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return Object(_babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }







var MyAdvertsList = /*#__PURE__*/function (_AdvertsList) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__["default"])(MyAdvertsList, _AdvertsList);

  var _super = _createSuper(MyAdvertsList);

  function MyAdvertsList(props) {
    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, MyAdvertsList);

    return _super.call(this, props);
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(MyAdvertsList, [{
    key: "render",
    value: function render() {
      var _this = this;

      return this.state.adverts.map(function (advert) {
        return __jsx("div", {
          key: advert.advertid
        }, __jsx("h3", null, advert.title), __jsx("p", null, advert.description), __jsx("p", null, advert.priceincents / 100), __jsx("p", null, advert.category), __jsx("img", {
          width: "200px",
          src: "data:image/jpeg;base64,".concat(advert.image)
        }), __jsx(_routes__WEBPACK_IMPORTED_MODULE_9__["Link"], {
          href: "my-adverts/edit",
          params: {
            id: advert.advertid
          }
        }, __jsx("a", null, "Redaguoti")), __jsx("a", {
          href: "#delete",
          style: {
            marginLeft: '10px'
          },
          onClick: function onClick(e) {
            _this.props.onAdvertDelete(e, advert.advertid);
          }
        }, "I\u0161trinti"));
      });
    }
  }]);

  return MyAdvertsList;
}(_components_adverts_advertSearch__WEBPACK_IMPORTED_MODULE_7__["AdvertsList"]);

var MyAdverts = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__["default"])(MyAdverts, _React$Component);

  var _super2 = _createSuper(MyAdverts);

  function MyAdverts() {
    var _this2;

    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, MyAdverts);

    _this2 = _super2.call(this);
    _this2.handleDelete = _this2.handleDelete.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_0__["default"])(_this2));
    _this2.state = {
      adverts: []
    };
    return _this2;
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(MyAdverts, [{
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

      return __jsx("div", null, __jsx("h1", null, "Mano skelbimai"), __jsx(_routes__WEBPACK_IMPORTED_MODULE_9__["Link"], {
        href: "my-adverts/add"
      }, __jsx("a", null, "\u012Ed\u0117ti skelbim\u0105")), __jsx(MyAdvertsList, {
        onAdvertDelete: function onAdvertDelete(e, advertid) {
          _this5.handleDelete(e, advertid);
        },
        adverts: this.state.adverts
      }));
    }
  }]);

  return MyAdverts;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);

/* harmony default export */ __webpack_exports__["default"] = (function () {
  return __jsx("div", null, __jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_10__["HeaderForPages"], {
    key: 0,
    title: "Mano skelbimai"
  }), ",", __jsx(MyAdverts, {
    key: 1
  }));
});

/***/ })

})
//# sourceMappingURL=my-adverts.js.7d0750f2d3b49fbaae5e.hot-update.js.map