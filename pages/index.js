import React from 'react'
import Link from 'next/link';
import AdvertSearch from '../components/adverts/advertSearch'

export default class Home extends React.Component {
  constructor() {
    super()
  }

  render() {
    return (
      <div>
        <h1>MClub Home.</h1>
        <ul>
          <li><Link href="/auth/login"><a title="Prisijungti">Prisijungti</a></Link></li>
          <li><Link href="/auth/register"><a title="Sukurti paskyrą">Sukurti paskyrą</a></Link></li>
          <li><Link href="/my-adverts"><a title="Sukurti paskyrą">Mano skelbimai</a></Link></li>
        </ul>
        <AdvertSearch />
      </div>
    )
  }
}