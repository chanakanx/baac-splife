// Interactive logic for 01-Application (ใบคำขอเอาประกันชีวิต)
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

// 1. Floating Stepper (4 States: inactive, active, completed, error)
const stepperPillEl = document.getElementById("floating-stepper-pill");
const stepperSteps = [
  { id: "sec-insured", label: "1. ข้อมูลผู้เอาประกัน", shortLabel: "ข้อมูลผู้เอาประกัน", status: "active" },
  { id: "sec-occupation", label: "2. รายละเอียดอาชีพ", shortLabel: "รายละเอียดอาชีพ", status: "inactive" },
  { id: "sec-address", label: "3. ที่อยู่ตามทะเบียนบ้าน", shortLabel: "ที่อยู่ตามทะเบียนบ้าน", status: "inactive" },
  { id: "sec-beneficiary", label: "4. ผู้รับผลประโยชน์", shortLabel: "ผู้รับผลประโยชน์", status: "inactive" },
  { id: "sec-health", label: "5. คำถามสุขภาพ", shortLabel: "คำถามสุขภาพ", status: "inactive" },
];

function renderFloatingStepper(progress = 0.52) {
  if (!stepperPillEl) return;
  const firstErrorStep = stepperSteps.find((s) => s.status === "error");
  const expandedId = firstErrorStep
    ? firstErrorStep.id
    : stepperSteps.find((s) => s.status === "active")?.id;

  const arrowHeight = 74;
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const greenLineEndY = Math.round(arrowHeight * clampedProgress);

  stepperPillEl.innerHTML = stepperSteps
    .map((step, index) => {
      const isLast = index === stepperSteps.length - 1;
      const isExpanded = step.id === expandedId;
      const showConnector = isExpanded && !isLast;
      const labelInnerHtml =
        step.status === "error"
          ? `<span class="stepper-err-title">${step.shortLabel}</span>
             <span class="stepper-err-sub">${step.errorMessage || "กรุณากรอกข้อมูลให้ครบถ้วน"}</span>`
          : step.label;

      const stateClass =
        step.status === "error"
          ? "is-error"
          : step.status === "active"
          ? "is-active"
          : step.status === "completed"
          ? "is-completed"
          : "";

      const circleContent =
        step.status === "completed"
          ? `<svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
               <path d="M1.5 6L6 10.5L14.5 1.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
             </svg>`
          : step.status === "error"
          ? `<span class="stepper-exclam" aria-hidden="true">!</span>`
          : String(index + 1);

      const connectorHtml = showConnector
        ? `<div class="stepper-connector" aria-hidden="true">
             <svg width="24" height="${arrowHeight}" viewBox="0 0 24 ${arrowHeight}" fill="none">
               <path d="M12 2V${arrowHeight - 4}" stroke="#C8C8C8" stroke-width="3" stroke-linecap="round"/>
               <path d="M3 ${arrowHeight - 13}L12 ${arrowHeight - 3}L21 ${arrowHeight - 13}" stroke="#C8C8C8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
               ${clampedProgress > 0 ? `<path d="M12 2V${greenLineEndY}" stroke="#016646" stroke-width="3.2" stroke-linecap="round"/>` : ""}
             </svg>
           </div>`
        : "";

      return `
        <div class="stepper-item-wrap">
          <button
            type="button"
            class="stepper-btn ${stateClass} ${isExpanded ? "is-expanded" : ""}"
            data-target="${step.id}"
            ${step.status === "active" ? 'aria-current="step"' : ""}
          >
            <span class="stepper-label-pill">${labelInnerHtml}</span>
            <span class="stepper-circle">${circleContent}</span>
          </button>
          ${connectorHtml}
        </div>
      `;
    })
    .join("");
}

let currentActiveSectionId = "sec-insured";
let isScrollingByClick = false;
let scrollClickTimer = null;

