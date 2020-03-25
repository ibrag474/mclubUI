import React from 'react'
import Router from 'next/router'
import { useRouter } from 'next/router';
import {editAdvert} from '../../api/advertsAPI'
import AdvertForm from '../../components/adverts/advertForm'
import Header from '../../components/header/header'

class EditAdvertForm extends AdvertForm {
    render() {
        return (
            <div>
                <form onSubmit={this.handleOnSubmit}>
                    <input name="title" type="text" placeholder="Antraštė" defaultValue={this.state.title} onChange={ this.handleTitleChange} required /><br/>
                    <textarea rows="5" cols="50" name="description" type="text" placeholder="Aprašymas" defaultValue={this.state.description} onChange={this.handleDescriptionChange} required />
                    <br/><input name="priceincents" type="text" placeholder="Kaina" defaultValue={this.state.priceincents} onChange={this.handlePriceChange} required />
                    <br/><input type="submit" value="Paskelbti"/>
                </form>
            </div>
        )
    }
}

class EditAdvert extends React.Component {
    constructor(props) {
        super(props)
        this.handleOnSubmit = this.handleOnSubmit.bind(this)
        this.state = { query: {} }
    }

    componentDidMount() {
        this.setState({query: this.props.query})
    }

    handleOnSubmit(advert) {
        let params = advert
        params.advertid = this.props.query.id
        editAdvert(params, res => {
            Router.push('/my-adverts')
        })
    }

    render() {
        return (
            <div>
                <h1>Redaguojamas skelbimas [ID={this.state.query.id}]</h1>
                <EditAdvertForm onFormSubmit={this.handleOnSubmit} advertid={this.props.query.id} />
            </div>
        )
    }
}

export default () => {
    const router = useRouter();
    return [
        <Header key={0} title="Redaguoti skelbimą"/>,
        <EditAdvert key={1} query={router.query} />
    ]
}