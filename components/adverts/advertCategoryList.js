import React from 'react'
import {loadCategories} from '../../api/advertsAPI'
import { Link } from '../../routes'
import ToyCategorySvgIcon from '../../styles/icons/toysCategoryIcon'

export default class AdvertCategoryList extends React.Component {
    constructor() {
        super()
        this.state = {categories: [], allSubCategories: [], matchedSubCategories: []}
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

    render() {
        return <div style={{float: "left", width:"31%", minWidth: "360px", background: "#fceed5", borderRadius: "15px"}}>
            {this.state.categories.map(cat => {
                return <div className="categoryBtn">
                    <ToyCategorySvgIcon />
                    <Link href="search" params={{ category: cat.id }}><a>{cat.name}</a></Link>
                </div>
            })}

            <style jsx>{`
                .categoryBtn {
                    width: 100%; 
                    background: #fceed5;
                    border-radius: 15px;
                }

                a {
                    margin-top: 47px;
                    margin-left: 20px;
                    float: left;
                    color: #272b2e;
                    text-decoration: none;
                    font-size: 20px;
                }
            `}</style>
        </div>
    }
}

