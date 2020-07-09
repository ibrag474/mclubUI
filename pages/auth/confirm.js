import React from 'react'
import { Router } from '../../routes'
import { useRouter } from 'next/router'
import { confirmEmail } from '../../api/authAPI'
import EmailConfirmForm from '../../components/auth/emailConfirmForm'
import Footer from '../../components/footer/footerComponent'

export async function getServerSideProps(context) {
    return {
      props: {}
    }
}

class EmailConfirm extends React.Component {
    constructor(props) {
        super(props)
        this.handleFormSubmit = this.handleFormSubmit.bind(this)
    }

    handleFormSubmit(e) {
        let code = this.props.query.code
        if (e.currentTarget.children.code.value !== code) {
            code = e.currentTarget.children.code.value
        }
        confirmEmail(code, (res) => {
            Router.pushRoute('login')
        })
    }

    render() {
        return (
            <div>
                <EmailConfirmForm code={this.props.query.code} handleFormSubmit={this.handleFormSubmit}/>
            </div>
        )
    }
}

export default () => {
    const router = useRouter();
    return <div>
        <EmailConfirm query={router.query} />
        <Footer/>
    </div>
        
}