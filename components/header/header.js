import React from 'react'
import Head from '../header/head'
import Menu from '../header/menu'

export class HeaderMin extends React.Component {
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

export class HeaderForPages extends HeaderMin {
    render() {
        return (
                <div className="intro">
                    <div className="container">
                        <Head title={this.state.title}/>
                        <Menu/>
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

                    .intro > div.container > h1 {
                        margin: 0;
                        width: 100%;
                        text-align: center;
                        font-style: italic;
                        font-weight: normal;
                        color: #272b2e;
                    }

                    .container {
                        max-width: 1366px;
                        width: 90%;
                        margin: auto;
                    }
                    `}</style>
                </div>
        )
    }
}