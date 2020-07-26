export default class JewelleryCategorySvgIcon extends React.Component {
	constructor(props) {
		super(props)
		this.click = this.click.bind(this)
	}

	click() {
		this.props.onClick()
	}

	render() {
		return <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
        viewBox="0 0 1024 1024" style={{enableBackground: "new 0 0 1024 1024", width: "90px"}} space="preserve">
            <style jsx>{`
                .st0{fill:#9BBABF;stroke:#000000;stroke-width:11;stroke-linecap:round;stroke-linejoin:round;}
                .st1{fill:none;stroke:#000000;stroke-width:11;stroke-linecap:round;stroke-linejoin:round;}
            `}</style>
            <polygon className="st0" points="511.3,832.8 810.4,536 702.1,386.8 310.2,386.8 212.5,534.2 "/>
            <path className="st1" d="M310.2,386.8"/>
            <g>
                <polyline className="st1" points="810.4,534 702.1,386.8 511.3,832.8 506.9,828.4 214.5,536 810.4,536 513.6,832.8 310.2,386.8 
                    513.6,386.8 696.9,386.8 310.2,386.8 214.5,531.1 	"/>
                <polygon className="st1" points="513.6,386.8 378.3,536 638.2,536 	"/>
            </g>
            <line className="st1" x1="511.1" y1="191" x2="512.3" y2="300.4"/>
            <path className="st1" d="M357.2,312"/>
            <line className="st1" x1="304.8" y1="218.3" x2="347.2" y2="323"/>
            <line className="st1" x1="130.9" y1="312" x2="227.1" y2="393.7"/>
            <line className="st1" x1="718.4" y1="218.3" x2="676" y2="323"/>
            <line className="st1" x1="893.1" y1="312" x2="796.9" y2="393.7"/>
        </svg>
	}
}
