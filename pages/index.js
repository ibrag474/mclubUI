import React from 'react'
import Link from 'next/link';
import API from '../api/api'

class AdvertsList extends React.Component {
  constructor(props) {
    super(props)
    this.state = { adverts: [] }
  }

  componentDidMount() {
    this.setState({adverts: this.props.adverts})
  }

  componentDidUpdate() {
    if (this.state.adverts != this.props.adverts)
      this.setState({adverts: this.props.adverts})
  }

  render() {
    return this.state.adverts.map(advert => {
      return <div key={advert.id}>
        <h3>{advert.title}</h3>
        <p>{advert.description}</p>
        <p>{advert.priceincents}</p>
      </div>
    })
  }
}

class AdvertSearch extends React.Component {
  constructor() {
    super()
    this.state = { searchQuery: "", searchResults: [] }
    this.handleSearch = this.handleSearch.bind(this)
    this.handleSearchQuery = this.handleSearchQuery.bind(this)
  }

  handleSearchQuery(e) {
    this.setState({searchQuery: e.currentTarget.value})
  }

  handleSearch(e) {
    e.preventDefault()
    API.get('/adverts/search', {
      params: {
        query: this.state.searchQuery
      }
    })
    .then(res => {
      this.setState({searchResults: res.data.adverts})
    })
  }

  render() {
    return (
      <div>
        <input type="text" placeholder="Paieška" onChange={(e) => {this.handleSearchQuery(e)}}></input>
        <button onClick={(e) => {this.handleSearch(e)}}>Ieškoti</button>
        <AdvertsList adverts={this.state.searchResults}/>
      </div>
    )
  }
}

class Home extends React.Component {
  constructor() {
    super()
  }

  render() {
    return (
      <div>
        <h1>MClub Home.</h1>
        <AdvertSearch/>
      </div>
    )
  }
}

export default Home
