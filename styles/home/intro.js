import css from 'styled-jsx/css'

const intro = css `
    .intro {
        width: 100%;
        float: left;
        background-image: linear-gradient(to right, #9bbabf, #fceed5);
        padding-bottom: 80px; 
    }
    
    .intro-content-container {
        width: 100%;
    }

    .callToActionDiv {
        float: left;
        width: 60%;
    }

    .addJob-action-btn {
        float: left;
        background: #fceed5;
        padding: 10px 30px 10px 30px;
        text-decoration: none;
        color: #272b2e;
        border-radius: 15px;
        margin-top: 30px;
        margin-right: 80px;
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
        float: left;
        width: 30%;
        padding: 30px 0px 0px 70px;
    }

    .callToLoginDiv > form > input[type=email], input[type=password] {
        width: 300px;
        padding: 10px;
        margin-bottom: 10px;
        border: none;
        border-radius: 15px;
    }

    .callToLoginDiv > form > input[type=submit] {
        float: left;
        background: #9bbabf;
        padding: 10px 30px 10px 30px;
        color: #272b2e;
        border-radius: 15px;
        border: none;
        font-size: 14px;
    }

    h1 {
        font-weight: normal;
        color: #272b2e;
    }
`

export default intro