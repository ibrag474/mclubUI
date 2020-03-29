webpackHotUpdate("static/development/pages/user.js",{

/***/ "./pages/user/index.js":
/*!*****************************!*\
  !*** ./pages/user/index.js ***!
  \*****************************/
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
/* harmony import */ var _api_userAPI__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../api/userAPI */ "./api/userAPI.js");
/* harmony import */ var _components_header_header__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../components/header/header */ "./components/header/header.js");
/* harmony import */ var _components_user_editProfileForm__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/user/editProfileForm */ "./components/user/editProfileForm.js");
/* harmony import */ var _components_user_deleteProfileForm__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/user/deleteProfileForm */ "./components/user/deleteProfileForm.js");






var _jsxFileName = "/home/ibragim/mclubUI/pages/user/index.js";
var __jsx = react__WEBPACK_IMPORTED_MODULE_6___default.a.createElement;






var UserProfile = /*#__PURE__*/function (_React$Component) {
  Object(_babel_runtime_corejs2_helpers_esm_inherits__WEBPACK_IMPORTED_MODULE_5__["default"])(UserProfile, _React$Component);

  function UserProfile() {
    var _this;

    Object(_babel_runtime_corejs2_helpers_esm_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, UserProfile);

    _this = Object(_babel_runtime_corejs2_helpers_esm_possibleConstructorReturn__WEBPACK_IMPORTED_MODULE_2__["default"])(this, Object(_babel_runtime_corejs2_helpers_esm_getPrototypeOf__WEBPACK_IMPORTED_MODULE_3__["default"])(UserProfile).call(this));
    _this.handleEditProfileBtn = _this.handleEditProfileBtn.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this));
    _this.updateDetails = _this.updateDetails.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this));
    _this.toggleDeleteForm = _this.toggleDeleteForm.bind(Object(_babel_runtime_corejs2_helpers_esm_assertThisInitialized__WEBPACK_IMPORTED_MODULE_4__["default"])(_this));
    _this.state = {
      profile: {
        name: "",
        surname: "",
        email: "",
        phone: ""
      },
      showEditProfileForm: false,
      showDeleteProfileForm: false
    };
    return _this;
  }

  Object(_babel_runtime_corejs2_helpers_esm_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(UserProfile, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;

      Object(_api_userAPI__WEBPACK_IMPORTED_MODULE_7__["getMyProfile"])(function (res) {
        _this2.setState({
          profile: res
        });
      });
    }
  }, {
    key: "handleEditProfileBtn",
    value: function handleEditProfileBtn(e) {
      e.currentTarget.style.display = "none";
      this.setState({
        showEditProfileForm: true
      });
    }
  }, {
    key: "toggleDeleteForm",
    value: function toggleDeleteForm(show) {
      this.setState({
        showDeleteProfileForm: show
      });
    }
  }, {
    key: "updateDetails",
    value: function updateDetails(profile) {
      this.setState({
        profile: profile
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this3 = this;

      return __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 41
        },
        __self: this
      }, __jsx("h3", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 42
        },
        __self: this
      }, "".concat(this.state.profile.name, " ").concat(this.state.profile.surname)), __jsx("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 43
        },
        __self: this
      }, __jsx("h4", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 44
        },
        __self: this
      }, "Kontaktai"), __jsx("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 45
        },
        __self: this
      }, this.state.profile.email), __jsx("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 46
        },
        __self: this
      }, this.state.profile.phone)), this.state.showEditProfileForm ? __jsx(_components_user_editProfileForm__WEBPACK_IMPORTED_MODULE_9__["EditProfileForm"], {
        profile: this.state.profile,
        onProfileUpdate: this.updateDetails,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 49
        },
        __self: this
      }) : __jsx("button", {
        onClick: this.handleEditProfileBtn,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 50
        },
        __self: this
      }, "Tvarkyti profil\u012F"), this.state.showDeleteProfileForm ? __jsx(_components_user_deleteProfileForm__WEBPACK_IMPORTED_MODULE_10__["default"], {
        toggleDeleteDialog: this.toggleDeleteForm,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 52
        },
        __self: this
      }) : __jsx("button", {
        onClick: function onClick() {
          _this3.toggleDeleteForm(true);
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 53
        },
        __self: this
      }, "I\u0161trinti paskyr\u0105"));
    }
  }]);

  return UserProfile;
}(react__WEBPACK_IMPORTED_MODULE_6___default.a.Component);

/* harmony default export */ __webpack_exports__["default"] = (function () {
  return [__jsx(_components_header_header__WEBPACK_IMPORTED_MODULE_8__["default"], {
    key: 0,
    title: "Mano paskyra",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 61
    },
    __self: this
  }), __jsx(UserProfile, {
    key: 1,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 62
    },
    __self: this
  })];
});

/***/ })

})
//# sourceMappingURL=user.js.00839ea7de5e884fbce7.hot-update.js.map