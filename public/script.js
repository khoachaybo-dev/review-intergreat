/**
 * ============================================================================
 * CẤU HÌNH NHANH — REVIEW INTERGREAT (SỬA THÔNG TIN & LINK YOUTUBE SHORTS TẠI ĐÂY)
 * ============================================================================
 */
const SITE_CONFIG = {
  brandName: "REVIEW INTERGREAT",
  hotlineDisplay: "0909.133.828",
  hotlineRaw: "0909133828",
  zaloPhone: "0909133828",

  // Video Shorts chính ở khung điện thoại 9:16 (thay ID YouTube Shorts tại đây)
  demoVideoEmbedUrl: "https://www.youtube.com/embed/vsRrq9AhobU?autoplay=1&rel=0",
  demoVideoWatchUrl: "https://www.youtube.com/shorts/vsRrq9AhobU",

  // Kho 4 YouTube Shorts review học viên & đối tác (Khoa chỉ cần dán youtubeId thật sau khi upload lên YouTube)
  shortsGallery: {
    thaochi: {
      title: "Bé Thảo Chi (2014 · 12 tuổi) luyện Speaking Part 3 cùng Giám khảo AI",
      youtubeId: "vsRrq9AhobU",
      watchUrl: "https://www.youtube.com/shorts/vsRrq9AhobU",
      summary: "Phản xạ tiếng Anh tự nhiên khi đối thoại trực tiếp cùng hệ thống IELTS AI Test của InterGreat.",
    },
    amabmt: {
      title: "AMA Buôn Ma Thuột: Tuyển 10+ học viên mới/tháng nhờ InterGreat IELTS Hybrid",
      youtubeId: "vsRrq9AhobU",
      watchUrl: "https://www.youtube.com/@ieltsonlinetests/shorts",
      summary: "Ứng dụng AI check trình độ đầu vào miễn phí kết hợp mô hình IELTS Hybrid tăng chuyển đổi tuyển sinh.",
    },
    hanoiconnection: {
      title: "Hanoi Connection: Lớp học mô hình khoang máy bay cho trẻ em tại Hà Nội",
      youtubeId: "vsRrq9AhobU",
      watchUrl: "https://www.youtube.com/@ieltsonlinetests/shorts",
      summary: "Không gian Boarding Gate độc đáo giúp các bé hứng thú nhập vai hành khách và nói tiếng Anh tự nhiên.",
    },
    clbta: {
      title: "CLB Tiếng Anh English with Tony (Cần Thơ): 50+ thành viên tối Chủ Nhật",
      youtubeId: "vsRrq9AhobU",
      watchUrl: "https://www.youtube.com/@ieltsonlinetests/shorts",
      summary: "Không gian thực hành giao tiếp không áp lực điểm số, kết nối học sinh, sinh viên và người đi làm.",
    },
  },

  // Dán URL Google Apps Script Web App để tự động lưu lead về Google Sheets
  // Để trống "" sẽ lưu tạm LocalStorage + hiện thông báo thành công
  googleSheetWebhookUrl: "",

  // Thời gian đếm ngược ưu đãi (giờ)
  countdownHours: 6,
};

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initCurriculumTabs();
  initPricingSelectButtons();
  initFaqAccordion();
  initCountdownTimer();
  initVideoPlayers();
  initLeadForms();
});

/* 1. Đồng bộ Hotline, Zalo & Link YouTube Shorts từ SITE_CONFIG */
function applySiteConfig() {
  document.querySelectorAll("[data-hotline-text]").forEach((el) => {
    el.textContent = SITE_CONFIG.hotlineDisplay;
  });
  document.querySelectorAll("[data-hotline-link]").forEach((el) => {
    el.setAttribute("href", `tel:${SITE_CONFIG.hotlineRaw}`);
  });
  document.querySelectorAll("[data-zalo-link]").forEach((el) => {
    el.setAttribute("href", `https://zalo.me/${SITE_CONFIG.zaloPhone}`);
  });
  document.querySelectorAll("[data-main-short-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.demoVideoWatchUrl);
  });
  document.querySelectorAll("[data-short-link]").forEach((el) => {
    const item = SITE_CONFIG.shortsGallery[el.dataset.shortLink];
    if (item && item.watchUrl) el.setAttribute("href", item.watchUrl);
  });
}

/* 2. Chuyển tab review 4 nhóm sản phẩm InterGreat */
function initCurriculumTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".curriculum-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      buttons.forEach((b) => b.classList.remove("is-active"));
      panels.forEach((p) => p.classList.remove("is-active"));

      btn.classList.add("is-active");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("is-active");
    });
  });
}

/* 3. Bấm chọn chương trình từ Bảng giá / Tab -> Tự điền sẵn vào Form & cuộn mượt */
function initPricingSelectButtons() {
  const courseSelects = document.querySelectorAll('select[name="course"]');

  document.querySelectorAll("[data-select-course]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const courseValue = btn.dataset.selectCourse;
      courseSelects.forEach((select) => {
        for (const opt of select.options) {
          if (opt.value === courseValue) {
            select.value = courseValue;
            break;
          }
        }
      });

      const targetFormSection = document.getElementById("dang-ky");
      if (targetFormSection) {
        e.preventDefault();
        targetFormSection.scrollIntoView({ behavior: "smooth", block: "start" });
        const nameInput = targetFormSection.querySelector('input[name="name"]');
        setTimeout(() => nameInput && nameInput.focus(), 550);
      }
    });
  });
}

