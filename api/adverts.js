import API from '../api/api'

function searchAdverts(query, callback) {
    API.get('/adverts/search', {
        params: {
          query: query
        }
      })
      .then(res => {
        callback(res.data.adverts)
      })
}

export {searchAdverts}