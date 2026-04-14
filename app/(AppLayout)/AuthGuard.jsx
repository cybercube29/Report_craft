"use client";

import Loader from "@/shared/layouts-components/loader/loader";
import { getUserDetails } from "@/shared/redux/userDetails/thunk";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const AuthGuard = ({ children }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const { isLoading, status = 0 } = useSelector(
    (state) => state?.UserDetails || {}
  );

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      await dispatch(getUserDetails());
      setIsCheckingAuth(false);
    };
    checkAuth();
  }, [dispatch]);

  useEffect(() => {
    if (!isCheckingAuth) {
      if (status === 401) {
        setIsAuthenticated(false);
        router.replace("/auth/login");
      } else {
        setIsAuthenticated(true);
      }
    }
  }, [status, router, isCheckingAuth]);

  if (isCheckingAuth || isLoading) {
    return <Loader />;
  }

  return isAuthenticated ? children : null;
};

export default AuthGuard;
