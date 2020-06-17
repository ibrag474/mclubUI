import React from 'react'
import { AdvertCatSelectDetailedSearch } from'../adverts/advertCategorySelect'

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

    componentDidMount() {
        if (this.props.category != null) {
            this.setState({ category: this.props.category })
            this.props.onSubmit({category: this.props.category})
        }
    }

    handleSearchQuery(e) {
        this.setState({ query: e.currentTarget.value })
    }

    handleCategory(category) {
        this.setState({ category: category })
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
                <div className="grid-container">
                    <div className="col-1" style={{marginRight: "10px"}}>
                        <input type="text" placeholder="Paieška" onChange={(e) => { this.handleSearchQuery(e) }} />
                        <input onChange={this.handleMinPrice} type="number" placeholder="Mažiausia kaina" />
                    </div>
                    <div className="col-1">
                        <input onChange={this.handleMaxPrice} type="number" placeholder="Maksimali kaina" />
                        <input onChange={this.handleCity} type="text" placeholder="Miestas" />
                    </div>
                </div>
                <div className="categorySelectWrapper">
                    <AdvertCatSelectDetailedSearch className="advertCategorySelect" catDefaultValue={this.state.category} handleCategory={this.handleCategory}/>
                </div>
                <input type="submit" value="Ieškoti" />
            </form>
            <style jsx>{`
                form {
                    float: left;
                    width: 100%;
                    padding-right: 20px;
                }

                input[type=text], input[type=number] {
                    padding: 10px;
                    border: none;
                    border-radius: 15px;
                    background: #e0eaeb;
                    width: 100%;
                    height: 18px;
                    float: left;
                    margin: 10px 0px 0px 0px;
                }

                input[type=submit] {
                    margin: 10px 10px 0px 0px;
                    width: 100%;
                    min-width: 316px;
                }

                .categorySelectWrapper {
                    width: 100%;
                }

                .grid-container {
                    width: 100%;
                    float: left;
                    margin-top: 20px;
                    box-sizing: border-box;
                }

                [class*="col-"] {
                    width: 96.6%;
                    margin-bottom: 10px;
                }

                @media only screen and (min-width: 768px) {
                    input[type=text], input[type=number] {
                        width: 97%;
                    }

                    input[type=submit] {
                        width: 99%;
                    }

                    [class*="col-"] {
                        float: left;
                    }

                    .col-1 {
                        width: 49%;
                    }
                }
            `}</style>
        </div>
    }
}