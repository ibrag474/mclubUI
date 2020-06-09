const routes = module.exports = require('next-routes-with-locale')({ locale: 'lt' })

routes
.add('about', 'lt', 'apie')
.add('login', 'lt', '/prisijungti', 'auth/login')
.add('confirm_email', 'lt', '/patvirtinti_elpasta', 'auth/confirm')
.add('forgot_password', 'lt', '/pamirsau_slaptazodi', 'auth/forgot-pswd')
.add('reset_password', 'lt', '/pakeisti_slaptazodi', 'auth/reset-pswd')
.add('register', 'lt', '/registruotis', 'auth/register')
.add('advert', 'lt', '/skelbimas')
.add('my-adverts', 'lt', '/mano-skelbimai')
.add('my-adverts/add', 'lt', '/mano-skelbimai/prideti', '/my-adverts/add')
.add('my-adverts/edit', 'lt', '/mano-skelbimai/redaguoti', '/my-adverts/edit')
.add('user', 'lt', '/paskyra')