"use client";

import store from "@/shared/redux/store";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import LayoutContent from "./layoutContent";

const RootLayout = ({ children }) => {

  return (
    <>
      <Toaster />
      <Provider store={store}>
        
        <LayoutContent>
          {children}
        </LayoutContent>
      </Provider>
    </>
  );
};

export default RootLayout;