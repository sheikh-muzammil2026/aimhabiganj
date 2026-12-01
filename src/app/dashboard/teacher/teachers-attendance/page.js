import React from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import TeacherAttendanceClient from "@/components/dashboard/teachers/attendance/TeacherAttendanceClient";

export const dynamic = "force-dynamic";

const API_BASE =
  process.env.NEXT_PUBLIC_SERVER_API ||
  process.env.SERVER_API_URL ||
  "http://localhost:5000";

async function safeFetchJson(url, email) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      cache: "no-store",
      headers: email ? { "x-user-email": email } : {},
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function TeacherAttendancePage() {
  let sessionEmail = "";

  try {
    const reqHeaders = await headers();
    const session = await auth.api.getSession({ headers: reqHeaders });
    sessionEmail = session?.user?.email || "";
  } catch {
    sessionEmail = "";
  }

  let initialTodayPayload = null;
  let initialHistory = [];

  if (sessionEmail) {
    const [todayRes, historyRes] = await Promise.all([
      safeFetchJson(
        `${API_BASE}/api/attendance/today?email=${encodeURIComponent(sessionEmail)}`,
        sessionEmail
      ),
      safeFetchJson(
        `${API_BASE}/api/attendance/history?email=${encodeURIComponent(sessionEmail)}&limit=15`,
        sessionEmail
      ),
    ]);

    if (todayRes?.success) {
      initialTodayPayload = todayRes;
    }
    if (historyRes?.success && Array.isArray(historyRes.history)) {
      initialHistory = historyRes.history;
    }
  }

  return (
    <TeacherAttendanceClient
      initialEmail={sessionEmail}
      initialTodayPayload={initialTodayPayload}
      initialHistory={initialHistory}
    />
  );
}
