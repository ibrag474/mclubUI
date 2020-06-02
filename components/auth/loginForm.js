import React from 'react'
import {Router} from '../../routes'
import {login} from '../../api/authAPI'
import Token from '../../api/token'
import {intro} from '../../styles/header'
import { Link } from '../../routes'

export default class LoginForm extends React.Component {
    constructor() {
        super()
        this.token = new Token()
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
                Router.pushRoute('my-adverts')
            })
        }
    }

    render() {
        return (
            <div className="loginFormWrapper">
                <form onSubmit={this.handleSubmit}>
                    <input name="email" type="email" placeholder="El. paštas" onChange={this.handleEmailChange} required/><br/>
                    <input name="password" type="password" placeholder="Slaptažodis" onChange={this.handlePasswordChange} required/><br/>
                    <input type="submit" value="Prisijungti"/>
                    <div>
                        <Link href="forgot_password">
                            <a>Pamiršau slaptažodį</a>
                        </Link>
                    </div>
                </form>
            <style jsx>{`
                .loginFormWrapper {
                    margin: auto;
                    width: 300px;
                }

                .loginFormWrapper > form {
                    float: left;
                }
            
                .loginFormWrapper > form > input[type=email], input[type=password] {
                    float: left;
                    width: 280px;
                    padding: 10px;
                    margin-bottom: 10px;
                    border: none;
                    border-radius: 15px;
                    background: #e0eaeb;
                }
            
                .loginFormWrapper > form > input[type=submit] {
                    float: left;
                    background: #9bbabf;
                    padding: 10px 30px 10px 30px;
                    color: #272b2e;
                    border-radius: 15px;
                    border: none;
                    font-size: 14px;
                }

                .loginFormWrapper > form > div {
                    float: left;
                    margin: 12px 0px 0px 10px;
                    font-size: 14px;
                }
                
                a {
                    color: #272b2e;
                }
            `}</style>
            </div>
        )
    }
}