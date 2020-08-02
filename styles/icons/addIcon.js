export default class AddSvgIcon extends React.Component {
    constructor(props) {
        super(props)
        this.click = this.click.bind(this)
        this.state = {style: {position: "absolute", top: "37%", left: "42.5%", zIndex: 0, fill: "#272b2e", width: "40px", cursor: "pointer"}}
    }

    componentDidMount() {
        if (this.props.style != undefined) {
            this.setState({style: this.props.style})
        } 
    }

    click() {
        this.props.onClick()
    }

    render() {
        return <svg style={this.state.style} onClick={this.click} version="1.1" xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
            viewBox="0 0 512 512" space="preserve">
            <g>
                <path d="M492,236H276V20c0-11.046-8.954-20-20-20c-11.046,0-20,8.954-20,20v216H20c-11.046,0-20,8.954-20,20s8.954,20,20,20h216
                    v216c0,11.046,8.954,20,20,20s20-8.954,20-20V276h216c11.046,0,20-8.954,20-20C512,244.954,503.046,236,492,236z"/>
            </g>
        </svg>
    }
}