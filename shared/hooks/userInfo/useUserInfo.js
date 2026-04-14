import { getUserDetails } from "@/shared/redux/userDetails/thunk";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";

export const useUserInfo = () => {
  const dispatch = useDispatch();
  const { isLoaded, isLoading, isError, data } = useSelector(
    (state) => state?.UserDetails
  );

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) return;

    if (!isLoaded && !isLoading && !isError) {
      dispatch(getUserDetails());
    }
  }, [dispatch, isLoaded, isLoading, isError]);

  const user = data?.data || {};

  // console.log("USER:", user);

  return {
    user,
    userId: user?.userId || null,
    clientId: user?.clientId || null,
    clientName: user?.clientName || "",
    email: user?.email || "",
    ssoId: user?.ssoId || "",
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    fullName: `${user?.firstName || ""} ${user?.lastName || ""}`.trim(),
    designation: user?.designation || "",
    profileStatus: user?.profileStatus || "",
    roles: user?.roles || [],
    isClientAdmin: user?.roles?.includes("CLIENT_ADMIN") || false,
    isSuperAdmin: user?.roles?.includes("SUPER") || false,
    isLoaded,
    isLoading,
  };
};