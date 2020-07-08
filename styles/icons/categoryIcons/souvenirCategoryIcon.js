export default class SouvenirCategorySvgIcon extends React.Component {
	constructor(props) {
		super(props)
		this.click = this.click.bind(this)
	}

	click() {
		this.props.onClick()
	}

	render() {
		return <svg xmlns="http://www.w3.org/2000/svg" width="90px" viewBox="0 0 1024 1024"><style>{`.cls-1{fill:#415f63;}.cls-2{fill:none;stroke:#000;stroke-linecap:round;stroke-linejoin:round;stroke-width:15px;}`}</style><circle className="cls-1" cx="512" cy="512" r="512"/><path className="cls-2" d="M850.51,403.67" transform="translate(-165.8)"/><path className="cls-2" d="M362.83,506.52c-27.25,53.17-6,171,60.24,244.18,91.9,101.52,277.3,116.75,386.7,22.58,68-58.51,111.54-163.5,81.89-255.8-14-43.82-53.17-105.66-108.47-116.62-59-11.62-142.39,2.54-142.79,141.19,0,6.82-193.15,86.43-265.82-81.88C374.18,458.7,363.49,505.19,362.83,506.52Z" transform="translate(-165.8)"/><path className="cls-2" d="M758.75,394.05c-30.46,5.21-85.63-133.44-41.28-191.15,14.83-19.23,69.73-21.77,85.63,3.61C832.35,252.86,792.41,388.31,758.75,394.05Z" transform="translate(-165.8)"/><circle className="cls-2" cx="624.65" cy="490.51" r="35.8"/><path className="cls-2" d="M638.66,829.78c-.53-5.21-8.28-100.85,69.6-159.63,51.16-38.6,119.68-46.35,178.72-20.43" transform="translate(-165.8)"/><polyline className="cls-2" points="725.19 499.58 838.46 521.48 744.29 586.94"/></svg>
    }
}
