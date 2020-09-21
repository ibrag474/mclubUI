import React from 'react'
import Router from 'next/router'
import {register} from '../../api/authAPI'
import PasswordInput from '../../components/auth/passwordInput'
import {HeaderForPages} from '../../components/header/header'
import Footer from '../../components/footer/footerComponent'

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
                Router.pushRoute('login')
            })
		}
    }

    render() {
        return (
            <div className="callToLoginDiv">
                <form onSubmit={this.handleSubmit}>
                    <input name="name" type="text" placeholder="Vardas" onChange={this.handleNameChange} required/>
                    <input name="surname" type="text" placeholder="Pavardė" onChange={this.handleSurnameChange} required/><br/>
                    <input name="email" type="email" placeholder="El. paštas" onChange={this.handleEmailChange} required/><br/>
                    <input name="phone" type="text" placeholder="Telefono numeris" onChange={this.handlePhoneChange} required/>
                    <PasswordInput pswd={this.state.password} repswd={this.state.repassword} onPswdChange={this.handlePswdChange} onRePswdChange={this.handleRePswdChange}/>
                    <input type="submit" value="Sukurti paskyrą"/>
                </form>
                <style jsx>{`
                .callToLoginDiv {
                    margin: auto;
                    width: 300px;
                }

                .callToLoginDiv > form {
                    float: left;
                }
            
                .callToLoginDiv > form > input[type=email], input[type=text], input[type=password] {
                    float: left;
                    width: 280px;
                    padding: 10px;
                    margin-bottom: 10px;
                    border: none;
                    border-radius: 15px;
                    background: #e0eaeb;
                    outline: none;
                }
            
                .callToLoginDiv > form > input[type=submit] {
                    float: left;
                    background: #9bbabf;
                    padding: 10px 30px 10px 30px;
                    color: #272b2e;
                    border-radius: 15px;
                    border: none;
                    font-size: 14px;
                    outline: none;
                }
            `}</style>
            </div>
        )
    }
}

export default () => {
    return <div>
        <HeaderForPages title="Sukurti paskyrą" description="Užsiregistruokite Cravitus.lt. Paskyros pagalba
        Jūs ne tik galėsite prekiauti savo dirbiniais, bet ir pirkti kitų kūrėjų dirbinius lengviau."/>
        <Register />
        <Footer/>
    </div>   
}