"use client";
import { Provider } from "react-redux";
import store from "@/redux/store";
import AutoEnquiryPopup from "@/components/common/popups/AutoEnquiryPopup";

/** Client-side wrappers for every page: the redux store and the auto enquiry popup. */
export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {children}
      <AutoEnquiryPopup />
    </Provider>
  );
}
