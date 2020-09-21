import React from 'react'
import {HeaderForPages} from '../components/header/header'
import Footer from '../components/footer/footerComponent'

class About extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        return <div style={{float:"left", width: "100%"}}>
            <div className="container">
                    <h1 className="sectionHeader">Lengvesnis būdas rasti rankdarbį</h1>
                    <p>
                        Ko gero „išnaršėte“ kiekvieną Facebook skelbimų puslapį, tačiau niekaip nesugebėjote
                        rasti sau tinkamo rankdarbio? Nesvarbu, ar tai papuošalas, drabužis, ar dekoratyvinis
                        dirbinys Jūsų namams. Pas mus – rasite pačių įvairiausių rankdarbių tiesiai iš pačių kūrėjų.
                    </p>
                    <h1 className="sectionHeader">Baiminatės dėl autentiškumo?</h1>
                    <p>
                        Nesijaudinkite, cravitus.lt komanda mechaniškai tikrina ir tvirtina visus skelbimus, taip mes
                        užtikriname, jog Jūsų dirbinio autorius nėra „AliExpress“,  „Amazon“, ar kita milžiniška kompanija.
                        Negana to, mes patys susisiekiame su originalių dirbinių autoriais ir siūlome jiems naudotis mūsų platforma. 
                    </p>
                    <h1 className="sectionHeader">Kodėl rankdarbiai?</h1>
                    <p>
                        Mes suprantame, tam, kad rasti norimus rankdarbius, reikia daug laiko praleisti turguose ar mugėse.
                        Dažnai netgi būna taip, jog nerandame ko norime, tad, kodėl nesuburus visos Lietuvos į vieną didelę
                        platformą, kur Jūs, klientai, galėtumėte rasti absoliučiai visko? Juk maistas, drabužiai ir kiti
                        kasdieniniai produktai yra randami visur, tačiau rankdarbių visur nerasite. 
                    </p>
                    <h1 className="sectionHeader">Kas mes tokie?</h1>
                    <p>
                        Mes – tai komanda jaunų, perspektyvių verslo žmonių, kurie visuomet atras sprendimus
                        įvairioms problemoms. Mes tikime vienybe ir komandiniu darbu – būtent todėl ir kilo mintis
                        sukurti cravitus.lt platformą. Mes vertiname atvirumą, sąžiningumą, dorybę ir teisingumą,
                        todėl šių vertybių tikimės ir iš pardavėjų, kurie naudosis cravitus.lt. Esame draugiški,
                        jaunatviški ir energijos kupini žmonės, kurie yra pasiruošę į Lietuvos rinką pristatyti
                        vieną ir vienintelę platformą, kurioje sau galėsite nusipirkti pačių įvairiausių ranko darbo produktų.
                    </p>
                    <h1 className="sectionHeader">Esate pardavėjas?</h1>
                    <p>
                        Puiku! Mūsų platforma yra idealiai pritaikyta tokiems, kaip Jūs.
                        Galite lengvai parduoti savo rankdarbius cravitus.lt platformoje!
                        Kurti skelbimus čia nėra sunku, tiesiog, įkelkite savo produkto nuotraukas, 
                        sukurkite tekstą, o mes peržiūrėsime ir patvirtinsime Jūsų skelbimą dėl 
                        autentiškumo (t.y, kad Jūsų rankdarbis nebūtų AliExpress, Amazon,  ar kitų korporacijų kūrinys). 
                    </p>
                    <style jsx>{`
                        p {
                            font-size: 18px;
                            line-height: 1.5;
                            text-align: justify;
                            text-justify: inter-word;
                        }
                        
                        .sectionHeader {
                            position: relative;
                            float: left;
                            margin-top: 10px;
                            margin-bottom: 10px; 
                            width: 100%;
                            text-align: center;
                            font-weight: normal;
                            font-size: 25px; 
                            color: #272b2e;
                          }
                    `}</style>
            </div>
        </div>
    }
}

export default () => {
    return <div>
        <HeaderForPages title="Apie mus" description="Mes – tai Cravitus.lt kolektyvas. Jauni,
        perspektyvūs žmonės, kurie nori paskatinti unikalių daiktų prekybą Lietuvoje.
        Sužinokite apie mus daugiau!" />
        <About />
        <Footer/>
    </div>
}