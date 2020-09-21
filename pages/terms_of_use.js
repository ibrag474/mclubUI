import React from 'react'
import { HeaderForPages } from '../components/header/header'
import Footer from '../components/footer/footerComponent'

class TermsOfUse extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        return <div style={{ float: "left", width: "100%" }}>
            <div className="container">
                <p>
                    Cravitus.lt – tai platforma, skirta rankdarbių
                    prekeiviams. Nesvarbu, ką parduodate – drabužius, aksesuarus,
                    baldus, svarbiausia, kad tai būtų Jūsų kūrinys. Šios platformos
                    koncepcija – Jūs patalpinate skelbimą, o pirkėjas Jus randa.
                </p>
                <ol>
                    <li>Parduodamos prekės privalo būti unikalus dirbinys. Jeigu Jūsų parduodama prekė nėra autentiška, skelbimas nebus leidžiamas.</li>
                    <li>Pardavėjai patys atsako už savo talpinamas nuotraukas, tekstą, bei kitą informaciją, randamą skelbimuose, už nuostolius,
                        kurie yra patirti dėl informacijos talpinimo cravitus.lt taip pat neatsako.</li>
                    <li>Pardavėjai parduoda produktą (t.y jau padarytą daiktą, arba daiktą pagal užsakymą), o ne paslaugą – skelbimai
                        nesusiję su rankdarbių užsakymais ir pardavimais – bus šalinami.</li>
                    <li>Kiekvienas Cravitus.lt vartotojas sutinka su šiomis taisyklėmis.</li>
                    <li>Draudžiama platinti Cravitus.lt svetainės ir pardavėjų (be jų sutikimo) talpinamą informaciją.</li>
                    <li>Draudžiama talpinti tą patį skelbimą daugiau negu vieną kartą.</li>
                    <li>Cravitus.lt platformoje draudžiama talpinti informaciją, kuri yra neetiška, neatitinka realybės
                        bei prieštarauja Lietuvos Respublikos įstatymams.</li>
                    <li>Cravitus.lt turi teisę šalinti arba neleisti netinkamų skelbimų.</li>
                    <li style={{width: "100%"}}>Cravitus.lt administracija pasilieka teisę pildyti ir keisti šias taisykles.</li>
                </ol>
                <style jsx>{`
                        ol, p {
                            font-size: 18px;
                            line-height: 1.5;
                            text-align: justify;
                            text-justify: inter-word;
                        }

                        ol {
                            width: 100%;
                            float: left;
                        }
        
                        li {
                            display: list-item;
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
        <HeaderForPages title="Naudojimosi taisyklės" description=""/>
        <TermsOfUse />
        <Footer />
    </div>
}