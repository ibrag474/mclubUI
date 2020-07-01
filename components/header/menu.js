import React from 'react'
import { Link } from '../../routes'
import { global, menu } from '../../styles/header'
import Token from '../../api/token'
import LogoutSvgIcon from '../../styles/icons/logoutIcon'
import {Router} from '../../routes'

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
        if (this.token.getToken()) this.setState({ loggedIn: true})
        else this.setState({ loggedIn: false})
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
        window.FB.getLoginStatus(function(response) {
            if (response.status === 'connected') {
                window.FB.logout()
            }
        })
        let token = new Token()
        token.removeToken()
        this.setState({loggedIn: false})
        Router.pushRoute('home')
    }

    initFBSdk() {
        window.fbAsyncInit = function() {
            FB.init({
                appId            : process.env.FBAppKey,
                autoLogAppEvents : true,
                xfbml            : true,
                version          : 'v7.0'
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
                <Link href="/"><a className="logo" title="Pagrindinis"><img src="#" del="Logo" /></a></Link>
                {this.state.showMenu ? (
                    this.state.loggedIn ? 
                        <ul>
                            <li><Link href="/"><a title="Pagrindinis">Pagrindinis</a></Link></li>
                            <li><Link href="my-adverts"><a title="Mano skelbimai">Mano skelbimai</a></Link></li>
                            <li><Link href="user"><a title="Mano paskyra">Mano paskyra</a></Link></li>
                            <li><Link href="my-adverts/add"><a className="addJob-action-btn">Įkelti darbą</a></Link></li>
                            <li><LogoutSvgIcon onClick={this.handleLogout}/></li>
                        </ul> : 
                        <ul>
                            <li><Link href="/"><a title="Pagrindinis">Pagrindinis</a></Link></li>
                            <li><Link href="login"><a title="Prisijungti">Prisijungti</a></Link></li>
                            <li><Link href="register"><a title="Sukurti paskyrą">Sukurti paskyrą</a></Link></li>
                            <li><Link href="login"><a className="addJob-action-btn">Įkelti darbą</a></Link></li>
                        </ul>
                    ) : ""} 
                <style jsx>{global}</style>
                <style jsx>{menu}</style>
            </div>
        )
    }
}