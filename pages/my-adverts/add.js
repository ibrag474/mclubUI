import React from 'react'

class AddAdvert extends React.Component {
    constructor(props) {
        super(props)
        this.router
        this.state = { title: "", description: "", price: "", category: "" }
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
                <h1>Įkelti skelbimą</h1>
                <form>
                    
                </form>
            </div>
        )
    }
}

export default () => {
    return (
        <AddAdvert />
    )
}