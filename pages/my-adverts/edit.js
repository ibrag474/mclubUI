import React from 'react'
import { useRouter } from 'next/router';
import {getMyAdverts} from '../../api/advertsAPI'

class EditAdvert extends React.Component {
    constructor(props) {
        super(props)
        this.router
        this.state = { advert: {}, query: {}}
    }

    componentDidMount() {
        this.setState({query: this.props.query})
        /*getMyAdvert(res => {
            this.setState({ adverts: res })
        })*/
    }

    render() {
        return (
            <div>
                <h1>Redaguojamas skelbimas [ID={this.state.query.id}]</h1>
            </div>
        )
    }
}

export default () => {
    const router = useRouter();
    return (
        <EditAdvert query={router.query} />
    )
}