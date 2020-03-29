import React from 'react'
import {getMyProfile} from '../../api/userAPI'
import Header from '../../components/header/header'
import {EditProfileForm} from '../../components/user/editProfileForm'
import DeleteAccountForm from '../../components/user/deleteProfileForm'

class UserProfile extends React.Component {
    constructor() {
        super()
        this.handleEditProfileBtn = this.handleEditProfileBtn.bind(this)
        this.updateDetails = this.updateDetails.bind(this)
        this.toggleDeleteForm = this.toggleDeleteForm.bind(this)
        this.state = {
            profile: {name: "", surname: "", email: "", phone: ""},
            showEditProfileForm: false,
            showDeleteProfileForm: false
        }
    }

    componentDidMount() {
        getMyProfile(res => {
            this.setState({profile: res})
        })
    }

    handleEditProfileBtn(e) {
        e.currentTarget.style.display = "none"
        this.setState({showEditProfileForm: true})
    }

    toggleDeleteForm(show) {
        this.setState({showDeleteProfileForm: show})
    }

    updateDetails(profile) {
        this.setState({profile: profile})
    }

    render() {
        return (
            <div>
                <h3>{`${this.state.profile.name} ${this.state.profile.surname}`}</h3>
                <div>
                    <h4>Kontaktai</h4>
                    <p>{this.state.profile.email}</p>
                    <p>{this.state.profile.phone}</p>
                </div>
                {this.state.showEditProfileForm ? 
                <EditProfileForm profile={this.state.profile} onProfileUpdate={this.updateDetails}/> : 
                <button onClick={this.handleEditProfileBtn}>Tvarkyti profilį</button>}
                {this.state.showDeleteProfileForm ?
                <DeleteAccountForm toggleDeleteDialog={this.toggleDeleteForm}/> :
                <button onClick={() => {this.toggleDeleteForm(true)}}>Ištrinti paskyrą</button>}
            </div>
        )
    }
}

export default () => {
    return [
        <Header key={0} title="Mano paskyra"/>,
        <UserProfile key= {1}/>
    ]
}