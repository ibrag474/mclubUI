import axios from 'axios'
import Router from 'next/router'
import Token from './token'

const axiosInstance = axios.create({
  baseURL: `http://194.135.92.235/api`
});

axiosInstance.interceptors.request.use(function (config) {
  let token = new Token()
  config.headers.token = token.getToken()
  return config;
});

axiosInstance.interceptors.response.use(function (response) {
  return response;
}, function (error) {
  if (error.response.status == 401) {
    const { pathname } = Router
    if (pathname != '/auth/login') {
      Router.pushRoute('login')
      let token = new Token()
      token.removeToken()
    }
  }
  return Promise.reject(error);
});

export default axiosInstance
