import React from 'react'
import { Link } from '../../routes'
import BookmarkIcon from '../../styles/icons/bookmarkIcon'
import {bookmarkAdvert} from '../../api/userAPI'

class StandartActionButtons extends React.Component {
    constructor(props) {
        super(props)
        this.handleBookmarkClick = this.handleBookmarkClick.bind(this)
        this.state = {advertid: this.props.advertid, displayBookmarkIcon: true}
    }

    componentDidUpdate() {
        if (this.props.advertid != this.state.advertid) {
            this.setState({advertid: this.props.advertid})
        }
    }

    handleBookmarkClick() {
        bookmarkAdvert(this.state.advertid, (err, res) => {
            this.setState({displayBookmarkIcon: false})
        })
    }

    render() {
        return <div style={{display: "none"}}>
            <div>
                {this.state.displayBookmarkIcon ? <BookmarkIcon onClick={this.handleBookmarkClick}/> : ''}
            </div>
        </div>
    }
}

export class AdvertsList extends React.Component {
    constructor(props) {
        super(props)
        this.handleAdvertHover = this.handleAdvertHover.bind(this)
        this.handleMouseOutOfAdvert = this.handleMouseOutOfAdvert.bind(this)
        this.state = { adverts: [], showBookmarkBtn: false }
    }

    componentDidMount() {
        this.setState({ adverts: this.props.adverts })
    }

    componentDidUpdate() {
        if (this.state.adverts != this.props.adverts)
            this.setState({ adverts: this.props.adverts })
    }

    handleAdvertHover(e) {
        e.currentTarget.children[0].style.display = 'inline'
    }

    handleMouseOutOfAdvert(e) {
        e.currentTarget.children[0].style.display = 'none'
    }

    render() {
        return this.state.adverts.map(advert => {
            return <div className="advert" key={advert.advertid} style={{ float: "left" }}>
                <div className="advert-img-div" style={{backgroundImage: `url(data:image/jpeg;base64,${advert.image})`,
                    backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundSize: "cover"}} onMouseOver={this.handleAdvertHover} onMouseOut={this.handleMouseOutOfAdvert}>
                    <StandartActionButtons advertid={advert.advertid}/>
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