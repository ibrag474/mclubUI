import React from 'react'
import Head from '../header/head'
import Menu from '../header/menu'

export class HeaderMin extends React.Component {
    constructor(props) {
        super(props)
        this.state = { 
            title: this.props.title,
            description: this.props.description
        }
    }

    componentDidUpdate() {
        if (this.state.title !== this.props.title) {
            this.setState({ title: this.props.title })
        }

        if (this.state.description !== this.props.description) {
            this.setState({description: this.props.description})
        }
    }

    render() {
        return <div>
            <Head title={this.state.title} description={this.state.description} />
            <Menu />
        </div>
    }
}

export class HeaderForPages extends HeaderMin {
    render() {
        return <div className="intro">
            <div className="container">
                <Head title={this.state.title} description={this.state.description} />
                <Menu />
                <h1>{this.state.title}</h1>
            </div>
            <style jsx>{`
                    .intro {
                        width: 100%;
                        float: left;
                        background-image: linear-gradient(to right, #9bbabf, #fceed5);
                        margin-bottom: 20px;
                        padding-bottom: 80px;
                    }

                    .intro > .container > h1 {
                        margin: 0 auto;
                        width: 100%;
                        text-align: center;
                        font-weight: bold;
                        color: #272b2e;
                    }
            `}</style>
        </div>

    }
}