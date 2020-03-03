webpackHotUpdate("static/development/pages/my-adverts.js",{

/***/ "./api/adverts.js":
/*!************************!*\
  !*** ./api/adverts.js ***!
  \************************/
/*! exports provided: searchAdverts, getMyAdverts */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "searchAdverts", function() { return searchAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMyAdverts", function() { return getMyAdverts; });
/* harmony import */ var _api_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/api */ "./api/api.js");


function searchAdverts(context, query, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/search', {
    params: {
      query: query,
      context: context
    }
  }).then(function (res) {
    callback(res.data.adverts);
  });
}

function getMyAdverts(context, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/my', {
    params: {
      context: context
    }
  }).then(function (res) {
    callback(res.data.adverts);
  });
}



/***/ })

})
//# sourceMappingURL=my-adverts.js.35ce21fa3478ff1c8151.hot-update.js.map