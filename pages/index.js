import React from 'react'
import AdvertSearch from '../components/adverts/advertSearch'
import Header from '../components/header/header'

export default class Home extends React.Component {
  constructor() {
    super()
  }

  render() {
    return (
      <div>
        <h1>MClub Pagrindinis.</h1>
        <Header title="Mclub pagrindinis"/>
        <AdvertSearch />
      </div>
    )
  }
}