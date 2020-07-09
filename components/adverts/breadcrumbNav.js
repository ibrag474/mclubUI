import React from 'react'
import { loadCategories } from '../../api/advertsAPI'
import { Link } from '../../routes'

class Breadcrumbs extends React.Component {
    constructor(props) {
        super(props)
        this.state = { categories: [], subCategories: [], advertCat: 0, cat_name: '', subcat_name: '' }
    }

    componentDidMount() {
        loadCategories(res => {
            const subCategories = []
            const categories = []
            res.forEach(cat => {
                if (cat.parent_id == null) {
                    categories.push(cat)
                } else {
                    subCategories.push(cat)
                }
            })
            this.setState({
                categories: categories,
                subCategories: subCategories,
                advertCat: this.props.advertCat,
            })
        })
    }

    componentDidUpdate() {
        if (this.state.advertCat != this.props.advertCat && this.props.advertCat !== undefined) {
            let cat_name, subcat_name
            if (this.state.categories.find(cat => cat.id == this.props.advertCat) !== undefined) {
                cat_name = this.state.categories.find(cat => cat.id == this.props.advertCat).name
            } else {
                const subcat = this.state.subCategories.find(subcat => subcat.id == this.props.advertCat)
                subcat_name = subcat.name
                cat_name = this.state.categories.find(cat => subcat.parent_id == cat.id).name
            }
            this.setState({
                advertCat: this.props.advertCat,
                cat_name: cat_name,
                subcat_name: subcat_name
            })
        }
    }

    render() {
        console.log(this.state.subcat_name)
        return <div>
            <ul className="breadcrumb">
                <li><Link href="search" params={{ category: this.state.advertCat }}><a href="#">{this.state.cat_name}</a></Link></li>
                {this.state.subcat_name ? <li><Link href="search" params={{ category: this.state.advertCat }}><a href="#">{this.state.subcat_name}</a></Link></li> : ''}
                <li><a href="#">{this.props.advertTitle}</a></li>
            </ul>
            <style jsx>{`
                div {
                    float: left;
                }

                ul.breadcrumb {
                    float: left;
                    padding: 0;
                    margin: 0;
                    margin-bottom: 15px
                }
                   
                ul.breadcrumb > li {
                    display: inline;
                    font-size: 18px;
                }
                  
                ul.breadcrumb > li+li::before {
                    padding: 8px;
                    color: black;
                    content: "/";
                }
                  
                ul.breadcrumb li a {
                    color: #272b2e;
                    text-decoration: none;
                }
                  
                ul.breadcrumb li a:hover {
                    color: #01447e;
                    text-decoration: underline;
                }
            `}</style>
        </div>
    }
}

export default (props) => {
    return <Breadcrumbs advertCat={props.advertCat} advertTitle={props.advertTitle} />
}