import React from 'react'
import { editProfile } from '../../api/userAPI'

export class EditProfileForm extends React.Component {
    constructor(props) {
        super(props)
        this.handleNameChange = this.handleNameChange.bind(this)
        this.handleSurnameChange = this.handleSurnameChange.bind(this)
        this.handlePhoneChange = this.handlePhoneChange.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this)
        this.state = {
            profile: this.props.profile,
            uiMsg: ''
        }
    }

    componentDidUpdate() {
        if (this.props.profile != this.state.profile) {
            this.setState({profile: this.props.profile})
        }
    }

    handleNameChange(e) {
        let profile = this.state.profile
        profile.name = e.currentTarget.value
        this.setState({profile: profile})
    }

    handleSurnameChange(e) {
        let profile = this.state.profile
        profile.surname = e.currentTarget.value
        this.setState({profile: profile})
    }

    handlePhoneChange(e) {
        let profile = this.state.profile
        profile.phone = e.currentTarget.value
        this.setState({profile: profile})
    }

    handleSubmit(e) {
        e.preventDefault()
        const profile = this.state.profile
        profile.name = this.state.profile.name
        profile.surname = this.state.profile.surname
        profile.phone = this.state.profile.phone
        editProfile(profile, (err, res) => {
            if (!err) {
                this.props.onProfileUpdate(profile)
            } else if (res.details != undefined) { 
                    if (res.details.code == "empValues") {
                        this.setState({uiMsg: "Visi laukai turi būti užpildyti!"})
                    } else {
                        this.setState({uiMsg: res.message})
                    }
            } else {
                this.setState({uiMsg: res.message})
            }
        })
    }
    
    render() {
        return (
            <div>
                <p>{this.state.uiMsg}</p>
                <form onSubmit={this.handleSubmit}>
                    <input type="text" placeholder="Vardas" onChange={this.handleNameChange} defaultValue={this.state.profile.name} required/>
                    <input type="text" placeholder="Pavardė" onChange={this.handleSurnameChange} defaultValue={this.state.profile.surname} required/>
                    <input type="text" placeholder="Telefono numeris" onChange={this.handlePhoneChange} defaultValue={this.state.profile.phone} required/>
                    <input type="submit" value="Išsaugoti"/>
                </form>
            </div>
        )
    }
}