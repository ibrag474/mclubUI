import React from 'react'
import { intro, global } from '../../../styles/header'
import { HeaderMin } from '../../../components/header/header'
import { AdvertsList } from '../../../components/adverts/advertsList'
import { searchAdverts } from '../../../api/advertsAPI'
import { Link } from '../../../routes'

export default class Intro extends React.Component {
    constructor() {
        super()
        this.handleSearchSubmit = this.handleSearchSubmit.bind(this)
        this.state = { searchResults: [] }
    }

    handleSearchSubmit(e) {
        e.preventDefault()
        searchAdverts(e.currentTarget.elements.query.value, res => {
            this.setState({searchResults: res})
        })
    }

    render() {
        return (
            <div>
                <div className="intro">
                    <div className="container">
                        <HeaderMin title="Mclub pagrindinis" />
                        <div className="intro-content-container">
                            <div className="callToActionDiv">
                                <h1>Brangiausios dovanos kuriamos savo rankomis čia rasi rankų darbo papuošalus, dirbinius darbas į kurį įdėta meilė....</h1>
                            </div>
                            <div className="callToSearchDiv">
                                <form onSubmit={this.handleSearchSubmit}>
                                    <input name="query" type="text" placeholder="Paieška" /><br />
                                    <input type="submit" value="Ieškoti" />
                                    <div>
                                        <Link href="search">
                                            <a>Detali paieška</a>
                                        </Link>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                        <AdvertsList adverts={this.state.searchResults}/>
                </div>
                <style jsx>{global}</style>
                <style jsx>{intro}</style>
                <style jsx>{`
                    a {
                        color: #272b2e;
                        float: right;
                        margin: 8px 15px;
                    }
                `}</style>
            </div>
        )
    }
}