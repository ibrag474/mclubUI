import API from './api'

function searchAdverts(query, callback) {
  API.get('/adverts/search', {
    params: {
      query: query,
    }
  })
    .then(res => {
      callback(res.data.adverts)
    })
}

function getMyAdverts(callback) {
  API.get('/adverts/my')
    .then(res => {
      callback(res.data.adverts)
    })
}

function getAdvert(advertid, callback) {
  API.get('/adverts/advert', {
    params: {
      advertid: advertid
    }
  })
  .then(res => {
    callback(res.data.advert)
  })
}

function postAdvert(advert, callback) {
  API.post('/adverts/advert', {
    advert: advert
  })
  .then(res => {
    callback(res.data.success)
  })
}

function editAdvert(advert, callback) {
  API.put('/adverts/advert', {
      advert: advert
  })
  .then(res => {
    callback(res.data.success)
  })
}

function deleteAdvert(advertid, callback) {
  API.delete('/adverts/advert', {
    params: {
      advertid: advertid
    }
  })
  .then(res => {
    callback(res.data.success)
  })
}

export { searchAdverts, getMyAdverts, getAdvert, postAdvert, editAdvert, deleteAdvert }