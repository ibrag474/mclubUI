webpackHotUpdate("static/development/pages/my-adverts.js",{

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
  _api__WEBPACK_IMPORTED_MODULE_0__["default"]["delete"]('/adverts/advert', {
    params: {
      advertid: advertid
    }
  }).then(function (res) {
    callback(res.data.success);
  });
}
function addAdditionalAdvertImage(advertid, images, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].post('/adverts/advert/pictures', {
    advert: {
      advertid: advertid,
      images: images
    }
  }).then(function (res) {
    callback(res.data.success);
  });
}
function deleteAdvertImage(advertid, imgIndex, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"]["delete"]('/adverts/advert/pictures', {
    data: {
      advert: {
        advertid: advertid,
        imgid: imgIndex
      }
    }
  }).then(function (res) {
    callback(res.data.success);
  });
}
function reorderAdvertImages(advertid, imgOrder, callback) {
  _api__WEBPACK_IMPORTED_MODULE_0__["default"].put('/adverts/advert/pictures', {
    advert: {
      advertid: advertid,
      imgOrder: imgOrder
    }
  }).then(function (res) {
    callback(res.data.success);
  });
}

/***/ })

})
//# sourceMappingURL=my-adverts.js.320ee6c748c21b70aae9.hot-update.js.map