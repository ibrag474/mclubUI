import React from 'react'
import {loadCategories} from '../../api/advertsAPI'
import { Link } from '../../routes'
import ToyCategorySvgIcon from '../../styles/icons/toysCategoryIcon'

const icons = {
    1: '',
    2: '',
    3: <ToyCategorySvgIcon/>,
    4: '',
    5: '',
    6: '',
    7: '',
    8: '',
}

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
        return <div style={{float: "left", width:"100%", marginTop: "25px"}}>
            {this.state.categories.map(cat => {
                return <div className="categoryBtn">
                    {icons[cat.id]}
                    <Link href="search" params={{ category: cat.id }}><a>{cat.name}</a></Link>
                </div>
            })}

            <style jsx>{`
                .categoryBtn {
                    float: left;
                    margin: 0px 10px 10px 0px;
                    width: 31%; 
                    height: 120px;
                    min-width: 360px;
                    border-radius: 15px;
                    background: #dfe1d5;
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

