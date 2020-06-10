import { HeaderForPages } from '../../components/header/header'
import DetailedSearchForm from '../../components/search/detailedSearchForm'
import { searchAdverts } from '../../api/advertsAPI'
import { AdvertsList } from '../../components/adverts/advertsList.js'

class Search extends React.Component {
    constructor() {
        super()
        this.handleFormSubmit = this.handleFormSubmit.bind(this)
        this.state = { adverts: [] }
    }

    handleFormSubmit(data) {
        searchAdverts(data, res => {
            this.setState({ adverts: res })
        })
    }

    render() {
        return <div className="container">
            <DetailedSearchForm onSubmit={this.handleFormSubmit} />
            {this.state.adverts.length > 0 ? <h1>Paieškos rezultatai</h1> : ""}
            <AdvertsList adverts={this.state.adverts}/>
            <style jsx>{`
                h1 {
                    position: relative;
                    float: left;
                    margin-top: 30px;
                    margin-bottom: 0px; 
                    width: 100%;
                    text-align: center;
                    font-weight: normal;
                    font-style: italic;
                    font-size: 25px; 
                    color: #c2c2c2;
                }
            `}</style>
        </div>
    }
}

export default () => {
    return <div>
        <HeaderForPages title="Detali paieška" />
        <Search/>
    </div>
}