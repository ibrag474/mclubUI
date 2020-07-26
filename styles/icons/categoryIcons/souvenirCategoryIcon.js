export default class SouvenirCategorySvgIcon extends React.Component {
	constructor(props) {
		super(props)
		this.click = this.click.bind(this)
	}

	click() {
		this.props.onClick()
	}

	render() {
		return <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
        viewBox="0 0 1024 1024" style={{ enableBackground: "new 0 0 1024 1024", width: "90px"}} space="preserve">
            <style type="text/css">{`
                .st0{fill:none;stroke:#000000;stroke-width:15;stroke-linecap:round;stroke-linejoin:round;}
                .st1{fill:#9BBABF;stroke:#000000;stroke-width:15;stroke-linecap:round;stroke-linejoin:round;}
            `}</style>
            <path className="st0" d="M669.9,372.8" />
            <path className="st0" d="M593,394.1c-30.5,5.2-85.6-133.4-41.3-191.2c14.8-19.2,69.7-21.8,85.6,3.6C666.5,252.9,626.6,388.3,593,394.1z
                "/>
            <g>
                <path className="st1" d="M197,506.5c-27.3,53.2-6,171,60.2,244.2c91.9,101.5,277.3,116.8,386.7,22.6c68-58.5,111.5-163.5,81.9-255.8
                    c-14.1-43.8-53.2-105.7-108.5-116.6c-59-11.6-142.4,2.5-142.8,141.2c0,6.8-193.1,86.4-265.8-81.9
                    C208.4,458.7,197.7,505.2,197,506.5z"/>
                <circle className="st1" cx="624.7" cy="490.5" r="35.8" />
                <path className="st1" d="M472.9,829.8c-0.5-5.2-8.3-100.8,69.6-159.6c51.2-38.6,119.7-46.3,178.7-20.4" />
                <polyline className="st1" points="725.2,499.6 838.5,521.5 744.3,586.9" />
            </g>
        </svg>
	}
}
