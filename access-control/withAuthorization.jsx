"use client";

import { checkAccess } from "./checkAccess";

export default function withAuthorization(Component, requiredPermission) {
    return function AuthorizedComponent(props) {
        // const { user } = useSelector((state) => state.auth); 
        const user = {
            name: "Dummy User",
            role: "CLIENT_ADMIN",
        };

        if (!user || !checkAccess(user.role, requiredPermission)) {
            return <p>🚫 Access Denied</p>;
        }

        return <Component {...props} />;
    };
}
