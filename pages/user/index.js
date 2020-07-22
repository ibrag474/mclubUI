import React from 'react'
import { getMyProfile } from '../../api/userAPI'
import { HeaderForPages } from '../../components/header/header'
import EditProfileTab from '../../components/user/editProfileTab'
import DeleteAccountForm from '../../components/user/deleteProfileForm'
import Footer from '../../components/footer/footerComponent'

const tabs = [
    <EditProfileTab/>,
    '',
]

class UserProfile extends React.Component {
    constructor() {
        super()
        this.toggleDeleteForm = this.toggleDeleteForm.bind(this)
        this.switchTab = this.switchTab.bind(this)
        this.state = {
            profile: { name: "", surname: "", email: "", phone: "" },
            tab: 0
        }
    }

    componentDidMount() {
        getMyProfile(res => {
            this.setState({ profile: res })
        })
        document.getElementById(`tab${this.state.tab}`).style.borderBottom = "5px solid #FF4352"
    }

    toggleDeleteForm(show) {
        this.setState({ showDeleteProfileForm: show })
    }

    switchTab(tab) {
        this.setState({tab: tab})
        document.getElementById(`tab${tab}`).style.borderBottom = "5px solid #FF4352"
        for(let i = 0; i < 2; i++) {
            if (i != tab) {
                document.getElementById(`tab${i}`).style.borderBottom = "none"
            }
        }
    }

    render() {
        return <div>
            <div className="container">
                <ul>
                    <li id="tab0" onClick={() => {this.switchTab(0)}}>Tvarkyti paskyrą</li>
                    <li id="tab1" onClick={() => {this.switchTab(1)}}>Nustatymai</li>
                </ul>
                {tabs[this.state.tab]}
            </div>
                <style jsx>{`
                    ul {
                        float: left;
                        width: 100%;
                        padding: 0px;
                        margin: 0px;
                    }

                    ul > li {
                        padding: 0px 10px 10px 10px;
                        cursor: pointer;
                    }

                    ul > li:hover {
                        border-bottom: 5px solid #FF4352;
                    }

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

/*
<div>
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
*/

export default () => {
    return (
        <div>
            <HeaderForPages title="Mano paskyra" />
            <UserProfile />
            <Footer/>
        </div>
    )
}