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

  // URL Google Apps Script Web App tự động lưu dữ liệu từ cả 2 form về Google Sheets
  googleSheetWebhookUrl:
    "https://script.google.com/macros/s/AKfycbxXRxMwKPKaaekIzhunV_IP1Ijwn-6FfPGki1NVNc76AZCUNiICwoyY_SyEbTrSVkYalQ/exec",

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
  initThreeParticleScenes();
  initMobileSwipeSliders();
  initGentleScrollReveal();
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
        pageUrl: window.location.href,
        submittedAt: new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      };

      if (!payload.name) {
        alert("Vui lòng nhập họ và tên của bạn nhé!");
        form.querySelector('input[name="name"]')?.focus();
        return;
      }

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
          // Dùng text/plain;charset=utf-8 để tránh CORS preflight khi gửi lên Google Apps Script Web App
          await fetch(SITE_CONFIG.googleSheetWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          });
        }
        // Luôn lưu thêm bản sao dự phòng tại LocalStorage trình duyệt
        const saved = JSON.parse(localStorage.getItem("review_intergreat_demo_leads") || "[]");
        saved.push(payload);
        localStorage.setItem("review_intergreat_demo_leads", JSON.stringify(saved));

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

/* ============================================================================
   8. THREE.JS 3D PARTICLE SYSTEM (Chiều sâu 3D nhẹ nhàng + Parallax + Auto-Pause)
   ============================================================================ */
function initThreeParticleScenes() {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const speedScale = prefersReduced ? 0.25 : 1.0;

  const canvases = [
    { id: "heroThreeCanvas", density: 1.0, showWireframe: true, speedScale },
    { id: "offerThreeCanvas", density: 0.72, showWireframe: false, speedScale },
  ];

  canvases.forEach((cfg) => {
    const canvas = document.getElementById(cfg.id);
    if (!canvas) return;
    if (window.THREE) {
      try {
        mountThreeParticles(canvas, cfg);
        return;
      } catch (e) {
        // Fallback smoothly to lightweight 2D depth canvas if WebGL context is unavailable
      }
    }
    mountFallback2DParticles(canvas, cfg);
  });
}

function mountThreeParticles(canvas, cfg) {
  const THREE = window.THREE;
  const host = canvas.parentElement;
  const isMobile = window.innerWidth <= 768;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 160);
  camera.position.set(0, 0, 28);

  // Soft luminous radial sprite texture for glowing 3D depth particles
  const spriteCanvas = document.createElement("canvas");
  spriteCanvas.width = 64;
  spriteCanvas.height = 64;
  const sctx = spriteCanvas.getContext("2d");
  const grad = sctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.28, "rgba(220,240,255,0.88)");
  grad.addColorStop(0.65, "rgba(120,185,255,0.28)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 64, 64);
  const particleTex = new THREE.CanvasTexture(spriteCanvas);

  // 1. Multi-layer 3D Volumetric Particle Galaxy
  const count = Math.round((isMobile ? 120 : 260) * cfg.density);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color("#7dd3fc"), // Luminous cyan-sky
    new THREE.Color("#ffd166"), // Warm amber gold
    new THREE.Color("#ffffff"), // Crisp star white
    new THREE.Color("#60a5fa"), // Royal edtech blue
  ];

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 62;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 34;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 32 - 3;
    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: isMobile ? 0.68 : 0.82,
    map: particleTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const group = new THREE.Group();
  group.add(new THREE.Points(geo, mat));

  // 2. Glowing 3D Constellation Lines connecting nearby nodes
  const linePositions = [];
  const maxDist = isMobile ? 7.2 : 8.4;
  const lineLimit = Math.min(count, isMobile ? 55 : 95);
  for (let i = 0; i < lineLimit; i++) {
    for (let j = i + 1; j < lineLimit; j++) {
      const dx = positions[i * 3] - positions[j * 3];
      const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
      const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (d < maxDist) {
        linePositions.push(
          positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
          positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
        );
      }
    }
  }
  if (linePositions.length > 0) {
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    group.add(new THREE.LineSegments(lineGeo, lineMat));
  }
  scene.add(group);

  // 3. 3D Global Knowledge Sphere + Dual Glowing Orbital Rings (Hero Centerpiece!)
  let globeGroup = null;
  let ringA = null;
  let ringB = null;
  let satNodes = null;
  if (cfg.showWireframe) {
    globeGroup = new THREE.Group();
    globeGroup.position.set(isMobile ? 2 : 3.5, isMobile ? 4.5 : 0.8, -6);

    const sphereGeo = new THREE.IcosahedronGeometry(isMobile ? 6.2 : 8.2, 2);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.19,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Glowing vertices on the 3D sphere (representing 120+ global IELTS hubs)
    const spherePointsMat = new THREE.PointsMaterial({
      size: isMobile ? 0.42 : 0.5,
      map: particleTex,
      color: 0xffd166,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    globeGroup.add(new THREE.Points(sphereGeo, spherePointsMat));

    // Inner core soft glow sphere
    const innerGeo = new THREE.IcosahedronGeometry(isMobile ? 4.0 : 5.4, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffb703,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    globeGroup.add(new THREE.Mesh(innerGeo, innerMat));

    // Orbital Ring A (Warm Gold)
    const torusGeoA = new THREE.TorusGeometry(isMobile ? 8.6 : 11.4, 0.045, 12, 96);
    const torusMatA = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.34,
    });
    ringA = new THREE.Mesh(torusGeoA, torusMatA);
    ringA.rotation.x = Math.PI * 0.36;
    ringA.rotation.y = Math.PI * 0.14;
    globeGroup.add(ringA);

    // Orbital Ring B (Electric Cyan)
    const torusGeoB = new THREE.TorusGeometry(isMobile ? 10.2 : 13.4, 0.035, 12, 96);
    const torusMatB = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
    });
    ringB = new THREE.Mesh(torusGeoB, torusMatB);
    ringB.rotation.x = -Math.PI * 0.28;
    ringB.rotation.z = Math.PI * 0.22;
    globeGroup.add(ringB);

    // Orbiting luminous satellite particles
    const satCount = 24;
    const satPos = new Float32Array(satCount * 3);
    const rSat = isMobile ? 8.6 : 11.4;
    for (let i = 0; i < satCount; i++) {
      const a = (i / satCount) * Math.PI * 2;
      satPos[i * 3] = Math.cos(a) * rSat;
      satPos[i * 3 + 1] = Math.sin(a) * rSat;
      satPos[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
    }
    const satGeo = new THREE.BufferGeometry();
    satGeo.setAttribute("position", new THREE.BufferAttribute(satPos, 3));
    satNodes = new THREE.Points(
      satGeo,
      new THREE.PointsMaterial({
        size: 0.65,
        map: particleTex,
        color: 0xffe599,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    ringA.add(satNodes);

    scene.add(globeGroup);
  }

  const resize = () => {
    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || 620;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  // Interactive mouse 3D depth parallax on desktop
  let targetX = 0;
  let targetY = 0;
  if (!isMobile) {
    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 5.2;
        targetY = -(e.clientY / window.innerHeight - 0.5) * 3.2;
      },
      { passive: true }
    );
  }

  let inView = true;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(host);
  }

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    if (!inView) return;
    const t = clock.getElapsedTime() * (cfg.speedScale ?? 1.0);

    group.rotation.y = t * 0.045;
    group.rotation.x = Math.sin(t * 0.18) * 0.07;

    if (globeGroup) {
      globeGroup.rotation.y = t * 0.11;
      globeGroup.rotation.x = Math.sin(t * 0.25) * 0.14;
      globeGroup.position.y = (isMobile ? 4.5 : 0.8) + Math.sin(t * 0.6) * 0.65;
    }
    if (ringA) ringA.rotation.z = t * 0.24;
    if (ringB) ringB.rotation.z = -t * 0.16;

    camera.position.x += (targetX - camera.position.x) * 0.045;
    camera.position.y += (targetY - camera.position.y) * 0.045;
    camera.lookAt(0, 0, -2);

    renderer.render(scene, camera);
  };
  animate();
}

