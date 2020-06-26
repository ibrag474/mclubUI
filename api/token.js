import {Cookies} from 'react-cookie'

export default class Token {
    constructor() {
        this.cookies = new Cookies()
    }

    removeToken() {
        this.cookies.remove('auth', { path: '/' })
    }

    setToken(token) {
        this.cookies.set('auth', token, {path: '/', sameSite: "strict"})
    }

    getToken() {
        if (this.cookies.get('auth')) {
            return this.cookies.get('auth')
        } else {
            return false
        }
    }

    getDecodedToken() {
        if (this.cookies.get('auth')) {
            return JSON.parse(atob(this.cookies.get('auth').split('.')[1]))
        } else {
            return false
        }
    }
}
