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

/***/ "./api/authAPI.js":
/*!************************!*\
  !*** ./api/authAPI.js ***!
  \************************/
/*! exports provided: login, register */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "login", function() { return login; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "register", function() { return register; });
/* harmony import */ var _api_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/api */ "./api/api.js");

function login(credentials, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/auth/login', {
    email: credentials.email,
    password: credentials.password
  }).then(res => {
    callback(res.data.success);
  });
}
function register(credentials, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/auth/register', {
    email: credentials.email,
    password: credentials.password,
    name: credentials.name,
    surname: credentials.surname
  }).then(res => {
    callback(res.data.success);
  });
}

/***/ }),

/***/ "./components/auth/passwordInput.js":
/*!******************************************!*\
  !*** ./components/auth/passwordInput.js ***!
  \******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return PasswordInput; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _jsxFileName = "/home/ibragim/mclubUI/components/auth/passwordInput.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;


function checkPswd(pswd, repswd) {
  let data = {};

  if (pswd.length < 8) {
    data.text = 'Slaptažodis per trumpas, ' + (8 - pswd.length) + ' liko simbolių.';
    data.color = 'red';
  } else if (repswd.length == 0) {
    data.text = 'Tinkamas slaptažodis.';
    data.color = 'green';
  } else {
    if (repswd === pswd) {
      data.text = 'Slaptažodžiai sutampa.';
      data.color = 'green';
    } else {
      data.text = 'Slaptažodžiai nesutampa!';
      data.color = 'red';
    }
  }

  return data;
}

class PasswordInput extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor(props) {
    super(props);
    this.handlePswdChange = this.handlePswdChange.bind(this);
    this.handleRePswdChange = this.handleRePswdChange.bind(this);
  }

  handlePswdChange(event) {
    this.props.onPswdChange(event.currentTarget.value);
  }

  handleRePswdChange(event) {
    this.props.onRePswdChange(event.currentTarget.value);
  }

  render() {
    const pswd = this.props.pswd;
    const repswd = this.props.repswd;
    const pswdData = checkPswd(pswd, repswd);
    const inputStyle = {
      margin: '0px 0px'
    };
    return __jsx("div", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 44
      },
      __self: this
    }, __jsx("input", {
      style: inputStyle,
      id: "pswd",
      name: "password",
      type: "password",
      placeholder: "Password",
      onChange: this.handlePswdChange,
      defaultValue: pswd,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 45
      },
      __self: this
    }), __jsx("p", {
      className: "pswdInfo",
      style: {
        color: pswdData.color
      },
      __source: {
        fileName: _jsxFileName,
        lineNumber: 46
      },
      __self: this
    }, pswdData.text), __jsx("input", {
      type: "password",
      placeholder: "\u012Eveskite slapta\u017Eod\u012F dar kart\u0105",
      onChange: this.handleRePswdChange,
      defaultValue: repswd,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 47
      },
      __self: this
    }));
  }

}

/***/ }),

/***/ "./pages/auth/register.js":
/*!********************************!*\
  !*** ./pages/auth/register.js ***!
  \********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api_authAPI__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../api/authAPI */ "./api/authAPI.js");
/* harmony import */ var _components_auth_passwordInput__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/auth/passwordInput */ "./components/auth/passwordInput.js");
var _jsxFileName = "/home/ibragim/mclubUI/pages/auth/register.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement;





String.prototype.capitalize = function () {
  return this.charAt(0).toUpperCase() + this.slice(1);
};

class Register extends react__WEBPACK_IMPORTED_MODULE_0___default.a.Component {
  constructor() {
    super();
    this.handleNameChange = this.handleNameChange.bind(this);
    this.handleSurnameChange = this.handleSurnameChange.bind(this);
    this.handleEmailChange = this.handleEmailChange.bind(this);
    this.handlePswdChange = this.handlePswdChange.bind(this);
    this.handleRePswdChange = this.handleRePswdChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.state = {
      email: "",
      password: "",
      repassword: "",
      name: "",
      surname: ""
    };
  }

  handleNameChange(e) {
    this.setState({
      name: e.currentTarget.value
    });
  }

  handleSurnameChange(e) {
    this.setState({
      surname: e.currentTarget.value
    });
  }

  handleEmailChange(e) {
    this.setState({
      email: e.currentTarget.value
    });
  }

  handlePswdChange(pswd) {
    this.setState({
      password: pswd
    });
  }

  handleRePswdChange(pswd) {
    this.setState({
      repassword: pswd
    });
  }

  handleSubmit(e) {
    e.preventDefault();

    if (this.state.repassword === this.state.password && this.state.password.length >= 8) {
      this.state.name = this.state.name.capitalize();
      this.state.surname = this.state.surname.capitalize();
      Object(_api_authAPI__WEBPACK_IMPORTED_MODULE_2__["register"])(this.state, res => {
        next_router__WEBPACK_IMPORTED_MODULE_1___default.a.push('/auth/login');
      });
    }
  }

  render() {
    return __jsx("div", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 55
      },
      __self: this
    }, __jsx("h1", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 56
      },
      __self: this
    }, "Sukurti paskyr\u0105"), __jsx("form", {
      onSubmit: this.handleSubmit,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 57
      },
      __self: this
    }, __jsx("input", {
      name: "name",
      type: "text",
      placeholder: "Vardas",
      onChange: this.handleNameChange,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 58
      },
      __self: this
    }), __jsx("input", {
      name: "surname",
      type: "text",
      placeholder: "Pavard\u0117",
      onChange: this.handleSurnameChange,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 59
      },
      __self: this
    }), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 59
      },
      __self: this
    }), __jsx("input", {
      name: "email",
      type: "email",
      placeholder: "El. pa\u0161tas",
      onChange: this.handleEmailChange,
      required: true,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 60
      },
      __self: this
    }), __jsx("br", {
      __source: {
        fileName: _jsxFileName,
        lineNumber: 60
      },
      __self: this
    }), __jsx(_components_auth_passwordInput__WEBPACK_IMPORTED_MODULE_3__["default"], {
      pswd: this.state.password,
      repswd: this.state.repassword,
      onPswdChange: this.handlePswdChange,
      onRePswdChange: this.handleRePswdChange,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 61
      },
      __self: this
    }), __jsx("input", {
      type: "submit",
      value: "Sukurti paskyr\u0105",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 62
      },
      __self: this
    })));
  }

}

/* harmony default export */ __webpack_exports__["default"] = (() => {
  return __jsx(Register, {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 71
    },
    __self: undefined
  });
});

/***/ }),

/***/ 3:
/*!**************************************!*\
  !*** multi ./pages/auth/register.js ***!
  \**************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /home/ibragim/mclubUI/pages/auth/register.js */"./pages/auth/register.js");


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
//# sourceMappingURL=register.js.map