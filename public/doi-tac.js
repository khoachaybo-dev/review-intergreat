/**
 * ============================================================================
 * INTERGREAT PARTNER HUB — QUẢN LÝ ĐỐI TÁC, TÍNH CÁCH (DISC), GIỜ RẢNH & AI
 * ============================================================================
 */
const PARTNER_STORAGE_KEY = "intergreat_partners_hub_v1";
const GOOGLE_SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxXRxMwKPKaaekIzhunV_IP1Ijwn-6FfPGki1NVNc76AZCUNiICwoyY_SyEbTrSVkYalQ/exec";

const DISC_PROFILES = {
  D: {
    code: "D",
    label: "D — Quyết đoán · Thích số liệu & tốc độ",
    tone: "Ngắn gọn, đi thẳng vào ROI, số lượng học viên tăng thêm và tiến độ triển khai.",
    avoid: "Tránh mở đầu vòng vo, tránh thuyết trình lý thuyết dài quá 15 phút.",
    businessPlays: [
      "Mở đầu cuộc họp bằng 3 con số thực tế (VD: số lượt test AI miễn phí tạo ra bao nhiêu học viên mới/tháng).",
      "Đề xuất lộ trình Pilot 30 ngày có KPI rõ ràng và 2 phương án lựa chọn để đối tác tự quyết nhanh.",
      "Tập trung giải pháp IELTS Hybrid + AI Test đầu vào giúp mở rộng doanh thu IELTS ngay lập tức.",
    ],
    trainingStyle: "Đào tạo thực chiến 30 phút (Action-oriented): Demo 10p → Chốt quy trình bán hàng 10p → Giao KPI tuần 10p.",
  },
  I: {
    code: "I",
    label: "I — Nhiệt tình · Thích kết nối & câu chuyện",
    tone: "Cởi mở, giàu năng lượng, dùng case study học viên thật, video Shorts và sự kiện cộng đồng.",
    avoid: "Tránh quá khô khan toàn bảng biểu phức tạp; luôn để không gian cho đối tác chia sẻ ý tưởng.",
    businessPlays: [
      "Cùng lên ý tưởng sự kiện phễu: Đêm thi thử IELTS AI Test / Workshop học bổng du học / Quay YouTube Shorts review trung tâm.",
      "Khai thác câu chuyện truyền cảm hứng (Bé Thảo Chi 12 tuổi nói với AI, học viên bứt phá 4.0 → 7.5) để làm truyền thông địa phương.",
      "Khen ngợi điểm mạnh độc bản của trung tâm trước khi đề xuất lồng ghép hệ sinh thái InterGreat.",
    ],
    trainingStyle: "Buổi trao đổi tương tác 40 phút: Chia sẻ câu chuyện thành công 10p → Brainstorm chiến dịch sự kiện 15p → Thực hành kịch bản tư vấn 15p.",
  },
  S: {
    code: "S",
    label: "S — Kiên định · Đề cao uy tín & chăm sóc kỹ",
    tone: "Chân thành, điềm đạm, nhấn mạnh sự đồng hành lâu dài, uy tín tập đoàn và an toàn cho phụ huynh/học sinh.",
    avoid: "Tránh hối thúc chốt gấp trong 1 buổi; cần cho thời gian trải nghiệm thực tế và cam kết hỗ trợ từng bước.",
    businessPlays: [
      "Nhấn mạnh 18 năm kinh nghiệm, Đối tác Bạch Kim BC & IDP, đội ngũ giáo viên 8.0+ công khai và cơ chế đồng hành 2 lớp.",
      "Cho đội ngũ học thuật/tư vấn của đối tác dùng thử miễn phí IELTS AI Test & LMS study.intergreat.com để tự cảm nhận chất lượng.",
      "Xây lịch đồng hành định kỳ mỗi tuần/2 tuần với đầu mối chăm sóc cố định để đối tác yên tâm triển khai bền vững.",
    ],
    trainingStyle: "Đào tạo cầm tay chỉ việc 45 phút: Làm quen giao diện từng bước 15p → Hỏi đáp kỹ tình huống phụ huynh 20p → Chốt đầu mối hỗ trợ 10p.",
  },
  C: {
    code: "C",
    label: "C — Tỉ mỉ · Thích quy trình chuẩn & minh chứng",
    tone: "Logic, chuẩn xác, có tài liệu PDF/quy trình từng bước, dẫn chứng độ chính xác AI và điều khoản minh bạch.",
    avoid: "Tránh nói chung chung thiếu căn cứ; gửi trước tài liệu/agenda 24h trước buổi họp.",
    businessPlays: [
      "Gửi trước Hồ sơ năng lực IEG, dẫn chứng độ đồng thuận 80–95% của hội đồng giáo viên với IELTS AI Test và quy trình vận hành LMS.",
      "Trình bày rõ SOP phối hợp giữa trung tâm và InterGreat (ai test đầu vào, ai dạy, ai chăm sóc, cách báo cáo phụ huynh).",
      "Chuẩn bị sẵn bảng so sánh chi tiết tiêu chí kỹ thuật (Speaking IPA, 4 tiêu chí Writing, bảo mật dữ liệu thi).",
    ],
    trainingStyle: "Đào tạo chuyên sâu theo SOP 45 phút: Gửi slide trước 24h → Walk-through quy trình chuẩn 20p → Soi báo cáo mẫu & Q&A kỹ thuật 25p.",
  },
};

