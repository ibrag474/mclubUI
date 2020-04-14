import {Cookies} from 'react-cookie'

export default class Token {
    constructor() {
        this.cookies = new Cookies()
    }

    removeToken() {
        this.cookies.remove('auth', { path: '/', domain: 'http://ihoy.l.dedikuoti.lt'})
    }

    setToken(token) {
        this.cookies.set('auth', token, {path: '/', sameSite: "strict"})
    }

    getToken() {
        if (this.cookies.get('auth')) {
            return this.cookies.get('auth')
        }
    }
}