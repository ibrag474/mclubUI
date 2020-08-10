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

    handleDelete(e) {
        e.preventDefault()
        deleteProfile(e.currentTarget.children[0].value, (err, res) => {
            if (!err) {
                const token = new Token()
                token.removeToken()
                Router.push("/")
            } else {
                alert(res.message)
            }
        })
    }

    handleCancel() {
        this.props.toggleDeleteDialog(false)
    }

    render() {
        return (
            <div>
                <h3>Patvirtinkite</h3>
                <form onSubmit={this.handleDelete}>
                    <input type="password" placeholder="Slaptažodis" required/><br/>
                    <input className="delete-btn" type="submit" value="Ištrinti"/>
                    <button onClick={this.handleCancel}>Atšaukti</button>
                </form>

                <style jsx>{`
                    input[type=password] {
                        float: left;
                        width: 280px;
                        padding: 10px;
                        margin-bottom: 10px;
                        border: none;
                        border-radius: 15px;
                        background: #e0eaeb;
                        outline: none;
                    }

                    button {
                        background: #9bbabf;
                        padding: 10px 30px 10px 30px;
                        margin: 0px 0px 0px 10px;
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