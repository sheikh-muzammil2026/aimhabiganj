"use client";

import React from "react";
import siteConfig from "@/config/siteConfig";
import { toBengaliNumber, formatMonthBangla } from "@/lib/attendance-config";

/**
 * Pure Black & White A4 Landscape page style passed directly to react-to-print
 */
export const KHATA_PRINT_PAGE_STYLE = `
  @page {
    size: A4 landscape;
    margin: 8mm;
  }
  @media print {
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      color: #000000 !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      font-family: "Bornomala", "Ubuntu Sans", sans-serif !important;
    }
    .khata-page {
      width: 281mm !important;
      height: 194mm !important;
      margin: 0 !important;
      padding: 0 !important;
      box-shadow: none !important;
      border: none !important;
      background: #ffffff !important;
      color: #000000 !important;
      page-break-after: always !important;
      break-after: page !important;
      overflow: hidden !important;
    }
    .khata-page:last-child {
      page-break-after: auto !important;
      break-after: auto !important;
    }
    .khata-table,
    .khata-table th,
    .khata-table td {
      border: 1px solid #000000 !important;
      background: #ffffff !important;
      color: #000000 !important;
    }
  }
`;

const DAYS_31 = Array.from({ length: 31 }, (_, i) => i + 1);

/**
 * Formats ISO time in Asia/Dhaka compactly as HH:MM (24h or compact 12h without AM/PM)
 * so 31 columns fit cleanly on an A4 Landscape register sheet.
 */
function formatCompactTime(isoString) {
  if (!isoString) return "";
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      hourCycle: "h23",
    }).formatToParts(new Date(isoString));
    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });
    const hh = map.hour === "24" ? "00" : map.hour;
    return `${hh}:${map.minute}`;
  } catch {
    return "";
  }
}

/**
 * Pure monochrome shape cell for statuses:
 * PRESENT -> ■ | LATE -> ▲ | LEAVE -> ● | OFF_DAY -> ◆ | ABSENT -> Bold Boxed ✖ | OFF -> OFF
 */
function MonochromeShapeCell({ status, compact = false }) {
  const s = String(status || "").toUpperCase();
  if (s === "PRESENT") {
    return (
      <span
        style={{
          fontWeight: 700,
          fontSize: compact ? "9px" : "10px",
          color: "#000",
        }}
        title="উপস্থিত"
      >
        ■
      </span>
    );
  }
  if (s === "LATE") {
    return (
      <span
        style={{
          fontWeight: 700,
          fontSize: compact ? "9px" : "10px",
          color: "#000",
        }}
        title="বিলম্বিত"
      >
        ▲
      </span>
    );
  }
  if (s === "LEAVE") {
    return (
      <span
        style={{
          fontWeight: 700,
          fontSize: compact ? "9px" : "10px",
          color: "#000",
        }}
        title="ছুটি"
      >
        ●
      </span>
    );
  }
  if (s === "OFF_DAY") {
    return (
      <span
        style={{
          fontWeight: 700,
          fontSize: compact ? "8.5px" : "9.5px",
          color: "#000",
        }}
        title="বন্ধের দিন"
      >
        ◆
      </span>
    );
  }
  if (s === "ABSENT") {
    return (
      <span
        style={{
          display: "inline-block",
          fontWeight: 900,
          fontSize: compact ? "9px" : "10px",
          lineHeight: 1,
          padding: compact ? "1px 2px" : "1.5px 3px",
          border: "1.5px solid #000000",
          color: "#000000",
        }}
        title="অনুপস্থিত"
      >
        ✖
      </span>
    );
  }
  if (s === "OFF") {
    return (
      <span
        style={{
          fontWeight: 900,
          fontSize: "7px",
          letterSpacing: "-0.3px",
          color: "#000000",
        }}
        title="শুক্রবার ২য় শিফট বন্ধ"
      >
        OFF
      </span>
    );
  }
  return <span style={{ color: "#000" }}>—</span>;
}

function buildDayMap(days = []) {
  const map = new Map();
  days.forEach((d) => map.set(d.day, d));
  return map;
}

