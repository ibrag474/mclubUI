import React from 'react'
import { AdvertsList } from '../../components/adverts/advertsList'
import { getMyAdverts, deleteAdvert } from '../../api/advertsAPI'
import { Link } from '../../routes'
import { HeaderForPages } from '../../components/header/header'
import EditIcon from '../../styles/icons/editIcon'
import DeleteIcon from '../../styles/icons/deleteAdvertIcon'
import Footer from '../../components/footer/footerComponent'

class StandartActionButtons extends React.Component {
    constructor(props) {
        super(props)
        this.handleDeleteClick = this.handleDeleteClick.bind(this)
        this.state = {advertid: this.props.advertid, deleteClicks: 0}
    }

    componentDidUpdate() {
        if (this.props.advertid != this.state.advertid) {
            this.setState({advertid: this.props.advertid})
        }
    }

    handleDeleteClick() {
        this.setState({deleteClicks: this.state.deleteClicks + 1})
        if ((this.state.deleteClicks + 1) > 1) {
            this.props.onAdvertDelete(this.state.advertid)
            this.setState({deleteClicks: 0})
        } else {
            setTimeout(() => { 
                if (this.state.deleteClicks != 0)
                    this.setState({deleteClicks: 0}) 
            }, 5000)
        } 
    }

    render() {
        return <div style={{display: "none"}}>
            <div style={{position: "absolute"}}>
                <Link href="my-adverts/edit" params={{ id: this.state.advertid }}>
                    <a><EditIcon onClick={() => {}}/></a>
                </Link>
                <DeleteIcon onClick={this.handleDeleteClick}/>
                {this.state.deleteClicks > 0 ? <p style={{position: "absolute", zIndex: "1",
                marginLeft: "10px", fontSize: "24px", color: "#fff"}}>Paspauskite dar kartą</p> : ''}
            </div>
        </div>
    }
}

class MyAdvertsList extends AdvertsList {
    constructor(props) {
        super(props)
    }

    render() {
        return this.state.adverts.map(advert => {
            return <div className="advert" key={advert.advertid} style={{ float: "left" }}>
                <div className="advert-img-div" style={{backgroundImage: `url(data:image/jpeg;base64,${advert.image})`,
                    backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundSize: "cover"}} onMouseOver={this.handleAdvertHover} onMouseOut={this.handleMouseOutOfAdvert}>
                    <StandartActionButtons advertid={advert.advertid} onAdvertDelete={this.props.onAdvertDelete}/>
                    <Link href="advert" params={{ ad: advert.advertid }}>
                        <div className="overlay"></div>
                    </Link>
                </div>
                <Link href="advert" params={{ ad: advert.advertid }}>
                    <a>
                        <p className="title">{advert.title.substring(0, 23)}{advert.title.length > 22 ? '...' : ''}</p>
                        <p className="price">{advert.priceincents / 100} &euro;</p>
                        <p>{/*advert.description*/}</p>
                    </a>
                </Link>
                <style jsx>{`
                    .advert {
                        width: 100%;
                        height: 56vw;
                        margin: 20px 10px 10px 0px;
                    }

                    .advert-img-div {
                        position: relative;
                        width: 100%;
                        height: 50vw;
                        border-radius: 17px;
                        margin-bottom: 5px;
                    }

                    .advert-img-div:hover > .overlay {
                        width: 100%;
                        height: 100%;
                        position: absolute;
                        background-color: #000;
                        opacity: 0.5;
                        border-radius: 15px;
                    }

                    a {
                        position: relative;
                        width: 100%;
                        text-decoration: none;
                        color: #272b2e;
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

                    p {
                        margin: 0px;
                    }

                    @media only screen and (min-width: 768px) {
                        .advert {
                            width: 24%;
                            max-height: 224px;
                            min-width: 240px;
                        }

                        img, .advert-img-div {
                            max-height: 168px;
                        }

                        .title {
                            width: 60%;
                            overflow: hidden;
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

    handleDelete(advertid) {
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