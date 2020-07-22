import React from 'react'
import { Link } from '../../routes'
import { global } from '../../styles/header'
import Token from '../../api/token'
import LogoutSvgIcon from '../../styles/icons/menuIcons/logoutIcon'
import ProfileSvgIcon from '../../styles/icons/menuIcons/profileIcon'
import { Router } from '../../routes'

export default class Menu extends React.Component {
    constructor() {
        super()
        this.token = new Token()
        this.state = {
            width: 0,
            height: 0,
            showMenu: false,
            showMenuBtn: true,
            loggedIn: false
        }
        this.updateWindowDimensions = this.updateWindowDimensions.bind(this)
        this.showMenu = this.showMenu.bind(this)
        this.initFBSdk = this.initFBSdk.bind(this)
        this.handleLogout = this.handleLogout.bind(this)
    }

    componentDidMount() {
        if (this.token.getToken()) this.setState({ loggedIn: true })
        else this.setState({ loggedIn: false })
        this.updateWindowDimensions()
        window.addEventListener('resize', this.updateWindowDimensions)
        this.initFBSdk()
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.updateWindowDimensions)
    }

    updateWindowDimensions() {
        let showMenu, showMenuBtn
        if (window.innerWidth < 768 && this.state.width < 768) {
            showMenuBtn = this.state.showMenuBtn
            showMenu = this.state.showMenu
        } else if (window.innerWidth < 768) {
            showMenuBtn = true
            showMenu = false
        } else {
            showMenuBtn = false
            showMenu = true
        }
        this.setState({ width: window.innerWidth, height: window.innerHeight, showMenuBtn: showMenuBtn, showMenu: showMenu });
    }

    showMenu() {
        if (this.state.showMenu)
            this.setState({ showMenu: false })
        else
            this.setState({ showMenu: true })
    }

    handleLogout() {
        window.FB.getLoginStatus(function (response) {
            if (response.status === 'connected') {
                window.FB.logout()
            }
        })
        let token = new Token()
        token.removeToken()
        this.setState({ loggedIn: false })
        Router.pushRoute('home')
    }

    initFBSdk() {
        window.fbAsyncInit = function () {
            FB.init({
                appId: process.env.FBAppKey,
                autoLogAppEvents: true,
                xfbml: true,
                version: 'v7.0'
            })
        }
        const script = window.document.createElement('script')
        script.async = true
        script.defer = true
        script.src = "https://connect.facebook.net/en_US/sdk.js"
        window.document.body.appendChild(script)
    }

    render() {
        return (
            <div>
                {this.state.showMenuBtn ? <button className="mob-nav-btn" onClick={this.showMenu}>Meniu</button> : ""}
                <Link href="/"><a className="logo" title="Pagrindinis">Cravitus</a></Link>
                {this.state.showMenu ? (
                    this.state.loggedIn ?
                        <ul>
                            <li><Link href="/"><a title="Pagrindinis">Pagrindinis</a></Link></li>
                            <li><Link href="my-adverts"><a title="Mano skelbimai">Mano skelbimai</a></Link></li>
                            <li><Link href="my-adverts/add"><a className="addJob-action-btn">Įkelti darbą</a></Link></li>
                            <li>
                            <div className="dropdown">
                                    <ProfileSvgIcon />
                                    <div className="dropdown-content">
                                        <ul className="dropdown-menu-list">
                                            <li><Link href="user"><a title="Mano paskyra">Mano paskyra</a></Link></li>
                                            <li><Link href="bookmarked-adverts"><a title="Įsiminti skelbimai">Įsiminti skelbimai</a></Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </li>
                            <li><LogoutSvgIcon onClick={this.handleLogout} /></li>
                        </ul> :
                        <ul>
                            <li><Link href="/"><a title="Pagrindinis">Pagrindinis</a></Link></li>
                            <li><Link href="login"><a title="Prisijungti">Prisijungti</a></Link></li>
                            <li><Link href="register"><a title="Sukurti paskyrą">Sukurti paskyrą</a></Link></li>
                            <li><Link href="login"><a className="addJob-action-btn">Įkelti darbą</a></Link></li>
                        </ul>
                ) : ""}
                <style jsx>{global}</style>
                <style jsx>{`
                    .dropdown {
                        position: relative;
                        display: inline-block;
                        height: 40px;
                    }
                      
                    .dropdown-content {
                        display: none;
                        position: absolute;
                        background-color: #f9f9f9;
                        min-width: 160px;
                        box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
                        padding: 12px 24px 0px 0px;
                        z-index: 1;
                    }
                      
                    .dropdown:hover .dropdown-content {
                        display: block;
                    }

                    .dropdown-menu-list {
                        padding: 0px;
                        margin-top: 5px;
                    }

                    .dropdown-menu-list > li {
                        width: 100%;
                        padding: 2px 12px 10px;
                        transition: 0.25s;
                    }

                    .dropdown-menu-list > li:hover {
                        background: #e0eaeb;
                        padding-left: 20px; 
                    }

                    .logo {
                        width: 100px;
                        float: left;
                        margin-top: 12px;
                        font-family: "Montserrat Subrayada", Helvetica, sans-serif;
                        font-size: 30px;
                    }
                    
                    @font-face {
                        font-family: 'Montserrat Subrayada';
                        font-style: normal;
                        font-weight: 400;
                        src: url('../../../styles/fonts/MontserratSubrayada-Regular.ttf');
                    }

                    div {
                        width: 100%;
                        height: 100px;
                    }
                
                    .mob-nav-btn {
                        float: right;
                    }
                
                    ul {
                        list-style-type: none;
                        float: right;
                    }
                    
                    a {
                        display: block;
                        padding: 8px 20px 0px 0px;
                        text-decoration: none;
                        color: #272b2e
                    }
                
                    img {
                        width: 50px;
                        height: 50px;
                    }
                
                    .addJob-action-btn {
                        float: left;
                        background: #9bbabf;
                        padding: 10px 30px 10px 30px;
                        text-decoration: none;
                        color: #272b2e;
                        border-radius: 15px;
                    }
                `}</style>
            </div>
        )
    }
}