module.exports =
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = require('../../../../ssr-module-cache.js');
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		var threw = true;
/******/ 		try {
/******/ 			modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 			threw = false;
/******/ 		} finally {
/******/ 			if(threw) delete installedModules[moduleId];
/******/ 		}
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 6);
/******/ })
/************************************************************************/
/******/ ({

/***/ "4Q3z":
/***/ (function(module, exports) {

module.exports = require("next/router");

/***/ }),

/***/ 6:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__("Mb8Z");


/***/ }),

/***/ "8cHP":
/***/ (function(module, exports, __webpack_require__) {

const routes = module.exports = __webpack_require__("s2ud")({
  locale: 'lt'
});

routes.add('about', 'lt', 'apie').add('login', 'lt', '/prisijungti', 'auth/login').add('confirm_email', 'lt', '/patvirtinti_elpasta', 'auth/confirm').add('register', 'lt', '/registruotis', 'auth/register').add('advert', 'lt', '/skelbimas').add('my-adverts', 'lt', '/mano-skelbimai').add('my-adverts/add', 'lt', '/mano-skelbimai/prideti', '/my-adverts/add').add('my-adverts/edit', 'lt', '/mano-skelbimai/redaguoti', '/my-adverts/edit').add('user', 'lt', '/paskyra');

/***/ }),

/***/ "HJQg":
/***/ (function(module, exports) {

module.exports = require("styled-jsx/style");

/***/ }),

/***/ "HMQf":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AdvertForm; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("jsfE");
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;


class AdvertForm extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props) {
    super(props);
    this.handleTitleChange = this.handleTitleChange.bind(this);
    this.handleDescriptionChange = this.handleDescriptionChange.bind(this);
    this.handlePriceChange = this.handlePriceChange.bind(this);
    this.handleCategory = this.handleCategory.bind(this);
    this.handleOnSubmit = this.handleOnSubmit.bind(this);
    this.state = {
      title: "",
      description: "",
      priceincents: "",
      category: 0,
      images: []
    };
  }

  componentDidMount() {
    if (this.props.advertid != null) {
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__[/* getAdvert */ "e"])(this.props.advertid, res => {
        this.setState({
          title: res.title,
          description: res.description,
          priceincents: res.priceincents / 100,
          category: res.category,
          images: res.images
        });
      });
    }
  }

  handleTitleChange(e) {
    this.setState({
      title: e.currentTarget.value
    });
  }

  handleDescriptionChange(e) {
    this.setState({
      description: e.currentTarget.value
    });
  }

  handlePriceChange(e) {
    this.setState({
      priceincents: e.currentTarget.value
    });
  }

  handleCategory(e) {
    this.setState({
      category: e.currentTarget.value
    });
  }

  handleOnSubmit(e) {
    e.preventDefault();
    let state = this.state;
    state.priceincents = state.priceincents * 100;
    this.props.onFormSubmit(state);
  }

  render() {
    return __jsx("div", null, __jsx("form", {
      onSubmit: this.handleOnSubmit
    }, __jsx("input", {
      name: "title",
      type: "text",
      placeholder: "Antra\u0161t\u0117",
      onChange: this.handleTitleChange,
      required: true
    }), __jsx("br", null), __jsx("textarea", {
      rows: "5",
      cols: "50",
      name: "description",
      type: "text",
      placeholder: "Apra\u0161ymas",
      onChange: this.handleDescriptionChange,
      required: true
    }), __jsx("br", null), __jsx("input", {
      name: "priceincents",
      type: "text",
      placeholder: "Kaina",
      onChange: this.handlePriceChange,
      required: true
    }), __jsx("br", null), __jsx("select", {
      name: "category",
      onChange: this.handleCategory,
      required: true
    }, __jsx("option", {
      value: 0
    }, "Kategorija 1"), __jsx("option", {
      value: 1
    }, "Kategorija 2")), __jsx("br", null), __jsx("input", {
      type: "submit",
      value: "Paskelbti"
    })));
  }

}

