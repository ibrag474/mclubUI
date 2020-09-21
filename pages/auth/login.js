import React from 'react'
import { HeaderForPages } from '../../components/header/header'
import LoginForm from '../../components/auth/loginForm'
import { global } from '../../styles/header'
import Footer from '../../components/footer/footerComponent'

export default () => {
    return (
        <div>
            <HeaderForPages title="Prisijungti" description="Prisijunkite prie jau turimos paskyros.
            Su paskyra Jūs galite parduoti savo dirbinius, arba pirkti kitų kūrėjų dirbinius lengviau."/>
            <div className="container">
                <LoginForm/>
                <style jsx>{global}</style>
            </div>
            <Footer/>
        </div> 
    )
}