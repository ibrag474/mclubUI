import React from 'react' 

export default class EmailConfirmForm extends React.Component {
    constructor(props) {
        super(props)
        this.handleFormSubmit = this.handleFormSubmit.bind(this)
    }

    handleFormSubmit(e) {
        e.preventDefault()
        this.props.handleFormSubmit(e)
    }

    render() {
        return (
            <div>
                <form onSubmit={this.handleFormSubmit}>
                    <input type="text" name="code" defaultValue={this.props.code} placeholder="Įveskite el. pašto aktyvacijos kodą..." required/>
                    <input type="submit" value="Aktyvuoti"/>
                </form>
            </div>
        )
    }
}