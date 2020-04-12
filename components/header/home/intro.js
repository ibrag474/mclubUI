import React from 'react'
import { intro, global } from '../../../styles/header'
import { HeaderMin } from '../../../components/header/header'
import { Link } from '../../../routes'

export default class Intro extends React.Component {
    render() {
        return (
            <div className="intro">
                <div className="container">
                    <HeaderMin title="Mclub pagrindinis"/>
                    <div className="intro-content-container">
                        <div className="callToActionDiv">
                            <h1>Brangiausios dovanos kuriamos savo rankomis čia rasi rankų darbo papuošalus, dirbinius darbas į kurį įdėta meilė....</h1>
                            <Link href="login"><a className="addJob-action-btn">Įkelti darbą</a></Link>
                            <input className="searchJob-action-input" type="text" placeholder="Paieška"/>
                        </div>
                        <div className="callToLoginDiv">
                            <form>
                                <input type="email" placeholder="El. paštas"/><br/>
                                <input type="password" placeholder="Slaptažodis"/><br/>
                                <input type="submit" value="Prisijungti"/>
                            </form>
                        </div>
                    </div>
                </div>
                <style jsx>{intro}</style>
                <style jsx>{global}</style>
            </div>
        )
    }
}