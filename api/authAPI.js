import API from '../api/api'

export function login(credentials, callback) {
    API.post('/auth/login', {
        email: credentials.email,
        password: credentials.password
    })
    .then(res => {
        callback(res.data.success)
    })
    .catch(function (error) {
        alert(error.response.data.error.message)
    })
} 

export function register(credentials, callback) {
    API.post('/auth/register', {
        email: credentials.email,
        password: credentials.password,
        name: credentials.name,
        surname: credentials.surname,
        phone: credentials.phone
    })
    .then(res => {
        callback(res.data.success)
    })
    .catch(function (error) {
        alert(error.response.data.error.message)
    })
}

export function confirmEmail(code, callback) {
    API.post('/auth/confirm_email', {
        code: code
    })
    .then(res => {
        callback({success: {}})
    })
}

export function sendPswdResetEmail(email, callback) {
    API.post('/auth/forgot_password', {
        email: email
    })
    .then(res => {
        callback(res.data.success.message)
    })
    .catch(error => {
        alert(error.response.data.error.message)
    })
}