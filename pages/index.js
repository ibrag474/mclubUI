import React from 'react'
import AdvertSearch from '../components/adverts/advertSearch'
import Intro from '../components/header/home/intro'

export default class Home extends React.Component {
  constructor() {
    super()
  }

  render() {
    return (
      <div>
        <Intro />
        <div className="container">
          <AdvertSearch />
        </div>
      </div>
    )
  }
}