const DEFAULT_PARTNERS = [
  {
    id: "pt-ama-bmt",
    name: "Hệ thống Anh ngữ AMA Buôn Ma Thuột",
    rep: "Anh Cường & Ban Giám đốc AMA BMT",
    phone: "0909133828",
    city: "Đắk Lắk (Buôn Ma Thuột)",
    status: "Đang hợp tác",
    model: "IELTS Hybrid (Online + Offline)",
    goal: "Duy trì & tăng tốc tuyển +15 học viên IELTS mới/tháng qua phễu IELTS AI Test đầu vào",
    personality: "D",
    commChannel: "Zoom / Google Meet (Online 30–45p)",
    personalityNotes: "Quyết đoán, rất nhạy bén với hiệu quả tuyển sinh online; ưu tiên số liệu chuyển đổi thực tế thay vì phát tờ rơi truyền thống.",
    freeSlots: ["Chiều T2-T6", "Sáng T7-CN"],
    freeDetail: "Rảnh nhất chiều Thứ 3 & Thứ 5 (14:30–16:30); tránh giờ cao điểm đón học viên 17:30–19:30.",
    nextMeeting: "2027-01-05T15:00",
    meetingTopic: "Tổng kết tuyển sinh tháng 12 & lập kế hoạch AI Test đầu vào quý 1/2027",
    meetingLink: "https://meet.google.com/",
    updatedAt: "30/12/2026",
  },
  {
    id: "pt-hong-phuong",
    name: "Đội ngũ Học thuật Cô Hồng Phương",
    rep: "Cô Hồng Phương",
    phone: "0909133828",
    city: "Toàn quốc (Online)",
    status: "Đang hợp tác",
    model: "Đối tác Học thuật & Chăm sóc 2 lớp",
    goal: "Nâng tỷ lệ học viên đạt 6.5–7.5+ với mô hình đồng hành 2 lớp (Điều phối tập đoàn + Học thuật kèm sát)",
    personality: "S",
    commChannel: "Zoom / Google Meet (Online 30–45p)",
    personalityNotes: "Tận tâm, chú trọng chất lượng đầu ra thực chất và sự an tâm lâu dài của phụ huynh; thích phối hợp nhịp nhàng, rõ trách nhiệm.",
    freeSlots: ["Sáng T2-T6"],
    freeDetail: "Thuận tiện nhất sáng Thứ 2, Thứ 4, Thứ 6 (09:00–11:00); buổi tối ưu tiên lịch dạy & kèm học viên.",
    nextMeeting: "2027-01-06T09:30",
    meetingTopic: "Đồng bộ lịch kèm sát học viên MasterClass & cập nhật đề IELTS AI Test 2027",
    meetingLink: "https://meet.google.com/",
    updatedAt: "30/12/2026",
  },
  {
    id: "pt-hanoi-connection",
    name: "Trung tâm Anh ngữ Hanoi Connection",
    rep: "Đại diện cơ sở Hanoi Connection",
    phone: "0909133828",
    city: "Hà Nội",
    status: "Tiềm năng nóng",
    model: "IELTS AI Test & Khảo thí đầu vào",
    goal: "Mở rộng lộ trình chuyển tiếp từ Tiếng Anh trẻ em lên IELTS thiếu niên ứng dụng AI Test",
    personality: "I",
    commChannel: "Gặp trực tiếp tại trung tâm",
    personalityNotes: "Sáng tạo, yêu thích trải nghiệm khác biệt (mô hình lớp khoang máy bay); rất hào hứng với các hoạt động sự kiện & video review.",
    freeSlots: ["Sáng T2-T6", "Chiều T2-T6"],
    freeDetail: "Rảnh sáng Thứ 3 & Thứ 5 (09:30–11:30) hoặc đầu giờ chiều 14:00–15:30.",
    nextMeeting: "2027-01-07T10:00",
    meetingTopic: "Demo IELTS AI Test cho phụ huynh & học sinh cấp 2 + lên kế hoạch ngày hội trải nghiệm",
    meetingLink: "",
    updatedAt: "30/12/2026",
  },
  {
    id: "pt-clb-tony",
    name: "CLB Tiếng Anh English with Tony",
    rep: "Anh Tony & Ban điều hành CLB",
    phone: "0909133828",
    city: "Cần Thơ",
    status: "Đang triển khai Pilot",
    model: "Cộng đồng / CLB Tiếng Anh",
    goal: "Tổ chức buổi trải nghiệm IELTS AI Test 4 kỹ năng cho 50+ thành viên CLB & giới thiệu lộ trình MasterClass",
    personality: "I",
    commChannel: "Zalo Call nhanh (15–20p)",
    personalityNotes: "Cởi mở, gắn kết cộng đồng sinh viên & người đi làm; không thích nặng nề bán hàng, ưu tiên hoạt động thực hành giá trị thật.",
    freeSlots: ["Chiều T2-T6", "Chiều/Tối T7-CN"],
    freeDetail: "Rảnh chiều Thứ 6 (15:00–17:00) và chiều Chủ Nhật trước giờ sinh hoạt CLB (17:00–18:15).",
    nextMeeting: "2027-01-08T15:30",
    meetingTopic: "Chốt kịch bản minigame & test thử Speaking AI cho thành viên CLB tối Chủ Nhật",
    meetingLink: "",
    updatedAt: "30/12/2026",
  },
];

