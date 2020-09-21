import React from 'react'
import Router, { useRouter } from 'next/router'
import {HeaderForPages} from '../components/header/header'
import { getAdvert } from '../api/advertsAPI'
import CloseSvgIcon from '../styles/icons/closeIcon'
import ArrowLeftSvgIcon from '../styles/icons/arrowLeftIcon'
import ArrowRightSvgIcon from '../styles/icons/arrowRightIcon'
import { global } from '../styles/header.js'
import Footer from '../components/footer/footerComponent'
import BreadcrumbNav from '../components/adverts/breadcrumbNav'

export async function getServerSideProps(context) {
    return {
        props: {}
    }
}

class ImagePreviewList extends React.Component {
    constructor(props) {
        super(props)
        this.handleImageClick = this.handleImageClick.bind(this)
        this.state = {images: []}
    }

    componentDidUpdate() {
        if (this.props.images != this.state.images) {
            this.setState({images: this.props.images})
        }
    }

    handleImageClick(index) {
        this.props.onClick(index)
    }

    render() {
        return <div style={{float: "left", width: "100%", height: "38vw",
            maxHeight: "768px", backgroundImage: `url(data:image/jpeg;base64,${this.state.images[0]})`,
            backgroundRepeat: "no-repeat", backgroundSize: "cover", borderRadius: "15px", cursor: "pointer"}}>
            <div onClick={() => {this.handleImageClick(0)}} className="mainImgPreview"></div>
            <div className="smallImgDiv" style={{width: `${((this.state.images.length > 4 ? 4 : this.state.images.length) - 1 ) * 17}%`}}>
                {this.state.images.map((img, index) => {
                    if (index > 0 && index < 5) {
                        return <img key={index} onClick={() => {this.handleImageClick(index)}} src={`data:image/jpeg;base64,${img}`} />
                    }
                })}
            </div>
            <style jsx>{`
                    .mainImgPreview {
                        width: 100%;
                        height: 100%;
                    }
                
                    img {
                        width: 10vw;
                        max-width: 150px;
                        height: 5vw;
                        max-height: 86px;
                        object-fit: cover;
                        border: 1px solid #272b2e;
                        cursor: pointer;
                    }

                    .smallImgDiv {
                        position: relative;
                        overflow: hidden;
                        margin: 0 auto;
                        top: -17%;
                    }
                `}
            </style>
        </div>
    }
}

class ImageViewer extends React.Component {
    constructor(props) {
        super(props)
        this.close = this.close.bind(this)
        this.previousImage = this.previousImage.bind(this)
        this.nextImage = this.nextImage.bind(this)
        this.state = {images: [], activeImage: this.props.imgToShow}
    }

    componentDidMount() {
        this.setState({images: this.props.images, activeImage: this.props.imgToShow})
    }

    close() {
        this.props.onClick()
    }

    previousImage() {
        if (this.state.activeImage > 0) {
            this.setState({activeImage: this.state.activeImage - 1})
        } else {
            this.setState({activeImage: this.state.images.length - 1})
        }
    }

    nextImage() {
        if ((this.state.images.length - 1) > this.state.activeImage) {
            this.setState({activeImage: this.state.activeImage + 1})
        } else {
            this.setState({activeImage: 0})
        }
    }

    render() {
        return <div>
            <CloseSvgIcon onClick={this.close}/>
            <ArrowLeftSvgIcon onClick={this.previousImage}/>
            <ArrowRightSvgIcon onClick={this.nextImage}/>
            <img src={`data:image/jpeg;base64,${this.state.images[this,this.state.activeImage]}`} />
            <div className="viewerBackground" onClick={this.close}></div>
            <style jsx>{`
                div {
                    position: fixed;
                    z-index: 1;
                    width: 100%;
                    height: 100%;
                }

                .viewerBackground {
                    width: 100%;
                    height: 100%;
                    background: #000;
                    opacity: 0.8;
                    padding: 0;
                    margin: 0;
                }
                
                img {
                    max-height: 100%;
                    max-width: 100%;
                    width: auto;
                    height: auto;
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    margin: auto;
                    z-index: 2;
                }
            `}</style>
        </div>
    }
}

class Advert extends React.Component {
    constructor(props) {
        super(props)
        this.handleOpenCloseImgViewer = this.handleOpenCloseImgViewer.bind(this)
        this.state = {title: '', description: '', images: [], imageViewerDisplay: false, clickedImageIndex: 0, category_id: 0, uploadDate: ''}
    }

    componentDidMount() {
        if (this.props.query.ad != null) {
            getAdvert(this.props.query.ad.toString(), res => {
                const uploadDate = new Date(res.uploaddate)
                const yyyy = uploadDate.getFullYear()
                const mm = (uploadDate.getMonth() + 1) < 10 ? '0' + (uploadDate.getMonth() + 1) : uploadDate.getMonth() + 1
                const dd = uploadDate.getDate() < 10 ? '0' + uploadDate.getDate() : uploadDate.getDate()
                const hh = uploadDate.getHours()
                const min = uploadDate.getMinutes() < 10 ? '0' + uploadDate.getMinutes() : uploadDate.getMinutes()
                this.setState({
                    title: res.title,
                    description: res.description,
                    price: res.priceincents / 100,
                    uploadDate: `${yyyy}-${mm}-${dd} ${hh}:${min}`,
                    category_id: res.category_id,
                    category_name: res.category_name,
                    images: res.images,
                    publisher: res.name,
                    phoneNumber: res.phone,
                    city: res.city,
                    views: res.views,
                    with_postbox_price: res.with_postbox_price,
                    with_courier_price: res.with_courier_price,
                    with_post_price: res.with_post_price
                })
            })
        }
    }

