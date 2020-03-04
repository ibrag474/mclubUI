webpackHotUpdate("static/development/pages/my-adverts.js",{

/***/ "./api/advertsAPI.js":
/*!***************************!*\
  !*** ./api/advertsAPI.js ***!
  \***************************/
/*! exports provided: searchAdverts, getMyAdverts, getAdvert, postAdvert, editAdvert */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "searchAdverts", function() { return searchAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMyAdverts", function() { return getMyAdverts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAdvert", function() { return getAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "postAdvert", function() { return postAdvert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "editAdvert", function() { return editAdvert; });
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ "./api/api.js");


function searchAdverts(query, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/search', {
    params: {
      query: query
    }
  }).then(function (res) {
    callback(res.data.adverts);
  });
}

function getMyAdverts(callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/my').then(function (res) {
    callback(res.data.adverts);
  });
}

function getAdvert(advertid, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].get('/adverts/advert', {
    params: {
      advertid: advertid
    }
  }).then(function (res) {
    callback(res.data.advert);
  });
}

function postAdvert(advert, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/adverts/advert', {
    advert: advert
  }).then(function (res) {
    callback(res.data.success);
  });
}

function editAdvert(advert, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].put('/adverts/advert', {
    advert: advert
  }).then(function (res) {
    callback(res.data.success);
  });
}

function deleteAdvert(advertid, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].put('/adverts/advert', {
    params: {
      advertid: advertid
    }
  }).then(function (res) {
    callback(res.data.success);
  });
}



/***/ })

})
//# sourceMappingURL=my-adverts.js.c9e8d4d4b58bca9e2b77.hot-update.js.map