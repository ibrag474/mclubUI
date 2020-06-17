import React from 'react'
import {loadCategories} from '../../api/advertsAPI'
import { Link } from '../../routes'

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
        return <div style={{float: "left"}}>
            
            {this.state.categories.map(cat => {
                return <div><Link href="search" params={{ category: cat.id }}><a>{cat.name}</a></Link></div>
            })}
        </div>
    }
}