"use client";
import { Provider } from "react-redux";
import store from "@/redux/store";
import AutoEnquiryPopup from "@/components/common/popups/AutoEnquiryPopup";
import { NewYear } from "@/components/common/NewYear/NewYear";

/** Client-side wrappers for every page: the redux store, the auto enquiry popup and the New Year overlay. */
export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {children}
      <AutoEnquiryPopup />
      <NewYear />
    </Provider>
  );
}