function setActiveStep(sectionId, progress = 0.52) {
  currentActiveSectionId = sectionId;
  // ระหว่างที่มี Error ค้างอยู่ ให้คงสถานะของ Stepper ไว้จนกว่าจะแก้ Error ครบ
  if (stepperSteps.some((s) => s.status === "error")) {
    renderFloatingStepper(progress);
    return;
  }
  const activeIdx = stepperSteps.findIndex((s) => s.id === sectionId);
  stepperSteps.forEach((step, idx) => {
    if (idx < activeIdx) step.status = "completed";
    else if (idx === activeIdx) step.status = "active";
    else step.status = "inactive";
  });
  renderFloatingStepper(progress);
}

if (stepperPillEl) {
  stepperPillEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".stepper-btn");
    if (!btn) return;
    const targetId = btn.dataset.target;
    const target = document.getElementById(targetId);
    if (!target) return;
    isScrollingByClick = true;
    clearTimeout(scrollClickTimer);
    scrollClickTimer = setTimeout(() => {
      isScrollingByClick = false;
    }, 650);
    setActiveStep(targetId);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// Scroll-spy: update active step & arrow progress as user scrolls
let scrollRaf = null;
function updateStepOnScroll() {
  scrollRaf = null;
  if (isScrollingByClick) return;

  const triggerY = 230; // just below sticky header + summary strip
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
  let nextId = stepperSteps[0].id;
  let sectionProgress = 0.52;

  if (atBottom) {
    nextId = stepperSteps[stepperSteps.length - 1].id;
    sectionProgress = 1;
  } else {
    for (const step of stepperSteps) {
      const el = document.getElementById(step.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY) {
        nextId = step.id;
        const passed = Math.max(0, triggerY - rect.top);
        sectionProgress = Math.max(0.15, Math.min(1, passed / Math.max(1, rect.height)));
      }
    }
  }

  if (nextId !== currentActiveSectionId) {
    setActiveStep(nextId, sectionProgress);
  } else {
    // Update green arrow progress smoothly when scrolling within the same section
    const arrowProgressPath = stepperPillEl?.querySelector(".stepper-connector svg path:last-child");
    if (arrowProgressPath) {
      const endY = Math.round(74 * sectionProgress);
      arrowProgressPath.setAttribute("d", `M12 2V${endY}`);
    }
  }
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollRaf) {
      scrollRaf = window.requestAnimationFrame(updateStepOnScroll);
    }
  },
  { passive: true }
);

renderFloatingStepper();

// 2. Lifetime ID card checkbox
const lifetimeCb = document.getElementById("id-lifetime");
const expiryInput = document.getElementById("id-expiry");
if (lifetimeCb && expiryInput) {
  lifetimeCb.addEventListener("change", () => {
    expiryInput.disabled = lifetimeCb.checked;
    if (lifetimeCb.checked) {
      expiryInput.value = "ตลอดชีพ";
    } else if (expiryInput.value === "ตลอดชีพ") {
      expiryInput.value = "12/08/2570";
    }
  });
}

// 2b. Co-borrower toggle -> enable/disable co-insured radios
document.querySelectorAll('input[name="coBorrower"]').forEach((r) => {
  r.addEventListener("change", (e) => {
    const hasCo = e.target.value === "yes";
    document.querySelectorAll('input[name="coInsured"]').forEach((c) => {
      c.disabled = !hasCo;
      if (!hasCo && c.value === "no") c.checked = true;
    });
  });
});

// 3. Address Pill Radios
function setupPillGroup(groupName, extraBoxId) {
  const radios = document.querySelectorAll(`input[name="${groupName}"]`);
  const extraBox = extraBoxId ? document.getElementById(extraBoxId) : null;

  radios.forEach((radio) => {
    radio.addEventListener("change", () => {
      radios.forEach((r) => {
        r.closest(".app-pill-radio").classList.toggle("is-selected", r.checked);
      });
      if (extraBox) {
        extraBox.hidden = radio.value !== "new";
        if (extraBox.hidden) {
          extraBox.querySelectorAll(".qt-control.is-invalid").forEach(restoreInvalidControl);
          extraBox.querySelectorAll(".field-error").forEach((el) => el.remove());
          syncStepperWarnings();
        }
      }
    });
  });
}

