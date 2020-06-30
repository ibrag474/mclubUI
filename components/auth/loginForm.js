import React from 'react'
import {Router} from '../../routes'
import {login} from '../../api/authAPI'
import {sendEmailConfirmationUrl} from '../../api/authAPI'
import Token from '../../api/token'
import {intro} from '../../styles/header'
import { Link } from '../../routes'

export default class LoginForm extends React.Component {
    constructor() {
        super()
        this.token = new Token()
        this.handleEmailChange = this.handleEmailChange.bind(this)
        this.handlePasswordChange = this.handlePasswordChange.bind(this)
        this.resendActivationUrl = this.resendActivationUrl.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.loadFbSdk = this.loadFbSdk.bind(this)
        this.state = {email: "", password: "", uiMsg: "", resendActivationUrlBtn: false}
    }

    componentDidMount() {
        this.loadFbSdk()
        FB.getLoginStatus(function(response) {
            console.log(response)
        })
    }

    loadFbSdk() {
        window.fbAsyncInit = function() {
            FB.init({
                appId            : '882640422248032',
                autoLogAppEvents : true,
                xfbml            : true,
                version          : 'v7.0'
            })
        }
        const script = window.document.createElement('script')
        script.async = true
        script.defer = true
        script.src = "https://connect.facebook.net/en_US/sdk.js"
        window.document.body.appendChild(script);
    }

    handleEmailChange(e) {
        this.setState({email: e.currentTarget.value})
    }

    handlePasswordChange(e) {
        this.setState({password: e.currentTarget.value})
    }

    resendActivationUrl(e) {
        e.preventDefault()
        if (this.state.email.length > 0) {
            sendEmailConfirmationUrl(this.state.email, (err, res) => {
                if (!err) {
                    this.setState({uiMsg: "Laiškas išsiųstas.", resendActivationUrlBtn: false})
                } else {
                    this.setState({uiMsg: res.message})
                }
            })
        } else {
            this.setState({uiMsg: "Įveskite savo el. paštą."})
        }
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
            login(this.state, (err, res) => {
                if (!err) {
                    this.token.setToken(res.token)
                    Router.pushRoute('my-adverts')
                } else if (res.details != undefined) { 
                    if (res.details.code == "authl1") {
                        this.setState({uiMsg: "Jūsų el. paštas nepatvirtintas. Turėjote gauti el. laišką su aktyvavimo nuoroda. \
                        Jeigu negavote, galime", resendActivationUrlBtn: true})
                    } else {
                        this.setState({uiMsg: res.message})
                    }
                } else {
                    this.setState({uiMsg: res.message})
                }
            })
        }
    }

    render() {
        return (
            <div className="loginFormWrapper">
                <p>{this.state.uiMsg} {this.state.resendActivationUrlBtn ? <a className="resendActUrl" href="#" onClick={this.resendActivationUrl}>išsiųsti dar kartą.</a> : null}</p>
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

                .resendActUrl {
                    font-size: 14px;
                }

                p {
                    margin: 0px 0px 8px;
                    float: left;
                    font-size: 14px;
                }
            `}</style>
            </div>
        )
    }
}