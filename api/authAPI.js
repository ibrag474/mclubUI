import API from '../api/api'

export function login(credentials, callback) {
    API.post('/auth/login', {
        email: credentials.email,
        password: credentials.password
    })
    .then(res => {
        callback(false,res.data.success)
    })
    .catch(function (error) {
        callback(true, error.response.data.error)
    })
} 

export function loginWithFacebook(accessToken, callback) {
    API.post('auth/facebook', {}, {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    })
    .then(res => {
        callback(false, res.data.success)
    })
    .catch(error => {
        callback(true, error.response.data.error)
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
        alert(error.response.data.error.message + " " + error.response.data.error.exception)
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

export function sendEmailConfirmationUrl(email, callback) {
    API.post('/auth/resend_email_confirmation', {
        email: email
    })
    .then(res => {
        callback(false, res.data.success.message)
    })
    .catch(error => {
        callback(true, error.response.data.error)
    })
}

export function resetPassword(code, password, callback) {
    API.post('/auth/reset_password', {
        code: code,
        password: password
    })
    .then(res => {
        callback(res.data.success.message)
    })
    .catch(error => {
        alert(error.response.data.error.message)
    })
}