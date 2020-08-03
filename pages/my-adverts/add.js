import React from 'react'
import Router from 'next/router'
import {postAdvert} from '../../api/advertsAPI'
import AdvertForm from '../../components/adverts/advertForm'
import {HeaderForPages} from '../../components/header/header'
import Footer from '../../components/footer/footerComponent'

class AddAdvert extends React.Component {
    constructor() {
        super()
        this.handleOnSubmit = this.handleOnSubmit.bind(this)
        this.handleImages = this.handleImages.bind(this)
        this.state = {images: [], uiMsg: ''}
    }

    handleOnSubmit(adv) {
        let advert = adv
        advert.images = this.state.images
        postAdvert(advert, (err, res) => {
            if (!err) {
                Router.pushRoute('my-adverts')
            } else if (res.details != undefined) { 
                    if (res.details.code == "accadpost1") {
                        this.setState({uiMsg: "Su Jūsų vartotojo paskyra nesusietas telefono numeris, įkelti skelbimo negalite. Nueikite Mano paskyra -> Tvarkyti profilį ir pridėkite telefono numerį."})
                    } else {
                        this.setState({uiMsg: res.message})
                    }
            } else {
                    this.setState({uiMsg: res.message + " " + res.exception})
            }
        })
    }

    handleImages(images) {
        if (this.state.images != images) {
            this.setState({images: images})
        }
    }

    render() {
        return (
            <div className="container">
                {this.state.uiMsg.length > 0 ? <p style={{float: "left", width: "100%"}}>{this.state.uiMsg}</p> : ''}
                <AdvertForm onFormSubmit={this.handleOnSubmit} onImagesUpload={this.handleImages}/>
            </div>
        )
    }
}

export default () => {
    return (
        <div>
            <HeaderForPages title="Pridėti skelbimą"/>
            <AddAdvert/>
            <Footer/>
        </div>
    )
}