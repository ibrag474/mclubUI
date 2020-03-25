import React from 'react'
import Link from 'next/link'
import {getMyProfile} from '../../api/userAPI'
import Header from '../../components/header/header'

class UserProfile extends React.Component {
    constructor() {
        super()
        this.state = {profile: {name: "", surname: "", email: "", phone: ""}}
    }

    componentDidMount() {
        getMyProfile(res => {
            this.setState({profile: res})
        })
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