setupPillGroup("currentAddrMode", "current-addr-extra");
setupPillGroup("workAddrMode", "work-addr-extra");
setupPillGroup("contactAddrMode", null);

// 4. Beneficiaries (max 3)
const beneficiaries = [
  {
    firstName: "นางสุดสวย",
    lastName: "ใจดี",
    idCard: "1-2345-67890-12-1",
    percent: "100 %",
    age: "67",
    relation: "มารดา",
    address: "17/4 หมู่ 5 ถนนรามคำแหง แขวงราษฎร์พัฒนา เขตสะพานสูง กรุงเทพมหานคร",
  },
];

const benListEl = document.getElementById("beneficiary-list");
const addBenBtn = document.getElementById("btn-add-beneficiary");

function renderBeneficiaries() {
  benListEl.innerHTML = beneficiaries
    .map(
      (b, idx) => `
      <div class="app-ben-card" data-idx="${idx}">
        <div class="app-ben-head">
          <h3>ผู้รับผลประโยชน์ที่ ${idx + 1}</h3>
          <button type="button" class="app-ben-del" data-del="${idx}" title="ลบผู้รับผลประโยชน์" aria-label="ลบผู้รับผลประโยชน์ที่ ${idx + 1}">
            <svg width="17" height="22" viewBox="0 0 17 22" fill="none" aria-hidden="true">
              <path d="M6.5 0C5.6795 0 5 0.636545 5 1.5V2H1.25C0.570475 2 0 2.57047 0 3.25V5.75C0 6.42953 0.570475 7 1.25 7H1.5V20.75C1.5 21.4295 2.07048 22 2.75 22H13.75C14.4295 22 15 21.4295 15 20.75V7H15.25C15.9295 7 16.5 6.42953 16.5 5.75V3.25C16.5 2.57047 15.9295 2 15.25 2H11.5V1.5C11.5 0.636515 10.8205 0 10 0H6.5ZM6.5 1.5H10V2H6.5V1.5ZM1.5 3.5H15V5.5H1.5V3.5ZM3 7H13.5V20.5H3V7ZM5.25 8.5C4.8358 8.5 4.5 8.8358 4.5 9.25V18.25C4.5 18.6642 4.8358 19 5.25 19C5.66423 19 6 18.6642 6 18.25V9.25C6 8.8358 5.66423 8.5 5.25 8.5ZM8.25 8.5C7.8358 8.5 7.5 8.8358 7.5 9.25V18.25C7.5 18.6642 7.8358 19 8.25 19C8.66422 19 9 18.6642 9 18.25V9.25C9 8.8358 8.66422 8.5 8.25 8.5ZM11.25 8.5C10.8358 8.5 10.5 8.8358 10.5 9.25V18.25C10.5 18.6642 10.8358 19 11.25 19C11.6642 19 12 18.6642 12 18.25V9.25C12 8.8358 11.6642 8.5 11.25 8.5Z" fill="#FF0000"/>
            </svg>
          </button>
        </div>

        <div class="app-ben-split">
          <div class="app-ben-pair">
            <div class="qt-field">
              <label class="qt-label">ชื่อผู้รับผลประโยชน์<span class="req">*</span></label>
              <input type="text" class="qt-control" value="${b.firstName}" data-field="firstName" placeholder="กรุณากรอก" />
              <span class="app-ben-helper">ระบุคำนำหน้า (หากมากกว่า 1 คน ระบุ ญ.)</span>
            </div>
            <div class="qt-field">
              <label class="qt-label">นามสกุลผู้รับผลประโยชน์<span class="req">*</span></label>
              <input type="text" class="qt-control" value="${b.lastName}" data-field="lastName" placeholder="กรุณากรอก" />
            </div>
          </div>
          <div class="app-ben-pair">
            <div class="qt-field">
              <label class="qt-label">เลขประจำตัวประชาชน /หนังสือเดินทาง</label>
              <input type="text" class="qt-control" value="${b.idCard}" data-field="idCard" placeholder="กรุณากรอก" />
            </div>
            <div class="qt-field">
              <label class="qt-label">ร้อยละของผลประโยชน์<span class="req">*</span></label>
              <input type="text" class="qt-control" value="${b.percent}" data-field="percent" placeholder="เช่น 50 %" />
            </div>
          </div>
        </div>

        <div class="app-ben-row2">
          <div class="app-ben-pair">
            <div class="qt-field">
              <label class="qt-label">อายุ (ปี)<span class="req">*</span></label>
              <input type="text" class="qt-control" value="${b.age}" data-field="age" placeholder="กรุณากรอก" />
            </div>
            <div class="qt-field">
              <label class="qt-label">ความสัมพันธ์<span class="req">*</span></label>
              <select class="qt-control" data-field="relation">
                <option value="มารดา" ${b.relation === "มารดา" ? "selected" : ""}>มารดา</option>
                <option value="บิดา" ${b.relation === "บิดา" ? "selected" : ""}>บิดา</option>
                <option value="คู่สมรส" ${b.relation === "คู่สมรส" ? "selected" : ""}>คู่สมรส</option>
                <option value="บุตร" ${b.relation === "บุตร" ? "selected" : ""}>บุตร</option>
              </select>
            </div>
          </div>
          <div class="qt-field">
            <label class="qt-label">ที่อยู่</label>
            <input type="text" class="qt-control" value="${b.address}" data-field="address" placeholder="กรุณากรอกที่อยู่" />
          </div>
        </div>
      </div>
    `
    )
    .join("");

  addBenBtn.hidden = beneficiaries.length >= 3;
}