/***/ }),

/***/ "J8E0":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, "b", function() { return /* binding */ header_HeaderMin; });
__webpack_require__.d(__webpack_exports__, "a", function() { return /* binding */ header_HeaderForPages; });

// EXTERNAL MODULE: external "styled-jsx/style"
var style_ = __webpack_require__("HJQg");
var style_default = /*#__PURE__*/__webpack_require__.n(style_);

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__("cDcd");
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);

// EXTERNAL MODULE: external "next/head"
var head_ = __webpack_require__("xnum");
var head_default = /*#__PURE__*/__webpack_require__.n(head_);

// CONCATENATED MODULE: ./components/header/head.js
var __jsx = external_react_default.a.createElement;


const headContent = "";
class head_Head extends external_react_default.a.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: this.props.title
    };
  }

  componentDidUpdate() {
    if (this.state.title !== this.props.title) {
      this.setState({
        title: this.props.title
      });
    }
  }

  render() {
    return __jsx(head_default.a, null, __jsx("title", null, this.state.title), __jsx("meta", {
      name: "viewport",
      content: "initial-scale=1.0, width=device-width"
    }));
  }

}
// EXTERNAL MODULE: ./routes.js
var routes = __webpack_require__("8cHP");

// EXTERNAL MODULE: ./styles/header.js
var header = __webpack_require__("Rhz8");

// CONCATENATED MODULE: ./components/header/menu.js

var menu_jsx = external_react_default.a.createElement;



class menu_Menu extends external_react_default.a.Component {
  constructor() {
    super();
    this.state = {
      width: 0,
      height: 0,
      showMenu: false,
      showMenuBtn: true
    };
    this.updateWindowDimensions = this.updateWindowDimensions.bind(this);
    this.showMenu = this.showMenu.bind(this);
  }

