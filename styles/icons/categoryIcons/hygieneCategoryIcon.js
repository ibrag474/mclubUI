export default class HygieneCategorySvgIcon extends React.Component {
	constructor(props) {
		super(props)
		this.click = this.click.bind(this)
	}

	click() {
		this.props.onClick()
	}

	render() {
		return <svg xmlns="http://www.w3.org/2000/svg" width="90px" viewBox="0 0 1024 1024">
            <style>{`.cls-1{fill:#415f63;}.cls-2,.cls-4,.cls-6{fill:none;}.cls-2,.cls-3,.cls-4,.cls-5,.cls-6{stroke:#000;stroke-linecap:round;}.cls-2,.cls-4{stroke-miterlimit:10;}.cls-2,.cls-3,.cls-5,.cls-6{stroke-width:15px;}.cls-3{fill:#fff;}.cls-3,.cls-5,.cls-6{stroke-linejoin:round;}.cls-4{stroke-width:18px;}`}</style>
            <circle className="cls-1" cx="512" cy="512" r="512"/>
            <path className="cls-2" d="M366.58,666.15,736.19,855.43a62.37,62.37,0,0,0,84-27.12l220.67-430.92a62.37,62.37,0,0,0-27.12-84L644.15,124.23a62.36,62.36,0,0,0-84,27.11L339.46,582.26A62.45,62.45,0,0,0,366.58,666.15Z" transform="translate(-157.8)"/>
            <path className="cls-3" d="M815.93,592.15c-11.22,24.44-41.67,80.68-78.67,146-19.91,35-38.47,72-63.19,109.13-25,37.67-88.29,131.17-95,143.46s-16.3-9.48-112.34-61.58C416,901.64,380.07,891.76,352.42,872c5.75-13.49,11.89-35.8,17.63-49.29,2.14-5.21,20.84-56.24,23.11-61.45,1.34-6.81-2.4-26.44-1.07-33.26,10.69-55.56,14.43-98.18,25.12-153.88.93-3.07,4.81-14.29,16.29-21a33.64,33.64,0,0,1,15.63-4.54,27.13,27.13,0,0,1,17.5,4c10.42,6.81,11.89,18.43,12,20-1.87,26.72-3.6,53.43-5.47,80.15L584.31,435.73c2-.94,17.77-8,34.73.4,17.5,8.68,21.24,26.58,21.64,28.58L514.45,711.16l143.9-280.81c1.61-.93,26.7-19.39,45.54-11,13.36,6,16.83,22.89,18.16,37.72-53,103.52-93,181.67-146,285.2L697.85,504.52A43.82,43.82,0,0,1,769.18,541c-40.87,79.74-90.56,151.07-131.44,230.68L757.29,564.09c2.27-.93,21.51-8.81,40.74,2,17.1,9.88,17.37,23.24,17.9,26" transform="translate(-157.8)"/>
            <path className="cls-4" d="M435.24,235.36" transform="translate(-157.8)"/><path className="cls-2" d="M773.19,773" transform="translate(-157.8)"/>
            <circle className="cls-3" cx="828.18" cy="694.2" r="31.66"/>
            <circle className="cls-5" cx="837.39" cy="603.23" r="9.35"/>
            <line className="cls-6" x1="312.3" y1="116.48" x2="312.3" y2="142.53"/>
            <line className="cls-6" x1="354.91" y1="159.09" x2="328.87" y2="159.09"/>
            <line className="cls-6" x1="312.3" y1="177.39" x2="312.3" y2="203.57"/>
            <line className="cls-6" x1="296.14" y1="159.09" x2="270.09" y2="159.09"/>
            <line className="cls-6" x1="777.68" y1="146.93" x2="777.68" y2="173.12"/>
            <line className="cls-6" x1="820.3" y1="189.55" x2="794.25" y2="189.55"/>
            <line className="cls-6" x1="777.68" y1="207.98" x2="777.68" y2="234.03"/>
            <line className="cls-6" x1="761.52" y1="189.55" x2="735.47" y2="189.55"/>
            <line className="cls-6" x1="444.54" y1="268.62" x2="444.54" y2="294.67"/>
            <line className="cls-6" x1="487.15" y1="311.23" x2="461.11" y2="311.23"/>
            <line className="cls-6" x1="444.54" y1="329.53" x2="444.54" y2="355.58"/>
            <line className="cls-6" x1="428.38" y1="311.23" x2="402.33" y2="311.23"/>
        </svg>
	}
}
