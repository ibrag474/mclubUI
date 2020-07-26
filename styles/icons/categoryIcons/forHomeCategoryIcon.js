export default class ForHomeCategorySvgIcon extends React.Component {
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
                .st0{fill:#9BBABF;stroke:#000000;stroke-width:13;stroke-linecap:round;stroke-miterlimit:10;}
                .st1{fill:none;stroke:#000000;stroke-width:13;stroke-linecap:round;stroke-miterlimit:10;}
            `}</style>
            <g>
                <path className="st0" d="M223.2,487.4L503.6,207c6.6-6.6,17.4-6.6,24,0c0,0,0.1,0.1,0.1,0.1l273,279.3"/>
                <path className="st0" d="M770.3,459.4v345.6c0,9.4-7.6,17-17,17H270.6c-9.4,0-17-7.6-17-17V459.4"/>
            </g>
            <path className="st1" d="M612,822V625.8c0-9.4-7.6-17-17-17l0,0H429.9c-9.4,0-17,7.6-17,17l0,0V822"/>
        </svg>
    }
}