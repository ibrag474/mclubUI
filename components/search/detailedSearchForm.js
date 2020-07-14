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
        this.state = {filters: {}, submitDenied: true}
    }

    componentDidMount() {
        if (this.props.category != null) {
            this.setState({ filters: {category: this.props.category } })
            this.props.onSubmit({category: this.props.category})
        }
    }

    handleSearchQuery(e) {
        this.setState({submitDenied: false})
        let filters = this.state.filters
        if (e.currentTarget.value !== "") {
            filters.query = e.currentTarget.value 
        } else {
            delete filters.query
        }
        this.setState({ filters: filters })
    }

    handleCategory(category) {
        this.setState({submitDenied: false})
        let filters = this.state.filters
        if (category !== "") {
            filters.category = category
        } else {
            delete filters.category
        }
        this.setState({ filters: filters })
    }

    handleMinPrice(e) {
        this.setState({submitDenied: false})
        let filters = this.state.filters
        if (e.currentTarget.value !== "") {
            filters.minPrice = e.currentTarget.value * 100
        } else {
            delete filters.minPrice
        }
        this.setState({ filters: filters })
    }

    handleMaxPrice(e) {
        this.setState({submitDenied: false})
        let filters = this.state.filters
        if (e.currentTarget.value !== "") {
            filters.maxPrice = e.currentTarget.value * 100
        } else {
            delete filters.maxPrice
        }
        this.setState({ filters: filters })
    }

    handleCity(e) {
        this.setState({submitDenied: false})
        let filters = this.state.filters
        if (e.currentTarget.value !== "") {
            filters.city = e.currentTarget.value
        } else {
            delete filters.city
        }
        this.setState({ filters: filters })
    }

    handleSubmit(e) {
        e.preventDefault()
        if (!this.state.submitDenied) {
            this.setState({submitDenied: true})
            this.props.onSubmit(this.state.filters)
        }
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
                <input type="submit" value="Ieškoti" disabled={this.state.submitDenied} />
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

                input[type=submit]:disabled {
                    width: 100%;
                    min-width: 316px;
                    opacity: 0.5;
                }

                .categorySelectWrapper {
                    width: 100%;
                }

                .grid-container {
                    width: 100%;
                    float: left;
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

                    input[type=submit]:disabled {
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