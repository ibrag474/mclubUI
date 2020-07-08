export default class ClothesCategorySvgIcon extends React.Component {
	constructor(props) {
		super(props)
		this.click = this.click.bind(this)
	}

	click() {
		this.props.onClick()
	}

	render() {
		return <svg  xmlns="http://www.w3.org/2000/svg" width="90px" viewBox="0 0 1024 1024">
            <style>{`.cls-1{fill:#415f63;}.cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:7px;}`}</style>
            <circle className="cls-1" cx="512" cy="512" r="512"/>
            <polyline className="cls-2" points="330.6 352.38 330.6 461.64 330.6 831.25 718.11 831.25 718.11 352.38"/>
            <path className="cls-2" d="M333.18,269.16" transform="translate(-141.1)"/>
            <path className="cls-2" d="M471.7,438.4Q414,409.15,356.43,379.76l105-161,101-25.92C597,197,631.46,201,666.06,205.17c33.66-4.14,67.32-8.14,101-12.29L868,218.8l105,161q-56.91,29.06-113.81,58" transform="translate(-141.1)"/>
            <path className="cls-2" d="M768.51,193.15c-11.35,8.68-48.35,34.73-102.45,34.87-54.9.13-92.44-26.59-103.66-35.27" transform="translate(-141.1)"/>
            <polyline className="cls-2" points="648.38 359.86 648.38 415.16 603.37 415.16 603.37 359.86"/>
        </svg>
	}
}
