export default class EditSvgIcon extends React.Component {
    constructor(props) {
        super(props)
        this.click = this.click.bind(this)
    }

    click() {
        this.props.onClick()
    }

    render() {
        return <svg style={{width: "50px", position: "relative", zIndex: "1", margin: "0px 0px 10px 10px"}} onClick={this.click} version="1.1" viewBox="0 0 135.47 135.47" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(0 -161.53)">
         <circle cx="67.728" cy="229.36" r="67.601" fill="#415f63" strokeWidth=".17034"/>
        </g>
        <g transform="matrix(.21226 0 0 .21226 27.273 24.538)" fill="#fff" fillOpacity=".94118">
            <polygon points="80 383.95 316.05 147.89 236.05 67.893 0 303.95 0 383.95"/>
            <path d="m377.71 56.053-49.814-49.813c-8.32-8.32-21.867-8.32-30.187 0l-39.04 39.04 80 80 39.04-39.04c8.321-8.32 8.321-21.867 1e-3 -30.187z"/>
           </g>
       </svg>
    }
}