  componentDidMount() {
    this.updateWindowDimensions();
    window.addEventListener('resize', this.updateWindowDimensions);
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.updateWindowDimensions);
  }

  updateWindowDimensions() {
    let showMenu, showMenuBtn;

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

  showMenu() {
    if (this.state.showMenu) this.setState({
      showMenu: false
    });else this.setState({
      showMenu: true
    });
  }

  render() {
    return menu_jsx("div", {
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, this.state.showMenuBtn ? menu_jsx("button", {
      onClick: this.showMenu,
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}` + " " + "mob-nav-btn"
    }, "Meniu") : "", menu_jsx(routes["Link"], {
      href: "/"
    }, menu_jsx("a", {
      title: "Pagrindinis",
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}` + " " + "logo"
    }, menu_jsx("img", {
      src: "#",
      del: "Logo",
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }))), this.state.showMenu ? menu_jsx("ul", {
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, menu_jsx("li", {
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, menu_jsx(routes["Link"], {
      href: "/"
    }, menu_jsx("a", {
      title: "Pagrindinis",
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, "Pagrindinis"))), menu_jsx("li", {
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, menu_jsx(routes["Link"], {
      href: "login"
    }, menu_jsx("a", {
      title: "Prisijungti",
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, "Prisijungti"))), menu_jsx("li", {
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, menu_jsx(routes["Link"], {
      href: "register"
    }, menu_jsx("a", {
      title: "Sukurti paskyr\u0105",
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, "Sukurti paskyr\u0105"))), menu_jsx("li", {
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, menu_jsx(routes["Link"], {
      href: "my-adverts"
    }, menu_jsx("a", {
      title: "Sukurti paskyr\u0105",
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, "Mano skelbimai"))), menu_jsx("li", {
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, menu_jsx(routes["Link"], {
      href: "user"
    }, menu_jsx("a", {
      title: "Mano paskyra",
      className: `jsx-${header["a" /* global */].__hash} jsx-${header["c" /* menu */].__hash}`
    }, "Mano paskyra")))) : "", menu_jsx(style_default.a, {
      id: header["a" /* global */].__hash
    }, header["a" /* global */]), menu_jsx(style_default.a, {
      id: header["c" /* menu */].__hash
    }, header["c" /* menu */]));
  }

}
// CONCATENATED MODULE: ./components/header/header.js

var header_jsx = external_react_default.a.createElement;



class header_HeaderMin extends external_react_default.a.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: this.props.title
    };
  }

  componentDidUpdate() {
    if (this.state.title !== this.props.title) {
      this.setState({
        title: this.props.title
      });
    }
  }

  render() {
    return [header_jsx(head_Head, {
      key: 0,
      title: this.state.title
    }), header_jsx(menu_Menu, {
      key: 1
    })];
  }

}
class header_HeaderForPages extends header_HeaderMin {
  render() {
    return header_jsx("div", {
      className: "jsx-1636207528" + " " + "intro"
    }, header_jsx("div", {
      className: "jsx-1636207528" + " " + "container"
    }, header_jsx(head_Head, {
      title: this.state.title
    }), header_jsx(menu_Menu, null), header_jsx("h1", {
      className: "jsx-1636207528"
    }, this.state.title)), header_jsx(style_default.a, {
      id: "1636207528"
    }, [".intro.jsx-1636207528{width:100%;float:left;background-image:linear-gradient(to right,#9bbabf,#fceed5);margin-bottom:20px;padding-bottom:80px;}", ".intro.jsx-1636207528>div.container.jsx-1636207528>h1.jsx-1636207528{margin:0;width:100%;text-align:center;font-style:italic;font-weight:normal;color:#272b2e;}", ".container.jsx-1636207528{max-width:1366px;width:90%;margin:auto;}"]));
  }

}

/***/ }),

/***/ "Mb8Z":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getServerSideProps", function() { return getServerSideProps; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("4Q3z");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("jsfE");
/* harmony import */ var _components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("HMQf");
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("J8E0");
/* harmony import */ var _components_adverts_advertImage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("bvP+");
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;







async function getServerSideProps(context) {
  return {
    props: {}
  };
}

class EditAdvertForm extends _components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_3__[/* default */ "a"] {
  constructor() {
    super();
    this.loadManagePhotos = this.loadManagePhotos.bind(this);
  }

  loadManagePhotos() {
    this.setState({
      manageImagesClicked: true
    });
  }

  render() {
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
    })), this.state.manageImagesClicked ? __jsx(_components_adverts_advertImage__WEBPACK_IMPORTED_MODULE_5__[/* ManageImages */ "b"], {
      images: this.state.images,
      advertid: this.props.advertid
    }) : __jsx("button", {
      onClick: this.loadManagePhotos
    }, "Tvarkyti nuotraukas"));
  }

}

class EditAdvert extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props) {
    super(props);
    this.handleOnSubmit = this.handleOnSubmit.bind(this);
    this.state = {
      query: {},
      manageImagesClicked: false
    };
  }

  componentDidMount() {
    this.setState({
      query: this.props.query
    });
  }

  handleOnSubmit(advert) {
    let params = advert;
    params.advertid = this.props.query.id;
    Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_2__[/* editAdvert */ "d"])(params, res => {
      next_router__WEBPACK_IMPORTED_MODULE_1___default.a.pushRoute('my-adverts');
    });
  }

  render() {
    return __jsx("div", null, __jsx("h1", null, "Redaguojamas skelbimas [ID=", this.state.query.id, "]"), __jsx(EditAdvertForm, {
      onFormSubmit: this.handleOnSubmit,
      advertid: this.props.query.id
    }));
  }

}

/* harmony default export */ __webpack_exports__["default"] = (() => {
  const router = Object(next_router__WEBPACK_IMPORTED_MODULE_1__["useRouter"])();
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_4__[/* HeaderForPages */ "a"], {
    key: 0,
    title: "Redaguoti skelbim\u0105"
  }), __jsx(EditAdvert, {
    key: 1,
    query: router.query
  })];
});

