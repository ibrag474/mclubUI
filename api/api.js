import axios from 'axios'
import cookies from 'next-cookies'
import {getToken as Auth} from '../api/auth'

export default axios.create({
    baseURL: `http://192.168.1.235:8080/`
  });

axios.interceptors.request.use(config => {
  config.headers.token = Auth.getToken()
  return config;
}, null);

axios.interceptors.response.use(null, error => {
  // Any status codes that falls outside the range of 2xx cause this function to trigger
  // Do something with response error
  console.log(error.response.status)
  //if (error.)
  return Promise.reject(error);
});