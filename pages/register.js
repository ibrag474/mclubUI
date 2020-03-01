import React from 'react'
import {register} from '../api/authAPI'

export default class Login extends React.Component {
    constructor() {
        super()
        this.handleEmailChange = this.handleEmailChange.bind(this)
        this.handlePasswordChange = this.handlePasswordChange.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.state = {email: "", password: ""}
    }

    handleEmailChange(e) {
        this.setState({email: e.currentTarget.value})
    }

    handlePasswordChange(e) {
        this.setState({password: e.currentTarget.value})
    }

    handleSubmit(e) {
        e.preventDefault()
        /*RegisterAPI.register({email: this.state.email, password: this.state.password}, res => {
            document.cookie = "auth=" + res.token + "; sameSite=strict;"
        })*/
    }

    render() {
        return (
            <div>
                <h1>Sukurti paskyrą</h1>
                <form onSubmit={this.handleSubmit}>
                    <input type="email" placeholder="El. paštas" onChange={this.handleEmailChange} required/>
                    <input type="password" placeholder="Slaptažodis" onChange={this.handlePasswordChange} required/>
                    <input type="submit" value="Registruotis"/>
                </form>
            </div>
        )
    }
}