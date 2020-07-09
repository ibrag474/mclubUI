import React from 'react'
import Router from 'next/router'
import { useRouter } from 'next/router'
import { HeaderForPages } from '../../components/header/header'
import { resetPassword } from '../../api/authAPI'
import PasswordInput from '../../components/auth/passwordInput'
import { global } from '../../styles/header'
import Footer from '../../components/footer/footerComponent'

export async function getServerSideProps(context) {
    return {
      props: {}
    }
}

class ResetPassword extends React.Component {
    constructor(props) {
        super(props)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.handlePswdChange = this.handlePswdChange.bind(this)
        this.handleRePswdChange = this.handleRePswdChange.bind(this)
        this.handleCodeChange = this.handleCodeChange.bind(this)
        this.state = {code: "", submitBtnDisabled: false, resMsg: "", password: "", repassword: ""}
    }

    componentDidMount() {
        if (this.props.query.code !== undefined) {
            this.setState({resMsg: ""})
            this.setState({code: this.props.query.code})
        } else {
            this.setState({resMsg: "Įveskite slaptažodžio keitimo kodą."})
        }
    }

    handlePswdChange(pswd) {
        this.setState({password: pswd})
    }

    handleRePswdChange(pswd) {
        this.setState({repassword: pswd})
    }

    handleCodeChange(e) {
        this.setState({code: e.currentTarget.value})
    }

    handleSubmit(e) {
        e.preventDefault()
        if (this.state.repassword === this.state.password && this.state.password.length >= 8 
            && this.state.code !== undefined) {
            resetPassword(this.state.code, this.state.password, (res) => {
                this.setState({submitBtnDisabled: true, resMsg: res})
            })
        }
    }

    render() {
        return (
            <div>
                <div className="container">
                    <div className="loginFormWrapper">
                        <p>{this.state.resMsg}</p>
                        <form onSubmit={this.handleSubmit}>
                            <input name="code" type="text" onChange={this.handleCodeChange} defaultValue={this.state.code} placeholder="Slaptažodžio keitimo kodas" required /><br />
                            <PasswordInput pswd={this.state.password} repswd={this.state.repassword} onPswdChange={this.handlePswdChange} onRePswdChange={this.handleRePswdChange}/>
                            <input type="submit" value="Pakeisti" disabled={this.state.submitBtnDisabled}/>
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
                    
                        .loginFormWrapper > form > input[type=text] {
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

export default () => {
    const router = useRouter();
    return (
        <div>
            <HeaderForPages title="Slaptažodžio keitimas" />
            <ResetPassword query={router.query} />
        </div>
    )
}