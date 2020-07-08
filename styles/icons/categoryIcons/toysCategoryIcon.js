export default class ToyCategorySvgIcon extends React.Component {
	constructor(props) {
		super(props)
		this.click = this.click.bind(this)
	}

	click() {
		this.props.onClick()
	}

	render() {
		return <svg xmlns="http://www.w3.org/2000/svg" width="90px" viewBox="0 0 1024 1024">
			<style>{`.cls-1{fill:#415f63;}.cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:7px;}`}</style>
			<circle className="cls-1" cx="512" cy="512" r="512"/><circle className="cls-2" cx="275.99" cy="667.39" r="60.93"/>
			<circle className="cls-2" cx="397.47" cy="667.07" r="60.93"/>
			<circle className="cls-2" cx="561.81" cy="661.95" r="60.93"/>
			<circle className="cls-2" cx="683.29" cy="661.63" r="60.93"/>
			<path className="cls-2" d="M769.8,667.13c-.19-1.92-.29-3.87-.29-5.83,0,2-.1,3.91-.28,5.83Z" transform="translate(-147.57)"/>
			<path className="cls-2" d="M1045.7,652l-64.85-93.07a8.81,8.81,0,0,0-7.21-3.86H312.7a9.26,9.26,0,0,0-9,9.51v93.07a9.75,9.75,0,0,0,2.63,6.73,9.21,9.21,0,0,0,6.34,2.79H363a60.94,60.94,0,0,1,121.87,0,60.93,60.93,0,0,1,121.86,0h41.19c-.19-1.92-.28-3.87-.28-5.83a60.93,60.93,0,1,1,121.86,0,60.93,60.93,0,0,1,121.86,0c0,2-.1,3.91-.28,5.83h147.39C1045.84,667.13,1050.08,658.24,1045.7,652Z" transform="translate(-147.57)"/>
			<path className="cls-2" d="M336.28,555V467.84c0-11.18,8.63-20.24,19.27-20.24H916.34c10.65,0,19.27,9.06,19.27,20.24V555" transform="translate(-147.57)"/><path className="cls-2" d="M398.89,447.6V310.28a14.61,14.61,0,0,1,14.61-14.61H665.59a14.61,14.61,0,0,1,14.61,14.61V447.6" transform="translate(-147.57)"/>
			<polyline className="cls-2" points="657.84 447.6 657.84 385 729.61 385 729.61 447.6"/>
			<line className="cls-2" x1="222.94" y1="295.67" x2="561" y2="295.67"/>
			<line className="cls-2" x1="636.96" y1="385" x2="753.83" y2="385"/>
			<path className="cls-2" d="M437.28,447.6V359.11a15,15,0,0,1,15-15H626.76a15,15,0,0,1,15,15V447.6" transform="translate(-147.57)"/>
			<line className="cls-2" x1="626.94" y1="485.15" x2="672.02" y2="530.23"/><line className="cls-2" x1="663.67" y1="485.15" x2="708.75" y2="530.23"/>
			<line className="cls-2" x1="702.49" y1="484.74" x2="747.56" y2="529.82"/>
		</svg>
	}
}
