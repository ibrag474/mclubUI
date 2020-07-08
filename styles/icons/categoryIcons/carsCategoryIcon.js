export default class CarsCategorySvgIcon extends React.Component {
    constructor(props) {
        super(props)
        this.click = this.click.bind(this)
    }

    click() {
        this.props.onClick()
    }

    render() {
        return <svg xmlns="http://www.w3.org/2000/svg" width="90px" viewBox="0 0 1024 1024">
            <style jsx>{`.cls-1{fill:#415f63;}.cls-2{fill:none;stroke:#000;stroke-linecap:round;stroke-linejoin:round;stroke-width:11px;}`}
            </style>
            <circle className="cls-1" cx="512" cy="512" r="512"/>
            <circle className="cls-2" cx="362.69" cy="621.93" r="55.57" transform="translate(-461.54 438.62) rotate(-45)"/>
            <circle className="cls-2" cx="781.96" cy="628.48" r="55.57"/>
            <line className="cls-2" x1="300.28" y1="621.93" x2="726.39" y2="621.93"/>
            <path className="cls-2" d="M976,628.48l97-17.77V459.24c-29.92-4.14-76.27-8.42-123.29-34.33-51.43-28.45-74.8-51.16-105.12-62.65C790,341.56,584.43,297.48,406.77,448" transform="translate(-128)"/>
            <path className="cls-2" d="M297,621.93H208.15c-2.54-4.94-.4-26,1.2-95.37.93-38.47,178.06-78.54,189.14-77.21" transform="translate(-128)"/>
            <polyline className="cls-2" points="267.29 448.02 716.64 448.02 781.96 410.62"/>
            <line className="cls-2" x1="590.28" y1="340.09" x2="590.28" y2="621.93"/>
            <line className="cls-2" x1="513.34" y1="481.54" x2="553.68" y2="481.54"/>
            <line className="cls-2" x1="894.3" y1="490.76" x2="934.64" y2="490.76"/>
        </svg>
    }
}