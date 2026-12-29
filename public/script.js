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

/* ============================================================================
   8. THREE.JS 3D PARTICLE SYSTEM (Chiều sâu 3D nhẹ nhàng + Parallax + Auto-Pause)
   ============================================================================ */
function initThreeParticleScenes() {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const canvases = [
    { id: "heroThreeCanvas", density: 1.0, showWireframe: true },
    { id: "offerThreeCanvas", density: 0.7, showWireframe: false },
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
    antialias: !isMobile,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 120);
  camera.position.z = 26;

  // Soft circular glow texture for particles (no harsh squares)
  const spriteCanvas = document.createElement("canvas");
  spriteCanvas.width = 64;
  spriteCanvas.height = 64;
  const sctx = spriteCanvas.getContext("2d");
  const grad = sctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(210,232,255,0.75)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 64, 64);
  const particleTex = new THREE.CanvasTexture(spriteCanvas);

  // 3D depth particle cloud (sky blue, soft gold, crisp white)
  const count = Math.round((isMobile ? 75 : 150) * cfg.density);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color("#93c5fd"),
    new THREE.Color("#ffd18c"),
    new THREE.Color("#ffffff"),
    new THREE.Color("#60a5fa"),
  ];

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 52;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 26 - 2;
    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: isMobile ? 0.52 : 0.62,
    map: particleTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const group = new THREE.Group();
  const points = new THREE.Points(geo, mat);
  group.add(points);

  // Subtle constellation lines connecting nearby 3D nodes for true depth perception
  const linePositions = [];
  const maxDist = isMobile ? 6.5 : 7.5;
  for (let i = 0; i < Math.min(count, 70); i++) {
    for (let j = i + 1; j < Math.min(count, 70); j++) {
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
      color: 0x8ec5ff,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    group.add(new THREE.LineSegments(lineGeo, lineMat));
  }

  // Gentle floating 3D translucent wireframe polyhedra in background depth
  let shapeA = null;
  let shapeB = null;
  if (cfg.showWireframe) {
    const wfMat = new THREE.MeshBasicMaterial({
      color: 0xffd18c,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    shapeA = new THREE.Mesh(new THREE.IcosahedronGeometry(5.5, 1), wfMat);
    shapeA.position.set(-14, 4, -9);
    scene.add(shapeA);

    const wfMat2 = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    shapeB = new THREE.Mesh(new THREE.OctahedronGeometry(4.2, 0), wfMat2);
    shapeB.position.set(16, -5, -10);
    scene.add(shapeB);
  }

  scene.add(group);

  const resize = () => {
    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || 520;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  // Subtle pointer parallax on desktop
  let targetX = 0;
  let targetY = 0;
  if (!isMobile) {
    window.addEventListener("pointermove", (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 3.2;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 2.0;
    }, { passive: true });
  }

  // Pause rendering when off-screen to preserve battery & GPU
  let inView = true;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 });
    io.observe(host);
  }

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    if (!inView) return;
    const t = clock.getElapsedTime();

    group.rotation.y = t * 0.032;
    group.rotation.x = Math.sin(t * 0.16) * 0.05;

    if (shapeA) {
      shapeA.rotation.x = t * 0.08;
      shapeA.rotation.y = t * 0.11;
      shapeA.position.y = 4 + Math.sin(t * 0.55) * 0.9;
    }
    if (shapeB) {
      shapeB.rotation.x = -t * 0.07;
      shapeB.rotation.z = t * 0.09;
      shapeB.position.y = -5 + Math.cos(t * 0.48) * 0.8;
    }

    camera.position.x += (targetX - camera.position.x) * 0.035;
    camera.position.y += (targetY - camera.position.y) * 0.035;
    camera.lookAt(0, 0, 0);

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