function buildTeacherRemarksSummary(teacher) {
  const notes = [];
  (teacher.days || []).forEach((d) => {
    if (d.status === "LEAVE" && d.leaveApplicationNo) {
      notes.push(`${toBengaliNumber(d.day)}: ছুটি (${d.leaveApplicationNo})`);
    } else if (d.status === "ABSENT" && d.leaveApplicationNo) {
      notes.push(`${toBengaliNumber(d.day)}: অননুমোদিত (${d.leaveApplicationNo})`);
    }
  });
  (teacher.lateComments || []).slice(0, 3).forEach((c) => {
    const dayPart = c.date ? toBengaliNumber(Number(c.date.slice(8))) : "";
    notes.push(`${dayPart}: ${c.comment}`);
  });
  (teacher.earlyComments || []).slice(0, 2).forEach((c) => {
    const dayPart = c.date ? toBengaliNumber(Number(c.date.slice(8))) : "";
    notes.push(`${dayPart}(আর্লি): ${c.comment}`);
  });
  return notes.slice(0, 4).join("; ");
}

/**
 * Single Teacher Block inside the 2-Teacher-per-Page Non-Residential A4 Landscape Sheet
 */
function NonResidentialTeacherBlock({ teacher, formattedMonth }) {
  const dayMap = buildDayMap(teacher.days);
  const sum = teacher.summary || {};
  const combinedRemarks = buildTeacherRemarksSummary(teacher);

  const cellBase = {
    border: "1px solid #000000",
    padding: "1.5px 1px",
    textAlign: "center",
    verticalAlign: "middle",
    color: "#000000",
    background: "#ffffff",
    fontSize: "7px",
    lineHeight: 1.1,
  };

  const labelCell = {
    ...cellBase,
    textAlign: "left",
    padding: "2px 4px",
    fontWeight: 700,
    fontSize: "7.5px",
    whiteSpace: "nowrap",
    width: "26mm",
  };

  return (
    <div
      style={{
        height: "92mm",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        border: "1.5px solid #000000",
        padding: "2.5mm 3mm",
        background: "#ffffff",
        color: "#000000",
        boxSizing: "border-box",
      }}
    >
      {/* Header per Teacher Block */}
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderBottom: "1.5px solid #000000",
            paddingBottom: "1.5mm",
            marginBottom: "1.5mm",
          }}
        >
          <div>
            <div style={{ fontSize: "11px", fontWeight: 900, lineHeight: 1.15 }}>
              {siteConfig.name.bn}
            </div>
            <div style={{ fontSize: "7.5px", fontWeight: 600 }}>
              {siteConfig.address.bn} — মাসিক শিক্ষক হাজিরা রেজিস্টার (অনাবাসিক)
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: "8.5px", fontWeight: 800 }}>
            <div>মাস: {formattedMonth}</div>
            <div style={{ fontSize: "7px", fontWeight: 700 }}>
              ■ উপস্থিত | ▲ বিলম্বিত | ● ছুটি | ◆ বন্ধ | [✖] অনুপস্থিত
            </div>
          </div>
        </div>

        {/* Teacher Name & Podobi Line */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "8.5px",
            fontWeight: 700,
            marginBottom: "1.5mm",
            gap: "6mm",
          }}
        >
          <div>
            <span>নাম: </span>
            <span style={{ fontWeight: 900, fontSize: "9.5px" }}>
              {teacher.teacherName}
            </span>
          </div>
          <div>
            <span>পদবি: </span>
            <span style={{ fontWeight: 900 }}>{teacher.designation || teacher.podobi}</span>
          </div>
          <div>
            <span>আইডি: </span>
            <span style={{ fontFamily: '"Ubuntu Sans", sans-serif', fontWeight: 700 }}>
              {teacher.teacherId}
            </span>
          </div>
          <div>
            <span>ধরন: </span>
            <span style={{ fontWeight: 900 }}>অনাবাসিক (শনিবার ৯:০০ টা)</span>
          </div>
        </div>

        {/* 1-31 Grid Table (6 Rows per Teacher) */}
        <table
          className="khata-table"
          style={{
            width: "100%",
            borderCollapse: "collapse",
            tableLayout: "fixed",
          }}
        >
          <thead>
            <tr>
              <th style={{ ...labelCell, textAlign: "center", fontWeight: 900 }}>
                বিবরণ / তারিখ
              </th>
              {DAYS_31.map((d) => {
                const dayObj = dayMap.get(d);
                return (
                  <th
                    key={d}
                    style={{
                      ...cellBase,
                      fontWeight: 900,
                      fontSize: "7.5px",
                      width: "7.1mm",
                      textDecoration: dayObj?.isFriday ? "underline" : "none",
                    }}
                  >
                    {toBengaliNumber(d)}
                  </th>
                );
              })}
              <th
                style={{
                  ...cellBase,
                  fontWeight: 900,
                  fontSize: "7.5px",
                  width: "26mm",
                }}
              >
                মন্তব্য
              </th>
            </tr>
          </thead>

          <tbody>
            {/* Row 1: আগমন (Check-in) */}
            <tr>
              <td style={labelCell}>আগমন</td>
              {DAYS_31.map((d) => {
                const rec = dayMap.get(d);
                const val = rec?.checkInTime
                  ? formatCompactTime(rec.checkInTime)
                  : rec?.status === "OFF_DAY"
                    ? "বন্ধ"
                    : rec?.status === "LEAVE"
                      ? "ছুটি"
                      : "";
                return (
                  <td
                    key={d}
                    style={{
                      ...cellBase,
                      fontFamily: rec?.checkInTime
                        ? '"Ubuntu Sans", sans-serif'
                        : '"Bornomala", sans-serif',
                      fontSize: "6.3px",
                      fontWeight: rec?.checkInStatus === "Late" ? 900 : 600,
                    }}
                  >
                    {val}
                  </td>
                );
              })}
              <td
                rowSpan={6}
                style={{
                  ...cellBase,
                  textAlign: "left",
                  verticalAlign: "top",
                  padding: "2px 3px",
                  fontSize: "6.5px",
                  lineHeight: 1.25,
                  wordBreak: "break-word",
                }}
              >
                {combinedRemarks || "—"}
              </td>
            </tr>

            {/* Row 2: বিলম্বের কারণ (Late Reason) */}
            <tr>
              <td style={labelCell}>বিলম্বের কারণ</td>
              {DAYS_31.map((d) => {
                const rec = dayMap.get(d);
                const hasLate = Boolean(rec?.checkInComment);
                return (
                  <td
                    key={d}
                    style={{
                      ...cellBase,
                      fontSize: "5.8px",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }}
                    title={rec?.checkInComment || ""}
                  >
                    {hasLate ? rec.checkInComment.slice(0, 6) : ""}
                  </td>
                );
              })}
            </tr>

            {/* Row 3: প্রস্থান (Check-out) */}
            <tr>
              <td style={labelCell}>প্রস্থান</td>
              {DAYS_31.map((d) => {
                const rec = dayMap.get(d);
                const val = rec?.checkOutTime
                  ? formatCompactTime(rec.checkOutTime)
                  : "";
                return (
                  <td
                    key={d}
                    style={{
                      ...cellBase,
                      fontFamily: '"Ubuntu Sans", sans-serif',
                      fontSize: "6.3px",
                      fontWeight: rec?.checkOutStatus === "Early" ? 900 : 600,
                    }}
                  >
                    {val}
                  </td>
                );
              })}
            </tr>

            {/* Row 4: সভার পূর্বে প্রস্থান কারণ (Early Leave Reason) */}
            <tr>
              <td style={labelCell}>সভার পূর্বে প্রস্থান কারণ</td>
              {DAYS_31.map((d) => {
                const rec = dayMap.get(d);
                const hasEarly = Boolean(rec?.checkOutComment);
                return (
                  <td
                    key={d}
                    style={{
                      ...cellBase,
                      fontSize: "5.8px",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }}
                    title={rec?.checkOutComment || ""}
                  >
                    {hasEarly ? rec.checkOutComment.slice(0, 6) : ""}
                  </td>
                );
              })}
            </tr>

            {/* Row 5: স্বাক্ষর (Status / Shape) */}
            <tr>
              <td style={labelCell}>স্বাক্ষর (অবস্থা)</td>
              {DAYS_31.map((d) => {
                const rec = dayMap.get(d);
                return (
                  <td key={d} style={{ ...cellBase, height: "5.5mm" }}>
                    {rec ? (
                      <MonochromeShapeCell status={rec.status} compact />
                    ) : (
                      ""
                    )}
                  </td>
                );
              })}
            </tr>

            {/* Row 6: মন্তব্য (Daily Remarks / App No.) */}
            <tr>
              <td style={labelCell}>মন্তব্য</td>
              {DAYS_31.map((d) => {
                const rec = dayMap.get(d);
                const shortNote = rec?.leaveApplicationNo
                  ? rec.leaveApplicationNo.slice(0, 6)
                  : rec?.status === "OFF_DAY"
                    ? "◆"
                    : "";
                return (
                  <td
                    key={d}
                    style={{
                      ...cellBase,
                      fontSize: "5.8px",
                      fontWeight: 700,
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }}
                    title={rec?.remarks || ""}
                  >
                    {shortNote}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Bottom Summary & Signature Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #000000",
          paddingTop: "1.5mm",
          fontSize: "7.5px",
          fontWeight: 700,
        }}
      >
        <div style={{ display: "flex", gap: "4mm", flexWrap: "wrap" }}>
          <span>কার্যদিবস: {toBengaliNumber(sum.totalWorkingDays ?? 0)}</span>
          <span>■ উপস্থিত: {toBengaliNumber(sum.presentDays ?? 0)}</span>
          <span>▲ বিলম্বিত: {toBengaliNumber(sum.lateDays ?? 0)}</span>
          <span>● ছুটি: {toBengaliNumber(sum.approvedLeaveDays ?? 0)}</span>
          <span
            style={{
              fontWeight: 900,
              border: "1px solid #000",
              padding: "0 3px",
            }}
          >
            ✖ অনুপস্থিত: {toBengaliNumber(sum.unapprovedAbsentDays ?? 0)}
          </span>
          <span>◆ বন্ধ: {toBengaliNumber(sum.offDaysCount ?? 0)}</span>
        </div>

        <div style={{ display: "flex", gap: "8mm", alignItems: "flex-end" }}>
          <span>শিক্ষকের স্বাক্ষর: _______________</span>
          <span>{siteConfig.roles.principal}: _______________</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Non-Residential Report: 2 Teachers per A4 Landscape Page (Top Half & Bottom Half)
 */
export function NonResidentialKhataReport({ teachers = [], monthStr = "" }) {
  const formattedMonth = formatMonthBangla(monthStr, true);

  const pairs = [];
  for (let i = 0; i < teachers.length; i += 2) {
    pairs.push(teachers.slice(i, i + 2));
  }

  if (pairs.length === 0) {
    return (
      <div className="p-8 text-center text-sm font-bold text-black bg-white">
        এই মাসে কোনো অনাবাসিক শিক্ষকের তথ্য পাওয়া যায়নি।
      </div>
    );
  }

  return (
    <div style={{ background: "#ffffff", color: "#000000" }}>
      {pairs.map((pair, pageIdx) => (
        <div
          key={`nr-page-${pageIdx}`}
          className="khata-page"
          style={{
            width: "281mm",
            minHeight: "194mm",
            margin: "0 auto 12px auto",
            padding: "2mm",
            background: "#ffffff",
            color: "#000000",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
            border: "1px solid #000000",
          }}
        >
          <NonResidentialTeacherBlock
            teacher={pair[0]}
            formattedMonth={formattedMonth}
          />

          <div
            style={{
              borderTop: "1px dashed #000000",
              margin: "1.5mm 0",
            }}
          />

          {pair[1] ? (
            <NonResidentialTeacherBlock
              teacher={pair[1]}
              formattedMonth={formattedMonth}
            />
          ) : (
            <div style={{ height: "92mm" }} />
          )}
        </div>
      ))}
    </div>
  );
}

function buildTermRemarksSummary(teacher, termKey) {
  const notes = [];
  (teacher.days || []).forEach((d) => {
    const sh = d.shifts?.[termKey];
    if (sh?.checkInComment) {
      notes.push(`${toBengaliNumber(d.day)}: ${sh.checkInComment}`);
    }
    if (sh?.checkOutComment) {
      notes.push(`${toBengaliNumber(d.day)}(আর্লি): ${sh.checkOutComment}`);
    }
    if (termKey === "shift1" && d.status === "LEAVE" && d.leaveApplicationNo) {
      notes.push(`${toBengaliNumber(d.day)}: ছুটি (${d.leaveApplicationNo})`);
    } else if (termKey === "shift1" && d.status === "ABSENT" && d.leaveApplicationNo) {
      notes.push(`${toBengaliNumber(d.day)}: অননুমোদিত (${d.leaveApplicationNo})`);
    }
  });
  return notes.slice(0, 3).join("; ");
}

/**
 * Residential & Hifz Report: 1 Teacher per A4 Landscape Page (Full 3-Term Register)
 */
export function ResidentialKhataReport({ teachers = [], monthStr = "" }) {
  const formattedMonth = formatMonthBangla(monthStr, true);

  if (!teachers || teachers.length === 0) {
    return (
      <div className="p-8 text-center text-sm font-bold text-black bg-white">
        এই মাসে কোনো আবাসিক বা হিফজ শিক্ষকের তথ্য পাওয়া যায়নি।
      </div>
    );
  }

  const cellBase = {
    border: "1px solid #000000",
    padding: "1.5px 1px",
    textAlign: "center",
    verticalAlign: "middle",
    color: "#000000",
    background: "#ffffff",
    fontSize: "7px",
    lineHeight: 1.15,
  };

  const labelCell = {
    ...cellBase,
    textAlign: "left",
    padding: "2px 4px",
    fontWeight: 700,
    fontSize: "7.5px",
    whiteSpace: "nowrap",
    width: "28mm",
  };

  const terms = [
    { key: "shift1", titleBn: "১ম টার্ম (সকাল)" },
    { key: "shift2", titleBn: "২য় টার্ম (দুপুর/ক্লাস)" },
    { key: "shift3", titleBn: "৩য় টার্ম (সন্ধ্যা/রাত)" },
  ];

  return (
    <div style={{ background: "#ffffff", color: "#000000" }}>
      {teachers.map((teacher, pageIdx) => {
        const dayMap = buildDayMap(teacher.days);
        const sum = teacher.summary || {};

        return (
          <div
            key={`res-page-${teacher.teacherId || pageIdx}`}
            className="khata-page"
            style={{
              width: "281mm",
              minHeight: "194mm",
              margin: "0 auto 12px auto",
              padding: "3.5mm 4mm",
              background: "#ffffff",
              color: "#000000",
              border: "1.5px solid #000000",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
            }}
          >
            {/* Top Institution & Teacher Header */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  borderBottom: "2px solid #000000",
                  paddingBottom: "2mm",
                  marginBottom: "2mm",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 900, lineHeight: 1.15 }}>
                    {siteConfig.name.bn}
                  </div>
                  <div style={{ fontSize: "8.5px", fontWeight: 700 }}>
                    {siteConfig.address.bn} — মাসিক শিক্ষক হাজিরা রেজিস্টার (আবাসিক / ৩ টার্ম)
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "10.5px", fontWeight: 900 }}>
                    মাস: {formattedMonth}
                  </div>
                  <div style={{ fontSize: "7.5px", fontWeight: 700, marginTop: "1px" }}>
                    ■ উপস্থিত | ▲ বিলম্বিত | ● ছুটি | ◆ বন্ধ | [✖] অনুপস্থিত | OFF = শুক্রবার ২য় শিফট বন্ধ
                  </div>
                </div>
              </div>

              {/* Teacher Details Row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  border: "1px solid #000000",
                  padding: "1.8mm 3mm",
                  marginBottom: "2.5mm",
                  fontSize: "9px",
                  fontWeight: 700,
                }}
              >
                <div>
                  <span>নাম: </span>
                  <span style={{ fontWeight: 900, fontSize: "10.5px" }}>
                    {teacher.teacherName}
                  </span>
                </div>
                <div>
                  <span>পদবি: </span>
                  <span style={{ fontWeight: 900 }}>
                    {teacher.designation || teacher.podobi}
                  </span>
                </div>
                <div>
                  <span>আইডি: </span>
                  <span style={{ fontFamily: '"Ubuntu Sans", sans-serif', fontWeight: 800 }}>
                    {teacher.teacherId}
                  </span>
                </div>
                <div>
                  <span>বিভাগ / ধরন: </span>
                  <span style={{ fontWeight: 900 }}>
                    {teacher.teacherTypeLabelBn || "আবাসিক"}
                  </span>
                </div>
              </div>

              {/* 3-Term Attendance Register Matrix (Days 1-31 + Remarks) */}
              <table
                className="khata-table"
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  tableLayout: "fixed",
                }}
              >
                <thead>
                  <tr>
                    <th style={{ ...labelCell, textAlign: "center", fontWeight: 900 }}>
                      টার্ম / বিবরণ
                    </th>
                    {DAYS_31.map((d) => {
                      const dayObj = dayMap.get(d);
                      return (
                        <th
                          key={d}
                          style={{
                            ...cellBase,
                            fontWeight: 900,
                            fontSize: "7.8px",
                            width: "7mm",
                            textDecoration: dayObj?.isFriday ? "underline" : "none",
                          }}
                        >
                          {toBengaliNumber(d)}
                          {dayObj?.isFriday ? (
                            <div style={{ fontSize: "5.5px", fontWeight: 900 }}>শু</div>
                          ) : null}
                        </th>
                      );
                    })}
                    <th
                      style={{
                        ...cellBase,
                        fontWeight: 900,
                        fontSize: "7.8px",
                        width: "26mm",
                      }}
                    >
                      মন্তব্য
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {terms.map((term) => {
                    const termRemark = buildTermRemarksSummary(teacher, term.key);
                    return (
                      <React.Fragment key={term.key}>
                        {/* Term Section Banner Row */}
                        <tr>
                          <td
                            colSpan={33}
                            style={{
                              ...cellBase,
                              textAlign: "left",
                              padding: "1.8px 5px",
                              fontWeight: 900,
                              fontSize: "8px",
                              borderTop: "1.5px solid #000000",
                            }}
                          >
                            {term.titleBn}
                            {term.key === "shift2"
                              ? "  [শুক্রবার ২য় টার্ম স্বয়ংক্রিয়ভাবে বন্ধ — OFF]"
                              : ""}
                          </td>
                        </tr>

                        {/* আগমন */}
                        <tr>
                          <td style={labelCell}>আগমন</td>
                          {DAYS_31.map((d) => {
                            const rec = dayMap.get(d);
                            const sh = rec?.shifts?.[term.key];
                            const val = sh?.disabled
                              ? "OFF"
                              : sh?.checkInTime
                                ? formatCompactTime(sh.checkInTime)
                                : rec?.status === "OFF_DAY"
                                  ? "বন্ধ"
                                  : rec?.status === "LEAVE"
                                    ? "ছুটি"
                                    : "";
                            return (
                              <td
                                key={d}
                                style={{
                                  ...cellBase,
                                  fontFamily: sh?.checkInTime
                                    ? '"Ubuntu Sans", sans-serif'
                                    : '"Bornomala", sans-serif',
                                  fontSize: sh?.disabled ? "6px" : "6.3px",
                                  fontWeight:
                                    sh?.disabled || sh?.checkInStatus === "Late"
                                      ? 900
                                      : 600,
                                }}
                              >
                                {val}
                              </td>
                            );
                          })}
                          <td
                            rowSpan={4}
                            style={{
                              ...cellBase,
                              textAlign: "left",
                              verticalAlign: "top",
                              padding: "2px 3px",
                              fontSize: "6.5px",
                              lineHeight: 1.25,
                              wordBreak: "break-word",
                            }}
                          >
                            {termRemark || (term.key === "shift2" ? "শুক্রবার OFF" : "—")}
                          </td>
                        </tr>

                        {/* প্রস্থান */}
                        <tr>
                          <td style={labelCell}>প্রস্থান</td>
                          {DAYS_31.map((d) => {
                            const rec = dayMap.get(d);
                            const sh = rec?.shifts?.[term.key];
                            const val = sh?.disabled
                              ? "OFF"
                              : sh?.checkOutTime
                                ? formatCompactTime(sh.checkOutTime)
                                : "";
                            return (
                              <td
                                key={d}
                                style={{
                                  ...cellBase,
                                  fontFamily: sh?.checkOutTime
                                    ? '"Ubuntu Sans", sans-serif'
                                    : '"Bornomala", sans-serif',
                                  fontSize: sh?.disabled ? "6px" : "6.3px",
                                  fontWeight:
                                    sh?.disabled || sh?.checkOutStatus === "Early"
                                      ? 900
                                      : 600,
                                }}
                              >
                                {val}
                              </td>
                            );
                          })}
                        </tr>

                        {/* অবস্থা/আকৃতি */}
                        <tr>
                          <td style={labelCell}>অবস্থা / আকৃতি</td>
                          {DAYS_31.map((d) => {
                            const rec = dayMap.get(d);
                            const sh = rec?.shifts?.[term.key];
                            const cellStatus = sh ? sh.status : rec?.status;
                            return (
                              <td key={d} style={{ ...cellBase, height: "5.2mm" }}>
                                {rec ? (
                                  <MonochromeShapeCell status={cellStatus} compact />
                                ) : (
                                  ""
                                )}
                              </td>
                            );
                          })}
                        </tr>

                        {/* মন্তব্য (Term Row) */}
                        <tr>
                          <td style={labelCell}>মন্তব্য</td>
                          {DAYS_31.map((d) => {
                            const rec = dayMap.get(d);
                            const sh = rec?.shifts?.[term.key];
                            const note = sh?.disabled
                              ? "—"
                              : sh?.checkInComment
                                ? "দেরি"
                                : sh?.checkOutComment
                                  ? "আর্লি"
                                  : rec?.leaveApplicationNo
                                    ? rec.leaveApplicationNo.slice(0, 5)
                                    : "";
                            return (
                              <td
                                key={d}
                                style={{
                                  ...cellBase,
                                  fontSize: "5.8px",
                                  fontWeight: 700,
                                }}
                              >
                                {note}
                              </td>
                            );
                          })}
                        </tr>
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Bottom Monthly Summary Box & Signatures */}
            <div style={{ marginTop: "2.5mm" }}>
              <table
                className="khata-table"
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginBottom: "4mm",
                }}
              >
                <thead>
                  <tr>
                    <th style={{ ...cellBase, fontWeight: 900, fontSize: "8px", padding: "3px" }}>
                      মোট কার্যদিবস (Working Days)
                    </th>
                    <th style={{ ...cellBase, fontWeight: 900, fontSize: "8px", padding: "3px" }}>
                      ■ উপস্থিত (Present)
                    </th>
                    <th style={{ ...cellBase, fontWeight: 900, fontSize: "8px", padding: "3px" }}>
                      ▲ বিলম্বিত (Late)
                    </th>
                    <th style={{ ...cellBase, fontWeight: 900, fontSize: "8px", padding: "3px" }}>
                      ● অনুমোদিত ছুটি (Leave)
                    </th>
                    <th
                      style={{
                        ...cellBase,
                        fontWeight: 900,
                        fontSize: "8px",
                        padding: "3px",
                        border: "2px solid #000000",
                      }}
                    >
                      [✖] অননুমোদিত অনুপস্থিত (Absent)
                    </th>
                    <th style={{ ...cellBase, fontWeight: 900, fontSize: "8px", padding: "3px" }}>
                      ◆ বন্ধের দিন (Off-Days)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ ...cellBase, fontWeight: 900, fontSize: "10px", padding: "3px" }}>
                      {toBengaliNumber(sum.totalWorkingDays ?? 0)} দিন
                    </td>
                    <td style={{ ...cellBase, fontWeight: 900, fontSize: "10px", padding: "3px" }}>
                      {toBengaliNumber(sum.presentDays ?? 0)} দিন
                    </td>
                    <td style={{ ...cellBase, fontWeight: 900, fontSize: "10px", padding: "3px" }}>
                      {toBengaliNumber(sum.lateDays ?? 0)} দিন
                    </td>
                    <td style={{ ...cellBase, fontWeight: 900, fontSize: "10px", padding: "3px" }}>
                      {toBengaliNumber(sum.approvedLeaveDays ?? 0)} দিন
                    </td>
                    <td
                      style={{
                        ...cellBase,
                        fontWeight: 900,
                        fontSize: "10.5px",
                        padding: "3px",
                        border: "2px solid #000000",
                      }}
                    >
                      {toBengaliNumber(sum.unapprovedAbsentDays ?? 0)} দিন
                    </td>
                    <td style={{ ...cellBase, fontWeight: 900, fontSize: "10px", padding: "3px" }}>
                      {toBengaliNumber(sum.offDaysCount ?? 0)} দিন
                    </td>
                  </tr>
                </tbody>
              </table>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  fontSize: "8.5px",
                  fontWeight: 800,
                  paddingTop: "4mm",
                }}
              >
                <div style={{ textAlign: "center", width: "55mm" }}>
                  <div style={{ borderTop: "1px solid #000000", paddingTop: "1.5mm" }}>
                    শিক্ষকের স্বাক্ষর
                  </div>
                </div>
                <div style={{ textAlign: "center", width: "55mm" }}>
                  <div style={{ borderTop: "1px solid #000000", paddingTop: "1.5mm" }}>
                    {siteConfig.roles.preparer}
                  </div>
                </div>
                <div style={{ textAlign: "center", width: "55mm" }}>
                  <div style={{ borderTop: "1px solid #000000", paddingTop: "1.5mm" }}>
                    {siteConfig.roles.principal}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
