import React from 'react'
import { getMyProfile } from '../../api/userAPI'
import DeleteAccountForm from './deleteProfileForm'

export default class DeleteProfileTab extends React.Component {
    constructor() {
        super()
        this.toggleDeleteForm = this.toggleDeleteForm.bind(this)
        this.state = {
            profile: { name: "", surname: "", email: "", phone: "" },
            showDeleteProfileForm: true
        }
    }

    componentDidMount() {
        getMyProfile(res => {
            this.setState({ profile: res })
        })
    }

    toggleDeleteForm(show) {
        this.setState({ showDeleteProfileForm: show })
    }

    render() {
        return <div style={{float: "left"}}>
            {this.state.showDeleteProfileForm ? <DeleteAccountForm profile={this.state.profile} toggleDeleteDialog={this.toggleDeleteForm} /> : 'Atšaukta.'}
        </div>
    }
}