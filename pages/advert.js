import React from 'react'
import Router, { useRouter } from 'next/router'
import {HeaderForPages} from '../components/header/header'
import { getAdvert } from '../api/advertsAPI'
import CloseSvgIcon from '../styles/icons/closeIcon'
import ArrowLeftSvgIcon from '../styles/icons/arrowLeftIcon'
import ArrowRightSvgIcon from '../styles/icons/arrowRightIcon'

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

    handleImageClick() {
        this.props.onClick()
    }

    render() {
        return <div>
            {this.state.images.map((img, index) => {
                if (index < 5) {
                    if (index > 0) {
                        return <img key={index} onClick={this.handleImageClick} src={`data:image/jpeg;base64,${img}`} />
                    } else {
                        return <img key={index} onClick={this.handleImageClick} style={{width: "100%", height: "auto", maxHeight: "768px"}} src={`data:image/jpeg;base64,${img}`} />
                    }
                }
            })}
            <style jsx>{`
                    img {
                        width: 20%;
                        height: 10vw;
                        max-height: 145px;
                        object-fit: cover;
                        border: 1px solid #272b2e;
                        cursor: pointer;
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
        this.state = {images: [], activeImage: 0}
    }

    componentDidMount() {
        this.setState({images: this.props.images})
    }

    close() {
        this.props.onClick()
    }

    previousImage() {
        if (this.state.activeImage > 0) {
            this.setState({activeImage: this.state.activeImage - 1})
        }
    }

    nextImage() {
        if ((this.state.images.length - 1)> this.state.activeImage) {
            this.setState({activeImage: this.state.activeImage + 1})
        }
    }

    render() {
        return <div>
            <CloseSvgIcon onClick={this.close}/>
            <ArrowLeftSvgIcon onClick={this.previousImage}/>
            <ArrowRightSvgIcon onClick={this.nextImage}/>
            <img src={`data:image/jpeg;base64,${this.state.images[this,this.state.activeImage]}`} />
            <div className="viewerBackground"></div>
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
        this.state = {images: [], imageViewerDisplay: false}
    }

    componentDidMount() {
        if (this.props.query.ad != null) {
            getAdvert(this.props.query.ad.toString(), res => {
                this.setState({
                    title: res.title,
                    description: res.description,
                    price: res.priceincents / 100,
                    category: res.category,
                    images: res.images
                })
            })
        }
    }

    handleOpenCloseImgViewer() {
        this.state.imageViewerDisplay ? this.setState({imageViewerDisplay: false}) : this.setState({imageViewerDisplay: true})
    }

    render() {
        return (
            <div>
                {this.state.imageViewerDisplay ? <ImageViewer onClick={this.handleOpenCloseImgViewer} images={this.state.images} /> : ''}
                <div className="container">
                    <ImagePreviewList onClick={this.handleOpenCloseImgViewer} images={this.state.images}/>
                    <h1 className="title">{this.state.title}</h1>
                    <p>{this.state.description}</p>
                    <h4 className="price">{this.state.price}&euro;</h4>
                    <p>{this.state.category}</p>
                    <style jsx>{`
                        .title {
                            margin-top: 5px;
                            font-size: 42px; 
                        }

                        .price {
                            margin-top: 5px;
                            font-size: 32px; 
                        }

                    `}</style>
                </div>
            </div>
        )
    }
}

export default () => {
    const router = useRouter();
    return [
        <HeaderForPages key={0} title="Skelbimas" />,
        <Advert key={1} query={router.query} />
    ]
}