import React from 'react'
import HeadHtml from 'next/head'

export default class Head extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            title: this.props.title,
            description: this.props.description
        }
    }

    componentDidUpdate() {
        if (this.state.title !== this.props.title) {
            this.setState({title: this.props.title})
        }

        if (this.state.description !== this.props.description) {
            this.setState({description: this.props.description})
        }
    }

    render() {
        return (
            <HeadHtml>
                <title>{`${this.state.title} | Unikalūs dirbiniai Jums | Cravitus.lt`}</title>
                <meta name="description" content={this.state.description}></meta>
                <meta name="viewport" content="initial-scale=1, width=device-width" />
            </HeadHtml>
        )
    }
}