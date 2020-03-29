webpackHotUpdate("static/development/pages/user.js",{

/***/ "./api/userAPI.js":
/*!************************!*\
  !*** ./api/userAPI.js ***!
  \************************/
/*! exports provided: getMyProfile, editProfile */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMyProfile", function() { return getMyProfile; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "editProfile", function() { return editProfile; });
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ "./api/api.js");

function getMyProfile(callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/user/profile/me').then(function (res) {
    callback(res.data.profile);
  });
}
function editProfile(details, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].put('/user/profile', {
    profile: {
      name: details.name,
      surname: details.surname,
      phone: details.phone
    }
  }).then(function (res) {
    callback(res.data.success);
  });
}

/***/ })

})
//# sourceMappingURL=user.js.b082cbc426b449767792.hot-update.js.map