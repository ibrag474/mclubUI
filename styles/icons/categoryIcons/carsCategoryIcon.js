export default class CarsCategorySvgIcon extends React.Component {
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
                .st0{fill:#9BBABF;stroke:#000000;stroke-width:11;stroke-linecap:round;stroke-linejoin:round;}
                .st1{fill:none;stroke:#000000;stroke-width:11;stroke-linecap:round;stroke-linejoin:round;}
            `}</style>
            <line className="st0" x1="300.3" y1="621.9" x2="846.1" y2="621.9"/>
            <path className="st0" d="M278.8,448C456.4,297.5,662,341.6,716.6,362.3c30.3,11.5,53.7,34.2,105.1,62.6c47,25.9,93.4,30.2,123.3,34.3
                v151.5l-98.9,11.2H300.3l-224.1-1.3c-2.5-4.9-0.4-26,1.2-95.4c0.9-38.5,178.1-78.5,189.1-77.2"/>
            <polyline className="st1" points="266.5,448.1 716.6,448 789.2,405.6 "/>
            <line className="st1" x1="590.3" y1="340.1" x2="590.3" y2="621.9"/>
            <line className="st1" x1="513.3" y1="481.5" x2="553.7" y2="481.5"/>
            <line className="st1" x1="894.2" y1="490.8" x2="934.6" y2="490.8"/>
            <circle className="st0" cx="234.7" cy="621.9" r="55.6"/>
            <circle className="st0" cx="782" cy="628.5" r="55.6"/>
        </svg>
    }
}