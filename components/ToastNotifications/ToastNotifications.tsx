"use client";

import { Toaster } from "react-hot-toast";

export default function ToastNotifications() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={12}
      containerStyle={{
        top: "calc(var(--header-height) + 16px)",
        right: 24,
        left: 24,
      }}
      toastOptions={{
        duration: 4000,

        style: {
          maxWidth: 420,
          padding: "16px 20px",
          borderRadius: "var(--radius-md)",
          background: "var(--color-white)",
          color: "var(--color-primary)",
          fontSize: 16,
          fontWeight: 500,
          lineHeight: "24px",
          boxShadow: "0 4px 24px rgba(16, 24, 40, 0.12)",
        },

        success: {
          duration: 5000,
          iconTheme: {
            primary: "#067647",
            secondary: "#ffffff",
          },
        },

        error: {
          duration: 6000,
          iconTheme: {
            primary: "#d92d20",
            secondary: "#ffffff",
          },
          ariaProps: {
            role: "alert",
            "aria-live": "assertive",
          },
        },
      }}
    />
  );
}
