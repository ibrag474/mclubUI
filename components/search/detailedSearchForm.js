import React from 'react'

export default class DetailedSearchForm extends React.Component {
    constructor(props) {
        super(props)
        this.handleSearchQuery = this.handleSearchQuery.bind(this)
        this.handleCategory = this.handleCategory.bind(this)
        this.handleMinPrice = this.handleMinPrice.bind(this)
        this.handleMaxPrice = this.handleMaxPrice.bind(this)
        this.handleCity = this.handleCity.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.state = {}
    }

    handleSearchQuery(e) {
        this.setState({ query: e.currentTarget.value })
    }

    handleCategory(e) {
        this.setState({ category: e.currentTarget.value })
    }

    handleMinPrice(e) {
        this.setState({ minPrice: (e.currentTarget.value * 100) })
    }

    handleMaxPrice(e) {
        this.setState({ maxPrice: (e.currentTarget.value * 100) })
    }

    handleCity(e) {
        this.setState({ city: e.currentTarget.value })
    }

    handleSubmit(e) {
        e.preventDefault()
        this.props.onSubmit(this.state)
    }

    render() {
        return <div>
            <form onSubmit={this.handleSubmit}>
                <input type="text" placeholder="Paieška" onChange={(e) => { this.handleSearchQuery(e) }} />
                <select onChange={this.handleCategory}>
                    <option value="0">Kategorija1</option>
                    <option value="1">Kategorija2</option>
                </select>
                <input onChange={this.handleMinPrice} type="number" placeholder="Mažiausia kaina" />
                <input onChange={this.handleMaxPrice} type="number" placeholder="Maksimali kaina" />
                <input onChange={this.handleCity} type="text" placeholder="Miestas" />
                <input type="submit" value="Ieškoti" />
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
                    margin: 10px 10px 10px 0px;
                }
                
                select {
                    margin: 10px 10px 10px 0px;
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
                    margin: 10px 10px 0px 0px;
                    width: 99%;
                    min-width: 316px;
                }
            `}</style>
        </div>
    }
}