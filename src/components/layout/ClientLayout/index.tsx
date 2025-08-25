"use client";

import Header from "@/components/Header";
// import Sidebar from "../Sidebar";
import NoSSR from "../../NoSSR";

type Props = {
  children: React.ReactNode;
};

const ClientLayout = ({ children }: Props) => {
  return (
    <div className="bg-[#FDFDFD]">
      <NoSSR fallback={
        <div className="bg-[#FDFDFD] min-h-screen">
          <div className="h-[60px] bg-white shadow-sm"></div>
          <div className="fixed left-0 top-[60px] w-[64px] h-full bg-white shadow-sm"></div>
          <div className="mt-[60px] p-4">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      }>
        <Header />
        {/* <Sidebar /> */}
        <div className="mt-[60px]">{children}</div>
      </NoSSR>
    </div>
  );
};

export default ClientLayout;
