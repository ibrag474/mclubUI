import React from 'react'
import * as Adverts from '../../api/adverts'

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
        return <div key={advert.advertid}>
          <h3>{advert.title}</h3>
          <p>{advert.description}</p>
          <p>{advert.priceincents}</p>
        </div>
      })
    }
  }
  
  export default class AdvertSearch extends React.Component {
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
      Adverts.searchAdverts(this.state.searchQuery, res => {
        this.setState({searchResults: res})
      })
    }
  
    render() {
      return (
        <div>
          <input type="text" placeholder="Paieška" onChange={(e) => {this.handleSearchQuery(e)}}></input>
          <button onClick={(e) => {this.handleSearch(e)}}>Ieškoti</button>
          <AdvertsList adverts={this.state.searchResults} />
        </div>
      )
    }
  }