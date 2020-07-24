import React from 'react'
import {getAdvert, loadCategories} from '../../api/advertsAPI'
import { AdvertAddImgForm } from '../../components/adverts/advertImage'
import AdvertCategorySelect from './advertCategorySelect'

export default class AdvertForm extends React.Component {
    constructor(props) {
        super(props)
        this.handleTitleChange = this.handleTitleChange.bind(this)
        this.handleDescriptionChange = this.handleDescriptionChange.bind(this)
        this.handleCityChange = this.handleCityChange.bind(this)
        this.handlePriceChange = this.handlePriceChange.bind(this)
        this.handleCategory = this.handleCategory.bind(this)
        this.handleOnSubmit = this.handleOnSubmit.bind(this)
        this.state = { title: "", description: "", priceincents: 0, city: "", category: 0, images: []}
    }

    componentDidMount() {
        if (this.props.advertid != null) {
            getAdvert(this.props.advertid, res => {
                this.setState({
                    title: res.title,
                    description: res.description,
                    priceincents: res.priceincents,
                    category: res.category,
                    city: res.city,
                    images: res.images
                })
            })
        }
    }

    handleTitleChange(e) {
        this.setState({title: e.currentTarget.value})
    }

    handleDescriptionChange(e) {
        this.setState({description: e.currentTarget.value})
    }

    handleCityChange(e) {
        this.setState({city: e.currentTarget.value})
    }

    handlePriceChange(e) {
        this.setState({priceincents: e.currentTarget.value * 100})
    }

    handleCategory(category) {
        this.setState({category: category})
    }

    handleOnSubmit(e) {
        e.preventDefault()
        this.props.onFormSubmit(this.state);
    }

    render() {
        return (
            <div>
                <form onSubmit={this.handleOnSubmit}>
                    <div className="field">
                        <label>Antraštė</label>
                        <input name="title" type="text" placeholder="Antraštė" onChange={ this.handleTitleChange} required /><br/>
                    </div>
                    <div className="field">
                        <label>Aprašymas</label>
                        <textarea rows="5" cols="50" name="description" type="text" placeholder="Aprašymas" onChange={this.handleDescriptionChange} required />
                    </div>
                    <div className="field">
                        <label>Miestas</label>
                        <input name="city" type="text" placeholder="Miestas" onChange={this.handleCityChange} required /> 
                    </div>
                    <div className="field">
                        <label>Kaina</label>
                        <input name="priceincents" type="text" placeholder="Kaina" onChange={this.handlePriceChange} required />  
                    </div>
                    <AdvertCategorySelect handleCategory={this.handleCategory}/><br/>
                    <AdvertAddImgForm onImagesUpload={this.props.onImagesUpload}/>
                    <input type="submit" value="Paskelbti"/>
                </form>
                <style jsx>
                    {`
                        .field {
                            width: 100%;
                        }
    
                        .field > label {
                            float: left;
                            width: 37%;
                        }
    
                        .field > input {
                            width: 95%;
                            float: left;
                            padding: 10px;
                            margin: 5px 0px 10px 0px;
                            border: none;
                            border-radius: 15px;
                            background: #e0eaeb;
                            font-size: 12px;
                        }

                        input[type=submit] {
                            margin-top: 20px;
                            float: left;
                        }

                        .field > textarea {
                            border: none;
                            border-radius: 15px;
                            background: #e0eaeb;
                            padding: 10px;
                            margin-bottom: 10px;
                            width: 95%;
                            font-size: 12px;
                        }

                        @media only screen and (min-width: 768px) {
                            .field > input{
                                width: 60%;
                            }

                            .field > textarea {
                                width: 60%;
                            }
    
                            .field > label {
                                margin-top: 14px;
                            }
                        }
                    `}
                </style>
            </div>
        )
    }
}