benListEl.addEventListener("input", (e) => {
  const card = e.target.closest(".app-ben-card");
  if (!card) return;
  const idx = Number(card.dataset.idx);
  const field = e.target.dataset.field;
  if (field && beneficiaries[idx]) {
    beneficiaries[idx][field] = e.target.value;
  }
});

benListEl.addEventListener("click", (e) => {
  const delBtn = e.target.closest("[data-del]");
  if (!delBtn) return;
  if (beneficiaries.length <= 1) {
    showToast("ต้องมีผู้รับผลประโยชน์อย่างน้อย 1 คน");
    return;
  }
  beneficiaries.splice(Number(delBtn.dataset.del), 1);
  renderBeneficiaries();
});

addBenBtn.addEventListener("click", () => {
  if (beneficiaries.length >= 3) return;
  beneficiaries.push({
    firstName: "",
    lastName: "",
    idCard: "",
    percent: "",
    age: "",
    relation: "คู่สมรส",
    address: "",
  });
  renderBeneficiaries();
});

renderBeneficiaries();

// 5. Validation & Stepper Warning Pill
function restoreInvalidControl(el) {
  el.classList.remove("is-invalid");
  if (el.dataset.origPlaceholder !== undefined) {
    el.placeholder = el.dataset.origPlaceholder;
    delete el.dataset.origPlaceholder;
  }
  if (el.tagName === "SELECT" && el.options[0]?.dataset.origText !== undefined) {
    el.options[0].textContent = el.options[0].dataset.origText;
    delete el.options[0].dataset.origText;
  }
}

function clearValidationErrors() {
  document.querySelectorAll(".qt-control.is-invalid").forEach(restoreInvalidControl);
  document.querySelectorAll(".field-error").forEach((el) => el.remove());
  stepperSteps.forEach((step, idx) => {
    if (step.status === "error") {
      step.status = idx === 0 ? "active" : "inactive";
    }
  });
  renderFloatingStepper();
}

function syncStepperWarnings() {
  stepperSteps.forEach((step) => {
    const sec = document.getElementById(step.id);
    if (!sec) return;
    const hasErr = Boolean(sec.querySelector(".qt-control.is-invalid"));
    if (step.status === "error" && !hasErr) {
      step.status = "completed";
    }
  });
  const firstErrIdx = stepperSteps.findIndex((s) => s.status === "error");
  if (firstErrIdx !== -1) {
    stepperSteps.forEach((step, idx) => {
      if (step.status === "error") return;
      step.status = idx < firstErrIdx ? "completed" : "inactive";
    });
  } else if (!stepperSteps.some((s) => s.status === "active")) {
    const next = stepperSteps.find((s) => s.status !== "completed");
    if (next) next.status = "active";
  }
  renderFloatingStepper();
}

