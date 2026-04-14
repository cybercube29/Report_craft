import { commonRequest } from "./axios-config";
import {
  AUTH_ROUTE,
  CLIENT_ROUTE,
  CLIENT_DEPARTMENT_ROUTE,
  CLIENT_USER_ROUTE,
  CLIENT_TEMPLATE_ROUTE,
  CREATE_CUSTOMER_ROUTE,
  CREATE_PROJECT_ROUTE,
  CREATE_REPORT_VERSION_ROUTE,
} from "./routes";
import Cookies from "js-cookie";

// ✅ FIX: trim + fallback + debug
const BASE_URL = (process.env.NEXT_PUBLIC_API_AUTH_URL || "").trim();

// 🔥 DEBUG (remove in production)
if (!BASE_URL) {
  console.error("❌ BASE_URL is missing. Check .env file");
} else {
  console.log("✅ API BASE URL:", BASE_URL);
}

const apiRequest = async (
  method,
  endpoint,
  data = null,
  headers = {},
  responseType = "json"
) => {
  try {
    return await commonRequest(
      method,
      `${BASE_URL}${endpoint}`,
      data,
      headers,
      responseType
    );
  } catch (error) {
    console.error(`❌ API ERROR: ${method} ${endpoint}`, error);
    throw error;
  }
};


// ================== 🔐 AUTH ==================

export const LoginUserAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/login`, DATA);

export const VerifyOtpAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/verify-otp`, DATA);

// ✅ NEW (Resend OTP)
export const ResendOtpAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/resend-otp`, DATA);

// export const UserDetailsAPI = (sso) =>
//   apiRequest("GET", `/auth/get-user-details?sso=${sso}`);
export const UserDetailsAPI = () => apiRequest("GET", `/users/me`);
// ================== 🔐 FORGOT PASSWORD ==================

export const RequestForgotOtpAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/forgot-password/request-otp`, DATA);

export const VerifyForgotOtpAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/forgot-password/verify-otp`, DATA);

export const ResetPasswordAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/forgot-password/reset`, DATA);



//==================Create client Admin(SUpper)=======================
export const CreateClientAdminAPI = (DATA) =>
  apiRequest("POST", `${CLIENT_ROUTE}/register`, DATA);

export const GetClientsOverviewAPI = () =>
  apiRequest("GET", `${CLIENT_ROUTE}/overview`);

export const GetClientByIdAPI = (clientId) =>
  apiRequest("GET", `${CLIENT_ROUTE}/${clientId}`);

export const UpdateClientByIdAPI = (clientId, data) =>
  apiRequest("PUT", `${CLIENT_ROUTE}/${clientId}`, data);

export const DeleteClientByIdAPI = (clientId) =>
  apiRequest("DELETE", `${CLIENT_ROUTE}/${clientId}`);



// ================== REPORT TEMPLATE ==================
export const CreateReportTemplateAPI = (formData) =>
  apiRequest("POST", `${CLIENT_TEMPLATE_ROUTE}`, formData);

export const GetAllReportTemplatesAPI = () =>
  apiRequest("GET", `${CLIENT_TEMPLATE_ROUTE}`);

export const UpdateReportTemplateAPI = (id, formData) =>
  apiRequest("PUT", `${CLIENT_TEMPLATE_ROUTE}/${id}`, formData);

export const DeleteReportTemplateAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_TEMPLATE_ROUTE}/${id}`);

export const GetReportTemplateByIdAPI = (reportTemplateId) => {
  return apiRequest("GET", `${CLIENT_TEMPLATE_ROUTE}/${reportTemplateId}`);
};

// ================== CLIENT DEPARTMENTS ==================

export const CreateDepartmentAPI = (data) =>
  apiRequest("POST", `${CLIENT_DEPARTMENT_ROUTE}/create`, data);

export const UpdateDepartmentAPI = (id, data) =>
  apiRequest("PATCH", `${CLIENT_DEPARTMENT_ROUTE}/${id}`, data);

export const GetAllClientDepartmentAPI = () =>
  apiRequest("GET", `${CLIENT_DEPARTMENT_ROUTE}/all`);

export const DeleteDepartmentAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_DEPARTMENT_ROUTE}/${id}`);


export const CreateUserAPI = (data) =>
  apiRequest("POST", `${CLIENT_USER_ROUTE}`, data);

export const GetUsersByClientAPI = (clientId) =>
  apiRequest("GET", `${CLIENT_USER_ROUTE}/by-client/${clientId}`);