/***/ }),

/***/ "Mplf":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("zr5I");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("4Q3z");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _token__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("NBZd");



const axiosInstance = axios__WEBPACK_IMPORTED_MODULE_0___default.a.create({
  baseURL: `http://localhost:8080/`
});
axiosInstance.interceptors.request.use(function (config) {
  let token = new _token__WEBPACK_IMPORTED_MODULE_2__[/* default */ "a"]();
  config.headers.token = token.getToken();
  return config;
});
axiosInstance.interceptors.response.use(function (response) {
  return response;
}, function (error) {
  if (error.response.status == 401) {
    const {
      pathname
    } = next_router__WEBPACK_IMPORTED_MODULE_1___default.a;

    if (pathname != '/auth/login') {
      next_router__WEBPACK_IMPORTED_MODULE_1___default.a.pushRoute('login');
      let token = new _token__WEBPACK_IMPORTED_MODULE_2__[/* default */ "a"]();
      token.removeToken();
    }
  }

  return Promise.reject(error);
});
/* harmony default export */ __webpack_exports__["a"] = (axiosInstance);

/***/ }),

/***/ "NBZd":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return Token; });
/* harmony import */ var react_cookie__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("wEaX");
/* harmony import */ var react_cookie__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_cookie__WEBPACK_IMPORTED_MODULE_0__);

class Token {
  constructor() {
    this.cookies = new react_cookie__WEBPACK_IMPORTED_MODULE_0__["Cookies"]();
  }

  removeToken() {
    this.cookies.remove('auth', {
      path: '/',
      domain: 'localhost'
    });
  }

  setToken(token) {
    this.cookies.set('auth', token, {
      path: '/',
      sameSite: "strict"
    });
  }

  getToken() {
    if (this.cookies.get('auth')) {
      return this.cookies.get('auth');
    }
  }

}

/***/ }),

/***/ "Rhz8":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return menu; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return intro; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return global; });
const global = ["body{margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;}", ".container{max-width:1366px;width:90%;margin:auto;}", "@media only screen and (max-width:768px){.callToActionDiv{width:100%;}.callToActionDiv>h1{display:none;}.addJob-action-btn{margin:0px;min-width:80px;}.callToLoginDiv{display:none;width:0%;}li{float:none;}}", "@media only screen and (min-width:768px){li{display:inline;float:left;}}"];
global.__hash = "2639893515";
const menu = ["div.jsx-342061415{width:100%;height:100px;}", ".mob-nav-btn.jsx-342061415{float:right;}", "ul.jsx-342061415{list-style-type:none;float:right;}", "a.jsx-342061415{display:block;padding:8px;-webkit-text-decoration:none;text-decoration:none;color:#272b2e;}", "img.jsx-342061415{width:50px;height:50px;}", ".logo.jsx-342061415{width:50px;background:none;float:left;}"];
menu.__hash = "342061415";
const intro = [".intro.jsx-3151495513{width:100%;float:left;background-image:linear-gradient(to right,#9bbabf,#fceed5);padding-bottom:80px;}", ".intro-content-container.jsx-3151495513{width:100%;}", ".callToActionDiv.jsx-3151495513{float:left;width:50%;}", ".addJob-action-btn.jsx-3151495513{float:left;background:#fceed5;padding:10px 30px 10px 30px;-webkit-text-decoration:none;text-decoration:none;color:#272b2e;border-radius:15px;margin-top:30px;margin-right:80px;}", ".searchJob-action-input.jsx-3151495513{float:left;width:300px;padding:10px;border:none;background:#f9f3e7;border-radius:15px;margin-top:30px;}", ".callToLoginDiv.jsx-3151495513{float:right;width:40%;padding:30px 0px 0px 70px;}", ".callToLoginDiv.jsx-3151495513>form.jsx-3151495513>input[type=email].jsx-3151495513,input[type=password].jsx-3151495513{width:300px;padding:10px;margin-bottom:10px;border:none;border-radius:15px;}", ".callToLoginDiv.jsx-3151495513>form.jsx-3151495513>input[type=submit].jsx-3151495513{float:left;background:#9bbabf;padding:10px 30px 10px 30px;color:#272b2e;border-radius:15px;border:none;font-size:14px;}", "h1.jsx-3151495513{font-weight:normal;color:#272b2e;}"];
intro.__hash = "3151495513";


