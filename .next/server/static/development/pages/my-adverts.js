module.exports =
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = require('../../../ssr-module-cache.js');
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
/******/ 	return __webpack_require__(__webpack_require__.s = 5);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./api/advertsAPI.js":
/*!***************************!*\
  !*** ./api/advertsAPI.js ***!
  \***************************/
/*! exports provided: searchAdverts, getMyAdverts, getAdvert, postAdvert, editAdvert, deleteAdvert, addAdditionalAdvertImage, deleteAdvertImage, reorderAdvertImages */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "searchAdverts", function() { return searchAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMyAdverts", function() { return getMyAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAdvert", function() { return getAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "postAdvert", function() { return postAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "editAdvert", function() { return editAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "deleteAdvert", function() { return deleteAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "addAdditionalAdvertImage", function() { return addAdditionalAdvertImage; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "deleteAdvertImage", function() { return deleteAdvertImage; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "reorderAdvertImages", function() { return reorderAdvertImages; });
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ "./api/api.js");

function searchAdverts(query, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/search', {
    params: {
      query: query
    }
  }).then(res => {
    callback(res.data.adverts);
  });
}
function getMyAdverts(callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/my').then(res => {
    callback(res.data.adverts);
  });
}
function getAdvert(advertid, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/advert', {
    params: {
      advertid: advertid
    }
  }).then(res => {
    callback(res.data.advert);
  });
}
function postAdvert(advert, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/adverts/advert', {
    advert: advert
  }).then(res => {
    callback(res.data.success);
  });
}
function editAdvert(advert, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].put('/adverts/advert', {
    advert: advert
  }).then(res => {
    callback(res.data.success);
  });
}
function deleteAdvert(advertid, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].delete('/adverts/advert', {
    params: {
      advertid: advertid
    }
  }).then(res => {
    callback(res.data.success);
  });
}
function addAdditionalAdvertImage(advertid, images, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/adverts/advert/pictures', {
    advert: {
      advertid: advertid,
      images: images
    }
  }).then(res => {
    callback(res.data.success);
  });
}
function deleteAdvertImage(advertid, imgIndex, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].delete('/adverts/advert/pictures', {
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
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].put('/adverts/advert/pictures', {
    advert: {
      advertid: advertid,
      imgOrder: imgOrder
    }
  }).then(res => {
    callback(res.data.success);
  });
}

/***/ }),

/***/ "./api/api.js":
/*!********************!*\
  !*** ./api/api.js ***!
  \********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! axios */ "axios");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _token__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./token */ "./api/token.js");



const axiosInstance = axios__WEBPACK_IMPORTED_MODULE_0___default.a.create({
  baseURL: `http://localhost:8080/`
});
axiosInstance.interceptors.request.use(function (config) {
  let token = new _token__WEBPACK_IMPORTED_MODULE_2__["default"]();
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
      let token = new _token__WEBPACK_IMPORTED_MODULE_2__["default"]();
      token.removeToken();
    }
  }

  return Promise.reject(error);
});
/* harmony default export */ __webpack_exports__["default"] = (axiosInstance);

/***/ }),

/***/ "./api/token.js":
/*!**********************!*\
  !*** ./api/token.js ***!
  \**********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Token; });
/* harmony import */ var react_cookie__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-cookie */ "react-cookie");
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
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");
var _jsxFileName = "/home/ibragim/mclubUI/components/adverts/advertSearch.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;


