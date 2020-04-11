import css from 'styled-jsx/css'

const global = css.global `
    body {
        margin: 0;
        font-family: Arial, Helvetica, sans-serif
    }

    .container {
        max-width: 1366px;
        width: 90%;
        margin: auto;
    }
`

const menu = css `
    div {
        width: 100%;
        height: 100px;
    }

    ul {
        list-style-type: none;
        float: right;
    }

    li {
        display: inline;
        float: left;
    }
    
    a {
        display: block;
        padding: 8px;
        text-decoration: none;
        color: #272b2e
    }

    img {
        width: 50px;
        height: 50px;
    }

    .logo {
        width: 50px;
        background: none;
        float: left;
    }
`

export {menu, global}