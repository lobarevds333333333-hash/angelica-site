"use client";

import React from "react";
import { AuthModal } from "@/features/auth/components/AuthModal";
import { AccountDashboard } from "@/features/profile/components/AccountDashboard";

export function GlobalModals() {
  return (
    <>
      <AuthModal />
      <AccountDashboard />
    </>
  );
}
