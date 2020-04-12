import React from 'react'
import { AdvertsList } from '../../components/adverts/advertSearch'
import {getMyAdverts, deleteAdvert} from '../../api/advertsAPI'
import {Link} from '../../routes'
import {HeaderForPages} from '../../components/header/header'

class MyAdvertsList extends AdvertsList {
    constructor(props) {
        super(props)
    }

    render() {
        return this.state.adverts.map(advert => {
          return <div key={advert.advertid}>
            <h3>{advert.title}</h3>
            <p>{advert.description}</p>
            <p>{advert.priceincents / 100}</p>
            <p>{advert.category}</p>
            <img width="200px" src={`data:image/jpeg;base64,${advert.image}`}/>
            <Link href="my-adverts/edit" params={{id: advert.advertid}}>
                <a>Redaguoti</a>
            </Link>
            <a href="#delete" style={{marginLeft: '10px'}} onClick={e => {this.props.onAdvertDelete(e, advert.advertid)}}>Ištrinti</a>
          </div>
        })
      }
}

class MyAdverts extends React.Component {
    constructor() {
        super()
        this.handleDelete = this.handleDelete.bind(this)
        this.state = { adverts: [] }
    }

    componentDidMount() {
        getMyAdverts(res => {
            this.setState({ adverts: res })
        })
    }

    handleDelete(e, advertid) {
        e.preventDefault()
        deleteAdvert(advertid, res => {
            const noDeletedElement = this.state.adverts.filter(advert => advert.advertid !== advertid);
            this.setState({adverts: noDeletedElement})
        })
      }

    render() {
        return (
            <div className="container">
                <Link href="my-adverts/add">
                    <a>Įdėti skelbimą</a>
                </Link>
                <MyAdvertsList onAdvertDelete={(e, advertid) => {this.handleDelete(e, advertid)}} adverts={this.state.adverts} />
            </div>
        )
    }
}

export default () => {
    return (
        <div>
            <HeaderForPages title="Mano skelbimai"/>,
            <MyAdverts />
        </div>
    )
}