/***/ }),

/***/ "bvP+":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AdvertAddImgForm; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return ManageImages; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("cDcd");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("jsfE");
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;



 // add advert

class AdvertAddImgForm extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props) {
    super(props);
    this.handleFileSelection = this.handleFileSelection.bind(this);
    this.state = {
      files: [],
      expectedQuantity: 0
    };
  }

  handleFileSelection(e) {
    const upload = e.currentTarget.files;
    let invalid = false;
    Array.from(upload).forEach(file => {
      if (file.type !== "image/jpeg") invalid = true;
    });

    if (!invalid) {
      this.setState({
        expectedQuantity: upload.length
      });

      for (let i = 0; i < upload.length; i++) {
        const reader = new FileReader();
        reader.readAsDataURL(upload[i]);

        const _this = this;

        reader.onload = function () {
          let files = _this.state.files;
          files.push(reader.result.split(',')[1]);

          _this.setState({
            files: files
          });
        };
      }
    } else {
      alert("Neteisingas failo formatas!");
    }
  }

  componentDidUpdate() {
    if (this.state.expectedQuantity == this.state.files.length && this.state.files.length > 0) {
      this.props.onImagesUpload(this.state.files);
      this.setState({
        files: [],
        expectedQuantity: 0
      });
    }
  }

  render() {
    return __jsx("div", null, __jsx("input", {
      type: "file",
      multiple: true,
      onChange: this.handleFileSelection
    }));
  }

} // edit advert

class ManageImages extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props) {
    super(props);
    this.handleImageDelete = this.handleImageDelete.bind(this);
    this.handleImageUploadBtn = this.handleImageUploadBtn.bind(this);
    this.uploadImages = this.uploadImages.bind(this);
    this.handleImgReorder = this.handleImgReorder.bind(this);
    this.state = {
      images: this.props.images,
      advertid: this.props.advertid,
      showAddImgForm: false
    };
  }

  handleImageUploadBtn() {
    this.setState({
      showAddImgForm: true
    });
  }

  handleImageDelete(imgIndex) {
    Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__[/* deleteAdvertImage */ "c"])(this.state.advertid, imgIndex, res => {
      let newImagesList = [];

      for (let i = 0; i < this.state.images.length; i++) {
        if (i != imgIndex) {
          newImagesList.push(this.state.images[i]);
        }
      }

      this.setState({
        images: newImagesList
      });
    });
  }

  uploadImages(images) {
    Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__[/* addAdditionalAdvertImage */ "a"])(this.state.advertid, images, res => {
      let newImagesList = this.state.images;
      newImagesList = newImagesList.concat(images);
      this.setState({
        images: newImagesList
      });
    });
  }

  handleImgReorder(direction, imgIndex) {
    function send(context, order) {
      let imagesCopy = context.state.images;
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__[/* reorderAdvertImages */ "h"])(context.state.advertid, order, res => {
        let temp;

        for (let key in order) {
          temp = imagesCopy[key];
          imagesCopy[key] = imagesCopy[order[key]];
          imagesCopy[order[key]] = temp;
        }

        context.setState({
          images: imagesCopy
        });
      });
    }

    let order = new Object();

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

  render() {
    return [this.state.showAddImgForm ? __jsx(AdvertAddAdditionalImgForm, {
      onImagesUpload: this.uploadImages
    }) : __jsx("button", {
      onClick: this.handleImageUploadBtn
    }, "Prid\u0117ti"), this.state.images.map((image, index) => {
      return __jsx("div", null, __jsx("img", {
        width: "200px",
        src: `data:image/jpeg;base64,${image}`
      }), __jsx("button", {
        onClick: () => {
          this.handleImgReorder(1, index);
        }
      }, "Pirmyn"), __jsx("button", {
        onClick: () => {
          this.handleImgReorder(0, index);
        }
      }, "Atgal"), __jsx("button", {
        onClick: () => {
          this.handleImageDelete(index);
        }
      }, "I\u0161trinti"));
    })];
  }

}

