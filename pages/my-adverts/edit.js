import React from 'react'
import Router from 'next/router'
import { useRouter } from 'next/router'
import { editAdvert } from '../../api/advertsAPI'
import AdvertForm from '../../components/adverts/advertForm'
import {HeaderForPages} from '../../components/header/header'
import { ManageImages } from '../../components/adverts/advertImage'
import Footer from '../../components/footer/footerComponent'

export async function getServerSideProps(context) {
    return {
      props: {}
    }
}
  
class EditAdvertForm extends AdvertForm {
    constructor() {
        super()
        this.loadManagePhotos = this.loadManagePhotos.bind(this)
    }
    
    loadManagePhotos() {
        this.setState({manageImagesClicked: true})
    }

    render() {
        return (
            <div>
                <form onSubmit={this.handleOnSubmit}>
                    <div className="field">
                        <label>Antraštė</label>
                        <input name="title" type="text" placeholder="Antraštė" defaultValue={this.state.title} onChange={ this.handleTitleChange} required /><br/>
                    </div>
                    <div className="field">
                        <label>Aprašymas</label>
                        <textarea rows="5" cols="50" name="description" type="text" placeholder="Aprašymas" defaultValue={this.state.description} onChange={this.handleDescriptionChange} required />
                    </div>
                    <div className="field">
                        <label>Miestas</label>
                        <input name="city" type="text" placeholder="Miestas" defaultValue={this.state.city} onChange={this.handleCityChange} required /> 
                    </div>
                    <div className="field">
                        <label>Kaina</label>
                        <input name="priceincents" type="text" placeholder="Kaina" defaultValue={this.state.priceincents / 100} onChange={this.handlePriceChange} required />  
                    </div>
                    <div className="field">
                        <label>Siuntimas į paštomatą</label>
                        <input name="with_postbox_price" type="text" placeholder="Siuntimo paštomatą kaina(nebūtina)" defaultValue={this.state.with_postbox_price / 100} onChange={this.handlePostboxPriceChange} />  
                    </div>
                    <div className="field">
                        <label>Siuntimas kurjeriu</label>
                        <input name="with_courier_price" type="text" placeholder="Siuntimo kurjeriu kaina(nebūtina)" defaultValue={this.state.with_courier_price / 100} onChange={this.handleCourierPriceChange} />  
                    </div>
                    <div className="field">
                        <label>Siuntimas paštu</label>
                        <input name="with_courier_price" type="text" placeholder="Siuntimo paštu kaina(nebūtina)" defaultValue={this.state.with_post_price / 100} onChange={this.handlePostPriceChange} />  
                    </div>
                    <input type="submit" value="Paskelbti"/>
                </form>
                <div style={{marginTop: "20px"}}>
                {
                    this.state.manageImagesClicked ?
                    <ManageImages images={this.state.images} advertid={this.props.advertid}/> : <button onClick={this.loadManagePhotos}>Tvarkyti nuotraukas</button>
                }
                </div>
                <style jsx>
                    {`
                        form {
                            padding-right: 20px;
                            overflow: auto;
                        }

                        .field {
                            width: 100%;
                        }
    
                        .field > label {
                            float: left;
                            width: 37%;
                        }
    
                        .field > input {
                            width: 100%;
                            float: left;
                            padding: 10px;
                            margin: 5px 0px 10px 0px;
                            border: none;
                            border-radius: 15px;
                            background: #e0eaeb;
                            font-size: 12px;
                        }

                        input[type=submit] {
                            margin-top: 10px;
                            float: left;
                        }

                        .field > textarea {
                            border: none;
                            border-radius: 15px;
                            background: #e0eaeb;
                            padding: 10px;
                            margin-bottom: 10px;
                            width: 100%;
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

class EditAdvert extends React.Component {
    constructor(props) {
        super(props)
        this.handleOnSubmit = this.handleOnSubmit.bind(this)
        this.state = { query: {}, manageImagesClicked: false }
    }

    componentDidMount() {
        this.setState({query: this.props.query})
    }

    handleOnSubmit(advert) {
        let params = advert
        params.advertid = this.props.query.id
        editAdvert(params, res => {
            Router.pushRoute('my-adverts')
        })
    }

    render() {
        return (
            <div className="container">
                <h1 style={{float: "left", width: "100%"}}>Redaguojamas skelbimas [ID={this.state.query.id}]</h1>
                <EditAdvertForm onFormSubmit={this.handleOnSubmit} advertid={this.props.query.id} />
            </div>
        )
    }
}

export default () => {
    const router = useRouter();
    return (
        <div>
            <HeaderForPages title="Redaguoti skelbimą"/>
            <EditAdvert query={router.query} />
            <Footer/>
        </div>
    )
}