// ยุบแคปซูลแจ้งเตือน Error ชั่วคราวเมื่อผู้ใช้คลิกกรอกข้อมูลในฟอร์ม เพื่อไม่ให้บังช่องกรอก
document.querySelector(".app-sections")?.addEventListener("pointerdown", () => {
  if (stepperPillEl?.querySelector(".stepper-btn.is-error")) {
    stepperPillEl.classList.add("is-pill-muted");
  }
});

function addFieldError(el, msg) {
  if (!el) return;
  el.classList.add("is-invalid");
  const isTextEmpty = (el.tagName === "INPUT" || el.tagName === "TEXTAREA") && !el.value.trim();
  const isSelectEmpty = el.tagName === "SELECT" && !el.value;
  if (isTextEmpty) {
    if (el.dataset.origPlaceholder === undefined) {
      el.dataset.origPlaceholder = el.getAttribute("placeholder") || "";
    }
    el.placeholder = "กรุณากรอก";
    return;
  }
  if (isSelectEmpty) {
    const emptyOpt = el.options[0];
    if (emptyOpt && emptyOpt.value === "") {
      if (emptyOpt.dataset.origText === undefined) {
        emptyOpt.dataset.origText = emptyOpt.textContent;
      }
      emptyOpt.textContent = "กรุณากรอก";
      return;
    }
  }
  const container = el.closest(".qt-field") || el.parentElement;
  if (container && !container.querySelector(".field-error")) {
    const err = document.createElement("span");
    err.className = "field-error";
    err.textContent = `⚠ ${msg}`;
    container.appendChild(err);
  }
}

document.addEventListener("input", (e) => {
  if (e.target.classList.contains("is-invalid")) {
    restoreInvalidControl(e.target);
    const err = (e.target.closest(".qt-field") || e.target.parentElement)?.querySelector(".field-error");
    if (err) err.remove();
    syncStepperWarnings();
  }
});

document.addEventListener("change", (e) => {
  if (e.target.classList.contains("is-invalid")) {
    restoreInvalidControl(e.target);
    const err = (e.target.closest(".qt-field") || e.target.parentElement)?.querySelector(".field-error");
    if (err) err.remove();
    syncStepperWarnings();
  }
});

