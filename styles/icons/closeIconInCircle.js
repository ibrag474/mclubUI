export default class CloseSvgIcon extends React.Component {
    constructor(props) {
        super(props)
        this.click = this.click.bind(this)
    }

    click() {
        this.props.onClick()
    }

    render() {
        return <svg style={{width: "50px", position: "absolute", zIndex: "1", margin: "10px 15px"}} onClick={this.click} version="1.1" viewBox="0 0 135.47 135.47" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(0 -161.53)">
        <circle cx="67.728" cy="229.36" r="67.601" fill="#415f63" strokeWidth=".17034"/>
        </g>
        <path d="m75.105 68.262 32.532-32.533c2.1172-2.1162 2.1172-5.5377 0-7.6539-2.1162-2.1162-5.5377-2.1162-7.6539 0l-32.533 32.533-32.532-32.533c-2.1172-2.1162-5.5377-2.1162-7.6539 0-2.1172 2.1162-2.1172 5.5377 0 7.6539l32.532 32.533-32.532 32.533c-2.1172 2.1162-2.1172 5.5378 0 7.6539 1.0546 1.0556 2.4413 1.5859 3.8269 1.5859 1.3857 0 2.7713-0.53028 3.8269-1.5859l32.532-32.533 32.533 32.533c1.0556 1.0556 2.4413 1.5859 3.827 1.5859s2.7713-0.53028 3.8269-1.5859c2.1172-2.1162 2.1172-5.5377 0-7.6539z" fill="#fff" fillOpacity=".94118" strokeWidth=".25374"/>
       </svg>
    }
}