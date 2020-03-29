import API from '../api/api'

export function login(credentials, callback) {
    API.post('/auth/login', {
        email: credentials.email,
        password: credentials.password
    })
    .then(res => {
        callback(res.data.success)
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
}