function mountFallback2DParticles(canvas, cfg) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const host = canvas.parentElement;
  const count = Math.round((window.innerWidth <= 768 ? 36 : 70) * cfg.density);
  const particles = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    z: 0.3 + Math.random() * 0.9,
    vx: (Math.random() - 0.5) * 0.00025,
    vy: (Math.random() - 0.5) * 0.00025,
    gold: Math.random() < 0.28,
  }));

  const resize = () => {
    canvas.width = host.clientWidth || window.innerWidth;
    canvas.height = host.clientHeight || 520;
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x = (p.x + p.vx * p.z + 1) % 1;
      p.y = (p.y + p.vy * p.z + 1) % 1;
      ctx.beginPath();
      ctx.arc(p.x * canvas.width, p.y * canvas.height, 1.5 + p.z * 2, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? "rgba(255,209,140,0.45)" : "rgba(147,197,253,0.42)";
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
}

/* ============================================================================
   9. MOBILE SWIPE SLIDERS WITH INTERACTIVE PAGINATION DOTS
   ============================================================================ */
function initMobileSwipeSliders() {
  document.querySelectorAll("[data-mobile-slider]").forEach((slider) => {
    const slides = Array.from(slider.children);
    if (slides.length < 2) return;

    const controls = document.createElement("div");
    controls.className = "slider-controls";

    const hint = document.createElement("span");
    hint.className = "slider-hint";
    hint.textContent = `Vuốt ngang (${slides.length} mục) →`;

    const dotsWrap = document.createElement("div");
    dotsWrap.className = "slider-dots";

    const dots = slides.map((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = idx === 0 ? "slider-dot is-active" : "slider-dot";
      dot.setAttribute("aria-label", `Xem mục ${idx + 1}`);
      dot.addEventListener("click", () => {
        slides[idx].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    controls.appendChild(hint);
    controls.appendChild(dotsWrap);
    slider.insertAdjacentElement("afterend", controls);

    let ticking = false;
    slider.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollLeft = slider.scrollLeft;
        let activeIdx = 0;
        let minDist = Infinity;
        slides.forEach((slide, idx) => {
          const dist = Math.abs(slide.offsetLeft - slider.offsetLeft - scrollLeft);
          if (dist < minDist) {
            minDist = dist;
            activeIdx = idx;
          }
        });
        dots.forEach((d, idx) => d.classList.toggle("is-active", idx === activeIdx));
        ticking = false;
      });
    }, { passive: true });
  });
}

/* ============================================================================
   10. GENTLE SCROLL-REVEAL ANIMATIONS
   ============================================================================ */
function initGentleScrollReveal() {
  const isMobile = window.innerWidth <= 767;
  const targets = document.querySelectorAll(
    isMobile
      ? ".section-header, .demo-card, .pain-card, [data-mobile-slider], .instructor-card, .partner-callout, .step-card, .faq-item"
      : ".section-header, .demo-card, .pain-card, .benefit-card, .price-card, .news-card, .instructor-card, .testimonial-card, .partner-callout, .step-card, .faq-item"
  );

  if (!("IntersectionObserver" in window)) return;

  targets.forEach((el, idx) => {
    el.classList.add("reveal-item");
    el.style.transitionDelay = `${(idx % 4) * 55}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}
