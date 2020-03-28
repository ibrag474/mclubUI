import axios from 'axios'
import Router from 'next/router'
import Token from '../api/auth'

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
  console.log(error.response)
  if (error.response.status == 401) {
    const { pathname } = Router
    if (pathname != '/auth/login') {
      Router.push('/auth/login')
    }
  }
  return Promise.reject(error);
});

export default axiosInstance
