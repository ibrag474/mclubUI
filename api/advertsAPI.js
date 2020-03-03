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

export { searchAdverts, getMyAdverts }