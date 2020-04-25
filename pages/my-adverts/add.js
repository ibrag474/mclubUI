import React from 'react'
import Router from 'next/router'
import {postAdvert} from '../../api/advertsAPI'
import AdvertForm from '../../components/adverts/advertForm'
import { AdvertAddImgForm }from '../../components/adverts/advertImage'
import {HeaderForPages} from '../../components/header/header'

class AddAdvert extends React.Component {
    constructor() {
        super()
        this.handleOnSubmit = this.handleOnSubmit.bind(this)
        this.handleImages = this.handleImages.bind(this)
        this.state = {images: []}
    }

    handleOnSubmit(adv) {
        let advert = adv
        advert.images = this.state.images
        postAdvert(advert, res => {
            Router.pushRoute('my-adverts')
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
                <AdvertForm onFormSubmit={this.handleOnSubmit}/>
                <AdvertAddImgForm onImagesUpload={this.handleImages}/>
            </div>
        )
    }
}

export default () => {
    return (
        <div>
            <HeaderForPages title="Pridėti skelbimą"/>
            <AddAdvert/>
        </div>
    )
}