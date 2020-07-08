import React from 'react'

function checkPswd(pswd, repswd) {
	let data = {};
	if (pswd.length < 8) {
		data.text = 'Slaptažodis per trumpas, ' + (8 - pswd.length) + ' liko simbolių.';
		data.color = 'red';
	} else if (repswd.length == 0){
		data.text = 'Tinkamas slaptažodis.';
		data.color = 'green';
	} else {
		if (repswd === pswd) {
			data.text = 'Slaptažodžiai sutampa.';
			data.color = 'green';
		} else {
			data.text = 'Slaptažodžiai nesutampa!';
			data.color = 'red';
		}
	}
	return data;
}

export default class PasswordInput extends React.Component {
	constructor(props) {
		super(props);
		this.handlePswdChange = this.handlePswdChange.bind(this);
		this.handleRePswdChange = this.handleRePswdChange.bind(this);
	}
	
	handlePswdChange(event) {
		this.props.onPswdChange(event.currentTarget.value);
	}
	
	handleRePswdChange(event) {
		this.props.onRePswdChange(event.currentTarget.value);
	}
	
	render() {
		const pswd = this.props.pswd;
		const repswd = this.props.repswd;
		const pswdData = checkPswd(pswd, repswd);
		const inputStyle = {margin: '0px 0px'};
		return (
            <div>
			    <input style= {inputStyle} id="pswd" name="password" type="password" placeholder="Slaptažodisnp" onChange={this.handlePswdChange} defaultValue={pswd} required />
			    <p className="pswdInfo" style={{color: pswdData.color}}>{pswdData.text}</p>
                <input type="password" placeholder="Įveskite slaptažodį dar kartą" onChange={this.handleRePswdChange} defaultValue={repswd} required />
				<style jsx>{`
					.pswdInfo {
						font-size: 12px;
					}

					input {
						float: left;
						width: 280px;
						padding: 10px;
						margin-bottom: 10px;
						border: none;
						border-radius: 15px;
						background: #e0eaeb;
						outline: none;
					}
				`}</style>
			</div>
        )
    }
}