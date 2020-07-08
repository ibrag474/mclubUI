export default class JewelleryCategorySvgIcon extends React.Component {
	constructor(props) {
		super(props)
		this.click = this.click.bind(this)
	}

	click() {
		this.props.onClick()
	}

	render() {
		return <svg xmlns="http://www.w3.org/2000/svg" width="90px" viewBox="0 0 1024 1024">
            <style>{`.cls-1{fill:#415f63;}.cls-2{fill:none;stroke:#000;stroke-linecap:round;stroke-linejoin:round;stroke-width:11px;}`}</style>
            <circle className="cls-1" cx="512" cy="512" r="512"/>
            <polyline className="cls-2" points="810.41 534.04 702.08 386.84 511.33 832.85 506.92 828.44 214.52 536.04 810.41 536.04 513.6 832.85 310.17 386.84 513.6 386.84 696.87 386.84 310.17 386.84 214.52 531.1"/>
            <path className="cls-2" d="M438.17,386.84" transform="translate(-128)"/>
            <polygon className="cls-2" points="513.6 386.84 378.29 536.04 638.23 536.04 513.6 386.84"/>
            <line className="cls-2" x1="511.06" y1="191.01" x2="512.27" y2="300.41"/>
            <path className="cls-2" d="M485.18,312" transform="translate(-128)"/>
            <line className="cls-2" x1="304.82" y1="218.26" x2="347.17" y2="322.99"/>
            <line className="cls-2" x1="130.91" y1="312.04" x2="227.08" y2="393.65"/>
            <line className="cls-2" x1="718.38" y1="218.26" x2="676.03" y2="322.99"/>
            <line className="cls-2" x1="893.09" y1="312.04" x2="796.92" y2="393.65"/>
        </svg>
	}
}
