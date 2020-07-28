import API from './api'

export function searchAdverts(query, callback) {
  API.get('/adverts/search', {
    params: query
  })
    .then(res => {
      callback(res.data.adverts)
    })
}

export function getLatestAdverts(callback) {
  API.get('/adverts/latest')
    .then(res => {
      callback(res.data.adverts)
    })
}

export function getMyAdverts(cursor, callback) {
  API.get('/adverts/my', {
    params: cursor
  })
    .then(res => {
      callback(res.data.adverts)
    })
}

export function getAdvert(advertid, callback) {
  API.get('/adverts/advert', {
    params: {
      advertid: advertid
    }
  })
    .then(res => {
      callback(res.data.advert)
    })
}

export function loadCategories(callback) {
  API.get('/adverts/categories')
    .then(res => {
      callback(res.data.categories)
    })
}

export function postAdvert(advert, callback) {
  API.post('/adverts/advert', {
    advert: advert
  })
    .then(res => {
      callback(false, res.data.success)
    })
    .catch(error => {
      callback(true, error.response.data.error)
    })
}

export function editAdvert(advert, callback) {
  API.put('/adverts/advert', {
    advert: advert
  })
    .then(res => {
      callback(res.data.success)
    })
}

export function deleteAdvert(advertid, callback) {
  API.delete('/adverts/advert', {
    params: {
      advertid: advertid
    }
  })
  .then(res => {
      callback(res.data.success.message)
  })
  .catch(error => {
      callback(error.response.data.error.message)
  })
}

export function addAdditionalAdvertImage(advertid, images, callback) {
  API.post('/adverts/advert/pictures', {
    advert: {
      advertid: advertid,
      images: images
    }
  })
    .then(res => {
      callback(false, res.data.success)
    })
    .catch(err => {
      callback(true, err.response.data.error.message)
    })
}

export function deleteAdvertImage(advertid, imgIndex, callback) {
  API.delete('/adverts/advert/pictures', {
    data: {
      advert: {
        advertid: advertid,
        imgid: imgIndex
      }
    }
  })
    .then(res => {
      callback(res.data.success)
    })
}

export function reorderAdvertImages(advertid, imgOrder, callback) {
  API.put('/adverts/advert/pictures', {
    advert: {
      advertid: advertid,
      imgOrder: imgOrder
    }
  })
    .then(res => {
      callback(res.data.success)
    })
}