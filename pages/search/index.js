import { HeaderForPages } from '../../components/header/header'
import DetailedSearchForm from '../../components/search/detailedSearchForm'

export default () => {
    return <div>
        <HeaderForPages title="Detali paieška" />
        <div className="container">
            <DetailedSearchForm />
        </div>
    </div>
}