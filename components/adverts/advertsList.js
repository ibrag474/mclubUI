import React from 'react'
import { Link } from '../../routes'

export class AdvertsList extends React.Component {
    constructor(props) {
        super(props)
        this.state = { adverts: [] }
    }

    componentDidMount() {
        this.setState({ adverts: this.props.adverts })
    }

    componentDidUpdate() {
        if (this.state.adverts != this.props.adverts)
            this.setState({ adverts: this.props.adverts })
    }

    render() {
        return this.state.adverts.map(advert => {
            return <div key={advert.advertid} style={{ float: "left" }}>
                <Link href="advert" params={{ ad: advert.advertid }}>
                    <a>
                        <img src={`data:image/jpeg;base64,${advert.image}`} />
                        <p className="title">{advert.title}</p>
                        <p className="price">{advert.priceincents / 100} &euro;</p>
                        <p>{/*advert.description*/}</p>
                    </a>
                </Link>
                <style jsx>{`
                    div {
                        width: 100%;
                        height: 56vw;
                        margin: 20px 10px 0px 0px;
                    }

                    img {
                        width: 99.2%;
                        height: 50vw;
                        object-fit: cover;
                        border: 1px solid #272b2e;
                    }

                    a {
                        width: 100%;
                        height: 100%;
                        display: block;
                        text-decoration: none;
                        color: #272b2e;
                        box-shadow: 0px 0px #9bbabf;
                        transition: 0.25s ease-in-out;
                    }

                    a:hover {
                        box-shadow: 0px 0px 10px #9bbabf;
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
                            max-height: 214px;
                        }

                        img {
                            max-height: 168px;
                        }
                    }

                `}</style>
            </div>
        })
    }
}