// 🔥 GET USER BY ID
export const GetUserByIdAPI = (id) =>
  apiRequest("GET", `${CLIENT_USER_ROUTE}/${id}`);

// 🔥 UPDATE USER
export const UpdateUserAPI = (id, data) =>
  apiRequest("PUT", `${CLIENT_USER_ROUTE}/${id}`, data);

export const DeleteUserAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_USER_ROUTE}/${id}`);

export const GetUserByClientAPI = (id) => {
  return apiRequest("GET", `${CLIENT_USER_ROUTE}/by-client/${id}`);
};


//Create Customer API 

export const CreateCustomerAPI = (data) =>
  apiRequest("POST", `${CREATE_CUSTOMER_ROUTE}`, data);

export const UpdateCustomerAPI = (customerId, data) =>
  apiRequest("PUT", `${CREATE_CUSTOMER_ROUTE}/${customerId}`, data);

export const GetAllCustomersAPI = () =>
  apiRequest("GET", `${CREATE_CUSTOMER_ROUTE}`);

export const DeleteCustomerAPI = (id) =>
  apiRequest("DELETE", `${CREATE_CUSTOMER_ROUTE}/${id}`);


//Client Apis for project creation and management

export const CreateProjectAPI = (data) =>
  apiRequest("POST", `${CREATE_PROJECT_ROUTE}`, data);

export const GetAllProjectsAPI = () => {
  return apiRequest("GET", `${CREATE_PROJECT_ROUTE}`);
};

export const UpdateProjectAPI = (projectId, data) => {
  return apiRequest("PUT", `${CREATE_PROJECT_ROUTE}/${projectId}`, data);
};

export const DeleteProjectAPI = (id) => {
  return apiRequest("DELETE", `${CREATE_PROJECT_ROUTE}/${id}`);
};

export const GetProjectByIdAPI = (id) =>
  apiRequest("GET", `${CREATE_PROJECT_ROUTE}/${id}`);


//Create-report-version
export const CreateReportVersionAPI = (payload) => {
  return apiRequest("POST", `${CREATE_REPORT_VERSION_ROUTE}`, payload);
};

export const updateReportVersionAPI = (id, payload) =>
  apiRequest("PUT", `${CREATE_REPORT_VERSION_ROUTE}/${id}`, payload);


export const SaveReportDataAPI = (reportVersionId, payload) =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/report-data`,
    payload
  );

export const GetReportVersionById = (reportVersionId) =>
  apiRequest("GET", `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}`);


// ================== REPORT VERSION STATUS WORKFLOW ==================

// 🔥 COMMON STATUS UPDATE (UNDER_REVIEW, REVIEWED, APPROVED, PUBLISHED)
export const UpdateReportStatusAPI = (reportVersionId, data) =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/status`,
    data
  );


// ================== STATUS SHORTCUTS ==================

// 👉 Under Review
export const MarkUnderReviewAPI = (id) =>
  UpdateReportStatusAPI(id, {
    status: "UNDER_REVIEW",
  });

// 👉 Reviewed
export const MarkReviewedAPI = (id) =>
  UpdateReportStatusAPI(id, {
    status: "REVIEWED",
  });

// 👉 Approved
export const MarkApprovedAPI = (id) =>
  UpdateReportStatusAPI(id, {
    status: "APPROVED",
  });

// 👉 Published
export const MarkPublishedAPI = (id) =>
  UpdateReportStatusAPI(id, {
    status: "PUBLISHED",
  });



// ================== WORKFLOW (REJECT / ARCHIVE) ==================

// 🔥 Reject with remark
export const RejectReportAPI = (reportVersionId, remarks) =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/workflow`,
    {
      status: "REJECTED",
      remarks,
    }
  );


// 🔥 Archive
export const ArchiveReportAPI = (reportVersionId, remarks = "") =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/workflow`,
    {
      status: "ARCHIVED",
      remarks,
    }
  );

// ===============Image post and get ==============

/**

* ================== UPLOAD REPORT FILE ==================
* ✅ Correct endpoint
* ✅ No manual headers (axios handle karega)
  */
export const uploadReportFileAPI = (formData) => {
  return apiRequest(
    "POST",
    `/report-files`, // 🔥 FIXED (not CREATE_PROJECT_ROUTE)
    formData
  );
};

/**

* ================== REPORT FILE STREAM ==================
* ✅ Always encode path
* ✅ Return blob safely
  */
export const getReportFileStreamAPI = (filePath, download = false) => {
  return apiRequest(
    "GET",
    `/storage/stream/${encodeURIComponent(filePath)}?download=${download}`,
    null,
    {},
    "blob"
  );
};



