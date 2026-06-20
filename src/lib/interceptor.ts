import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';

// Define custom interface for your API response structure
interface ApiResponse<T = any> {
  data: T;
  status: number;
  message?: string;
  error?: string;
}

const RielInterceptor = axios.create({
  baseURL: process.env.NEXT_PUBLIC_TEST_SERVER,
  // timeout: 10000,
  // headers: {
  //   'Content-Type': 'application/json',
  //   'X-Requested-With': 'XMLHttpRequest',
  // },
});

RielInterceptor.interceptors.request.use(
    (config:any)=>{
        config.headers["Authorization"] = `Bearer ${localStorage.getItem('token')}`;
        config.headers["Content-Type"] = 'application/json'

        // config.headers['Access-Control-Allow-Origin'] = process.env.NEXT_PUBLIC_TEST_SERVER;
    // config.headers['Access-Control-Allow-Methods'] = 'GET, PUT, POST, DELETE, OPTIONS';
    // config.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization, X-Requested-With';
    // config.headers['Access-Control-Allow-Credentials'] = 'true';


        return config;
    },
    (error) =>{
        // console.log("error from interceptor ",error)
        return Promise.reject(error);
    },

)

RielInterceptor.interceptors.response.use(
    (response:any)=>{
        // console.log("response from interceptor ",response)
        return response;
    },
    (error: AxiosError<ApiResponse>) => {
      // Handle CORS-related errors
      if (error.code === 'ECONNABORTED') {
        console.error('CORS: Request timed out');
        // return Promise.reject({
        //   status: 408,
        //   message: 'Request timeout - check CORS configuration',
        // });
      }
  
      if (!error.response) {
        console.error('CORS: Network error or blocked request',error);
        // return Promise.reject({
        //   status: 0,
        //   message: 'Network error - possible CORS issue',
        // });
      }
  
      // Handle CORS-specific status codes
      if (error.response) {
        // console.log(error)
        console.error('interceptor error hola hola ',error)
        // localStorage.clear();

                // document.cookie =
                //     'token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
                // document.cookie =
                //     'user_email=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        switch (error.response.status) {
          case 401:
            console.error('CORS: Unauthorized - check credentials and CORS rules');
            // localStorage.clear();
            // document.cookie ='token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
            // document.cookie ='user_email=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
            break;
          case 403:
            console.error('CORS: Forbidden - check origin validation');
            break;
          case 404:
            console.error('CORS: Not Found - verify endpoint URL');
            break;
        }
      }
  
      return Promise.reject(error);
    }
  );
  



export default RielInterceptor;

// how can i make it more advance and more robust