/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — NHẬN DỮ LIỆU FORM TỪ https://intergreat.khoachaybo.com/
 * ============================================================================
 * Hướng dẫn gắn vào Google Sheet (chỉ mất 60 giây):
 * 1. Mở Google Sheet "Review InterGreat — Khách Hàng Đăng Ký"
 * 2. Chọn menu: Tiện ích mở rộng (Extensions) → Apps Script
 * 3. Xóa code mặc định, dán toàn bộ code này vào → bấm Lưu (Ctrl + S)
 * 4. Bấm Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)
 *    - Loại (Type): Ứng dụng web (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Bấm Triển khai → Cấp quyền (Authorize) → Copy đường link Web App (.../exec)
 * 6. Gửi link .../exec đó cho AI gắn vào public/script.js và deploy lên Vercel!
 */

const SHEET_NAME = "KhachHang";
const PARTNER_SHEET_NAME = "DoiTac";
const NOTIFY_EMAIL = "khoachaybo@gmail.com"; // Để "" nếu không muốn nhận email báo khách mới

const PARTNER_HEADERS = [
  "Thời gian cập nhật",
  "Tên đối tác",
  "Người đại diện",
  "SĐT / Zalo",
  "Khu vực",
  "Trạng thái",
  "Mô hình sản phẩm",
  "Mục tiêu kinh doanh",
  "Tính cách (DISC)",
  "Ghi chú tính cách",
  "Khung giờ rảnh",
  "Chi tiết giờ rảnh",
  "Kênh ưu tiên",
  "Lịch họp / Đào tạo kế tiếp",
  "Chủ đề họp",
];

function getOrInitPartnerSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(PARTNER_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(PARTNER_SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(PARTNER_HEADERS);
    sheet.getRange(1, 1, 1, PARTNER_HEADERS.length)
      .setBackground("#122B54").setFontColor("#FFFFFF").setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

const HEADERS = [
  "Thời gian đăng ký",
  "Họ và tên",
  "Số điện thoại / Zalo",
  "Sản phẩm / Gói quan tâm",
  "Ghi chú / Mục tiêu",
  "Nguồn Form",
  "Trang gửi",
  "Trạng thái xử lý",
];

function getOrInitSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (sheet.getName() !== SHEET_NAME) {
    sheet.setName(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setBackground("#122B54")
      .setFontColor("#FFFFFF")
      .setFontWeight("bold")
      .setHorizontalAlignment("center");
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, 1, 165);
    sheet.setColumnWidths(2, 1, 190);
    sheet.setColumnWidths(3, 1, 155);
    sheet.setColumnWidths(4, 1, 310);
    sheet.setColumnWidths(5, 1, 260);
    sheet.setColumnWidths(6, 1, 170);
    sheet.setColumnWidths(7, 1, 230);
    sheet.setColumnWidths(8, 1, 140);
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (_) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const nowVN = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");

    // Nếu dữ liệu gửi từ Kênh Quản Lý Đối Tác (doi-tac.html) -> ghi vào sheet riêng "DoiTac"
    if (data.recordType === "partner" && data.partner) {
      const p = data.partner;
      const pSheet = getOrInitPartnerSheet();
      const rawPPhone = String(p.phone || "").trim();
      const safePPhone = rawPPhone ? "'" + rawPPhone.replace(/^'+/, "") : "";
      pSheet.appendRow([
        data.submittedAt || nowVN,
        String(p.name || "").trim(),
        String(p.rep || "").trim(),
        safePPhone,
        String(p.city || "").trim(),
        String(p.status || "").trim(),
        String(p.model || "").trim(),
        String(p.goal || "").trim(),
        String(p.personality || "").trim(),
        String(p.personalityNotes || "").trim(),
        Array.isArray(p.freeSlots) ? p.freeSlots.join(", ") : String(p.freeSlots || ""),
        String(p.freeDetail || "").trim(),
        String(p.commChannel || "").trim(),
        String(p.nextMeeting || "").trim(),
        String(p.meetingTopic || "").trim(),
      ]);
      return ContentService.createTextOutput(
        JSON.stringify({ ok: true, message: "Saved partner to DoiTac sheet" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = getOrInitSheet();
    const rawPhone = String(data.phone || "").trim();
    // Thêm dấu ' phía trước để Google Sheets giữ nguyên số 0 đầu của SĐT Việt Nam
    const safePhone = rawPhone ? "'" + rawPhone.replace(/^'+/, "") : "";

    const sourceLabel =
      data.sourceForm === "heroLeadForm"
        ? "Form Hero đầu trang"
        : data.sourceForm === "bottomLeadForm"
        ? "Form ưu đãi cuối trang"
        : String(data.sourceForm || "Web Landing Page");

    const row = [
      data.submittedAt || nowVN,
      String(data.name || "").trim(),
      safePhone,
      String(data.course || "").trim(),
      String(data.note || "").trim(),
      sourceLabel,
      String(data.pageUrl || "https://intergreat.khoachaybo.com/").trim(),
      "Mới đăng ký",
    ];

    sheet.appendRow(row);

    // Gửi email thông báo ngay khi có khách đăng ký (không làm hỏng luồng nếu vượt hạn mức)
    if (NOTIFY_EMAIL && row[1] && rawPhone) {
      try {
        MailApp.sendEmail({
          to: NOTIFY_EMAIL,
          subject: "[Review InterGreat] Khách mới: " + row[1] + " - " + rawPhone,
          body:
            "Có khách hàng vừa đăng ký trên https://intergreat.khoachaybo.com/\n\n" +
            "- Thời gian: " + row[0] + "\n" +
            "- Họ và tên: " + row[1] + "\n" +
            "- SĐT / Zalo: " + rawPhone + " (https://zalo.me/" + rawPhone.replace(/\D/g, "") + ")\n" +
            "- Quan tâm: " + row[3] + "\n" +
            "- Ghi chú: " + (row[4] || "(không có)") + "\n" +
            "- Nguồn form: " + row[5] + "\n\n" +
            "Xem bảng Google Sheet: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
        });
      } catch (_) {}
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, message: "Saved to Google Sheet" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: "Review InterGreat Leads Webhook" })
  ).setMimeType(ContentService.MimeType.JSON);
}
