export default class ClothesCategorySvgIcon extends React.Component {
	constructor(props) {
		super(props)
		this.click = this.click.bind(this)
	}

	click() {
		this.props.onClick()
	}

	render() {
		return <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
		viewBox="0 0 1024 1024" style={{enableBackground:"new 0 0 1024 1024", width: "90px"}} space="preserve">
			<style jsx>{`
				.st0{fill:none;stroke:#000000;stroke-width:7;stroke-miterlimit:10;}
				.st1{fill:#9BBABF;stroke:#000000;stroke-width:7;stroke-miterlimit:10;}
			`}</style>
			<path className="st0" d="M192.1,269.2"/>
			<g>
				<path className="st1" d="M330.6,438.4c-38.5-19.5-76.9-39-115.3-58.6l105-161l101-25.9c34.6,4.2,69,8.2,103.6,12.3
					c33.7-4.1,67.3-8.1,101-12.3l100.9,25.9l105,161c-37.9,19.4-75.9,38.7-113.8,58"/>
				<polyline className="st1" points="330.6,352.4 330.6,461.6 330.6,831.3 718.1,831.3 718.1,352.4 	"/>
				<path className="st0" d="M627.4,193.2c-11.3,8.7-48.3,34.7-102.5,34.9c-54.9,0.1-92.4-26.6-103.7-35.3"/>
				<polyline className="st0" points="648.4,359.9 648.4,415.2 603.4,415.2 603.4,359.9 	"/>
			</g>
   		</svg>
	}
}
