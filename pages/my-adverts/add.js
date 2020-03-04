import React from 'react'
import Router from 'next/router'
import {postAdvert} from '../../api/advertsAPI'
import AdvertForm from '../../components/adverts/advertForm'

class AddAdvert extends React.Component {
    constructor() {
        super()
        this.handleOnSubmit = this.handleOnSubmit.bind(this)
    }

    handleOnSubmit(advert) {
        postAdvert(advert, res => {
            Router.push('/my-adverts')
        })
    }

    render() {
        return (
            <div>
                <h1>Įkelti skelbimą</h1>
                <AdvertForm onFormSubmit={this.handleOnSubmit}/>
            </div>
        )
    }
}

export default () => {
    return (
        <AddAdvert />
    )
}