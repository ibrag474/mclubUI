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
/******/ 	return __webpack_require__(__webpack_require__.s = 3);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./api/advertsAPI.js":
/*!***************************!*\
  !*** ./api/advertsAPI.js ***!
  \***************************/
/*! exports provided: searchAdverts, getMyAdverts, getAdvert, postAdvert, editAdvert, deleteAdvert */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "searchAdverts", function() { return searchAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMyAdverts", function() { return getMyAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAdvert", function() { return getAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "postAdvert", function() { return postAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "editAdvert", function() { return editAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "deleteAdvert", function() { return deleteAdvert; });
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
  if (error.response.status == 401) {
    const {
      pathname
    } = next_router__WEBPACK_IMPORTED_MODULE_1___default.a;

    if (pathname != '/auth/login') {
      next_router__WEBPACK_IMPORTED_MODULE_1___default.a.push('/auth/login');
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
      path: '/',
      maxAge: 895,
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

/***/ "./components/adverts/advertForm.js":
/*!******************************************!*\
  !*** ./components/adverts/advertForm.js ***!
  \******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return AdvertForm; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");
var _jsxFileName = "/home/ibragim/mclubUI/components/adverts/advertForm.js";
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
      category: 0
    };
  }

  componentDidMount() {
    if (this.props.advertid != null) {
      Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_1__["getAdvert"])(this.props.advertid, res => {
        this.setState({
          title: res.title,
          description: res.description,
          priceincents: res.priceincents,
          category: res.category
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
      priceincents: e.currentTarget.value * 100
    });
  }

  handleCategory(e) {
    this.setState({
      category: e.currentTarget.value
    });
  }

  handleOnSubmit(e) {
    e.preventDefault();
    this.props.onFormSubmit(this.state);
  }

  render() {
    return __jsx("div", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 51
      },
      __self: this
    }, __jsx("form", {
      onSubmit: this.handleOnSubmit,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 52
      },
      __self: this
    }, __jsx("input", {
      name: "title",
      type: "text",
      placeholder: "Antra\u0161t\u0117",
      onChange: this.handleTitleChange,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 53
      },
      __self: this
    }), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 53
      },
      __self: this
    }), __jsx("textarea", {
      rows: "5",
      cols: "50",
      name: "description",
      type: "text",
      placeholder: "Apra\u0161ymas",
      onChange: this.handleDescriptionChange,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 54
      },
      __self: this
    }), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 55
      },
      __self: this
    }), __jsx("input", {
      name: "priceincents",
      type: "text",
      placeholder: "Kaina",
      onChange: this.handlePriceChange,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 55
      },
      __self: this
    }), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 56
      },
      __self: this
    }), __jsx("select", {
      name: "category",
      onChange: this.handleCategory,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 56
      },
      __self: this
    }, __jsx("option", {
      value: 0,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 57
      },
      __self: this
    }, "Kategorija 1"), __jsx("option", {
      value: 1,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 58
      },
      __self: this
    }, "Kategorija 2")), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 59
      },
      __self: this
    }), __jsx("input", {
      type: "submit",
      value: "Paskelbti",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 60
      },
      __self: this
    })));
  }

}

/***/ }),

/***/ "./pages/my-adverts/edit.js":
/*!**********************************!*\
  !*** ./pages/my-adverts/edit.js ***!
  \**********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api_advertsAPI__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../api/advertsAPI */ "./api/advertsAPI.js");
/* harmony import */ var _components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/adverts/advertForm */ "./components/adverts/advertForm.js");
var _jsxFileName = "/home/ibragim/mclubUI/pages/my-adverts/edit.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;






class EditAdvertForm extends _components_adverts_advertForm__WEBPACK_IMPORTED_MODULE_3__["default"] {
  render() {
    return __jsx("div", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 10
      },
      __self: this
    }, __jsx("form", {
      onSubmit: this.handleOnSubmit,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 11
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
        lineNumber: 12
      },
      __self: this
    }), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 12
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
        lineNumber: 13
      },
      __self: this
    }), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 14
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
        lineNumber: 14
      },
      __self: this
    }), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 15
      },
      __self: this
    }), __jsx("input", {
      type: "submit",
      value: "Paskelbti",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 15
      },
      __self: this
    })));
  }

}

class EditAdvert extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props) {
    super(props);
    this.handleOnSubmit = this.handleOnSubmit.bind(this);
    this.state = {
      query: {}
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
    Object(_api_advertsAPI__WEBPACK_IMPORTED_MODULE_2__["editAdvert"])(params, res => {
      next_router__WEBPACK_IMPORTED_MODULE_1___default.a.push('/my-adverts');
    });
  }

  render() {
    return __jsx("div", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 43
      },
      __self: this
    }, __jsx("h1", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 44
      },
      __self: this
    }, "Redaguojamas skelbimas [ID=", this.state.query.id, "]"), __jsx(EditAdvertForm, {
      onFormSubmit: this.handleOnSubmit,
      advertid: this.props.query.id,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 45
      },
      __self: this
    }));
  }

}

/* harmony default export */ __webpack_exports__["default"] = (() => {
  const router = Object(next_router__WEBPACK_IMPORTED_MODULE_1__["useRouter"])();
  return __jsx(EditAdvert, {
    query: router.query,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 54
    },
    __self: undefined
  });
});

/***/ }),

/***/ 3:
/*!****************************************!*\
  !*** multi ./pages/my-adverts/edit.js ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /home/ibragim/mclubUI/pages/my-adverts/edit.js */"./pages/my-adverts/edit.js");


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
//# sourceMappingURL=edit.js.map