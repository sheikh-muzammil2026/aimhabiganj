import React from "react";
import AdminTeacherAttendanceClient from "@/components/dashboard/teachers/attendance/AdminTeacherAttendanceClient";
import { getDhakaTime } from "@/lib/attendance-config";

export const dynamic = "force-dynamic";

const API_BASE =
  process.env.NEXT_PUBLIC_SERVER_API ||
  process.env.SERVER_API_URL ||
  "http://localhost:5000";

async function safeFetchJson(url) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function AdminTeachersAttendancePage() {
  const { dateStr: todayStr } = getDhakaTime();
  const currentYear = Number(todayStr.slice(0, 4)) || new Date().getFullYear();

  const [attendanceRes, teachersRes, offDaysRes] = await Promise.all([
    safeFetchJson(
      `${API_BASE}/api/admin/teachers-attendance?date=${encodeURIComponent(todayStr)}`
    ),
    safeFetchJson(`${API_BASE}/api/admin/teachers`),
    safeFetchJson(
      `${API_BASE}/api/admin/attendance/off-days?year=${encodeURIComponent(currentYear)}`
    ),
  ]);

  const initialAttendanceData = attendanceRes?.success
    ? attendanceRes
    : {
        date: todayStr,
        isToday: true,
        isFriday: false,
        isSaturday: false,
        isOffDay: false,
        offDayInfo: null,
        metrics: {
          totalTeachers: teachersRes?.total || 0,
          presentToday: 0,
          absentToday: 0,
          onTimeToday: 0,
          lateToday: 0,
          leaveToday: 0,
          offDayToday: 0,
        },
        attendanceList: [],
      };

  const initialOffDaysData = offDaysRes?.success
    ? offDaysRes
    : {
        year: String(currentYear),
        count: 0,
        offDays: [],
        dateMap: {},
      };

  return (
    <AdminTeacherAttendanceClient
      initialDate={todayStr}
      initialYear={currentYear}
      initialAttendanceData={initialAttendanceData}
      initialTeachers={teachersRes?.data || []}
      initialOffDaysData={initialOffDaysData}
    />
  );
}
