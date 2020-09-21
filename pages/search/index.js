import { HeaderForPages } from '../../components/header/header'
import DetailedSearchForm from '../../components/search/detailedSearchForm'
import { searchAdverts } from '../../api/advertsAPI'
import { AdvertsList } from '../../components/adverts/advertsList.js'
import Router from 'next/router'
import { useRouter } from 'next/router'
import Footer from '../../components/footer/footerComponent'

export async function getServerSideProps(context) {
    return {
        props: {}
    }
}

class Search extends React.Component {
    constructor(props) {
        super(props)
        this.handleFormSubmit = this.handleFormSubmit.bind(this)
        this.loadMore = this.loadMore.bind(this)
        this.state = { adverts: [], filters: {}, showLoadMoreBtn: false }
    }

    componentDidMount() {
        if (this.props.query.category == null) {
            searchAdverts({ cursor: 0 }, res => {
                this.setState({ adverts: res, showLoadMoreBtn: res.length > 0 ? true : false })
            })
        }
    }

    handleFormSubmit(filters) {
        filters.cursor = 0
        searchAdverts(filters, res => {
            this.setState({ adverts: res, filters: filters, showLoadMoreBtn: res.length > 0 ? true : false })
        })
    }

    loadMore() {
        let filters = this.state.filters
        filters.cursor = this.state.adverts.length
        searchAdverts(filters, res => {
            if (res.length == 0) {
                this.setState({ showLoadMoreBtn: false })
            } else {
                let adverts = this.state.adverts
                res.forEach((ad) => {
                    adverts.push(ad)
                })
                this.setState({ adverts: adverts, showLoadMoreBtn: true })
            }
        })
    }

    render() {
        return <div className="container">
            <DetailedSearchForm category={this.props.query.category} onSubmit={this.handleFormSubmit} />
            {this.state.adverts.length > 0 ? <h1>Paieškos rezultatai</h1> : ""}
            <AdvertsList adverts={this.state.adverts} />
            <div className="loadMoreBtn" style={{ display: this.state.showLoadMoreBtn ? '' : 'none'}}>
                <button onClick={this.loadMore}>Rodyti daugiau</button>
            </div>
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

                .loadMoreBtn {
                    width: 100%;
                    float: left; 
                    display: flex;
                    justify-content: center;
                }

                .loadMoreBtn > button {
                    margin-top: 20px;
                    background: #9bbabf;
                    padding: 10px 30px 10px 30px;
                    color: #272b2e;
                    border-radius: 15px;
                    border: none;
                    font-size: 14px;
                    cursor: pointer;
                }
            `}</style>
        </div>
    }
}

export default () => {
    const router = useRouter();
    return <div>
        <HeaderForPages title="Detali paieška" description="Su detalios paieškos
        įrankio pagalba, Jūs lengvai galite rasti sau tinkamą dirbinį pagal kriterijus ir raktažodžius." />
        <Search query={router.query} />
        <Footer />
    </div>
}