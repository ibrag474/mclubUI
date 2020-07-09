import React from 'react'
import { AdvertsList } from '../../components/adverts/advertsList'
import { getMyAdverts, deleteAdvert } from '../../api/advertsAPI'
import { Link } from '../../routes'
import { HeaderForPages } from '../../components/header/header'
import Footer from '../../components/footer/footerComponent'

class MyAdvertsList extends AdvertsList {
    constructor(props) {
        super(props)
    }

    render() {
        return this.state.adverts.map(advert => {
            return <div key={advert.advertid} style={{ float: "left" }}>
                <Link href="advert" params={{ ad: advert.advertid }}>
                    <a className="advertLink">
                        <img src={`data:image/jpeg;base64,${advert.image}`} />
                        <p className="title">{advert.title}</p>
                        <p className="price">{advert.priceincents / 100}&euro;</p>
                    </a>
                </Link>
                <Link href="my-adverts/edit" params={{ id: advert.advertid }}>
                    <a>Redaguoti</a>
                </Link>
                <a href="#delete" style={{ marginLeft: '10px' }} onClick={e => { this.props.onAdvertDelete(e, advert.advertid) }}>Ištrinti</a>
                <style jsx>{`
                            div {
                                width: 100%;
                                height: 63vw;
                                margin: 20px 10px 0px 0px;
                                transition: 0.25s ease-in-out;
                            }
        
                            img {
                                width: 99.2%;
                                height: 50vw;
                                object-fit: cover;
                                border: 1px solid #272b2e;
                            }
                            
                            div:hover {
                                box-shadow: 0px 0px 10px #9bbabf;
                            }
                            
                            .advertLink {
                                width: 100%;
                                height: 85%;
                                display: block;
                                text-decoration: none;
                                color: #272b2e;
                            }
                            
                            a {
                                float: left;
                                margin-top: 20px;
                            }
        
                            .title {
                                float: left;
                                margin-top: 5px;
                                font-size: 22px; 
                            }
        
                            .price {
                                float: right;
                                margin-top: 5px;
                                font-size: 22px; 
                            }

                            @media only screen and (min-width: 768px) {
                                div {
                                    width: 24%;
                                    max-height: 250px;
                                }
        
                                img {
                                    max-height: 168px;
                                }

                                a {
                                    float: left;
                                    margin-top: 0px;
                                }
                            }
        
                        `}</style>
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
            this.setState({ adverts: noDeletedElement })
        })
    }

    render() {
        return (
            <div className="container">
                <Link href="my-adverts/add">
                    <a style={{float: "left", width: "100%"}}>Įdėti skelbimą</a>
                </Link>
                <MyAdvertsList onAdvertDelete={(e, advertid) => { this.handleDelete(e, advertid) }} adverts={this.state.adverts} />
            </div>
        )
    }
}

export default () => {
    return (
        <div>
            <HeaderForPages title="Mano skelbimai" />
            <MyAdverts />
            <Footer/>
        </div>
    )
}