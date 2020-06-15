import React from 'react'
import {loadCategories} from '../../api/advertsAPI'

export default class AdvertCategorySelect extends React.Component{
    constructor(props) {
        super(props)
        this.handleCategory = this.handleCategory.bind(this)
        this.handleSubCategory = this.handleSubCategory.bind(this)
        this.state = {category: 0, subCategory: 0, categories: [], allSubCategories: [], matchedSubCategories: []}
    }

    componentDidMount() {
        loadCategories(res => {
            const subCategories = Array()
            const categories = Array()
            res.forEach(cat => {
                if (cat.parent_id == null) {
                    categories.push(cat)
                } else {
                    subCategories.push(cat)
                }
            })
            this.setState({categories: categories, allSubCategories: subCategories})
        })
    }

    handleCategory(e) {
        const matchedSubCats = this.state.allSubCategories.filter(cat => cat.parent_id == e.currentTarget.value)
        this.setState({category: e.currentTarget.value, matchedSubCategories: matchedSubCats})
        this.props.handleCategory(e.currentTarget.value)
    }

    handleSubCategory(e) {
        this.setState({subCategory: e.currentTarget.value})
        this.props.handleCategory(e.currentTarget.value)
    }

    render() {
        return <div>
            <select name="category" defaultValue="default" onChange={this.handleCategory} required>
                <option disabled value="default">-- Pasirinkite kategoriją --</option>
                {this.state.categories.map((category, index) => {
                    return <option key={index} value={category.id}>{category.name}</option>
                })}
            </select>
            <select name="subcategory" defaultValue="default" onChange={this.handleSubCategory}>
                <option disabled value="default">-- Pasirinkite subkategoriją --</option>
                {this.state.matchedSubCategories.map((category, index) => {
                    return <option key={index} value={category.id}>{category.name}</option>
                })}
            </select>
            <style jsx>{`
                select {
                    margin: 1px 0px 10px 0px;
                    background: #e0eaeb;
                    padding: 10px;
                    border: none;
                    border-radius: 15px;
                }
            `}</style>  
        </div>
    }
}

export class AdvertCatSelectDetailedSearch extends AdvertCategorySelect {
    render() {
        return <div>
        <select className="leftCatSelectorDiv" name="category" defaultValue="default" onChange={this.handleCategory}>
            <option disabled value="default">-- Pasirinkite kategoriją --</option>
            {this.state.categories.map((category, index) => {
                return <option key={index} value={category.id}>{category.name}</option>
            })}
        </select>
        <select name="subcategory" defaultValue="default" onChange={this.handleSubCategory}>
            <option disabled value="default">-- Pasirinkite subkategoriją --</option>
            {this.state.matchedSubCategories.map((category, index) => {
                return <option key={index} value={category.id}>{category.name}</option>
            })}
        </select>
        <style jsx>{`
            div {
                width: 100%;
                overflow: auto;
                margin: 0 auto;
            }

            select {
                width: 100%;
                margin-top: 10px;
                background: #e0eaeb;
                padding: 10px;
                border: none;
                border-radius: 15px;
            }

            @media only screen and (min-width: 768px) {
                select {
                    width: 49%;
                    margin-top: 0px;
                }
                
                .leftCatSelectorDiv {
                    margin-right: 10px;
                }
            }
        `}</style>  
    </div>
    }
}