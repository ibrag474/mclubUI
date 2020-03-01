webpackHotUpdate("static/development/pages/index.js",{

/***/ "./api/adverts.js":
/*!************************!*\
  !*** ./api/adverts.js ***!
  \************************/
/*! exports provided: searchAdverts */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "searchAdverts", function() { return searchAdverts; });
/* harmony import */ var _api_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../api/api */ "./api/api.js");


function searchAdverts(query, callback) {
  _api_api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/search', {
    params: {
      query: query
    }
  }).then(function (res) {
    return res.data.adverts;
  });
}



/***/ })

})
//# sourceMappingURL=index.js.d65a321fb1f5f1188195.hot-update.js.map