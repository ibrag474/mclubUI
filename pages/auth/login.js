import React from 'react'
import Router from 'next/router'
import {login} from '../../api/authAPI'
import Token from '../../api/auth'
import { useCookies } from 'react-cookie'

export default class Login extends React.Component {
    constructor() {
        super()
        this.token = new Token()
        this.handleEmailChange = this.handleEmailChange.bind(this)
        this.handlePasswordChange = this.handlePasswordChange.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.state = {email: "", password: ""}
    }

    componentDidMount() {
        if (this.token.getToken != null) {
            //Router.push('/')
        }
    }

    handleEmailChange(e) {
        this.setState({email: e.currentTarget.value})
    }

    handlePasswordChange(e) {
        this.setState({password: e.currentTarget.value})
    }

    handleSubmit(e) {
        e.preventDefault()
        if (this.state.email == "" || this.state.password == "") {
            this.setState({
                email: e.currentTarget.elements.email.value,
                password: e.currentTarget.elements.password.value
            })
            login({email: e.currentTarget.elements.email.value,
                password: e.currentTarget.elements.password.value}, res => {
                this.token.setToken(res.token)
            })
        } else {
            login(this.state, res => {
                this.token.setToken(res.token)
                Router.push('/my-adverts')
            })
        }
    }

    render() {
        return (
            <div>
                <h1>Prisijungti</h1>
                <form onSubmit={this.handleSubmit}>
                    <input name="email" type="email" placeholder="El. paštas" onChange={this.handleEmailChange} required/>
                    <input name="password" type="password" placeholder="Slaptažodis" onChange={this.handlePasswordChange} required/>
                    <input type="submit" value="Prisijungti"/>
                </form>
            </div>
        )
    }
}