class AdvertsList extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props) {
    super(props);
    this.state = {
      adverts: []
    };
  }

  componentDidMount() {
    this.setState({
      adverts: this.props.adverts
    });
  }

  componentDidUpdate() {
    if (this.state.adverts != this.props.adverts) this.setState({
      adverts: this.props.adverts
    });
  }

  render() {
    return this.state.adverts.map(advert => {
      return __jsx("div", {
        key: advert.advertid,
        __self: this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 21,
          columnNumber: 16
        }
      }, __jsx("h3", {
        __self: this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 22,
          columnNumber: 11
        }
      }, advert.title), __jsx("p", {
        __self: this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 23,
          columnNumber: 11
        }
      }, advert.description), __jsx("p", {
        __self: this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 24,
          columnNumber: 11
        }
      }, advert.priceincents / 100), __jsx("img", {
        width: "200px",
        src: `data:image/jpeg;base64,${advert.image}`,
        __self: this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 25,
          columnNumber: 11
        }
      }));
    });
  }

}
class AdvertSearch extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor() {
    super();
    this.state = {
      searchQuery: "",
      searchResults: []
    };
    this.handleSearch = this.handleSearch.bind(this);
    this.handleSearchQuery = this.handleSearchQuery.bind(this);
  }

  handleSearchQuery(e) {
    this.setState({
      searchQuery: e.currentTarget.value
    });
  }

  handleSearch(e) {
    e.preventDefault();
    Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__["searchAdverts"])(this.state.searchQuery, res => {
      this.setState({
        searchResults: res
      });
    });
  }

  render() {
    return __jsx("div", {
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 52,
        columnNumber: 9
      }
    }, __jsx("input", {
      type: "text",
      placeholder: "Paie\u0161ka",
      onChange: e => {
        this.handleSearchQuery(e);
      },
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 53,
        columnNumber: 11
      }
    }), __jsx("button", {
      onClick: e => {
        this.handleSearch(e);
      },
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 54,
        columnNumber: 11
      }
    }, "Ie\u0161koti"), __jsx(AdvertsList, {
      adverts: this.state.searchResults,
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 55,
        columnNumber: 11
      }
    }));
  }

}

/***/ }),

/***/ "./components/header/head.js":
/*!***********************************!*\
  !*** ./components/header/head.js ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Head; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/head */ "next/head");
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_1__);
var _jsxFileName = "/home/ibragim/mclubUI/components/header/head.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;


const headContent = "";
class Head extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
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
    return __jsx(next_head__WEBPACK_IMPORTED_MODULE_1___default.a, {
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 20,
        columnNumber: 13
      }
    }, __jsx("title", {
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 21,
        columnNumber: 17
      }
    }, this.state.title), __jsx("meta", {
      name: "viewport",
      content: "initial-scale=1.0, width=device-width",
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 22,
        columnNumber: 17
      }
    }));
  }

}

/***/ }),

/***/ "./components/header/header.js":
/*!*************************************!*\
  !*** ./components/header/header.js ***!
  \*************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Header; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _header_head__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../header/head */ "./components/header/head.js");
/* harmony import */ var _header_menu__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../header/menu */ "./components/header/menu.js");
var _jsxFileName = "/home/ibragim/mclubUI/components/header/header.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;



class Header extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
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
    return [__jsx(_header_head__WEBPACK_IMPORTED_MODULE_1__["default"], {
      key: 0,
      title: this.state.title,
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 19,
        columnNumber: 13
      }
    }), __jsx(_header_menu__WEBPACK_IMPORTED_MODULE_2__["default"], {
      key: 1,
      __self: this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 20,
        columnNumber: 13
      }
    })];
  }

}

/***/ }),

/***/ "./components/header/menu.js":
/*!***********************************!*\
  !*** ./components/header/menu.js ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Menu; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../routes */ "./routes.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_routes__WEBPACK_IMPORTED_MODULE_1__);
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;


class Menu extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor() {
    super();
  }

  render() {
    return __jsx("div", null, __jsx("ul", null, __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_1__["Link"], {
      href: "/"
    }, __jsx("a", {
      title: "Pagrindinis"
    }, "Pagrindinis"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_1__["Link"], {
      href: "login"
    }, __jsx("a", {
      title: "Prisijungti"
    }, "Prisijungti"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_1__["Link"], {
      href: "register"
    }, __jsx("a", {
      title: "Sukurti paskyr\u0105"
    }, "Sukurti paskyr\u0105"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_1__["Link"], {
      href: "my-adverts"
    }, __jsx("a", {
      title: "Sukurti paskyr\u0105"
    }, "Mano skelbimai"))), __jsx("li", null, __jsx(_routes__WEBPACK_IMPORTED_MODULE_1__["Link"], {
      href: "user"
    }, __jsx("a", {
      title: "Mano paskyra"
    }, "Mano paskyra")))));
  }

}

/***/ }),

