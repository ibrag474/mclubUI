import React from 'react'
import {HeaderForPages} from '../../components/header/header'
import { deleteAdvert } from '../../api/advertsAPI'
import Token from '../../api/token'
import Router from 'next/router'

const parseJwt = () => {
    let token = new Token()
    const role = token.getDecodedToken().role
    if (role > 0) return true
    else return false
}

class AdvertIframe extends React.Component {
    constructor(props) {
        super(props)
        this.state = {advertid: ''}
    }

    componentDidUpdate() {
        if (this.state.advertid !== '' && !this.state.showIframe) {
            this.setState({advertid: this.props.advertid})
        }
    }

    render() {
        return <div>
            <iframe src={`/advert?ad=${this.props.advertid}`} title="Advert" />
            <style jsx>{`
                iframe {
                    float: left;
                    width: 100%;
                    height: 500px
                }
            `}</style>
        </div>
    }
}

class Admin extends React.Component {
    constructor() {
        super()
        this.onSubmitFindAdvert = this.onSubmitFindAdvert.bind(this)
        this.handleDeleteAdvert = this.handleDeleteAdvert.bind(this)
        this.state = {foundAdvert: false, advertid: ''}
    }

    componentDidMount() {
        if (!parseJwt()) {
            Router.pushRoute('home')
        }
    }

    onSubmitFindAdvert(e) {
        e.preventDefault()
        this.setState({foundAdvert: true, advertid: e.currentTarget.children.advertid.value})
    }

    handleDeleteAdvert() {
        deleteAdvert(this.state.advertid, res => {
            alert(res)
        })
    }

    render() {
        return <div className="container">
            <form onSubmit={this.onSubmitFindAdvert}>
                <h3>Skelbimų trinimas</h3>
                <input name="advertid" type="number" placeholder="Skelbimo id" required/>
                <input type="submit" value="Rasti" />
            </form>
            {this.state.foundAdvert ? <AdvertIframe advertid={this.state.advertid} /> : ''}
            {this.state.foundAdvert ? <button onClick={this.handleDeleteAdvert}>Ištrinti</button> : ''}
            <style jsx>{`
                form {
                    float: left;
                    width: 100%;
                }

                form > input {
                    float: left;
                }
            `}</style>
        </div>
    }
}

export default () => {
    return <div>
        <HeaderForPages title="Admin" />
        <Admin />
    </div>
}