import React from 'react'
import { AdvertsList } from '../../components/adverts/advertSearch'
import {getMyAdverts} from '../../api/advertsAPI'
import Link from 'next/link'

class MyAdvertsList extends AdvertsList {
    render() {
        return this.state.adverts.map(advert => {
          return <div key={advert.advertid}>
            <h3>{advert.title}</h3>
            <p>{advert.description}</p>
            <p>{advert.priceincents}</p>
            <p>{advert.category}</p>
            <Link href={`/my-adverts/edit?id=${advert.advertid}`}>
                <a>Redaguoti</a>
            </Link>
          </div>
        })
      }
}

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
                <Link href="/my-adverts/add">
                    <a>Įdėti skelbimą</a>
                </Link>
                <MyAdvertsList adverts={this.state.adverts} />
            </div>
        )
    }
}