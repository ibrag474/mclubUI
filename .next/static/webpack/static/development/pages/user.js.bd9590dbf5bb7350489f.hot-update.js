webpackHotUpdate("static/development/pages/user.js",{

/***/ "./api/userAPI.js":
/*!************************!*\
  !*** ./api/userAPI.js ***!
  \************************/
/*! exports provided: getMyProfile */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMyProfile", function() { return getMyProfile; });
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ "./api/api.js");


function getMyProfile(callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/user/profile/me').then(function (res) {
    callback(res.data.profile);
  });
}



/***/ })

})
//# sourceMappingURL=user.js.bd9590dbf5bb7350489f.hot-update.js.map