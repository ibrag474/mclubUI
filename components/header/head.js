import React from 'react'
import HeadHtml from 'next/head'

const headContent = ""

export default class Head extends React.Component {
    constructor(props) {
        super(props)
        this.state = {title: this.props.title}
    }

    componentDidUpdate() {
        if (this.state.title !== this.props.title) {
            this.setState({title: this.props.title})
        }
    }

    render() {
        return (
            <HeadHtml>
                <title>{this.state.title}</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
                
            </HeadHtml>
        )
    }
}