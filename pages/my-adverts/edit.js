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
                    <input name="title" type="text" placeholder="Antraštė" defaultValue={this.state.title} onChange={ this.handleTitleChange} required /><br/>
                    <textarea rows="5" cols="50" name="description" type="text" placeholder="Aprašymas" defaultValue={this.state.description} onChange={this.handleDescriptionChange} required />
                    <br/><input name="city" type="text" placeholder="Miestas" defaultValue={this.state.city} onChange={this.handleCityChange} required />
                    <br/><input name="priceincents" type="text" placeholder="Kaina" defaultValue={this.state.priceincents / 100} onChange={this.handlePriceChange} required />
                    <br/><input type="submit" value="Paskelbti"/>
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

                        input[type=text] {
                            padding: 10px;
                            margin-bottom: 10px;
                            border: none;
                            border-radius: 15px;
                            background: #e0eaeb;
                            width: 100%;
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
                            margin-bottom: 10px;
                            width: 100%;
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
