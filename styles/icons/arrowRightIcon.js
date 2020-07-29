export default class ArrowRightSvgIcon extends React.Component {
    constructor(props) {
        super(props)
        this.click = this.click.bind(this)
        this.state = {style: {position: "fixed", zIndex: 3, fill: "#fff", top: "47%", right: 20, width: "40px", cursor: "pointer"}}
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
        return <svg style={this.state.style} onClick={this.click} version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 451.846 451.847"><path d="M345.441,248.292L151.154,442.573c-12.359,12.365-32.397,12.365-44.75,0c-12.354-12.354-12.354-32.391,0-44.744L278.318,225.92L106.409,54.017c-12.354-12.359-12.354-32.394,0-44.748c12.354-12.359,32.391-12.359,44.75,0l194.287,194.284c6.177,6.18,9.262,14.271,9.262,22.366C354.708,234.018,351.617,242.115,345.441,248.292z"/></svg>
    }
}