import API from './api'

export function getMyProfile(callback) {
    API.get('/user/profile/me')
      .then(res => {
        callback(res.data.profile)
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
    callback(res.data.success)
  })
}

export function deleteProfile(callback) {
  API.delete('/user/profile')
  .then(res => {
    callback(res.data.success)
  })
}