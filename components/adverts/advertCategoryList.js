import React from 'react'
import {loadCategories} from '../../api/advertsAPI'
import { Link } from '../../routes'
import ToyCategorySvgIcon from '../../styles/icons/categoryIcons/toysCategoryIcon'
import ForHomeCategorySvgIcon from '../../styles/icons/categoryIcons/forHomeCategoryIcon'
import CarsCategorySvgIcon from '../../styles/icons/categoryIcons/carsCategoryIcon'
import GardenCategorySvgIcon from '../../styles/icons/categoryIcons/gardenCategoryIcon'
import JewelleryCategorySvgIcon from '../../styles/icons/categoryIcons/jewelleryCategoryIcon'
import HygieneCategorySvgIcon from '../../styles/icons/categoryIcons/hygieneCategoryIcon'
import ClothesCategorySvgIcon from '../../styles/icons/categoryIcons/clothesCategoryIcon'
import SouvenirCategorySvgIcon from '../../styles/icons/categoryIcons/souvenirCategoryIcon'

const icons = {
    1: <JewelleryCategorySvgIcon/>,
    3: <ToyCategorySvgIcon/>,
    4: <ClothesCategorySvgIcon/>,
    5: <GardenCategorySvgIcon/>,
    6: <ForHomeCategorySvgIcon/>,
    7: <HygieneCategorySvgIcon/>,
    8: <SouvenirCategorySvgIcon/>,
    9: <CarsCategorySvgIcon/>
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
                return <Link href="search" key={cat.id} params={{ category: cat.id }}>
                    <a>
                        <div className="categoryBtn">
                            <div className="iconDiv">
                            {icons[cat.id]}
                            </div>
                            <p className="title">{cat.name}</p>
                        </div>
                    </a>
                </Link>
            })}

            

            <style jsx>{`
                .categoryBtn {
                    float: left;
                    margin: 0px 5px 10px 5px;
                    width: 100%; 
                    height: 120px;
                    border-radius: 15px;
                    background: #dfe1d5;
                }

                .categoryBtn:hover {
                    background: #9BBABF;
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
                        width: 32.5%; 
                    }
                }
            `}</style>
        </div>
    }
}

