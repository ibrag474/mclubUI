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
        this.state = { searchResults: [], searchPerformed: false }
    }

    handleSearchSubmit(e) {
        e.preventDefault()
        searchAdverts({query: e.currentTarget.elements.query.value}, res => {
            this.setState({searchResults: res, searchPerformed: true})
        })
    }

    render() {
        return (
            <div>
                <div className="intro">
                    <div className="container">
                        <HeaderMin title="Pagrindinis" description="Sveiki atvykę į Cravitus.lt! Čia rasite platų
                        pasirinkimą įvairiausių rankdarbių ir kitų dirbinių. Nuo vėrinių, aksesuarų,
                        iki drabužių ar net baldų."/>
                        <div className="intro-content-container">
                            <div className="callToActionDiv">
                                <h1 className="introText">
                                    Rankų darbo produktai tiems,{<br/>} kurie nori ne tik daikto, bet ir į jį įdėtos{<br/>}
                                    meilės – apsižvalgyk ir rask sau tinkamą rankdarbį!
                                </h1>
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
                        {this.state.searchPerformed ? <h1 className="searchResultsHeader">Paieškos rezultatai</h1> : ""}
                        <AdvertsList adverts={this.state.searchResults}/>
                </div>
                <style jsx>{global}</style>
                <style jsx>{intro}</style>
                <style jsx>{`
                    .introText {
                        font-size: min(1.7vw, 23px);
                    }

                    a {
                        color: #272b2e;
                        float: right;
                        margin: 8px 15px;
                    }

                    .searchResultsHeader {
                        position: relative;
                        float: left;
                        margin-top: 30px;
                        margin-bottom: 0px; 
                        width: 100%;
                        text-align: center;
                        font-weight: normal;
                        font-style: italic;
                        font-size: 25px; 
                        color: #c2c2c2;
                    }
                `}</style>
            </div>
        )
    }
}