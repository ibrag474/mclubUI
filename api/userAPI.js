import API from './api'

function getMyProfile(callback) {
    API.get('/user/profile/me')
      .then(res => {
        callback(res.data.profile)
      })
  }

export { getMyProfile }