export default class ToyCategorySvgIcon extends React.Component {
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
                .st0{fill:#9BBABF;stroke:#000000;stroke-width:7;stroke-miterlimit:10;}
            `}</style>
            <g>
                <circle className="st0" cx="276" cy="667.4" r="60.9"/>
                <circle className="st0" cx="397.5" cy="667.1" r="60.9"/>
                <circle className="st0" cx="561.8" cy="662" r="60.9"/>
                <circle className="st0" cx="683.3" cy="661.6" r="60.9"/>
                <path className="st0" d="M622.2,667.1c-0.2-1.9-0.3-3.9-0.3-5.8c0,2-0.1,3.9-0.3,5.8H622.2z"/>
                <path className="st0" d="M898.1,652l-64.8-93.1c-1.6-2.4-4.3-3.8-7.2-3.9H165.1c-5.1,0.1-9.1,4.4-9,9.5v93.1c0,2.5,0.9,4.9,2.6,6.7
                    c1.7,1.7,3.9,2.7,6.3,2.8h50.3c0.4-33.7,28.1-60.6,61.7-60.2c33,0.4,59.7,27.1,60.2,60.2c0-33.7,27.3-60.9,61-60.9
                    c33.6,0,60.9,27.3,60.9,60.9h41.2c-0.2-1.9-0.3-3.9-0.3-5.8c0-33.7,27.3-60.9,60.9-61c33.7,0,60.9,27.3,61,60.9c0,0,0,0,0,0.1
                    c0-33.7,27.3-60.9,61-60.9c33.6,0,60.9,27.3,60.9,60.9c0,2-0.1,3.9-0.3,5.8h147.4C898.3,667.1,902.5,658.2,898.1,652z"/>
                <path className="st0" d="M188.7,555v-87.2c0-11.2,8.6-20.2,19.3-20.2h560.8c10.7,0,19.3,9.1,19.3,20.2V555"/>
                <path className="st0" d="M251.3,447.6V310.3c0-8.1,6.5-14.6,14.6-14.6H518c8.1,0,14.6,6.5,14.6,14.6v137.3"/>
                <polyline className="st0" points="657.8,447.6 657.8,385 729.6,385 729.6,447.6 	"/>
                <line className="st0" x1="222.9" y1="295.7" x2="561" y2="295.7"/>
                <line className="st0" x1="637" y1="385" x2="753.8" y2="385"/>
                <path className="st0" d="M289.7,447.6v-88.5c0-8.3,6.7-15,15-15h174.5c8.3,0,15,6.7,15,15v88.5"/>
                <line className="st0" x1="626.9" y1="485.2" x2="672" y2="530.2"/>
                <line className="st0" x1="663.7" y1="485.2" x2="708.8" y2="530.2"/>
                <line className="st0" x1="702.5" y1="484.7" x2="747.6" y2="529.8"/>
            </g>
        </svg>
	}
}
