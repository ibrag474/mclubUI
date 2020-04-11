import React from 'react'
import {Link} from '../../routes'
import {global, menu} from '../../styles/menu'

export default class Menu extends React.Component {
    constructor() {
        super()

    }
    
    render() {
        return (
            <div>
                <Link href="/"><a className="logo" title="Pagrindinis"><img src="#" del="Logo"/></a></Link>
                <ul>
                    <li><Link href="/"><a title="Pagrindinis">Pagrindinis</a></Link></li>
                    <li><Link href="login"><a title="Prisijungti">Prisijungti</a></Link></li>
                    <li><Link href="register"><a title="Sukurti paskyrą">Sukurti paskyrą</a></Link></li>
                    <li><Link href="my-adverts"><a title="Sukurti paskyrą">Mano skelbimai</a></Link></li>
                    <li><Link href="user"><a title="Mano paskyra">Mano paskyra</a></Link></li>
                </ul>
                <style jsx>{menu}</style>
                <style jsx global>{global}</style>
            </div>
        )
    }
}