function validateApplicationForm() {
  clearValidationErrors();
  const missingSections = new Set();
  let firstInvalid = null;

  const checkRequired = (el, label, validator) => {
    if (!el) return;
    const ok = validator ? validator(el.value.trim()) : el.value.trim().length > 0;
    if (!ok) {
      addFieldError(el, `กรุณากรอก${label}`);
      const sec = el.closest("section.qt-card");
      if (sec?.id) missingSections.add(sec.id);
      if (!firstInvalid) firstInvalid = el;
    }
  };

  checkRequired(document.getElementById("nationality"), "สัญชาติ");
  if (!lifetimeCb?.checked) {
    checkRequired(expiryInput, "วันหมดอายุบัตร");
  }
  checkRequired(document.getElementById("occupation-select"), "อาชีพ");

  const validateNewAddr = (prefix, labelPrefix) => {
    checkRequired(document.getElementById(`${prefix}-province`), `จังหวัด (${labelPrefix})`);
    checkRequired(document.getElementById(`${prefix}-district`), `เขต / อำเภอ (${labelPrefix})`);
    checkRequired(document.getElementById(`${prefix}-subdistrict`), `แขวง / ตำบล (${labelPrefix})`);
    checkRequired(
      document.getElementById(`${prefix}-zipcode`),
      `รหัสไปรษณีย์ (${labelPrefix})`,
      (v) => /^\d{5}$/.test(v.trim())
    );
    checkRequired(document.getElementById(`${prefix}-house-no`), `บ้านเลขที่ (${labelPrefix})`);
  };

  const currMode = document.querySelector('input[name="currentAddrMode"]:checked')?.value;
  if (currMode === "new") {
    validateNewAddr("curr", "ที่อยู่ปัจจุบัน");
  }
  const workMode = document.querySelector('input[name="workAddrMode"]:checked')?.value;
  if (workMode === "new") {
    validateNewAddr("work", "ที่อยู่สถานที่ทำงาน");
  }

  // Validate all beneficiary cards
  let totalPercent = 0;
  document.querySelectorAll(".app-ben-card").forEach((card, idx) => {
    const num = idx + 1;
    const fName = card.querySelector('[data-field="firstName"]');
    const lName = card.querySelector('[data-field="lastName"]');
    const pct = card.querySelector('[data-field="percent"]');
    const age = card.querySelector('[data-field="age"]');
    const rel = card.querySelector('[data-field="relation"]');

    checkRequired(fName, `ชื่อผู้รับผลประโยชน์ที่ ${num}`);
    checkRequired(lName, `นามสกุลผู้รับผลประโยชน์ที่ ${num}`);
    checkRequired(pct, `ร้อยละของผลประโยชน์ที่ ${num}`, (v) => Number(v.replace(/[^\d.]/g, "")) > 0);
    checkRequired(age, `อายุผู้รับผลประโยชน์ที่ ${num}`, (v) => Number(v) > 0);
    checkRequired(rel, `ความสัมพันธ์ผู้รับผลประโยชน์ที่ ${num}`);
    totalPercent += Number((pct?.value || "").replace(/[^\d.]/g, "")) || 0;
  });

  if (beneficiaries.length > 0 && totalPercent !== 100) {
    missingSections.add("sec-beneficiary");
    const firstPct = document.querySelector('.app-ben-card [data-field="percent"]');
    if (firstPct) {
      addFieldError(firstPct, `ผลรวมร้อยละของผลประโยชน์ต้องเท่ากับ 100% (ปัจจุบัน ${totalPercent}%)`);
      if (!firstInvalid) firstInvalid = firstPct;
    }
  }

  checkRequired(document.getElementById("height-cm"), "ส่วนสูง (ซม.)", (v) => Number(v) > 0);
  checkRequired(document.getElementById("weight-kg"), "น้ำหนัก (กก.)", (v) => Number(v) > 0);

  const hq7Yes = document.querySelector('input[name="hq7"][value="yes"]')?.checked;
  if (hq7Yes) {
    checkRequired(document.getElementById("health-note"), "คำชี้แจงรายละเอียดโรคและการรักษา");
  }

  if (missingSections.size > 0) {
    const firstErrIdx = stepperSteps.findIndex((s) => missingSections.has(s.id));
    stepperSteps.forEach((step, idx) => {
      if (missingSections.has(step.id)) step.status = "error";
      else if (idx < firstErrIdx) step.status = "completed";
      else step.status = "inactive";
    });
    stepperPillEl?.classList.remove("is-pill-muted");
    renderFloatingStepper();

    showToast("กรุณากรอกข้อมูลให้ครบถ้วน");
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      firstInvalid.focus({ preventScroll: true });
    }
    return false;
  }

  // All valid -> mark all steps completed
  stepperSteps.forEach((step) => {
    step.status = "completed";
  });
  renderFloatingStepper(1);
  return true;
}

// 6. Actions & Nav Toasts
document.getElementById("btn-preview-app").addEventListener("click", () => {
  showToast("กำลังเปิดตัวอย่างเอกสาร: ใบคำขอเอาประกันชีวิต");
});

document.getElementById("btn-app-draft").addEventListener("click", () => {
  showToast("บันทึกร่างใบคำขอเอาประกันชีวิตเรียบร้อยแล้ว");
});

document.getElementById("btn-app-confirm").addEventListener("click", () => {
  if (!validateApplicationForm()) return;
  showToast("ยืนยันข้อมูลใบคำขอเอาประกันชีวิตเรียบร้อยแล้ว");
});

document.querySelectorAll("[data-nav-toast]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(`เมนู "${el.dataset.navToast}" (อยู่ระหว่างพัฒนา)`);
  });
});
