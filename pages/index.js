import React from 'react'
import { getLatestAdverts } from '../api/advertsAPI.js'
import Intro from '../components/header/home/intro'
import { AdvertsList } from '../components/adverts/advertsList'
import AdvertCategoryList from '../components/adverts/advertCategoryList'
import Footer from '../components/footer/footerComponent'
import Link from 'next/link'

export default class Home extends React.Component {
  constructor() {
    super()
    this.state = { adverts: [] }
  }

  componentDidMount() {
    getLatestAdverts(res => {
      this.setState({ adverts: res })
    })
  }

  render() {
    return (
      <div>
        <Intro />
        <div className="container">
          <div className="linkToQuestionnaire">
            <a target="_blank" href="https://docs.google.com/forms/d/1MtwZEBVW7rqKD23lVtYLQbgreXqFPK4YqZ0GSOnVuFc/viewform?fbclid=IwAR2NOvWwp7TFu8QyAlt2r4SUQybmWqBNJHD4tA3cQp6yZ8Bzp7lMPfA_CCY&edit_requested=true">
              Pranešti apie nesklandumą arba pasiūlyti pakeitimus
            </a>
          </div>
          <div>
            <h1 className="sectionHeader">Naujausi skelbimai</h1>
            <AdvertsList adverts={this.state.adverts} />
          </div>
          <div>
            <h1 className="sectionHeader">Rinktis pagal kategoriją</h1>
            <AdvertCategoryList />
          </div>
        </div>
        <Footer />
        
        <style jsx>{`
            .sectionHeader {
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

            .linkToQuestionnaire {
              margin-top: 10px;
              background: #e6a39e;
              width: 100%;
              float: left;
              border-radius: 15px;
            }

            .linkToQuestionnaire > a {
              display: inline-block;
              margin: 20px;
              color: #333;
            }
        `}</style>
      </div>
    )
  }
}