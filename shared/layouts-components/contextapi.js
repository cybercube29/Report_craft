"use client"
import { createContext, useContext, useState } from "react";
import { ROLES } from "@/access-control/roles";

export const Initialload = createContext(null);

export const RoleContext = createContext();

export const useRoleContext = () => useContext(RoleContext);

export const RoleProvider = ({ children }) => {
    const [selectedRole, setSelectedRole] = useState(null);

    const setRole = (role) => {
        setSelectedRole(role);
    };

    return (
        <RoleContext.Provider value={{ selectedRole, setRole }}>
            {children}
        </RoleContext.Provider>
    );
};