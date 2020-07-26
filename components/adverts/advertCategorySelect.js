import React from 'react'
import { loadCategories } from '../../api/advertsAPI'
import ToyCategorySvgIcon from '../../styles/icons/categoryIcons/toysCategoryIcon'
import ForHomeCategorySvgIcon from '../../styles/icons/categoryIcons/forHomeCategoryIcon'
import CarsCategorySvgIcon from '../../styles/icons/categoryIcons/carsCategoryIcon'
import GardenCategorySvgIcon from '../../styles/icons/categoryIcons/gardenCategoryIcon'
import JewelleryCategorySvgIcon from '../../styles/icons/categoryIcons/jewelleryCategoryIcon'
import HygieneCategorySvgIcon from '../../styles/icons/categoryIcons/hygieneCategoryIcon'
import ClothesCategorySvgIcon from '../../styles/icons/categoryIcons/clothesCategoryIcon'
import SouvenirCategorySvgIcon from '../../styles/icons/categoryIcons/souvenirCategoryIcon'

const icons = {
    1: <JewelleryCategorySvgIcon />,
    3: <ToyCategorySvgIcon />,
    4: <ClothesCategorySvgIcon />,
    5: <GardenCategorySvgIcon />,
    6: <ForHomeCategorySvgIcon />,
    7: <HygieneCategorySvgIcon />,
    8: <SouvenirCategorySvgIcon />,
    9: <CarsCategorySvgIcon />
}

function findSubCategories(subCategories, categoryID) {
    const matchedSubCats = subCategories.filter(cat => cat.parent_id == categoryID)
    return matchedSubCats
}

export default class AdvertCategorySelect extends React.Component {
    constructor(props) {
        super(props)
        this.handleCategory = this.handleCategory.bind(this)
        this.handleSubCategory = this.handleSubCategory.bind(this)
        this.state = { category: 0, subCategory: 0, categories: [], allSubCategories: [], matchedSubCategories: [] }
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
            this.setState({ categories: categories, allSubCategories: subCategories })

            if (this.props.catDefaultValue != null) {
                if (subCategories.find(cat => cat.id == this.props.catDefaultValue) != undefined) {
                    const subcat = subCategories.find(cat => cat.id == this.props.catDefaultValue)
                    const matchedSubCats = findSubCategories(subCategories, subcat.parent_id)
                    this.setState({ category: subcat.parent_id, subCategory: subcat.id, matchedSubCategories: matchedSubCats })
                } else {
                    const cat = categories.find(cat => cat.id == this.props.catDefaultValue)
                    const matchedSubCats = findSubCategories(subCategories, cat.id)
                    this.setState({ category: cat.id, matchedSubCategories: matchedSubCats })
                }
            }
        })
    }

    handleCategory(catId) {
        const matchedSubCats = findSubCategories(this.state.allSubCategories, catId)
        this.setState({ category: catId, matchedSubCategories: matchedSubCats })
        this.props.handleCategory(catId)
    }

    handleSubCategory(e) {
        this.setState({ subCategory: e.currentTarget.value })
        this.props.handleCategory(e.currentTarget.value)
    }

    render() {
        return <div>
            <div style={{ float: "left", width: "100%", marginTop: "20px"}}>
                <label style={{float: "left", width: "100%", marginBottom: "10px"}}>Pasirinkite kategoriją</label>
                {this.state.categories.map((cat, index) => {
                    return <div key={index} style={{ background: this.state.category == cat.id ? '#9BBABF' : '' }}
                        onClick={() => { this.handleCategory(cat.id) }} className="categoryBtn">
                        <div className="iconDiv">
                            {icons[cat.id]}
                        </div>
                        <p className="title">{cat.name}</p>
                    </div>
                })}
            </div>
            <select name="subcategory" defaultValue="0" onChange={this.handleSubCategory}>
                <option disabled value="0">-- Pasirinkite subkategoriją --</option>
                {this.state.matchedSubCategories.map((category, index) => {
                    return <option key={index} value={category.id}>{category.name}</option>
                })}
            </select>
            <style jsx>{`
                select {
                    display: none;
                    margin: 1px 10px 0px 0px;
                    background: #e0eaeb;
                    padding: 10px;
                    border: none;
                    border-radius: 15px;
                }

                .categoryBtn {
                    float: left;
                    margin: 0px 0px 10px 0px;
                    width: 100%; 
                    height: 120px;
                    border-radius: 15px;
                    background: #e0eaeb;
                }

                .iconDiv {
                    float: left;
                    padding: 15px;
                    width: 20%;
                }

                .title {
                    margin-top: 47px;
                    float: left;
                    width: 61%;
                    color: #272b2e;
                    text-align: center;
                    font-size: 20px;
                }

                @media only screen and (min-width: 768px) {
                    .categoryBtn {
                        margin: 0px 5px 10px 5px;
                        width: 32.2%;
                        min-width: 320px;
                    }
                }
            `}</style>
        </div >
    }
}

export class AdvertCatSelectDetailedSearch extends AdvertCategorySelect {
    handleCategory(e) {
        const matchedSubCats = findSubCategories(this.state.allSubCategories, e.currentTarget.value)
        this.setState({ category: e.currentTarget.value, matchedSubCategories: matchedSubCats })
        this.props.handleCategory(e.currentTarget.value)
    }

    render() {
        return <div>
            <select className="leftCatSelectorDiv" name="category" value={this.state.category} onChange={this.handleCategory}>
                <option disabled value="0">-- Pasirinkite kategoriją --</option>
                {this.state.categories.map((category, index) => {
                    return <option key={index} value={category.id}>{category.name}</option>
                })}
            </select>
            <select name="subcategory" value={this.state.subCategory} onChange={this.handleSubCategory}>
                <option disabled value="0">-- Pasirinkite subkategoriją --</option>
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