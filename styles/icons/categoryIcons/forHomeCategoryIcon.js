export default class ForHomeCategorySvgIcon extends React.Component {
    constructor(props) {
        super(props)
        this.click = this.click.bind(this)
    }

    click() {
        this.props.onClick()
    }

    render() {
        return <svg xmlns="http://www.w3.org/2000/svg" width="90px" viewBox="0 0 1024 1024">
            <style jsx>{`.cls-1{fill:#415f63;}.cls-2{fill:none;stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:13px;}`}</style>
            <circle className="cls-1" cx="512" cy="512" r="512"/>
            <path className="cls-2" d="M349,487.42,629.38,207a17,17,0,0,1,24.18.14l273,279.31" transform="translate(-125.8)"/>
            <path className="cls-2" d="M896.14,459.37V804.93a17,17,0,0,1-17,17H396.43a17,17,0,0,1-17-17V459.37" transform="translate(-125.8)"/>
            <path className="cls-2" d="M737.85,822V625.81a17,17,0,0,0-17-17H555.65a17,17,0,0,0-17,17V822" transform="translate(-125.8)"/>
        </svg>
    }
}