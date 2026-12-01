"use client";

import { Toaster } from "react-hot-toast";

export const ToasterProvider = () => (
  <Toaster
    position="bottom-center"
    toastOptions={{
      style: {
        background: "rgb(var(--espresso))",
        color: "rgb(var(--cream))",
        borderRadius: "999px",
        padding: "10px 18px",
        fontSize: "14px",
      },
      success: { iconTheme: { primary: "rgb(var(--caramel))", secondary: "rgb(var(--espresso))" } },
    }}
  />
);