let partners = [];

document.addEventListener("DOMContentLoaded", () => {
  partners = loadPartners();
  bindEvents();
  renderAll();
  initPartnerThreeHero();
});

function loadPartners() {
  try {
    const raw = localStorage.getItem(PARTNER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  savePartners(DEFAULT_PARTNERS);
  return [...DEFAULT_PARTNERS];
}

function savePartners(list) {
  localStorage.setItem(PARTNER_STORAGE_KEY, JSON.stringify(list));
}

function bindEvents() {
  ["searchPartner", "filterPersonality", "filterSlot", "filterStatus"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(id === "searchPartner" ? "input" : "change", renderPartners);
  });

  document.getElementById("openAddPartnerTop")?.addEventListener("click", () => openPartnerModal(null));
  document.getElementById("openAddPartnerBtn")?.addEventListener("click", () => openPartnerModal(null));
  document.getElementById("openScheduleBoardBtn")?.addEventListener("click", openScheduleBoard);

  document.getElementById("resetFilterBtn")?.addEventListener("click", () => {
    document.getElementById("searchPartner").value = "";
    document.getElementById("filterPersonality").value = "all";
    document.getElementById("filterSlot").value = "all";
    document.getElementById("filterStatus").value = "all";
    renderPartners();
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  ["partnerFormModal", "strategyModal", "scheduleBoardModal"].forEach((id) => {
    const m = document.getElementById(id);
    m?.addEventListener("click", (e) => {
      if (e.target === m) closeModal(id);
    });
  });

  document.getElementById("partnerForm")?.addEventListener("submit", handleSavePartner);
  document.getElementById("exportCsvBtn")?.addEventListener("click", exportPartnersCsv);
  document.getElementById("exportJsonBtn")?.addEventListener("click", exportPartnersJson);
  document.getElementById("importJsonInput")?.addEventListener("change", importPartnersJson);
}

function renderAll() {
  renderKpis();
  renderPartners();
}

function renderKpis() {
  const total = partners.length;
  const active = partners.filter((p) => p.status === "Đang hợp tác" || p.status === "Đang triển khai Pilot").length;
  const hot = partners.filter((p) => p.status === "Tiềm năng nóng").length;
  const meetings = partners.filter((p) => p.nextMeeting && p.nextMeeting.trim() !== "").length;

  document.getElementById("kpiTotal").textContent = String(total);
  document.getElementById("kpiActive").textContent = String(active);
  document.getElementById("kpiMeetings").textContent = String(meetings);
  document.getElementById("kpiHot").textContent = String(hot);
}

function getFilteredPartners() {
  const q = (document.getElementById("searchPartner")?.value || "").trim().toLowerCase();
  const disc = document.getElementById("filterPersonality")?.value || "all";
  const slot = document.getElementById("filterSlot")?.value || "all";
  const status = document.getElementById("filterStatus")?.value || "all";

  return partners.filter((p) => {
    if (disc !== "all" && p.personality !== disc) return false;
    if (status !== "all" && p.status !== status) return false;
    if (slot !== "all" && !(p.freeSlots || []).includes(slot)) return false;
    if (q) {
      const hay = [p.name, p.rep, p.city, p.goal, p.personalityNotes, p.freeDetail, p.model].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function statusClass(status) {
  if (status === "Đang hợp tác") return "status-pill--active";
  if (status === "Đang triển khai Pilot") return "status-pill--pilot";
  if (status === "Tiềm năng nóng") return "status-pill--hot";
  return "status-pill--care";
}

function formatMeetingTime(val) {
  if (!val) return "";
  try {
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return val;
    return d.toLocaleString("vi-VN", {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (_) {
    return val;
  }
}

function renderPartners() {
  const grid = document.getElementById("partnersGrid");
  const empty = document.getElementById("emptyState");
  const list = getFilteredPartners();

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = list
    .map((p) => {
      const disc = DISC_PROFILES[p.personality] || DISC_PROFILES.D;
      const phoneClean = (p.phone || "").replace(/\D+/g, "");
      const slotsHtml = (p.freeSlots || [])
        .map((s) => `<span class="slot-chip">${escapeHtml(s)}</span>`)
        .join("");

      const meetingHtml = p.nextMeeting
        ? `<div class="meeting-banner">
             <strong>📅 Lịch họp / Đào tạo:</strong> ${escapeHtml(formatMeetingTime(p.nextMeeting))}
             ${p.meetingTopic ? ` — ${escapeHtml(p.meetingTopic)}` : ""}
             ${p.meetingLink ? ` · <a href="${escapeHtml(p.meetingLink)}" target="_blank" rel="noopener" style="color:#122b54;font-weight:800;text-decoration:underline;">Vào phòng họp ↗</a>` : ""}
           </div>`
        : "";

      return `
        <article class="partner-card" data-id="${escapeHtml(p.id)}">
          <div class="partner-card__head">
            <div>
              <h3 class="partner-card__title">${escapeHtml(p.name)}</h3>
              <div class="partner-card__meta">
                ${escapeHtml(p.rep)}${p.city ? ` • ${escapeHtml(p.city)}` : ""}${p.phone ? ` • ${escapeHtml(p.phone)}` : ""}
              </div>
            </div>
            <span class="status-pill ${statusClass(p.status)}">${escapeHtml(p.status)}</span>
          </div>

          <div class="partner-tags">
            <span class="disc-badge disc-badge--${escapeHtml(disc.code)}">${escapeHtml(disc.label)}</span>
            <span class="model-badge">${escapeHtml(p.model || "IELTS Hybrid")}</span>
          </div>

          <div class="partner-info-block">
            <div><strong>🎯 Mục tiêu trọng tâm:</strong> ${escapeHtml(p.goal)}</div>
            <div><strong>🧠 Ghi chú tính cách:</strong> ${escapeHtml(p.personalityNotes || "Chưa có ghi chú thêm")}</div>
            <div>
              <strong>⏰ Thời gian rảnh:</strong> ${escapeHtml(p.freeDetail || "Linh hoạt theo hẹn")}
              ${slotsHtml ? `<div class="slot-chips">${slotsHtml}</div>` : ""}
            </div>
            <div><strong>💬 Kênh ưu tiên:</strong> ${escapeHtml(p.commChannel || "Zoom / Google Meet")}</div>
          </div>

          ${meetingHtml}

          <div class="partner-card__actions">
            <button type="button" class="btn btn--primary btn--sm js-strategy-btn" data-id="${escapeHtml(p.id)}">
              ✨ Chiến lược AI &amp; Kịch bản họp
            </button>
            ${phoneClean ? `<a href="https://zalo.me/${phoneClean}" target="_blank" rel="noopener" class="btn btn--teal btn--sm">Nhắn Zalo</a>` : ""}
            <button type="button" class="btn btn--outline btn--sm js-edit-btn" data-id="${escapeHtml(p.id)}">Sửa</button>
            <button type="button" class="btn btn--ghost btn--sm js-sync-sheet-btn" data-id="${escapeHtml(p.id)}" title="Đẩy hồ sơ này lên Google Sheet">☁️ Lưu Sheet</button>
            <button type="button" class="btn btn--ghost btn--sm js-delete-btn" data-id="${escapeHtml(p.id)}" style="color:#b92c25;">Xóa</button>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".js-strategy-btn").forEach((b) =>
    b.addEventListener("click", () => openStrategyModal(b.dataset.id))
  );
  grid.querySelectorAll(".js-edit-btn").forEach((b) =>
    b.addEventListener("click", () => openPartnerModal(b.dataset.id))
  );
  grid.querySelectorAll(".js-delete-btn").forEach((b) =>
    b.addEventListener("click", () => deletePartner(b.dataset.id))
  );
  grid.querySelectorAll(".js-sync-sheet-btn").forEach((b) =>
    b.addEventListener("click", () => syncPartnerToSheet(b.dataset.id, b))
  );
}

/* ============================================================================
   MODAL ADD / EDIT PARTNER
   ============================================================================ */
function openPartnerModal(id) {
  const form = document.getElementById("partnerForm");
  form.reset();
  document.querySelectorAll('#slotPicker input[type="checkbox"]').forEach((c) => (c.checked = false));

  const titleEl = document.getElementById("partnerModalTitle");
  if (id) {
    const p = partners.find((item) => item.id === id);
    if (!p) return;
    titleEl.textContent = `Cập nhật hồ sơ: ${p.name}`;
    document.getElementById("p-id").value = p.id;
    document.getElementById("p-name").value = p.name || "";
    document.getElementById("p-rep").value = p.rep || "";
    document.getElementById("p-phone").value = p.phone || "";
    document.getElementById("p-city").value = p.city || "";
    document.getElementById("p-status").value = p.status || "Đang hợp tác";
    document.getElementById("p-model").value = p.model || "IELTS Hybrid (Online + Offline)";
    document.getElementById("p-goal").value = p.goal || "";
    document.getElementById("p-personality").value = p.personality || "D";
    document.getElementById("p-comm").value = p.commChannel || "Zoom / Google Meet (Online 30–45p)";
    document.getElementById("p-personality-notes").value = p.personalityNotes || "";
    document.getElementById("p-free-detail").value = p.freeDetail || "";
    document.getElementById("p-next-meeting").value = p.nextMeeting || "";
    document.getElementById("p-meeting-topic").value = p.meetingTopic || "";
    document.getElementById("p-meeting-link").value = p.meetingLink || "";
    (p.freeSlots || []).forEach((s) => {
      const cb = document.querySelector(`#slotPicker input[value="${CSS.escape(s)}"]`);
      if (cb) cb.checked = true;
    });
  } else {
    titleEl.textContent = "Thêm đối tác InterGreat mới";
    document.getElementById("p-id").value = "";
  }
  openModal("partnerFormModal");
}

function handleSavePartner(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const existingId = String(fd.get("id") || "").trim();
  const freeSlots = fd.getAll("freeSlots").map(String);

  const record = {
    id: existingId || `pt-${Date.now()}`,
    name: String(fd.get("name") || "").trim(),
    rep: String(fd.get("rep") || "").trim(),
    phone: String(fd.get("phone") || "").trim(),
    city: String(fd.get("city") || "").trim(),
    status: String(fd.get("status") || "Đang hợp tác"),
    model: String(fd.get("model") || "IELTS Hybrid (Online + Offline)"),
    goal: String(fd.get("goal") || "").trim(),
    personality: String(fd.get("personality") || "D"),
    commChannel: String(fd.get("commChannel") || "Zoom / Google Meet (Online 30–45p)"),
    personalityNotes: String(fd.get("personalityNotes") || "").trim(),
    freeSlots,
    freeDetail: String(fd.get("freeDetail") || "").trim(),
    nextMeeting: String(fd.get("nextMeeting") || "").trim(),
    meetingTopic: String(fd.get("meetingTopic") || "").trim(),
    meetingLink: String(fd.get("meetingLink") || "").trim(),
    updatedAt: new Date().toLocaleDateString("vi-VN"),
  };

  if (!record.name || !record.rep || !record.goal) {
    showToast("Vui lòng điền Tên đối tác, Người đại diện và Mục tiêu nhé!");
    return;
  }

  if (existingId) {
    partners = partners.map((p) => (p.id === existingId ? record : p));
    showToast(`Đã cập nhật hồ sơ đối tác "${record.name}"`);
  } else {
    partners.unshift(record);
    showToast(`Đã thêm đối tác mới "${record.name}"`);
  }

  savePartners(partners);
  renderAll();
  closeModal("partnerFormModal");
}

function deletePartner(id) {
  const p = partners.find((item) => item.id === id);
  if (!p) return;
  if (!confirm(`Bạn chắc chắn muốn xóa hồ sơ đối tác "${p.name}"?`)) return;
  partners = partners.filter((item) => item.id !== id);
  savePartners(partners);
  renderAll();
  showToast(`Đã xóa "${p.name}"`);
}

/* ============================================================================
   AI STRATEGY GENERATOR + MEETING AGENDA + ZALO INVITE + GOOGLE CALENDAR
   ============================================================================ */
function buildGoogleCalendarUrl(p) {
  const title = `[InterGreat × ${p.name}] ${p.meetingTopic || "Họp chiến lược & đào tạo"}`;
  const details =
    `Đối tác: ${p.name} (${p.rep})\n` +
    `Tính cách: ${(DISC_PROFILES[p.personality] || DISC_PROFILES.D).label}\n` +
    `Mục tiêu bám sát: ${p.goal}\n` +
    `Khung giờ rảnh: ${(p.freeSlots || []).join(", ")} — ${p.freeDetail || ""}\n` +
    (p.meetingLink ? `Link phòng họp: ${p.meetingLink}\n` : "");

  let datesParam = "";
  if (p.nextMeeting) {
    const start = new Date(p.nextMeeting);
    if (!Number.isNaN(start.getTime())) {
      const end = new Date(start.getTime() + 45 * 60000);
      const fmt = (d) =>
        d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
      datesParam = `&dates=${fmt(start)}/${fmt(end)}`;
    }
  }
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(details)}${datesParam}`;
}

function openStrategyModal(id) {
  const p = partners.find((item) => item.id === id);
  if (!p) return;
  const disc = DISC_PROFILES[p.personality] || DISC_PROFILES.D;
  const timeText = p.nextMeeting ? formatMeetingTime(p.nextMeeting) : (p.freeDetail || (p.freeSlots || []).join(", ") || "khung giờ rảnh tuần này");
  const topicText = p.meetingTopic || `Triển khai ${p.model} đạt mục tiêu "${p.goal}"`;

  const zaloInvite =
    `Chào ${p.rep}, mình là Khoa bên InterGreat đây ạ!\n` +
    `Mình biết anh/chị thường rảnh vào ${p.freeDetail || (p.freeSlots || []).join(", ") || "khung giờ đã trao đổi"}, nên mình xin phép hẹn 1 buổi ${p.commChannel} ngắn (30–40 phút) vào ${timeText} để trao đổi trực tiếp chủ đề:\n` +
    `🎯 ${topicText}\n` +
    `📌 Bám sát mục tiêu: ${p.goal}\n` +
    (p.meetingLink ? `🔗 Link họp online: ${p.meetingLink}\n` : "") +
    `Anh/chị xác nhận giúp Khoa xem khung giờ này thuận tiện chưa nhé!`;

  const aiPrompt =
    `Hãy đóng vai Chuyên gia Chiến lược Kinh doanh B2B & Đào tạo của Tập đoàn InterGreat Education Group.\n` +
    `Hồ sơ đối tác:\n` +
    `- Tên đối tác: ${p.name} (${p.city || "Việt Nam"}) — Đại diện: ${p.rep}\n` +
    `- Mô hình hợp tác: ${p.model} | Trạng thái: ${p.status}\n` +
    `- Mục tiêu trọng tâm: ${p.goal}\n` +
    `- Nhóm tính cách DISC: ${disc.label}\n` +
    `- Ghi chú tính cách: ${p.personalityNotes || "(chưa bổ sung)"}\n` +
    `- Thời gian rảnh: ${(p.freeSlots || []).join(", ")} (${p.freeDetail || "linh hoạt"})\n` +
    `- Kênh làm việc ưu tiên: ${p.commChannel}\n\n` +
    `Hãy lập giúp tôi:\n` +
    `1) Kế hoạch kinh doanh 30 ngày bám sát mục tiêu trên phù hợp đúng nhóm tính cách ${disc.code}.\n` +
    `2) Kịch bản cuộc họp/đào tạo 35 phút (chia từng phút) và 3 câu hỏi mở chốt hành động ngay sau buổi họp.`;

  const calUrl = buildGoogleCalendarUrl(p);
  const body = document.getElementById("strategyModalBody");

  body.innerHTML = `
    <span class="disc-badge disc-badge--${disc.code}" style="margin-bottom:10px;">${escapeHtml(disc.label)}</span>
    <h2 class="modal-heading">Chiến lược AI &amp; Kịch bản họp — ${escapeHtml(p.name)}</h2>
    <p class="modal-sub">Tối ưu riêng cho <strong>${escapeHtml(p.rep)}</strong> • Mục tiêu: <strong>${escapeHtml(p.goal)}</strong></p>

    <div class="strategy-block">
      <h4>1. Chiến lược kinh doanh &amp; giao tiếp chuẩn tính cách (${disc.code})</h4>
      <ul>
        <li><strong>Phong cách trao đổi nên dùng:</strong> ${escapeHtml(disc.tone)}</li>
        <li><strong>Điểm cần tránh:</strong> ${escapeHtml(disc.avoid)}</li>
        ${disc.businessPlays.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        ${p.personalityNotes ? `<li><strong>Lưu ý riêng từ Khoa:</strong> ${escapeHtml(p.personalityNotes)}</li>` : ""}
      </ul>
    </div>

    <div class="strategy-block">
      <h4>2. Cấu trúc buổi họp Online / Đào tạo bám sát mục tiêu</h4>
      <ul>
        <li><strong>Khung giờ tối ưu:</strong> ${escapeHtml(timeText)} (${escapeHtml(p.commChannel)})</li>
        <li><strong>Phong cách đào tạo phù hợp:</strong> ${escapeHtml(disc.trainingStyle)}</li>
        <li><strong>Agenda 4 bước bám mục tiêu "${escapeHtml(p.goal)}":</strong>
          (1) Mở đầu đúng gu ${disc.code} (5p) → (2) Rà soát điểm nghẽn tuyển sinh/học thuật hiện tại (10p) → (3) Demo &amp; thực hành công cụ ${escapeHtml(p.model)} (15p) → (4) Chốt KPI tuần tới &amp; lịch follow-up (10p).
        </li>
      </ul>
    </div>

    <div class="strategy-block">
      <h4>3. Tin nhắn mời họp gửi nhanh qua Zalo (có thể sửa trước khi copy)</h4>
      <textarea class="zalo-invite-box" id="zaloInviteText">${escapeHtml(zaloInvite)}</textarea>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
        <button type="button" class="btn btn--primary btn--sm" id="copyZaloInviteBtn">📋 Copy lời mời Zalo</button>
        <a href="${calUrl}" target="_blank" rel="noopener" class="btn btn--teal btn--sm">📅 Tạo lịch Google Calendar ↗</a>
        <button type="button" class="btn btn--outline btn--sm" id="copyAiPromptBtn">🤖 Copy Prompt giao AI lập kế hoạch sâu</button>
      </div>
    </div>
  `;

  document.getElementById("copyZaloInviteBtn")?.addEventListener("click", () => {
    const text = document.getElementById("zaloInviteText").value;
    copyText(text, "Đã copy tin nhắn mời họp Zalo!");
  });

  document.getElementById("copyAiPromptBtn")?.addEventListener("click", () => {
    copyText(aiPrompt, "Đã copy Prompt đầy đủ tính cách & lịch rảnh để dán vào AI!");
  });

  openModal("strategyModal");
}

/* ============================================================================
   SCHEDULE BOARD (GOM NHÓM ĐỐI TÁC THEO KHUNG GIỜ RẢNH CHUNG)
   ============================================================================ */
function openScheduleBoard() {
  const slots = ["Sáng T2-T6", "Chiều T2-T6", "Tối T2-T6", "Sáng T7-CN", "Chiều/Tối T7-CN"];
  const body = document.getElementById("scheduleBoardBody");

  body.innerHTML = `<div class="board-grid">${slots
    .map((slot) => {
      const matched = partners.filter((p) => (p.freeSlots || []).includes(slot));
      const chips = matched.length
        ? matched
            .map(
              (p) =>
                `<span class="slot-chip" style="padding:5px 11px;">${escapeHtml(p.name)} (${escapeHtml(p.personality)} · ${escapeHtml(p.rep)})</span>`
            )
            .join("")
        : `<span style="font-size:0.83rem;color:#7586a0;">Chưa có đối tác nào đăng ký rảnh khung này.</span>`;

      return `
        <div class="board-row">
          <div class="board-row__head">
            <span class="board-row__title">⏰ ${escapeHtml(slot)}</span>
            <span class="board-row__count">${matched.length} đối tác rảnh</span>
          </div>
          <div class="slot-chips">${chips}</div>
        </div>
      `;
    })
    .join("")}</div>`;

  openModal("scheduleBoardModal");
}

/* ============================================================================
   SYNC TO GOOGLE SHEET / EXPORT CSV / BACKUP JSON
   ============================================================================ */
async function syncPartnerToSheet(id, btn) {
  const p = partners.find((item) => item.id === id);
  if (!p) return;
  const orig = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Đang lưu...";

  try {
    const payload = {
      recordType: "partner",
      name: `[ĐỐI TÁC] ${p.name} (${p.rep})`,
      phone: p.phone || "0909133828",
      course: `${p.model} | Tính cách: ${p.personality} | Trạng thái: ${p.status}`,
      note: `Mục tiêu: ${p.goal} | Rảnh: ${(p.freeSlots || []).join(", ")} (${p.freeDetail || ""}) | Tính cách: ${p.personalityNotes || ""} | Lịch họp: ${p.nextMeeting || "Chưa đặt"}`,
      sourceForm: "PartnerHub",
      pageUrl: window.location.href,
      submittedAt: new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      partner: p,
    };

    await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    showToast(`Đã gửi hồ sơ "${p.name}" lên Google Sheet!`);
  } catch (_) {
    showToast("Lỗi kết nối Google Sheet — dữ liệu vẫn đã lưu an toàn trên máy!");
  } finally {
    btn.disabled = false;
    btn.textContent = orig;
  }
}

function exportPartnersCsv() {
  const headers = [
    "Tên đối tác",
    "Người đại diện",
    "SĐT/Zalo",
    "Khu vực",
    "Trạng thái",
    "Mô hình",
    "Mục tiêu",
    "Tính cách (DISC)",
    "Ghi chú tính cách",
    "Khung giờ rảnh",
    "Chi tiết giờ rảnh",
    "Kênh ưu tiên",
    "Lịch họp kế tiếp",
    "Chủ đề họp",
  ];
  const rows = partners.map((p) => [
    p.name,
    p.rep,
    `'${p.phone || ""}`,
    p.city,
    p.status,
    p.model,
    p.goal,
    p.personality,
    p.personalityNotes,
    (p.freeSlots || []).join("; "),
    p.freeDetail,
    p.commChannel,
    p.nextMeeting,
    p.meetingTopic,
  ]);
  const csv =
    "\uFEFF" +
    [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v || "").replaceAll('"', '""')}"`).join(","))
      .join("\n");
  downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), "InterGreat_DoiTac_ChienLuoc.csv");
  showToast("Đã tải file CSV (mở trực tiếp bằng Excel / Google Sheets)!");
}

function exportPartnersJson() {
  downloadBlob(
    new Blob([JSON.stringify(partners, null, 2)], { type: "application/json" }),
    "intergreat-partners-backup.json"
  );
  showToast("Đã sao lưu toàn bộ danh sách đối tác ra file JSON!");
}

function importPartnersJson(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || "[]"));
      if (!Array.isArray(data)) throw new Error("Invalid format");
      partners = data;
      savePartners(partners);
      renderAll();
      showToast(`Đã nhập thành công ${partners.length} hồ sơ đối tác!`);
    } catch (_) {
      showToast("File JSON không hợp lệ, vui lòng kiểm tra lại!");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
}

/* ============================================================================
   UTILITIES & THREE.JS SUBTLE BACKGROUND
   ============================================================================ */
function openModal(id) {
  document.getElementById(id)?.classList.add("is-open");
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove("is-open");
}

function copyText(text, successMsg) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg));
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(successMsg);
  }
}

function downloadBlob(blob, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toastMsg");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-shown"), 3200);
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function initPartnerThreeHero() {
  const canvas = document.getElementById("partnerThreeCanvas");
  if (!canvas || !window.THREE) return;
  try {
    const THREE = window.THREE;
    const host = canvas.parentElement;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 22;

    const count = window.innerWidth <= 768 ? 70 : 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 48;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.28, transparent: true, opacity: 0.72 })
    );
    scene.add(pts);

    const resize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || 260;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    const loop = () => {
      requestAnimationFrame(loop);
      pts.rotation.y = clock.getElapsedTime() * 0.035;
      renderer.render(scene, camera);
    };
    loop();
  } catch (_) {}
}