/***/ "./pages/my-adverts/index.js":
/*!***********************************!*\
  !*** ./pages/my-adverts/index.js ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_adverts_advertSearch__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/adverts/advertSearch */ "./components/adverts/advertSearch.js");
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../routes */ "./routes.js");
/* harmony import */ var _routes__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_routes__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;






class MyAdvertsList extends _components_adverts_advertSearch__WEBPACK_IMPORTED_MODULE_1__["AdvertsList"] {
  constructor(props) {
    super(props);
  }

  render() {
    return this.state.adverts.map(advert => {
      return __jsx("div", {
        key: advert.advertid
      }, __jsx("h3", null, advert.title), __jsx("p", null, advert.description), __jsx("p", null, advert.priceincents / 100), __jsx("p", null, advert.category), __jsx("img", {
        width: "200px",
        src: `data:image/jpeg;base64,${advert.image}`
      }), __jsx(_routes__WEBPACK_IMPORTED_MODULE_3__["Link"], {
        href: "my-adverts/edit",
        params: {
          id: advert.advertid
        }
      }, __jsx("a", null, "Redaguoti")), __jsx("a", {
        href: "#delete",
        style: {
          marginLeft: '10px'
        },
        onClick: e => {
          this.props.onAdvertDelete(e, advert.advertid);
        }
      }, "I\u0161trinti"));
    });
  }

}

class MyAdverts extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor() {
    super();
    this.handleDelete = this.handleDelete.bind(this);
    this.state = {
      adverts: []
    };
  }

  componentDidMount() {
    Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_2__["getMyAdverts"])(res => {
      this.setState({
        adverts: res
      });
    });
  }

  handleDelete(e, advertid) {
    e.preventDefault();
    Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_2__["deleteAdvert"])(advertid, res => {
      const noDeletedElement = this.state.adverts.filter(advert => advert.advertid !== advertid);
      this.setState({
        adverts: noDeletedElement
      });
    });
  }

  render() {
    return __jsx("div", null, __jsx("h1", null, "Mano skelbimai"), __jsx(_routes__WEBPACK_IMPORTED_MODULE_3__["Link"], {
      href: "my-adverts/add"
    }, __jsx("a", null, "\u012Ed\u0117ti skelbim\u0105")), __jsx(MyAdvertsList, {
      onAdvertDelete: (e, advertid) => {
        this.handleDelete(e, advertid);
      },
      adverts: this.state.adverts
    }));
  }

}

/* harmony default export */ __webpack_exports__["default"] = (() => {
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_4__["default"], {
    key: 0,
    title: "Mano skelbimai"
  }), __jsx(MyAdverts, {
    key: 1
  })];
});

/***/ }),

/***/ "./routes.js":
/*!*******************!*\
  !*** ./routes.js ***!
  \*******************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

const routes = module.exports = __webpack_require__(/*! next-routes-with-locale */ "next-routes-with-locale")({
  locale: 'lt'
});

routes.add('about', 'lt', 'apie').add('login', 'lt', '/prisijungti', 'auth/login').add('register', 'lt', '/registruotis', 'auth/register').add('my-adverts', 'lt', '/mano-skelbimai').add('my-adverts/add', 'lt', '/mano-skelbimai/prideti', '/my-adverts/add').add('my-adverts/edit', 'lt', '/mano-skelbimai/redaguoti', '/my-adverts/edit').add('user', 'lt', '/paskyra');

/***/ }),

/***/ 5:
/*!*****************************************!*\
  !*** multi ./pages/my-adverts/index.js ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /home/ibragim/mclubUI/pages/my-adverts/index.js */"./pages/my-adverts/index.js");


/***/ }),

/***/ "axios":
/*!************************!*\
  !*** external "axios" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("axios");

/***/ }),

/***/ "next-routes-with-locale":
/*!******************************************!*\
  !*** external "next-routes-with-locale" ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next-routes-with-locale");

/***/ }),

/***/ "next/head":
/*!****************************!*\
  !*** external "next/head" ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/head");

/***/ }),

/***/ "next/router":
/*!******************************!*\
  !*** external "next/router" ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/router");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react");

/***/ }),

/***/ "react-cookie":
/*!*******************************!*\
  !*** external "react-cookie" ***!
  \*******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-cookie");

/***/ })

/******/ });
//# sourceMappingURL=my-adverts.js.map