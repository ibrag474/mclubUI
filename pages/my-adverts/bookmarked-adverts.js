import { HeaderForPages } from '../../components/header/header'
import Footer from '../../components/footer/footerComponent'
import { Link } from '../../routes'
import {getBookmarkedAdverts, removeAdvertbookmark} from '../../api/userAPI'
import { AdvertsList } from '../../components/adverts/advertsList'
import DeleteIcon from '../../styles/icons/deleteAdvertIcon'

class BookmarkedAdActionBtns extends React.Component {
    constructor(props) {
        super(props)
        this.handleDeleteClick = this.handleDeleteClick.bind(this)
        this.state = {advertid: this.props.advertid}
    }

    componentDidUpdate() {
        if (this.props.advertid != this.state.advertid) {
            this.setState({advertid: this.props.advertid})
        }
    }

    handleDeleteClick() {
        removeAdvertbookmark(this.state.advertid, (err, res) => {
            if (!err) {
                this.props.onClick(this.state.advertid)
            }
        })
    }

    render() {
        return <div style={{display: "none"}}>
            <div style={{position: "absolute"}}>
                <DeleteIcon onClick={this.handleDeleteClick}/>
            </div>
        </div>
    }
}

class BookmarkedAdvertList extends AdvertsList {
    render() {
        return this.state.adverts.map(advert => {
            return <div className="advert" key={advert.advertid} style={{ float: "left" }}>
                <div className="advert-img-div" style={{backgroundImage: `url(data:image/jpeg;base64,${advert.image})`,
                    backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundSize: "cover"}} onMouseOver={this.handleAdvertHover} onMouseOut={this.handleMouseOutOfAdvert}>
                    <BookmarkedAdActionBtns advertid={advert.advertid} onClick={this.props.onDeleteBookmark} />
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

class BookmarkedAdverts extends React.Component {
    constructor() {
        super()
        this.removeAdvertFromList = this.removeAdvertFromList.bind(this)
        this.state = {adverts: []}
    }

    componentDidMount() {
        getBookmarkedAdverts((err, res) => {
            if (!err) {
                this.setState({adverts: res})
            }
        })
    }

    removeAdvertFromList(advertid) {
        const noDeletedElement = this.state.adverts.filter(advert => advert.advertid !== advertid);
        this.setState({ adverts: noDeletedElement })
    }

    render() {
        return <div className="container">
            <BookmarkedAdvertList adverts={this.state.adverts} onDeleteBookmark={this.removeAdvertFromList} />
        </div>
    }
}

export default () => {
    return (
        <div>
            <HeaderForPages title="Įsiminti skelbimai" />
            <BookmarkedAdverts />
            <Footer/>
        </div>
    )
}