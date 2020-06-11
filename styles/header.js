import css from 'styled-jsx/css'

const global = css.global `
    body {
        margin: 0;
        padding: 0;
        font-family: Arial, Helvetica, sans-serif;
    }

    .container {
        max-width: 1366px;
        width: 90%;
        margin: 0 auto;
    }

    input[type=submit] {
        float: left;
        background: #9bbabf;
        padding: 10px 30px 10px 30px;
        color: #272b2e;
        border-radius: 15px;
        border: none;
        font-size: 14px;
        cursor: pointer;
    }
    
    @media only screen and (max-width: 768px) {
        .callToActionDiv {
            width: 100%;
        }

        .callToActionDiv > h1 {
            display: none;
        }

        .callToSearchDiv {
            width: 100%;
        }

        .addJob-action-btn {
            margin: 0px;
            min-width: 80px;
        }

        li {
            float: none;
        }

        [class*="col-"] {
            width: 100%;
        }
    }

    @media only screen and (min-width: 768px) {
        li {
            display: inline;
            float: left;
        }

        .callToSearchDiv {
            width: 40%;
        }
    }
`

const menu = css `
    div {
        width: 100%;
        height: 100px;
    }

    .mob-nav-btn {
        float: right;
    }

    ul {
        list-style-type: none;
        float: right;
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

    .addJob-action-btn {
        float: left;
        background: #9bbabf;
        padding: 10px 30px 10px 30px;
        text-decoration: none;
        color: #272b2e;
        border-radius: 15px;
    }
`

const intro = css `
    .intro {
        width: 100%;
        float: left;
        background-image: linear-gradient(to right, #9bbabf, #fceed5);
        padding-bottom: 80px; 
    }
    
    .intro-content-container {
        width: 100%;
        height: auto;
    }

    .callToActionDiv {
        float: left;
        width: 50%;
    }

    .searchJob-action-input {
        float: left;
        width: 300px;
        padding: 10px;
        border: none;
        background: #f9f3e7;
        border-radius: 15px;
        margin-top: 30px;
    }

    .callToLoginDiv {
        float: right;
        width: 40%;
        padding: 30px 0px 0px 70px;
    }

    .callToLoginDiv > form > input[type=email], input[type=password] {
        width: 300px;
        padding: 10px;
        margin-bottom: 10px;
        border: none;
        border-radius: 15px;
    }

    .callToSearchDiv {
        margin-top: 5px; 
        float: right;
        padding: 30px 0px 0px 70px;
    }

    .callToSearchDiv > form > input[type=text] {
        width: 96%;
        padding: 10px;
        margin-bottom: 10px;
        border: none;
        border-radius: 15px;
    }

    .callToSearchDiv > form > input[type=submit] {
        float: right;
    }

    h1 {
        font-weight: normal;
        color: #272b2e;
    }
`

export {menu, intro, global}