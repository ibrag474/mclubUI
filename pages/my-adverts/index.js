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
            return <div key={advert.advertid} className="advert" style={{ float: "left" }}>
                <Link href="advert" params={{ ad: advert.advertid }}>
                    <a className="advertLink">
                        <img src={`data:image/jpeg;base64,${advert.image}`} />
                        <p className="title">{advert.title}</p>
                        <p className="price">{advert.priceincents / 100}&euro;</p>
                    </a>
                </Link>
                <div className="ad-action-btn-div">
                    <Link href="my-adverts/edit" params={{ id: advert.advertid }}>
                    <button>Redaguoti</button>
                </Link>
                <button style={{ marginLeft: '10px' }} onClick={e => { this.props.onAdvertDelete(e, advert.advertid) }}>Ištrinti</button>
                </div>
                <style jsx>{`
                            .advert {
                                width: 100%;
                                height: 67vw;
                                max-height: 465px;
                                margin: 20px 10px 10px 0px;
                            }
        
                            img {
                                width: 99.2%;
                                height: 50vw;
                                object-fit: cover;
                                border: 1px solid #272b2e;
                            }
                            
                            .advert:hover {
                                box-shadow: 0px 0px 10px #9bbabf;
                            }
                            
                            .advertLink {
                                width: 100%;
                                display: block;
                                text-decoration: none;
                                color: #272b2e;
                            }
                            
                            a {
                                float: left;
                                margin: 0px;
                                padding: 0px;
                            }
        
                            .title {
                                float: left;
                                margin: 5px 0px 0px 0px;
                                font-size: 22px; 
                            }
        
                            .price {
                                float: right;
                                margin: 5px 0px 0px 0px;
                                font-size: 22px; 
                            }

                            .ad-action-btn-div {
                                float: left;
                                width: 100%;
                                margin-top: 10px;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                            }

                            button {
                                background: #9bbabf;
                                padding: 5px 15px 5px 15px;
                                color: #272b2e;
                                border-radius: 15px;
                                border: none;
                                font-size: 14px;
                                cursor: pointer;
                            }

                            @media only screen and (min-width: 768px) {
                                .advert {
                                    width: 24%;
                                    max-height: 250px;
                                    min-width: 240px;
                                }

                                .ad-action-btn-div {
                                    margin-top: 0px;
                                }
        
                                img {
                                    max-height: 168px;
                                }

                                .title {
                                    width: 60%;
                                    overflow: hidden;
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
        this.loadMore = this.loadMore.bind(this)
        this.state = { adverts: [], showLoadMoreBtn: false }
    }

    componentDidMount() {
        getMyAdverts({cursor: 0}, res => {
            this.setState({ adverts: res, showLoadMoreBtn: true })
        })
    }

    loadMore() {
        getMyAdverts({cursor: this.state.adverts.length}, res => {
            if (res.length == 0) {
                this.setState({ showLoadMoreBtn: false })
            } else {
                let adverts = this.state.adverts
                res.forEach((ad) => {
                    adverts.push(ad)
                })
                this.setState({ adverts: adverts })
            }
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
                <div>
                    <Link href="my-adverts/add">
                        <button className="styled-btn">Įdėti skelbimą</button>
                    </Link>
                </div>
                <MyAdvertsList onAdvertDelete={(e, advertid) => { this.handleDelete(e, advertid) }} adverts={this.state.adverts} />
                <div className="loadMoreBtn" style={{ display: this.state.showLoadMoreBtn ? '' : 'none'}}>
                    <button className="styled-btn" style={{marginTop: "20px"}} onClick={this.loadMore}>Rodyti daugiau</button>
                </div>
                <style jsx>{`
                    .loadMoreBtn {
                        width: 100%;
                        float: left; 
                        display: flex;
                        justify-content: center;
                    }

                    .styled-btn {
                        background: #9bbabf;
                        padding: 10px 30px 10px 30px;
                        color: #272b2e;
                        border-radius: 15px;
                        border: none;
                        font-size: 14px;
                        cursor: pointer;
                    }
                `}</style>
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