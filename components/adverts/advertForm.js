import React from 'react'
import {getAdvert} from '../../api/advertsAPI'
import { AdvertAddImgForm }from '../../components/adverts/advertImage'

export default class AdvertForm extends React.Component {
    constructor(props) {
        super(props)
        this.handleTitleChange = this.handleTitleChange.bind(this)
        this.handleDescriptionChange = this.handleDescriptionChange.bind(this)
        this.handleCityChange = this.handleCityChange.bind(this)
        this.handlePriceChange = this.handlePriceChange.bind(this)
        this.handleCategory = this.handleCategory.bind(this)
        this.handleOnSubmit = this.handleOnSubmit.bind(this)
        this.state = { title: "", description: "", priceincents: 0, city: "", category: 0, images: [] }
    }

    componentDidMount() {
        if (this.props.advertid != null) {
            getAdvert(this.props.advertid, res => {
                this.setState({
                    title: res.title,
                    description: res.description,
                    priceincents: res.priceincents,
                    category: res.category,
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

    handleCategory(e) {
        this.setState({category: e.currentTarget.value})
    }

    handleOnSubmit(e) {
        e.preventDefault()
        this.props.onFormSubmit(this.state);
    }

    render() {
        return (
            <div>
                <form onSubmit={this.handleOnSubmit}>
                    <input name="title" type="text" placeholder="Antraštė" onChange={ this.handleTitleChange} required /><br/>
                    <textarea rows="5" cols="50" name="description" type="text" placeholder="Aprašymas" onChange={this.handleDescriptionChange} required />
                    <input name="city" style={{marginBottom: "1px"}} type="text" placeholder="Miestas" onChange={this.handleCityChange} required />
                    <input name="priceincents" type="text" placeholder="Kaina" onChange={this.handlePriceChange} required />
                    <select name="category" onChange={this.handleCategory} required>
                        <option value={0}>Kategorija 1</option>
                        <option value={1}>Kategorija 2</option>
                    </select><br/>
                    <AdvertAddImgForm onImagesUpload={this.props.onImagesUpload}/>
                    <input type="submit" value="Paskelbti"/>
                </form>
                <style jsx>
                    {`
                        form {
                            padding-right: 20px;
                        }

                        input[type=text] {
                            padding: 10px;
                            border: none;
                            border-radius: 15px;
                            background: #e0eaeb;
                            width: 100%;
                        }
                        
                        select {
                            margin: 1px 0px 10px 0px;
                            background: #e0eaeb;
                            padding: 10px;
                            border: none;
                            border-radius: 15px;
                        }

                        input[type=submit] {
                            margin-top: 10px;
                            float: left;
                        }

                        textarea {
                            border: none;
                            border-radius: 15px;
                            background: #e0eaeb;
                            padding: 10px;
                            width: 100%;
                        }
                    `}
                </style>
            </div>
        )
    }
}
