import React from 'react'
import Router, { useRouter } from 'next/router'
import {HeaderForPages} from '../../components/header/header'
import { getAdvert } from '../api/advertsAPI'

export async function getServerSideProps(context) {
    return {
        props: {}
    }
}

class Advert extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    componentDidMount() {
        if (this.props.query.ad != null) {
            getAdvert(this.props.query.ad, res => {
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

    render() {
        return (
            <div>
                <h1>{this.state.title}</h1>
                <p>{this.state.description}</p>
                <h4>{this.state.price}</h4>
                <p>{this.state.category}</p>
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