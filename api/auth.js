import {Cookies} from 'react-cookie'

export default class Token {
    constructor() {
        this.cookies = new Cookies()
    }

    removeToken() {
        this.cookies.remove("auth")
    }

    setToken(token) {
        this.cookies.set('auth', token, {path: '/',maxAge: 9895, sameSite: "strict"})
    }

    getToken() {
        if (this.cookies.get('auth')) {
            return this.cookies.get('auth')
        }
    }
}