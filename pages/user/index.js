import React from 'react'
import { getMyProfile } from '../../api/userAPI'
import { HeaderForPages } from '../../components/header/header'
import EditProfileTab from '../../components/user/editProfileTab'
import DeleteProfileTab from '../../components/user/deleteProfileTab'
import Footer from '../../components/footer/footerComponent'

const tabs = [
    <EditProfileTab />,
    <DeleteProfileTab />,
]

class UserProfile extends React.Component {
    constructor() {
        super()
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

    switchTab(tab) {
        this.setState({ tab: tab })
        document.getElementById(`tab${tab}`).style.borderBottom = "5px solid #FF4352"
        for (let i = 0; i < 2; i++) {
            if (i != tab) {
                document.getElementById(`tab${i}`).style.borderBottom = "none"
            }
        }
    }

    render() {
        return <div className="container">
            <ul>
                <li id="tab0" onClick={() => { this.switchTab(0) }}>Tvarkyti paskyrą</li>
                <li id="tab1" onClick={() => { this.switchTab(1) }}>Ištrinti paskyrą</li>
            </ul>
            {tabs[this.state.tab]}
            <style jsx>{`
                    ul {
                        float: left;
                        width: 100%;
                        height: 45px;
                        padding: 0px;
                        margin: 0px;
                        list-style-type: none;
                        white-space: nowrap;
                        overflow: auto;
                    }

                    ul > li {
                        display: inline;
                        width: 30%;
                        padding: 0px 10px 10px 10px;
                        cursor: pointer;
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

                    @media only screen and (min-width: 768px) {
                        ul {
                            height: auto;
                            white-space: normal;
                        }

                        ul > li {
                            width: auto;
                            display: auto;
                        }
                    }
                `}</style>
        </div>
    }
}

export default () => {
    return (
        <div>
            <HeaderForPages title="Mano paskyra" />
            <UserProfile />
            <Footer />
        </div>
    )
}