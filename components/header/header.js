import React from 'react'
import Head from '../header/head'
import Menu from '../header/menu'

export default class Header extends React.Component {
    constructor(props) {
        super(props)
        this.state = {title: this.props.title}
    }

    componentDidUpdate() {
        if(this.state.title !== this.props.title) {
            this.setState({title: this.props.title})
        }
    }

    render() {
        return [
            <Head key={0} title={this.state.title}/>,
            <Menu key={1}/>
        ]
    }
}