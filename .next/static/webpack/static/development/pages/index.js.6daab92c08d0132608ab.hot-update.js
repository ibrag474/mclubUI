webpackHotUpdate("static/development/pages/index.js",{

/***/ "./components/header/menu.js":
/*!***********************************!*\
  !*** ./components/header/menu.js ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Menu; });
/* harmony import */ var _babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/esm/classCallCheck */ "./node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/esm/createClass */ "./node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/esm/assertThisInitialized */ "./node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js");
/* harmony import */ var _babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/esm/inherits */ "./node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime/helpers/esm/possibleConstructorReturn */ "./node_modules/@babel/runtime/helpers/esm/possibleConstructorReturn.js");
/* harmony import */ var _babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime/helpers/esm/getPrototypeOf */ "./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../routes */ "./routes.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_routes__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _styles_header__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../styles/header */ "./styles/header.js");
/* harmony import */ var _api_token__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../api/token */ "./api/token.js");







var __jsx = react__WEBPACK_IMPORTED_MODULE_7___default.a.createElement;

function _createSuper(Derived) { return function () { var Super = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = Object(_babel_runtime_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_5__["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return Object(_babel_runtime_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_4__["default"])(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }






var loggedInMenu = __jsx("ul", null, __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
  href: "/"
}, __jsx("a", {
  title: "Pagrindinis"
}, "Pagrindinis"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
  href: "my-adverts"
}, __jsx("a", {
  title: "Mano skelbimai"
}, "Mano skelbimai"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
  href: "user"
}, __jsx("a", {
  title: "Mano paskyra"
}, "Mano paskyra"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
  href: "my-adverts/add"
}, __jsx("a", {
  className: "addJob-action-btn"
}, "\u012Ekelti darb\u0105"))));

var guestMenu = __jsx("ul", null, __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
  href: "/"
}, __jsx("a", {
  title: "Pagrindinis"
}, "Pagrindinis"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
  href: "login"
}, __jsx("a", {
  title: "Prisijungti"
}, "Prisijungti"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
  href: "register"
}, __jsx("a", {
  title: "Sukurti paskyr\u0105"
}, "Sukurti paskyr\u0105"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
  href: "login"
}, __jsx("a", {
  className: "addJob-action-btn"
}, "\u012Ekelti darb\u0105"))));

var Menu = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_3__["default"])(Menu, _React$Component);

  var _super = _createSuper(Menu);

  function Menu() {
    var _this;

    Object(_babel_runtime_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, Menu);

    _this = _super.call(this);
    _this.token = new _api_token__WEBPACK_IMPORTED_MODULE_10__["default"]();
    _this.state = {
      width: 0,
      height: 0,
      showMenu: false,
      showMenuBtn: true,
      loggedIn: false
    };
    _this.updateWindowDimensions = _this.updateWindowDimensions.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    _this.showMenu = _this.showMenu.bind(Object(_babel_runtime_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_2__["default"])(_this));
    return _this;
  }

  Object(_babel_runtime_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(Menu, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      if (!this.token.getToken()) this.setState({
        loggedIn: true
      });else this.setState({
        loggedIn: false
      });
      this.updateWindowDimensions();
      window.addEventListener('resize', this.updateWindowDimensions);
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      window.removeEventListener('resize', this.updateWindowDimensions);
    }
  }, {
    key: "updateWindowDimensions",
    value: function updateWindowDimensions() {
      var showMenu, showMenuBtn;

      if (window.innerWidth < 768 && this.state.width < 768) {
        showMenuBtn = this.state.showMenuBtn;
        showMenu = this.state.showMenu;
      } else if (window.innerWidth < 768) {
        showMenuBtn = true;
        showMenu = false;
      } else {
        showMenuBtn = false;
        showMenu = true;
      }

      this.setState({
        width: window.innerWidth,
        height: window.innerHeight,
        showMenuBtn: showMenuBtn,
        showMenu: showMenu
      });
    }
  }, {
    key: "showMenu",
    value: function showMenu() {
      if (this.state.showMenu) this.setState({
        showMenu: false
      });else this.setState({
        showMenu: true
      });
    }
  }, {
    key: "render",
    value: function render() {
      return __jsx("div", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, this.state.showMenuBtn ? __jsx("button", {
        onClick: this.showMenu,
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash) + " " + "mob-nav-btn"
      }, "Meniu") : "", __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "/"
      }, __jsx("a", {
        title: "Pagrindinis",
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash) + " " + "logo"
      }, __jsx("img", {
        src: "#",
        del: "Logo",
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }))), this.state.showMenu ? this.state.loggedIn ? __jsx("ul", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx("li", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "/"
      }, __jsx("a", {
        title: "Pagrindinis",
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, "Pagrindinis"))), __jsx("li", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "my-adverts"
      }, __jsx("a", {
        title: "Mano skelbimai",
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, "Mano skelbimai"))), __jsx("li", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "user"
      }, __jsx("a", {
        title: "Mano paskyra",
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, "Mano paskyra"))), __jsx("li", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "my-adverts/add"
      }, __jsx("a", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash) + " " + "addJob-action-btn"
      }, "\u012Ekelti darb\u0105")))) : __jsx("ul", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx("li", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "/"
      }, __jsx("a", {
        title: "Pagrindinis",
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, "Pagrindinis"))), __jsx("li", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "login"
      }, __jsx("a", {
        title: "Prisijungti",
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, "Prisijungti"))), __jsx("li", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "register"
      }, __jsx("a", {
        title: "Sukurti paskyr\u0105",
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, "Sukurti paskyr\u0105"))), __jsx("li", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash)
      }, __jsx(_routes__WEBPACK_IMPORTED_MODULE_8__["Link"], {
        href: "login"
      }, __jsx("a", {
        className: "jsx-".concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash, " jsx-").concat(_styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash) + " " + "addJob-action-btn"
      }, "\u012Ekelti darb\u0105")))) : "", __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: _styles_header__WEBPACK_IMPORTED_MODULE_9__["global"].__hash
      }, _styles_header__WEBPACK_IMPORTED_MODULE_9__["global"]), __jsx(styled_jsx_style__WEBPACK_IMPORTED_MODULE_6___default.a, {
        id: _styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"].__hash
      }, _styles_header__WEBPACK_IMPORTED_MODULE_9__["menu"]));
      /*return (
          <div>
              {this.state.showMenuBtn ? <button className="mob-nav-btn" onClick={this.showMenu}>Meniu</button> : ""}
              <Link href="/"><a className="logo" title="Pagrindinis"><img src="#" del="Logo" /></a></Link>
              {this.state.showMenu ? <ul>
                  <li><Link href="/"><a title="Pagrindinis">Pagrindinis</a></Link></li>
                  <li><Link href="login"><a title="Prisijungti">Prisijungti</a></Link></li>
                  <li><Link href="register"><a title="Sukurti paskyrą">Sukurti paskyrą</a></Link></li>
                  <li><Link href="my-adverts"><a title="Sukurti paskyrą">Mano skelbimai</a></Link></li>
                  <li><Link href="user"><a title="Mano paskyra">Mano paskyra</a></Link></li>
                  <li><Link href="login"><a className="addJob-action-btn">Įkelti darbą</a></Link></li>
              </ul> : ""
              }
              <style jsx>{global}</style>
              <style jsx>{menu}</style>
          </div>
      )*/
    }
  }]);

  return Menu;
}(react__WEBPACK_IMPORTED_MODULE_7___default.a.Component);



/***/ })

})
//# sourceMappingURL=index.js.6daab92c08d0132608ab.hot-update.js.map