import React from 'react'
import { HeaderForPages } from '../../components/header/header'
import { sendPswdResetEmail } from '../../api/authAPI'
import { global } from '../../styles/header'
import Footer from '../../components/footer/footerComponent'

export default class ForgotPassword extends React.Component {
    constructor() {
        super()
        this.handleSubmit = this.handleSubmit.bind(this)
        this.state = {submitBtnDisabled: false, resMsg: ""}
    }

    handleSubmit(e) {
        e.preventDefault()
        sendPswdResetEmail(e.currentTarget.children.email.value, (res) => {
            this.setState({submitBtnDisabled: true, resMsg: res})
        })
    }

    render() {
        return (
            <div>
                <HeaderForPages title="Slaptažodžio keitimas" />
                <div className="container">
                    <div className="loginFormWrapper">
                        <p>{this.state.resMsg}</p>
                        <form onSubmit={this.handleSubmit}>
                            <input name="email" type="email" placeholder="El. paštas" required /><br />
                            <input type="submit" value="Tęsti" disabled={this.state.submitBtnDisabled}/>
                        </form>
                    </div>
                    <style jsx>{`

                        p {
                            margin: 0px 0px 8px;
                            float: left;
                            font-size: 14px;
                        }

                        .loginFormWrapper {
                            margin: 0 auto;
                            width: 300px;
                        }

                        .loginFormWrapper > form {
                            float: left;
                        }
                    
                        .loginFormWrapper > form > input[type=email] {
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
                    `}</style>
                    <style jsx>{global}</style>
                </div>
                <Footer/>
            </div>
        )
    }
}