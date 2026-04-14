

// import axios from 'axios';
// import Cookies from 'js-cookie';
// import toast from 'react-hot-toast';
// import { APPLICATION_JSON_HEADER } from './headers';

// // ❌ global header hata diya
// const axiosInstance = axios.create();

// axiosInstance.interceptors.request.use(
//     (config) => {
//         const token = Cookies.get('token');

//         // ✅ safe header init
//         config.headers = config.headers || {};

//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }
//         console.log("🔥 TOKEN:", Cookies.get("token"));

//         return config;
//     },
//     (error) => Promise.reject(error)
// );

// axiosInstance.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         if (error?.response?.status === 401) {
//             Cookies.remove('token');
//             toast.error("Session expired. Please login again.");
//         }
//         return Promise.reject(error);
//     }
// );

// export default axiosInstance;

// export const commonRequest = async (
//     method,
//     url,
//     body = null,
//     customHeaders = {},
//     responseType = 'json'
// ) => {
//     try {
//         const isFormData =
//             typeof FormData !== "undefined" && body instanceof FormData;

//         const headers = {
//             ...customHeaders,
//         };

//         if (!isFormData && body != null && !headers["Content-Type"]) {
//             headers["Content-Type"] = "application/json";
//         }

//         const requestConfig = {
//             method,
//             url,
//             headers,
//             responseType,
//         };

//         if (body != null) {
//             requestConfig.data = body;
//         }

//         const response = await axiosInstance(requestConfig);

//         return response;
//     } catch (error) {
//         console.error("API Error:", error?.response?.data || error?.response || error);

//         return error?.response || {
//             status: 500,
//             data: {
//                 success: false,
//                 message: error?.message || "Network error",
//             },
//         };
//     }
// };


import axios from 'axios';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';
import { APPLICATION_JSON_HEADER } from './headers';

// ✅ axios instance
const axiosInstance = axios.create();

// ✅ REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use(
    (config) => {
        const token = Cookies.get('token');

        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// ✅ RESPONSE INTERCEPTOR (NO GENERIC TOAST HERE ❌)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error?.response?.status === 401) {
            Cookies.remove('token');

            // 🔥 Only session case handled here
            toast.error("Session expired. Please login again.");
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;

// ✅ COMMON REQUEST (MAIN ERROR HANDLER)
export const commonRequest = async (
    method,
    url,
    body = {},
    customHeaders = {},
    responseType = 'json'
) => {
    try {
        const response = await axiosInstance({
            method,
            url,
            data: body,
            headers: { ...customHeaders },
            responseType,
        });

        return response;

    } catch (error) {
        // console.error("🔥 API ERROR:", error);

        // 🔥 extract message smartly
        const message =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error?.message ||
            "Something went wrong 🚨";

        // 🔥 avoid duplicate toast
        if (!error?.config?.skipGlobalError) {
            toast.error(message);
        }

        // 🔥 safe return (no crash)
        return (
            error?.response || {
                status: 500,
                data: {
                    success: false,
                    message,
                },
            }
        );
    }
};