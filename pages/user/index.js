import React from 'react'
import { getMyProfile } from '../../api/userAPI'
import { HeaderForPages } from '../../components/header/header'
import { EditProfileForm } from '../../components/user/editProfileForm'
import DeleteAccountForm from '../../components/user/deleteProfileForm'
import Footer from '../../components/footer/footerComponent'

class UserProfile extends React.Component {
    constructor() {
        super()
        this.handleEditProfileBtn = this.handleEditProfileBtn.bind(this)
        this.updateDetails = this.updateDetails.bind(this)
        this.toggleDeleteForm = this.toggleDeleteForm.bind(this)
        this.state = {
            profile: { name: "", surname: "", email: "", phone: "" },
            showEditProfileForm: false,
            showDeleteProfileForm: false
        }
    }

    componentDidMount() {
        getMyProfile(res => {
            this.setState({ profile: res })
        })
    }

    handleEditProfileBtn(e) {
        e.currentTarget.style.display = "none"
        this.setState({ showEditProfileForm: true })
    }

    toggleDeleteForm(show) {
        this.setState({ showDeleteProfileForm: show })
    }

    updateDetails(profile) {
        this.setState({ profile: profile, showEditProfileForm: false })
    }

    render() {
        return <div>
            <div className="container">
                <h3>{`${this.state.profile.name} ${this.state.profile.surname}`}</h3>
                <h4>Kontaktai</h4>
                <p>{this.state.profile.email}</p>
                <p>{this.state.profile.phone}</p>   
                {this.state.showEditProfileForm ?
                    <EditProfileForm profile={this.state.profile} onProfileUpdate={this.updateDetails} /> :
                    <button onClick={this.handleEditProfileBtn}>Tvarkyti profilį</button>}
                {this.state.showDeleteProfileForm ?
                    <DeleteAccountForm toggleDeleteDialog={this.toggleDeleteForm} /> :
                    <button className="delete-btn" onClick={() => { this.toggleDeleteForm(true) }}>Ištrinti paskyrą</button>}
            </div>
            <Footer/>
                <style jsx>{`
                    button {
                        background: #9bbabf;
                        padding: 10px 30px 10px 30px;
                        margin: 0px 10px 0px 0px;
                        color: #272b2e;
                        border-radius: 15px;
                        border: none;
                        font-size: 14px;
                        cursor: pointer;
                    }

                    .delete-btn {
                        background: #c2c2c2;
                    }

                    .delete-btn:hover {
                        color: #fff;
                        background: #000;
                    }
                `}</style>
        </div>
    }
}

export default () => {
    return (
        <div>
            <HeaderForPages title="Mano paskyra" />,
            <UserProfile />
        </div>
    )
}