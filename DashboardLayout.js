import React from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

export const DashboardLayout = ({ children }) => {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FAF8F5",
        fontFamily: "'Open Sans', Roboto, system-ui, sans-serif",
      }}
    >
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar />
        <main
          style={{
            flex: 1,
            padding: "32px 40px",
            minWidth: 0,
          }}
        >
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
