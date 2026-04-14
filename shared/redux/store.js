"use client";
import { configureStore } from "@reduxjs/toolkit";

import UserDetailsReducer from "./userDetails/reducer";
import ThemeReducer from "./reducer";
import ClientOverviewReducer from "./clientOverviewDetails/reducer";
import ClientDetailsReducer from "./clientDetails/reducer";
import ClientDepartmentReducer from "./clientDepartment/reducer";
import ClientUserListReducer from "./clientUserList/reducer";
import AllTemplateReducer from "./allTemplateList/reducer";
import AllClientCustomerReducer from "./allClientCustomerList/reducer";
import UsersByClientReducer from "./allUsersByClient/reducer";
import AllProjectReducer from "./allProject/reducer";
import ReportProjectReducer from "./reportProject/reducer";

const store = configureStore({
  reducer: {
    // Static Reducers
    ThemeReducer: ThemeReducer,

    // Super Reducers
    UserDetails: UserDetailsReducer,
    ClientOverview: ClientOverviewReducer,
    ClientDetails: ClientDetailsReducer,

    //Client Admin
    ClientDepartment: ClientDepartmentReducer,
    ClientUserList: ClientUserListReducer,

    //Template
    AllTemplates: AllTemplateReducer,

    //CLientCustomerList
    AllClientCustomers: AllClientCustomerReducer,

    UsersByClient: UsersByClientReducer,

    AllProjects: AllProjectReducer,
    ReportProject: ReportProjectReducer,
  },
});

export default store;
