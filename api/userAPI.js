import API from './api'

export function getMyProfile(callback) {
    API.get('/user/profile/me')
      .then(res => {
        callback(res.data.profile)
      })
}

export function getBookmarkedAdverts(callback) {
  API.get('/adverts/bookmarked')
  .then(res => {
    callback(false, res.data.adverts)
  })
  .catch(err => {
    callback(true, err.response.data.error)
  })
}

export function bookmarkAdvert(advertid, callback) {
  API.post('/user/ad_bookmark', {
    advertid: advertid
  })
  .then(res => {
    callback(false, res.data.success)
  })
  .catch(err => {
    callback(true, err.response.data.error)
  })
}

export function editProfile(details, callback) {
  API.put('/user/profile', {
    profile: {
      name: details.name,
      surname: details.surname,
      phone: details.phone
    }
  })
  .then(res => {
    callback(false, res.data.success)
  })
  .catch(error => {
    callback(true, error.response.data.error)
  })
}

export function deleteProfile(password, callback) {
  API.delete('/user/profile', {
    data: {
      password: password
    }
  })
  .then(res => {
    callback(false, res.data.success)
  })
  .catch(err => {
    callback(true, err.response.data.error)
  })
}

export function removeAdvertbookmark(advertid, callback) {
  API.delete('/user/ad_bookmark', {
    data: {
      advertid: advertid
    }
  })
  .then(res => {
    callback(false, res.data.success)
  })
  .catch(error => {
    console.log(error)
    callback(true, error.response.data.error)
  })
}