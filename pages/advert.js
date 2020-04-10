import React from 'react'
import Router, {useRouter} from 'next/router'
import Header from '../components/header/header'

export async function getServerSideProps(context) {
    return {
      props: {}
    }
}

class Advert extends React.Component {
    constructor(props) {
        super(props)
        this.state = {advertid: ""}
    }

    componentDidMount() {
        this.setState({advertid: this.props.query.ad})
    }

    render() {
        console.log(this.state.advertid)
        return (
            <div>
                <h1>{this.state.advertid}</h1>
            </div>
        )
    }
}

export default () => {
    const router = useRouter();
    return [
        <Header key={0} title="Skelbimas"/>,
        <Advert key={1} query={router.query} />
    ]
}