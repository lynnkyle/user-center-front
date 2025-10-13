// import {history} from 'umi';
// import {extend} from "umi-request";
// import {message} from "antd";
// import {stringify} from "querystring";
//
// const request = extend({
//   credentials: 'include'
// })
// request.interceptors.request.use((url, options): any => {
//   return {
//     url,
//     options: {
//       ...options,
//       headers: {}
//     }
//   }
// })
// request.interceptors.response.use(async (response, options) => {
//   const res = await response.clone().json() as API.BaseResponse<any>
//   if (res.code === 20000) {
//     return res.data
//   }
//   if (res.code === 40100) {
//     message.error("用户未登录,请先登录")
//     history.push({
//       pathname: '/user/login',
//       search: stringify({
//         redirect: location.pathname
//       })
//     })
//   } else {
//     message.error(res.description)
//   }
//   // return null
// })
// export default request;
