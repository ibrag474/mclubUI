import React from 'react'
import { deleteProfile } from '../../api/userAPI'
import Router from 'next/router'
import Token from '../../api/token'

export default class DeleteAccountForm extends React.Component {
    constructor(props) {
        super(props)
        this.handleDelete = this.handleDelete.bind(this)
        this.handleCancel = this.handleCancel.bind(this)
    } 

    handleDelete() {
        deleteProfile(res => {
            const token = new Token()
            token.removeToken()
            Router.push("/")
        })
    }

    handleCancel() {
        this.props.toggleDeleteDialog(false)
    }

    render() {
        return (
            <div>
                <h3>Patvirtinkite</h3>
                <button className="delete-btn" onClick={this.handleDelete}>Ištrinti</button>
                <button onClick={this.handleCancel}>Atšaukti</button>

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
        )
    }
}