class AdvertAddAdditionalImgForm extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props) {
    super(props);
    this.saveImages = this.saveImages.bind(this);
    this.handleImages = this.handleImages.bind(this);
    this.state = {
      images: []
    };
  }

  handleImages(images) {
    if (this.state.images != images) {
      this.setState({
        images: images
      });
    }
  }

  saveImages() {
    this.props.onImagesUpload(this.state.images);
  }

  render() {
    return __jsx("div", null, __jsx(AdvertAddImgForm, {
      onImagesUpload: this.handleImages
    }), __jsx("button", {
      onClick: this.saveImages
    }, "I\u0161saugoti"));
  }

}

/***/ }),

/***/ "cDcd":
/***/ (function(module, exports) {

module.exports = require("react");

/***/ }),

/***/ "jsfE":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "i", function() { return searchAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "f", function() { return getMyAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "e", function() { return getAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "g", function() { return postAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return editAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return deleteAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return addAdditionalAdvertImage; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return deleteAdvertImage; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "h", function() { return reorderAdvertImages; });
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("Mplf");

function searchAdverts(query, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].get('/adverts/search', {
    params: {
      query: query
    }
  }).then(res => {
    callback(res.data.adverts);
  });
}
function getMyAdverts(callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].get('/adverts/my').then(res => {
    callback(res.data.adverts);
  });
}
function getAdvert(advertid, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].get('/adverts/advert', {
    params: {
      advertid: advertid
    }
  }).then(res => {
    callback(res.data.advert);
  });
}
function postAdvert(advert, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].post('/adverts/advert', {
    advert: advert
  }).then(res => {
    callback(res.data.success);
  });
}
function editAdvert(advert, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].put('/adverts/advert', {
    advert: advert
  }).then(res => {
    callback(res.data.success);
  });
}
function deleteAdvert(advertid, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].delete('/adverts/advert', {
    params: {
      advertid: advertid
    }
  }).then(res => {
    callback(res.data.success);
  });
}
function addAdditionalAdvertImage(advertid, images, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].post('/adverts/advert/pictures', {
    advert: {
      advertid: advertid,
      images: images
    }
  }).then(res => {
    callback(res.data.success);
  });
}
function deleteAdvertImage(advertid, imgIndex, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].delete('/adverts/advert/pictures', {
    data: {
      advert: {
        advertid: advertid,
        imgid: imgIndex
      }
    }
  }).then(res => {
    callback(res.data.success);
  });
}
function reorderAdvertImages(advertid, imgOrder, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"].put('/adverts/advert/pictures', {
    advert: {
      advertid: advertid,
      imgOrder: imgOrder
    }
  }).then(res => {
    callback(res.data.success);
  });
}

/***/ }),

/***/ "s2ud":
/***/ (function(module, exports) {

module.exports = require("next-routes-with-locale");

/***/ }),

/***/ "wEaX":
/***/ (function(module, exports) {

module.exports = require("react-cookie");

/***/ }),

/***/ "xnum":
/***/ (function(module, exports) {

module.exports = require("next/head");

/***/ }),

/***/ "zr5I":
/***/ (function(module, exports) {

module.exports = require("axios");

/***/ })

/******/ });