/* 4. FAQ Accordion mượt, không bao giờ đè lên nút bên dưới */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* 5. Đồng hồ đếm ngược ưu đãi */
function initCountdownTimer() {
  const STORAGE_KEY = "review_intergreat_promo_deadline_v1";
  let deadline = Number(localStorage.getItem(STORAGE_KEY));
  const now = Date.now();

  if (!deadline || deadline < now) {
    deadline = now + SITE_CONFIG.countdownHours * 3600 * 1000 + 24 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, String(deadline));
  }

  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-minutes");
  const sEl = document.getElementById("cd-seconds");
  if (!hEl || !mEl || !sEl) return;

  const tick = () => {
    const diff = Math.max(0, deadline - Date.now());
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    hEl.textContent = String(hours).padStart(2, "0");
    mEl.textContent = String(mins).padStart(2, "0");
    sEl.textContent = String(secs).padStart(2, "0");
  };

  tick();
  setInterval(tick, 1000);
}

/* 6. Phát trực tiếp YouTube Shorts 9:16 trong khung chính + Modal cho 4 thẻ Shorts */
function initVideoPlayers() {
  const frame = document.getElementById("shortsDemoFrame");
  if (frame) {
    const playInline = () => {
      if (frame.classList.contains("is-playing")) return;
      frame.classList.add("is-playing");
      frame.innerHTML = `<iframe src="${SITE_CONFIG.demoVideoEmbedUrl}" title="Video Review IELTS AI Test — InterGreat Education Group" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    };

    frame.addEventListener("click", playInline);
    frame.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        playInline();
      }
    });
  }

  const modal = document.getElementById("videoModal");
  const modalContent = document.getElementById("videoModalContent");
  const closeBtn = modal?.querySelector(".modal__close");

  const closeModal = () => {
    if (!modal || !modalContent) return;
    modal.classList.remove("is-open");
    modalContent.innerHTML = "";
  };

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.querySelectorAll(".js-open-short").forEach((card) => {
    const openShort = () => {
      const key = card.dataset.shortKey;
      const item = SITE_CONFIG.shortsGallery[key];
      if (!item || !modal || !modalContent) return;

      const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(item.youtubeId)}?autoplay=1&rel=0`;
      modalContent.innerHTML = `
        <div class="shorts-modal-frame">
          <iframe src="${embedUrl}" title="${escapeHtml(item.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
        </div>
        <div style="margin-top:12px;text-align:center;">
          <div style="font-weight:800;font-size:0.92rem;color:#122b54;margin-bottom:4px;">${escapeHtml(item.title)}</div>
          <p style="font-size:0.82rem;color:#4d605d;margin-bottom:10px;">${escapeHtml(item.summary)}</p>
          <a href="${escapeHtml(item.watchUrl)}" target="_blank" rel="noopener" class="shorts-yt-link">Mở trên YouTube ↗</a>
        </div>
      `;
      modal.classList.add("is-open");
    };

    card.addEventListener("click", openShort);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openShort();
      }
    });
  });
}

/* 7. Xử lý gửi 2 Form đăng ký (Validate SĐT VN + Gửi Google Sheets nếu đã cấu hình) */
function initLeadForms() {
  const forms = document.querySelectorAll(".js-lead-form");
  const successModal = document.getElementById("successModal");
  const summaryEl = document.getElementById("successSummary");
  const closeBtn = successModal?.querySelector(".modal__close");
  const doneBtn = document.getElementById("closeSuccessBtn");

  const closeSuccess = () => successModal?.classList.remove("is-open");
  closeBtn?.addEventListener("click", closeSuccess);
  doneBtn?.addEventListener("click", closeSuccess);
  successModal?.addEventListener("click", (e) => {
    if (e.target === successModal) closeSuccess();
  });

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        phone: String(formData.get("phone") || "").replace(/\s+/g, ""),
        course: String(formData.get("course") || ""),
        note: String(formData.get("note") || "").trim(),
        sourceForm: form.id,
        submittedAt: new Date().toLocaleString("vi-VN"),
      };

      if (!/^(0|\+84)\d{8,10}$/.test(payload.phone)) {
        alert("Vui lòng nhập đúng số điện thoại (ví dụ: 0909133828) để Khoa gửi hướng dẫn IELTS AI Test qua Zalo nhé!");
        form.querySelector('input[name="phone"]')?.focus();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi đăng ký...";

      try {
        if (SITE_CONFIG.googleSheetWebhookUrl) {
          await fetch(SITE_CONFIG.googleSheetWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } else {
          const saved = JSON.parse(localStorage.getItem("review_intergreat_demo_leads") || "[]");
          saved.push(payload);
          localStorage.setItem("review_intergreat_demo_leads", JSON.stringify(saved));
        }

        if (summaryEl) {
          summaryEl.innerHTML = `
            Cảm ơn <strong>${escapeHtml(payload.name)}</strong>!<br/>
            Khoa sẽ nhắn Zalo số <strong>${escapeHtml(payload.phone)}</strong> trong ít phút để gửi hướng dẫn trải nghiệm &amp; tư vấn <strong>${escapeHtml(payload.course)}</strong>.
          `;
        }
        form.reset();
        successModal?.classList.add("is-open");
      } catch (err) {
        alert("Có lỗi kết nối, bạn vui lòng bấm nút Nhắn Zalo hoặc Gọi Hotline 0909.133.828 nhé!");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  });
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