    handleOpenCloseImgViewer(index) {
        this.state.imageViewerDisplay ? this.setState({imageViewerDisplay: false}) : this.setState({imageViewerDisplay: true,  clickedImageIndex: index})
    }

    render() {
        return (
            <div>
                <HeaderForPages title={this.state.title} description={this.state.description} />
                {this.state.imageViewerDisplay ? <ImageViewer onClick={this.handleOpenCloseImgViewer} imgToShow={this.state.clickedImageIndex} images={this.state.images} /> : ''}
                <div className="container">
                    <BreadcrumbNav advertCat={this.state.category_id} advertTitle={this.state.title}/>
                    <ImagePreviewList onClick={this.handleOpenCloseImgViewer} images={this.state.images}/>
                    <div className="grid-container">
                        <div className="col-1">
                            <div className="advert-status-bar">
                                <p>
                                    Įkelta: {this.state.uploadDate}
                                    {" "}Siuntimas: į paštomatą – {this.state.with_postbox_price != null ? `${this.state.with_postbox_price / 100} €` : 'ne'}
                                    , kurjeriu – {this.state.with_courier_price != null ? `${this.state.with_courier_price / 100} €` : 'ne'}
                                    , paštu – {this.state.with_post_price != null ? `${this.state.with_post_price / 100} €` : 'ne'}
                                </p>
                            </div>
                            <div className="advert-desc-wrapper">
                                <div>
                                    <p className="title">{this.state.title}</p>
                                    <p className="price">{this.state.price} &euro;</p>
                                    <p className="city">Miestas: {this.state.city} | Peržiūros: {this.state.views}</p>
                                </div>
                                <p style={{float: "left", width: "100%", fontSize: "23px", margin: "10px 0px 0px 0px"}}>Aprašymas</p>
                                <p className="description">{this.state.description}</p>
                            </div>
                        </div>
                        <div className="col-2 publisher">
                            <div className="profilePicture">
                                <img src="/defaultProfilePic.jpg" alt="Profilio nuotrauka"/>
                            </div>
                            <p className="name">{this.state.publisher}</p>
                            <p className="city">Miestas: {this.state.city}</p>
                            <a className="call-btn" href={`tel:${this.state.phoneNumber}`}>{this.state.phoneNumber}</a>
                        </div>
                    </div>
                    <style jsx>{`
                        .profilePicture {
                            width: 100px;
                            margin: 25px auto 17px;
                        }
        
                        .profilePicture > img {
                            width: 100px;
                            height: 95px;
                            border-radius: 50%;
                            margin-bottom: 0px;
                        }

                        .advert-status-bar {
                            float: left;
                            background: #9bbabf;
                            width: 100%;
                            height: 50px;
                            border-radius: 13px 13px 0px 0px;
                        }

                        .advert-status-bar > p {
                            padding-left: 10px;
                        }

                        .advert-desc-wrapper {
                            float: left;
                            width: 94%;
                            padding: 20px;
                        }

                        .advert-desc-wrapper > div {
                            float: left;
                            position: relative;
                            width: 100%;
                        }

                        .grid-container {
                            width: 100%;
                            float: left;
                            margin-top: 20px;
                            box-sizing: border-box;
                        }

                        [class*="col-"] {
                            float: left;
                            width: 100%;
                            border: 1px solid #000;
                            margin-bottom: 20px;
                            padding-bottom: 10px;
                            border-radius: 15px;
                        }

                        .title {
                            float: left;
                            margin: 0px;
                            font-size: 23px;
                            word-break: break-all;
                        }

                        .advert-desc-wrapper > div > p.city {
                            float: left;
                            width: 100%;
                        }

                        .description {
                            float: left;
                            width: 100%;
                            margin-top: 10px;
                        }

                        .price {
                            float: right;
                            font-size: 32px; 
                            margin: 0px 10px 0px 0px;
                        }

                        .publisher > p.name {
                            text-align: center;
                            margin: 0px;
                            font-size: 26px;
                        }

                        .publisher > p.city {
                            text-align: center;
                            margin-top: 10px;
                            font-size: 16px;
                        }

                        .publisher > a.call-btn {
                            display: block;
                            margin: 0 auto;
                            width: 70%;
                            text-align: center;
                            background: #9bbabf;
                            padding: 10px 30px 10px 30px;
                            -webkit-text-decoration: none;
                            text-decoration: none;
                            color: #272b2e;
                            border-radius: 15px;
                            font-weight: bold;
                            font-size: 20px;
                        }

                        @media only screen and (min-width: 768px) {
                            [class*="col-"] {
                                float: left;
                                border: 1px solid #000;
                            }

                            .col-1 {
                                width: 72%;
                                margin-right: 3%;
                            }
    
                            .col-2 {
                                width: 24.5%;
                                padding-bottom 30px; 
                            }

                            .advert-desc-wrapper {
                                width: 96%;
                                margin: 10px 10px;
                                overflow: hidden;
                            }

                            .title {
                                font-size: 32px;
                                width: auto;
                            }

                            .price {
                                float: right;
                                font-size: 32px; 
                                margin-right: 30px;
                            }
                        }

                    `}</style>
                </div>
                <Footer/>
            </div>
        )
    }
}

export default () => {
    const router = useRouter();
    return <Advert key={1} query={router.query} />
}