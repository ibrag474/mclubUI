import React from 'react'
import Link from 'next/link'

export default class Menu extends React.Component {
    constructor() {
        super()

    }
    
    render() {
        return (
            <div>
                <ul>
                    <li><Link href="/"><a title="Pagrindinis">Pagrindinis</a></Link></li>
                    <li><Link href="/auth/login"><a title="Prisijungti">Prisijungti</a></Link></li>
                    <li><Link href="/auth/register"><a title="Sukurti paskyrą">Sukurti paskyrą</a></Link></li>
                    <li><Link href="/my-adverts"><a title="Sukurti paskyrą">Mano skelbimai</a></Link></li>
                    <li><Link href="/user"><a title="Mano paskyra">Mano paskyra</a></Link></li>
                </ul>
            </div>
        )
    }
}