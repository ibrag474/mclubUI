import React from 'react'
import { Link } from '../../routes'

class Footer extends React.Component {
    constructor() {
        super()
    }

    render() {
        return <div className="footer">
            <div className="container">
                <div className="grid-container">
                    <div className="col-1">
                        <p>&copy; {new Date().getFullYear()} Cravitus.lt. Visos teisės saugomos.</p>
                    </div>
                    <div className="col-2">
                        <ul>
                            <li><Link href="/"><a title="Pagrindinis">Pagrindinis</a></Link></li>
                            <li><Link href="search"><a title="Detali paieška">Detali paieška</a></Link></li>
                            <li><Link href="#"><a>Privatumo politika</a></Link></li>
                            <li><Link href="#"><a>Naudojimosi taisyklės</a></Link></li>
                        </ul>
                    </div>
                    <div className="col-3">
                          
                    </div>
                </div>
            </div>
                <style jsx>{`
                ul {
                    list-style-type: none;
                    float: left;
                }

                li {
                    float: none;
                }

                a {
                    display: block;
                    padding: 0px 8px 8px 0px;
                    text-decoration: none;
                    color: #272b2e;
                }

                a:hover {
                    text-decoration: underline;
                }

                .footer {
                    margin-top: 50px;
                    width: 100%;
                    float: left;
                    background: #9bbabf;
                }

                .grid-container {
                    width: 100%;
                    float: left;
                    margin-top: 20px;
                    box-sizing: border-box;
                }

                [class*="col-"] {
                    width: 100%;
                    margin-bottom: 20px;
                    padding-bottom 30px;
                    float: left;
                }
                
                @media only screen and (min-width: 768px) {
                    [class*="col-"] {
                        float: left;
                    }

                    .col-1 {
                        width: 32%;
                    }

                    .col-2 {
                        width: 32%;
                    }

                    .col-3 {
                        width: 32%;
                    }
                    
                    li {
                        display: list-item;
                        float: none;
                    }
                }
            `}</style>
        </div>
    }
}

export default () => {
    return <div>
        <Footer />
    </div>
}