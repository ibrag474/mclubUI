import React from 'react'
import {Router} from '../../routes'
import {login, loginWithFacebook} from '../../api/authAPI'
import {sendEmailConfirmationUrl} from '../../api/authAPI'
import Token from '../../api/token'
import { Link } from '../../routes'
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props'

export default class LoginForm extends React.Component {
    constructor() {
        super()
        this.token = new Token()
        this.handleEmailChange = this.handleEmailChange.bind(this)
        this.handlePasswordChange = this.handlePasswordChange.bind(this)
        this.resendActivationUrl = this.resendActivationUrl.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.handleFBResponse = this.handleFBResponse.bind(this)
        this.state = {email: "", password: "", uiMsg: "", resendActivationUrlBtn: false}
    }

    componentDidMount() {
        //this.setState({show})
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

    handleFBResponse(response) {
        loginWithFacebook(response.accessToken, (err, res) => {
            if (!err) {
                this.token.setToken(res.token)
                Router.pushRoute('my-adverts')
            }
        })
    }

    handleSubmit(e) {
        e.preventDefault()
        if (this.state.email == "" || this.state.password == "") {
            this.setState({
                email: e.currentTarget.elements.email.value,
                password: e.currentTarget.elements.password.value
            })
            login({email: e.currentTarget.elements.email.value,
                password: e.currentTarget.elements.password.value}, (err, res) => {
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
        } else {
            login({email: this.state.email, password: this.state.password}, (err, res) => {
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
                    <Link href="forgot_password">
                            <a>Pamiršau slaptažodį</a>
                    </Link>
                    <div className="underLoginDiv">
                        <Link href="register">
                            <a onClick={this.handleLinkClick} title="Sukurti paskyrą">Registruotis su el. paštu</a>
                        </Link>
                    </div>
                </form>
                <FacebookLogin
                    appId={process.env.FBAppKey}
                    fields="name,email"
                    autoload={true}
                    callback={this.handleFBResponse}
                    isMobile={true}
                    disableMobileRedirect={true}
                    render={renderProps => (
                        <button className="facebook-login-btn" onClick={renderProps.onClick}>Prisijungti su Facebook</button>
                    )}/>
            <style jsx>{`
                .facebook-login-btn {
                    background: #3b5998;
                    color: #fff;
                    width: 100%;
                    border: none;
                    padding: 10px 0px 10px 0px;
                    margin-top: 12px;
                    border-radius: 15px;
                    font-size: 14px;
                    cursor: pointer;
                    font-weight: bold;
                }

                .underLoginDiv {
                    float: left;
                    width: 100%;
                    margin-top: 10px;
                }

                .underLoginDiv > a {
                    font-size: 14px;
                }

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
                    outline: none;
                }
            
                .loginFormWrapper > form > input[type=submit] {
                    float: left;
                    background: #9bbabf;
                    padding: 10px 30px 10px 30px;
                    color: #272b2e;
                    border-radius: 15px;
                    border: none;
                    font-size: 14px;
                    outline: none;
                }

                .loginFormWrapper > form > a {
                    float: left;
                    margin: 10px 0px 0px 10px;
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