import React from 'react'
import { getMyProfile } from '../../api/userAPI'
import { EditProfileForm } from '../../components/user/editProfileForm'

export default class EditProfileTab extends React.Component {
    constructor() {
        super()
        this.updateDetails = this.updateDetails.bind(this)
        this.state = {
            profile: { name: "", surname: "", email: "", phone: "" },
        }
    }

    componentDidMount() {
        getMyProfile(res => {
            this.setState({ profile: res })
        })
    }

    updateDetails(profile) {
        this.setState({ profile: profile, showEditProfileForm: false })
    }

    render() {
        return <div style={{float: "left", width: "100%"}}>
            <label style={{float: "left", marginTop: "135px"}}>Profilio nuotrauka</label>
            <div className="profilePicture">
                <img src="/defaultProfilePic.jpg" alt="Profilio nuotrauka"/>
            </div>
            <EditProfileForm profile={this.state.profile} onProfileUpdate={this.updateDetails} />
            <style jsx>{`
                .profilePicture {
                    width: 200px;
                    margin: 50px auto;
                }

                .profilePicture > img {
                    width: 200px;
                    height: 190px;
                    border-radius: 50%;
                }
            `}</style>
        </div>
    }
}