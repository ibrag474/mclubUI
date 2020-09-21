import React from 'react'
import {HeaderForPages} from '../components/header/header'
import Footer from '../components/footer/footerComponent'

class PrivacyPolicy extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        return <div style={{float:"left", width: "100%"}}>
            <div className="container">
                    <p>
                        UAB „cravitus.lt“ (dar kitaip – svetainės administratorius) šios privatumo
                        politikos pagalba nustato asmens duomenų tvarkymo sąlygas internetinėje 
                        rankdarbių pardavinėjimo platformoje – „cravitus.lt“. Užsiregistruodamas
                        šioje platformoje, vartotojas patvirtina, jog susipažino su privatumo politika.
                        Prieštaraujant privatumo politikai, prašome nenaudoti cravitus.lt paslaugų. 
                    </p>
                    <ul>
                        <li>Svetainės administratoriaus rekvizitai: UAB „cravitus.lt“</li>
                        <li>Buveinės adresas: ...</li>
                        <li>Tel.: .....</li>
                        <li>El. paštas: </li>
                        <li>PVM mokėtojo kodas:</li>
                    </ul>
                    <p>
                        SVARBU: Asmenys, kurie yra jaunesni, negu 16 metų, negali teikti jokių duomenų
                        cravitus.lt platformai. Primename, jog tokiu atveju už duomenų pažeidimus esame
                        įstatymiškai NEATSAKINGI. Šios taisyklės yra apibrėžtos Bendrajame duomenų
                        apsaugos reglamente Nr. 2016/679.
                    </p>
                    <h1 className="sectionHeader">Kokią informaciją apie Jus renkame?</h1>
                    <p>Tiesiogiai Jūsų pateikiama informacija (užsiregistruojant, kaip vartotojui):</p>
                    <ul>
                        <li>vardas</li>
                        <li>elektroninio pašto adresas,</li>
                        <li>adresas.</li>
                    </ul>
                    <h1 className="sectionHeader">Svetainėje yra vartojami šie slapukai:</h1>
                    <ul>
                        <li><b>privalomieji techniniai slapukai</b> – slapukai, kurie yra reikalingi šios svetainės veikimui;</li>
                        <li><b>funkciniai slapukai</b> – tai slapukai, kurie, kad ir nėra būtini šios svetainės veikimui, tačiau pagerina jos veikimą bei kokybę;</li>
                        <li><b>statistiniai slapukai</b> – tai slapukai, kurių reikia lankytojų navigacijos metodų statistinei analizei parengti; šių slapukų surinkti duomenys naudojami anonimiškai;</li>
                        <li><b>tiksliniai arba reklaminiai slapukai</b> – tai slapukai, kurie naudojami su tikslu rodyti pasiūlymus ar kitą informacija, kuri galėtų Jus sudominti.</li>
                    </ul>
                    <h1 className="sectionHeader">Statistiniai ir reklaminiai slapukai</h1>
                    <p>
                        Lankytojas pats gali nustatyti naršyklei neleisti naudoti slapukų: 
                        (instrukcijos anglų kalba) <a href="https://support.google.com/chrome/answer/2790761">Chrome</a>
                        |<a href="https://support.mozilla.org/en-US/kb/how-do-i-turn-do-not-track-feature">Firefox</a>
                        |<a href="https://support.microsoft.com/en-us/help/17288/windows-internet-explorer-11-use-do-not-track">Internet Explorer</a>
                        |<a href="https://www.laptopmag.com/articles/edge-browser-do-not-track">Edge</a>
                        |<a href="https://support.apple.com/kb/PH21416?locale=en_US">Safari</a>
                        |<a href="http://help.opera.com/Windows/12.10/en/notrack.html">Opera</a>
                    </p>
                    <h1 className="sectionHeader">Apie trečiuosius šaltinius</h1>
                    <p>
                        Mes galime gauti informacijos apie Jus iš trečiųjų šaltinių – komercinių ar viešųjų 
                        (teisės aktų ribose) ir susieti šią informaciją jau su esamąja, kurią mums pateikėte Jūs.
                        Informaciją dažniausiai gauname iš socialinių tinklų, t.y, kai Jūs pasirenkate
                        registraciją su „Facebook“ ar kitomis priemonėmis. 
                    </p>
                    <h1 className="sectionHeader">Jūsų informacijos panaudojimas</h1>
                    <p>Pasiliekame sau teisę naudoti Jūsų informaciją šiais tikslais</p>
                    <ul>
                        <li>Unikalioms situacijoms su Jūsų sutikimu</li>
                        <li>Kaupimui ir duomenų analizei, t.y, tam, kad sužinoti kaip Jūs naudojatės cravitus.lt platforma</li>
                        <li>Susisiekti su Jumis, esant reikalui</li>
                    </ul>
                    <h1 className="sectionHeader">Kam suteikiame Jūsų duomenis?</h1>
                    <p>Neperduodame Jūsų asmeninių duomenų trečiosioms šalims, išskyrus šiuos atvejus:</p>
                    <ul>
                        <li>jei Jūs pritariate asmens duomenų teikimui.</li>
                        <li>teisėsaugos institucijoms pagal Lietuvos Respublikos teisės aktų numatytą tvarką</li>
                    </ul>
                    <h1 className="sectionHeader">Jūsų teisės</h1>
                    <p>Duomenų subjektas, kurio duomenys tvarkomi Duomenų valdytojo veikloje, turi šias teises:</p>
                    <ul>
                        <li>Žinoti (būti informuotas) apie savo duomenų tvarkymą (teisė žinoti);</li>
                        <li>Susipažinti su savo duomenimis ir kaip jie yra tvarkomi (teisė susipažinti);</li>
                        <li>Reikalauti ištaisyti arba, atsižvelgiant į asmens duomenų tvarkymo tikslus, papildyti asmens neišsamius asmens duomenis (teisė ištaisyti);</li>
                        <li>Savo duomenis sunaikinti arba sustabdyti savo duomenų tvarkymo veiksmus (išskyrus saugojimą) (teisė sunaikinti ir teisė „būti pamirštam“);</li>
                        <li>Turi teisę reikalauti, kad asmens Duomenų valdytojas apribotų asmens duomenų tvarkymą esant vienai iš teisėtų priežasčių (teisė apriboti);</li>
                        <li>Turi teisę į duomenų perkėlimą (teisė perkelti);</li>
                        <li>Nesutikti, kad būtų tvarkomi asmens duomenys, kai šie duomenys tvarkomi ar ketinami tvarkyti tiesioginės rinkodaros tikslais, įskaitant profiliavimą, kiek jis susijęs su tokia tiesiogine rinkodara.</li>
                    </ul>
                    <h1 className="sectionHeader">Susisiekite su mumis</h1>
                    <p>Jeigu jums kyla klausimų dėl šios privatumo politikos, maloniai prašome susisiekti:</p>
                    <style jsx>{`
                        ul, p {
                            font-size: 18px;
                            line-height: 1.5;
                            text-align: justify;
                            text-justify: inter-word;
                        }

                        ul {
                            list-style-type: square;
                            width: 100%;
                            float: left;
                        }
        
                        li {
                            display: list-item;
                            float: none;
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
        <HeaderForPages title="Privatumo politika" description=""/>
        <PrivacyPolicy />
        <Footer/>
    </div>
}