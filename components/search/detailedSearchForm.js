import React from 'react'

export default class DetailedSearchForm extends React.Component {
    constructor() {
        super()
        this.handleSearchQuery = this.handleSearchQuery.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.state = { searchQuery: "", category: "", city: "", priceMin: 0, priceMax: 0 }
    }

    handleSearchQuery(e) {
        this.setState({ searchQuery: e.currentTarget.value })
    }

    handleSubmit(e) {
        e.preventDefault()
    }

    render() {
        return <div>
            <form onSubmit={this.handleSubmit}>
                <input className="searchFormInput" type="text" placeholder="Paieška" onChange={(e) => { this.handleSearchQuery(e) }} />
                <select className="searchFormInput">
                    <option value="0">Kategorija1</option>
                    <option value="1">Kategorija2</option>
                </select>
                <input className="searchFormInput" type="number" placeholder="Mažiausia kaina" />
                <input className="searchFormInput" type="number" placeholder="Maksimali kaina" />
                <input className="searchFormInput" type="text" placeholder="Miestas" />
                <input className="searchFormInput" type="submit" value="Ieškoti" />
            </form>
            <style jsx>{`
                form {
                    padding-right: 20px;
                }

                input[type=text], input[type=number] {
                    padding: 10px;
                    border: none;
                    border-radius: 15px;
                    background: #e0eaeb;
                    width: 18%;
                    height: 18px;
                    min-width: 150px;
                    float: left;
                    margin: 10px 0px 10px 10px;
                }
                
                select {
                    margin: 10px 0px 10px 10px;
                    background: #e0eaeb;
                    padding: 10px;
                    border: none;
                    border-radius: 15px;
                    width: 18%;
                    height: 38px;
                    min-width: 170px;
                    float: left;
                }

                input[type=submit] {
                    margin: 10px 0px 0px 10px;
                    width: 99%;
                    min-width: 316px;
                }
            `}</style>
        </div>
    }
}