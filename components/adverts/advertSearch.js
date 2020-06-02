import React from 'react'
import { searchAdverts } from '../../api/advertsAPI'
import { AdvertsList } from './advertsList'

export default class AdvertSearch extends React.Component {
  constructor() {
    super()
    this.state = { searchQuery: "", searchResults: [] }
    this.handleSearch = this.handleSearch.bind(this)
    this.handleSearchQuery = this.handleSearchQuery.bind(this)
  }

  handleSearchQuery(e) {
    this.setState({ searchQuery: e.currentTarget.value })
  }

  handleSearch(e) {
    e.preventDefault()
    searchAdverts(this.state.searchQuery, res => {
      this.setState({ searchResults: res })
    })
  }

  render() {
    return (
      <div>
        <input type="text" placeholder="Paieška" onChange={(e) => { this.handleSearchQuery(e) }}></input>
        <button onClick={(e) => { this.handleSearch(e) }}>Ieškoti</button>
        <AdvertsList adverts={this.state.searchResults} />
      </div>
    )
  }
}