import React from 'react'
import { AdvertsList } from '../components/adverts/advertSearch'
import {getMyAdverts} from '../api/advertsAPI'

export default class MyAdverts extends React.Component {
    constructor() {
        super()
        this.state = { adverts: [] }
    }

    componentDidMount() {
        getMyAdverts(res => {
            this.setState({ adverts: res })
        })
    }

    render() {
        return (
            <div>
                <h1>Mano skelbimai</h1>
                <AdvertsList adverts={this.state.adverts} />
            </div>
        )
    }
}