import React from 'react'
import { getLatestAdverts } from '../api/advertsAPI.js'
import Intro from '../components/header/home/intro'
import { AdvertsList } from '../components/adverts/advertsList'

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
          <h1 className="latestAdvertsHeader">Naujausi skelbimai</h1>
          <AdvertsList adverts={this.state.adverts} />
        </div>
        <style jsx>{`
            .latestAdvertsHeader {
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