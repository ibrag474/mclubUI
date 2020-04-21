import React from 'react'
import {searchAdverts} from '../../api/advertsAPI'
import {Link} from '../../routes'

export class AdvertsList extends React.Component {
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
        return <div key={advert.advertid} style={{float:"left"}}>
          <Link href="advert" params={{ad: advert.advertid}}>
            <a>
              <h3>{advert.title}</h3>
              <p>{advert.description}</p>
              <p>{advert.priceincents / 100}</p>
              <img width="200px" src={`data:image/jpeg;base64,${advert.image}`}/>
            </a>
          </Link>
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
      searchAdverts(this.state.searchQuery, res => {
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