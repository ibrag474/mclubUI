import React from 'react'
import Router from 'next/router'
import {register} from '../../api/authAPI'
import PasswordInput from '../../components/auth/passwordInput'
import Header from '../../components/header/header'

String.prototype.capitalize = function() {
    return this.charAt(0).toUpperCase() + this.slice(1);
}

class Register extends React.Component {
    constructor() {
        super()
        this.handleNameChange = this.handleNameChange.bind(this)
        this.handleSurnameChange = this.handleSurnameChange.bind(this)
        this.handleEmailChange = this.handleEmailChange.bind(this)
        this.handlePswdChange = this.handlePswdChange.bind(this)
        this.handleRePswdChange = this.handleRePswdChange.bind(this)
        this.handlePhoneChange = this.handlePhoneChange.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.state = {email: "", password: "", repassword: "", name: "", surname: "", phone: ""}
    }

    handleNameChange(e) {
        this.setState({name: e.currentTarget.value})
    }

    handleSurnameChange(e) {
        this.setState({surname: e.currentTarget.value})
    }

    handleEmailChange(e) {
        this.setState({email: e.currentTarget.value})
    }

    handlePswdChange(pswd) {
        this.setState({password: pswd})
    }

    handleRePswdChange(pswd) {
        this.setState({repassword: pswd})
    }

    handlePhoneChange(e) {
        this.setState({phone: e.currentTarget.value})
    }

    handleSubmit(e) {
        e.preventDefault()
        if (this.state.repassword === this.state.password && this.state.password.length >= 8) {
			this.state.name = this.state.name.capitalize()
            this.state.surname = this.state.surname.capitalize()
            register(this.state, res => {
                Router.push('/auth/login')
            })
		}
    }

    render() {
        return (
            <div>
                <h1>Sukurti paskyrą</h1>
                <form onSubmit={this.handleSubmit}>
                    <input name="name" type="text" placeholder="Vardas" onChange={this.handleNameChange} required/>
                    <input name="surname" type="text" placeholder="Pavardė" onChange={this.handleSurnameChange} required/><br/>
                    <input name="email" type="email" placeholder="El. paštas" onChange={this.handleEmailChange} required/><br/>
                    <input name="phone" type="text" placeholder="Telefono numeris" onChange={this.handlePhoneChange} required/>
                    <PasswordInput pswd={this.state.password} repswd={this.state.repassword} onPswdChange={this.handlePswdChange} onRePswdChange={this.handleRePswdChange}/>
                    <input type="submit" value="Sukurti paskyrą"/>
                </form>
            </div>
        )
    }
}

export default () => {
    return [
        <Header key={0} title="Sukurti paskyrą"/>,
        <Register key={1} />
    ]
}