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
/******/ 	return __webpack_require__(__webpack_require__.s = 4);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./api/advertsAPI.js":
/*!***************************!*\
  !*** ./api/advertsAPI.js ***!
  \***************************/
/*! exports provided: searchAdverts, getMyAdverts */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "searchAdverts", function() { return searchAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMyAdverts", function() { return getMyAdverts; });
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
/* harmony import */ var _api_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/auth */ "./api/auth.js");



const axiosInstance = axios__WEBPACK_IMPORTED_MODULE_0___default.a.create({
  baseURL: `http://192.168.1.235:8080/`
});
axiosInstance.interceptors.request.use(function (config) {
  let token = new _api_auth__WEBPACK_IMPORTED_MODULE_2__["default"]();
  config.headers.token = token.getToken();
  return config;
});
axiosInstance.interceptors.response.use(function (response) {
  return response;
}, function (error) {
  if (error.response.status) {
    const {
      pathname
    } = next_router__WEBPACK_IMPORTED_MODULE_1___default.a;

    if (pathname != '/login') {
      next_router__WEBPACK_IMPORTED_MODULE_1___default.a.push('/login');
    }
  }

  return Promise.reject(error);
});
/* harmony default export */ __webpack_exports__["default"] = (axiosInstance);

/***/ }),

/***/ "./api/auth.js":
/*!*********************!*\
  !*** ./api/auth.js ***!
  \*********************/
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

  setToken(token) {
    this.cookies.set('auth', token, {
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
        __source: {
          fileName: _jsxFileName,
          lineNumber: 21
        },
        __self: this
      }, __jsx("h3", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 22
        },
        __self: this
      }, advert.title), __jsx("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 23
        },
        __self: this
      }, advert.description), __jsx("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 24
        },
        __self: this
      }, advert.priceincents), __jsx("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 25
        },
        __self: this
      }, advert.category));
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
      __source: {
        fileName: _jsxFileName,
        lineNumber: 52
      },
      __self: this
    }, __jsx("input", {
      type: "text",
      placeholder: "Paie\u0161ka",
      onChange: e => {
        this.handleSearchQuery(e);
      },
      __source: {
        fileName: _jsxFileName,
        lineNumber: 53
      },
      __self: this
    }), __jsx("button", {
      onClick: e => {
        this.handleSearch(e);
      },
      __source: {
        fileName: _jsxFileName,
        lineNumber: 54
      },
      __self: this
    }, "Ie\u0161koti"), __jsx(AdvertsList, {
      adverts: this.state.searchResults,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 55
      },
      __self: this
    }));
  }

}

/***/ }),

/***/ "./pages/my-adverts.js":
/*!*****************************!*\
  !*** ./pages/my-adverts.js ***!
  \*****************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return MyAdverts; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_adverts_advertSearch__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/adverts/advertSearch */ "./components/adverts/advertSearch.js");
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/advertsAPI */ "./api/advertsAPI.js");
var _jsxFileName = "/home/ibragim/mclubUI/pages/my-adverts.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;



class MyAdverts extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor() {
    super();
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

  render() {
    return __jsx("div", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 19
      },
      __self: this
    }, __jsx("h1", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 20
      },
      __self: this
    }, "Mano skelbimai"), __jsx(_components_adverts_advertSearch__WEBPACK_IMPORTED_MODULE_1__["AdvertsList"], {
      adverts: this.state.adverts,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 21
      },
      __self: this
    }));
  }

}

/***/ }),

/***/ 4:
/*!***********************************!*\
  !*** multi ./pages/my-adverts.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /home/ibragim/mclubUI/pages/my-adverts.js */"./pages/my-adverts.js");


/***/ }),

/***/ "axios":
/*!************************!*\
  !*** external "axios" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("axios");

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