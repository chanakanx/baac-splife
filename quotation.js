// Interactive logic for 02-Quotation (25:2499)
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

// Responsive Navbar Popover Sync
const header = document.querySelector(".site-header");
const siteMenu = document.getElementById("site-menu");
function syncNavLayout() {
  const isNarrow = window.innerWidth <= 1100;
  header.classList.toggle("is-wide", !isNarrow);
  if (isNarrow) siteMenu.setAttribute("popover", "auto");
  else siteMenu.removeAttribute("popover");
}
window.addEventListener("resize", syncNavLayout);
syncNavLayout();

// Plan selection -> toggle MLTA project radios
const planSelect = document.getElementById("plan-select");
const projectRow = document.getElementById("project-row");
planSelect.addEventListener("change", () => {
  projectRow.hidden = planSelect.value !== "MLTA";
});

// Premium calculation
const coverageInput = document.getElementById("coverage-amount");
const termSelect = document.getElementById("coverage-term");
const sumPremium = document.getElementById("summary-premium");
const sumCoverage = document.getElementById("summary-coverage");
const sumTerm = document.getElementById("summary-term");

function formatMoney(num) {
  return Number(num).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function recalcPremium() {
  const raw = Number(coverageInput.value.replace(/,/g, "")) || 100000;
  const years = Number(termSelect.value) || 5;
  const rate = planSelect.value === "MLTA" ? 0.0072 : 0.0058;
  const premium = raw * rate * years;

  coverageInput.value = raw.toLocaleString("en-US");
  sumCoverage.textContent = formatMoney(raw);
  sumTerm.textContent = `${years} ปี`;
  sumPremium.textContent = formatMoney(premium);
  showToast(`คำนวณเบี้ยประกันสำเร็จ: ${formatMoney(premium)} บาท`);
}

document.getElementById("btn-calc-premium").addEventListener("click", recalcPremium);

// CIF Search (demo with 6521910944895 or any 13-digit ID)
document.getElementById("btn-cif-search").addEventListener("click", () => {
  const val = document.getElementById("cif-input").value.replace(/\D/g, "");
  if (val === "6521910944895") {
    document.getElementById("cif-prefix").textContent = "จ่าสิบโทหญิง";
    document.getElementById("cif-first").textContent = "สุนิสร";
    document.getElementById("cif-last").textContent = "ศิลาดี";
    document.getElementById("cif-id").textContent = "6-5219-10944-89-5";
    document.getElementById("cif-dob").textContent = "01/05/2532";
    showToast("ดึงข้อมูลลูกค้าจาก CIF สำเร็จ (สุนิสร ศิลาดี)");
  } else if (val.length === 13) {
    const formatted = `${val[0]}-${val.slice(1, 5)}-${val.slice(5, 10)}-${val.slice(10, 12)}-${val[12]}`;
    document.getElementById("cif-id").textContent = formatted;
    showToast(`ดึงข้อมูลจาก CIF เลขบัตร ${formatted} สำเร็จ`);
  } else {
    showToast("กรุณากรอกหมายเลขบัตรประชาชน 13 หลัก (ลองใช้ 6521910944895)");
  }
});

// Broker dropdown -> update license & expiry
document.getElementById("broker-select").addEventListener("change", (e) => {
  const [lic, exp] = e.target.value.split("|");
  document.getElementById("broker-lic").textContent = lic;
  document.getElementById("broker-exp").textContent = exp;
});

// Option Cards Active State (Select vs Allocate)
const insurerRadios = document.querySelectorAll('input[name="insurer"]');
document.querySelectorAll('input[name="companyMode"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    document.getElementById("opt-select-company").classList.toggle("is-selected", e.target.value === "select");
    document.getElementById("opt-allocate-company").classList.toggle("is-selected", e.target.value === "allocate");
    const isAlloc = e.target.value === "allocate";
    insurerRadios.forEach((ir) => {
      ir.disabled = isAlloc;
    });
    if (isAlloc) showToast("ระบบ Allocate จะจัดสรรบริษัทประกันให้อัตโนมัติ 1 ครั้ง");
  });
});

// Payment Method Active State (SPIN vs Payment) & Date Conditions
const spinFields = document.getElementById("spin-fields");
const spinAccountEl = document.getElementById("spin-account");
const spinDayEl = document.getElementById("spin-day");
const spinMonthEl = document.getElementById("spin-month");
const spinYearEl = document.getElementById("spin-year");
const spinDialog = document.getElementById("spin-account-dialog");
const spinConfirmBtn = document.getElementById("btn-spin-acc-confirm");
const spinModalRadios = document.querySelectorAll('input[name="spinModalAcc"]');

function getMinSpinDate() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 2); // ต้องเลือกวันที่รอตัดบัญชีล่วงหน้า 2 วันขึ้นไป
  return d;
}

function populateSpinMonthsAndYears() {
  if (!spinMonthEl || !spinYearEl) return;
  const currentBE = new Date().getFullYear() + 543;
  spinYearEl.innerHTML = `<option value="">ปปปป</option><option value="${currentBE}">${currentBE}</option><option value="${currentBE + 1}">${currentBE + 1}</option>`;
  spinMonthEl.innerHTML = `<option value="">ดด</option>`;
  for (let m = 1; m <= 12; m += 1) {
    const v = String(m).padStart(2, "0");
    spinMonthEl.insertAdjacentHTML("beforeend", `<option value="${v}">${v}</option>`);
  }
}

function populateSpinDays() {
  if (!spinDayEl || !spinMonthEl || !spinYearEl) return;
  const prevDay = spinDayEl.value;
  const month = Number(spinMonthEl.value) || 1;
  const ceYear = (Number(spinYearEl.value) || (new Date().getFullYear() + 543)) - 543;
  const maxDays = new Date(ceYear, month, 0).getDate();
  spinDayEl.innerHTML = `<option value="">วว</option>`;
  for (let d = 1; d <= maxDays; d += 1) {
    const v = String(d).padStart(2, "0");
    spinDayEl.insertAdjacentHTML("beforeend", `<option value="${v}">${v}</option>`);
  }
  if (prevDay && Number(prevDay) <= maxDays) {
    spinDayEl.value = prevDay;
  }
}

function initDefaultSpinDate() {
  populateSpinMonthsAndYears();
  const minDate = getMinSpinDate();
  const beYear = String(minDate.getFullYear() + 543);
  const month = String(minDate.getMonth() + 1).padStart(2, "0");
  const day = String(minDate.getDate()).padStart(2, "0");
  if (spinYearEl) spinYearEl.value = beYear;
  if (spinMonthEl) spinMonthEl.value = month;
  populateSpinDays();
  if (spinDayEl) spinDayEl.value = day;
}

initDefaultSpinDate();

if (spinMonthEl) spinMonthEl.addEventListener("change", populateSpinDays);
if (spinYearEl) spinYearEl.addEventListener("change", populateSpinDays);

function openSpinAccountModal() {
  if (!spinDialog) return;
  const currentAcc = spinAccountEl?.value || "";
  let anyChecked = false;
  spinModalRadios.forEach((r) => {
    r.checked = r.value === currentAcc;
    if (r.checked) anyChecked = true;
  });
  if (spinConfirmBtn) spinConfirmBtn.disabled = !anyChecked;
  spinDialog.showModal();
}

document.getElementById("btn-edit-spin-acc")?.addEventListener("click", openSpinAccountModal);
document.getElementById("spin-dialog-close")?.addEventListener("click", () => spinDialog?.close());
spinDialog?.addEventListener("click", (e) => {
  if (e.target === spinDialog) spinDialog.close();
});

spinModalRadios.forEach((r) => {
  r.addEventListener("change", () => {
    if (spinConfirmBtn) spinConfirmBtn.disabled = false;
  });
});

spinConfirmBtn?.addEventListener("click", () => {
  const chosen = document.querySelector('input[name="spinModalAcc"]:checked')?.value;
  if (chosen && spinAccountEl) {
    spinAccountEl.value = chosen;
    spinAccountEl.dispatchEvent(new Event("change", { bubbles: true }));
    showToast(`เลือกบัญชีเงินฝากเลขที่ ${chosen}`);
  }
  spinDialog?.close();
});

document.querySelectorAll('input[name="payMethod"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    const isSpin = e.target.value === "SPIN";
    document.getElementById("opt-pay-spin").classList.toggle("is-selected", isSpin);
    document.getElementById("opt-pay-counter").classList.toggle("is-selected", !isSpin);
    spinFields.hidden = !isSpin;
    if (isSpin && !spinAccountEl?.value) {
      openSpinAccountModal();
    }
  });
});

// Validation & Warning Helpers
const warningBanner = document.createElement("div");
warningBanner.className = "form-warning-banner";
warningBanner.setAttribute("role", "alert");
warningBanner.hidden = true;
const bottomBar = document.querySelector(".qt-bottom-bar");
if (bottomBar) {
  bottomBar.parentNode.insertBefore(warningBanner, bottomBar);
}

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
  warningBanner.hidden = true;
  warningBanner.innerHTML = "";
}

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
  }
});

document.addEventListener("change", (e) => {
  if (e.target.classList.contains("is-invalid")) {
    restoreInvalidControl(e.target);
    const err = (e.target.closest(".qt-field") || e.target.parentElement)?.querySelector(".field-error");
    if (err) err.remove();
  }
});

function validateQuotationForm() {
  clearValidationErrors();
  const missing = [];
  let firstInvalid = null;

  const checkRequired = (el, label, validator) => {
    const ok = validator ? validator(el.value.trim()) : el.value.trim().length > 0;
    if (!ok) {
      addFieldError(el, `กรุณากรอก${label}`);
      missing.push(label);
      if (!firstInvalid) firstInvalid = el;
    }
  };

  checkRequired(planSelect, "แบบประกัน");
  checkRequired(coverageInput, "ทุนประกัน (บาท)", (v) => Number(v.replace(/,/g, "")) > 0);
  checkRequired(termSelect, "ระยะเวลาคุ้มครอง");
  checkRequired(document.getElementById("phone-input"), "เบอร์มือถือ");
  checkRequired(document.getElementById("broker-select"), "รายชื่อนายหน้าประกันชีวิต");

  const payMethod = document.querySelector('input[name="payMethod"]:checked')?.value;
  if (payMethod === "SPIN") {
    checkRequired(spinAccountEl, "บัญชีเงินฝากเลขที่");
    if (!spinDayEl?.value) {
      addFieldError(spinDayEl, "กรุณาเลือกวัน");
      missing.push("วันตัดบัญชี SPIN");
      if (!firstInvalid) firstInvalid = spinDayEl;
    } else if (!spinMonthEl?.value) {
      addFieldError(spinMonthEl, "กรุณาเลือกเดือน");
      missing.push("เดือนตัดบัญชี SPIN");
      if (!firstInvalid) firstInvalid = spinMonthEl;
    } else if (!spinYearEl?.value) {
      addFieldError(spinYearEl, "กรุณาเลือกปี พ.ศ.");
      missing.push("ปี พ.ศ. ตัดบัญชี SPIN");
      if (!firstInvalid) firstInvalid = spinYearEl;
    } else {
      const selectedDate = new Date(
        Number(spinYearEl.value) - 543,
        Number(spinMonthEl.value) - 1,
        Number(spinDayEl.value)
      );
      const minDate = getMinSpinDate();
      if (selectedDate < minDate) {
        const minStr = `${String(minDate.getDate()).padStart(2, "0")}/${String(minDate.getMonth() + 1).padStart(2, "0")}/${minDate.getFullYear() + 543}`;
        addFieldError(spinDayEl, `ในการหักบัญชี SPIN ต้องเลือกวันที่ล่วงหน้า 2 วันขึ้นไป (ตั้งแต่ ${minStr})`);
        missing.push(`วันที่หักบัญชี SPIN (ต้องล่วงหน้าอย่างน้อย 2 วัน: ${minStr})`);
        if (!firstInvalid) firstInvalid = spinDayEl;
      }
    }
  }

  if (missing.length > 0) {
    warningBanner.innerHTML = `
      <svg class="form-warning-icon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
      </svg>
      <div>
        <p class="form-warning-title">กรุณากรอกข้อมูลให้ครบถ้วนก่อนจัดทำคำขอ (${missing.length} รายการ)</p>
        <ul class="form-warning-list">${missing.map((m) => `<li>${m}</li>`).join("")}</ul>
      </div>
    `;
    warningBanner.hidden = false;
    showToast("กรุณากรอกข้อมูลที่จำเป็น (*) ให้ครบถ้วน");
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      firstInvalid.focus({ preventScroll: true });
    }
    return false;
  }
  return true;
}

// ============================================================================
// Market Conduct 5-Step Modal (#13956 BAAC - Market Conduct Change Wording)
// ============================================================================
const mcDialog = document.getElementById("market-conduct-dialog");
const mcStepperEl = document.getElementById("mc-stepper");
const mcStepTitleEl = document.getElementById("mc-step-title");
const mcStepBodyEl = document.getElementById("mc-step-body");
const mcConfirmWrap = document.getElementById("mc-confirm-wrap");
const mcConfirmCheckbox = document.getElementById("mc-confirm-checkbox");
const mcConfirmText = document.getElementById("mc-confirm-text");
const mcAckBtn = document.getElementById("mc-ack-btn");
const mcBtn = document.getElementById("btn-market-conduct");

const mcState = {
  step: 1,
  maxUnlockedStep: 1,
  checkedSteps: { 1: false, 2: false, 3: false },
  countdown: 0,
  timerId: null,
  completed: false,
};

function getBrokerDisplayName() {
  const sel = document.getElementById("broker-select");
  return sel?.options[sel.selectedIndex]?.text || "....................";
}

function getCustomerDisplayName() {
  const prefix = document.getElementById("cif-prefix")?.textContent?.trim() || "";
  const first = document.getElementById("cif-first")?.textContent?.trim() || "";
  const last = document.getElementById("cif-last")?.textContent?.trim() || "";
  const full = `${prefix}${first ? " " + first : ""}${last ? " " + last : ""}`.trim();
  return full || "...(ชื่อลูกค้า)...";
}

function getSelectedSalesSheetInfo() {
  const isMrta = planSelect?.value === "MRTA";
  return isMrta
    ? {
        code: "MRTA",
        label: "Sales Sheet MRTA – โครงการประกันชีวิตสินเชื่อแบบทุนลดลง",
      }
    : {
        code: "MLTA",
        label: "Sales Sheet MLTA – โครงการประกันชีวิตสินเชื่อแบบทุนคงที่ (คุ้มครองสินเชื่อระยะยาว)",
      };
}

function getMcStepConfig(step) {
  const brokerName = getBrokerDisplayName();
  const customerName = getCustomerDisplayName();
  const sheet = getSelectedSalesSheetInfo();
  const checkIcon = `<span class="mc-rights-icon" aria-hidden="true"><svg width="11" height="9" viewBox="0 0 12 10" fill="none"><path d="M1.5 5L4.5 8L10.5 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;

  switch (step) {
    case 1:
      return {
        title: "แนะนำตนเอง",
        confirmLabel: "พนักงานได้แนะนำตนเองและใบอนุญาตให้ลูกค้าแล้ว",
        bodyHtml: `
          <p class="mc-lead">แนะนำตนเอง</p>
          <p class="mc-sec-heading">Script :</p>
          <p class="mc-script-text">
            สวัสดีค่ะ/ครับ ขออนุญาตแนะนำตัวก่อนการนำเสนอผลิตภัณฑ์นะคะ/ครับ
            ผม/ดิฉัน <strong>${brokerName}</strong> เป็นผู้มีใบอนุญาตนายหน้าประกันชีวิต/ประกันวินาศภัยค่ะ/ครับ
          </p>
          <p class="mc-sec-heading">ข้อควรทราบ :</p>
          <ul class="mc-list">
            <li>จะต้องแนะนำตนเองให้ลูกค้าทราบทุกครั้งก่อนการเสนอขาย</li>
            <li>กรณีเปลี่ยนตัวพนักงานนำเสนอหรือช่วยกันนำเสนอ พนักงานต้องแนะนำตัวตามกระบวนการต่างๆ อีกครั้ง</li>
          </ul>
          <p class="mc-note-bold">***พนักงานแสดงใบอนุญาตให้ลูกค้าดู (ผายมือไปที่ป้ายอะคริลิคที่โชว์ใบอนุญาตฯ)</p>
        `,
      };
    case 2:
      return {
        title: "แจ้งวัตถุประสงค์การนำเสนอ",
        confirmLabel: "ท่านได้แจ้งวัตถุประสงค์การนำเสนอแล้ว",
        bodyHtml: `
          <p class="mc-sec-heading">Script :</p>
          <p class="mc-script-text">ผลิตภัณฑ์ที่จะนำเสนอนี้ เป็นประกันชีวิต ซึ่งธนาคารให้บริการ 4 บริษัท คือ</p>
          <ol class="mc-list mc-list-num">
            <li>บมจ. ไทยประกันชีวิต</li>
            <li>บมจ. เมืองไทยประกันชีวิต</li>
            <li>บมจ. อาคเนย์ประกันชีวิต</li>
            <li>บมจ. ไทยสมุทรประกันชีวิต</li>
          </ol>
          <p class="mc-sec-heading">ข้อควรทราบ :</p>
          <ul class="mc-list">
            <li>แนะนำกรมธรรม์ประกันภัยที่เหมาะสมและตามความต้องการของลูกค้า</li>
            <li>ระบบจะจัดสรรบริษัทประกันภัยให้ลูกค้าโดยอัตโนมัติ เนื่องจากผลิตภัณฑ์ของทุกบริษัทจะมีเงื่อนไขและค่าเบี้ยประกันเหมือนกันทุกประการ <span class="mc-underline">ในกรณีที่ลูกค้าไม่พึงพอใจในบริษัทประกันภัยที่ระบบจัดสรร</span> ลูกค้าสามารถเปลี่ยนแปลงบริษัทผู้รับประกันภัยได้</li>
            <li>ประกันนี้เป็นประกันสินเชื่อ ไม่ใช่ประกันสะสมทรัพย์ ไม่มีเงินคืนหรือผลตอบแทนเมื่อครบสัญญา</li>
            <li>เมื่อผลิตภัณฑ์มีความซับซ้อน หรือลูกค้าอยู่ในกลุ่มเปราะบาง (60 ปีขึ้นไป) ควรมีญาติมาร่วมรับฟังเงื่อนไขของประกัน</li>
            <li class="mc-danger-text">หยุดการเสนอขายทันที หากลูกค้าปฏิเสธการทำประกันภัย</li>
          </ul>
        `,
      };
    case 3:
      return {
        title: "ให้ลูกค้าทำแบบสอบถามความต้องการซื้อผลิตภัณฑ์ประกันภัยคุ้มครองวงเงินสินเชื่อผ่านธนาคาร",
        confirmLabel: "ท่านได้ให้ลูกค้าทำแบบสอบถามความต้องการซื้อฯ และลงนามแล้ว",
        bodyHtml: `
          <p class="mc-lead">พนักงานให้ลูกค้าทำแบบสอบถามความต้องการซื้อผลิตภัณฑ์ประกันภัยคุ้มครองวงเงินสินเชื่อผ่านธนาคาร และให้ลูกค้าลงนาม</p>
          <p class="mc-sec-heading">Script :</p>
          <p class="mc-script-text">
            ขออนุญาต คุณ<strong>${customerName}</strong> ทำแบบสอบถามความต้องการซื้อผลิตภัณฑ์ประกันภัยคุ้มครองวงเงินสินเชื่อผ่านธนาคาร
            เพื่อสอบถามข้อมูลส่วนตัว ความต้องการวัตถุประสงค์ในการซื้อประกันภัย รายได้ ค่าใช้จ่าย
            และเป็นไปตามเกณฑ์ ที่ คปภ. และ ธปท. กำหนดค่ะ/ครับ
          </p>
        `,
      };
    case 4:
      return {
        title: "นำเสนอผลิตภัณฑ์ตามความต้องการของลูกค้า โดยใช้เอกสารประกอบการเสนอขาย (Sales Sheet)",
        confirmLabel: null,
        bodyHtml: `
          <p class="mc-danger-text" style="margin-top: 0;">** หากลูกค้าปฏิเสธการทำประกัน พนักงานต้องยุติการเสนอขายทันที</p>
          <p class="mc-sec-heading" style="margin-top: 20px;">ดาวน์โหลด</p>
          <button type="button" class="mc-download-link" id="mc-sales-sheet-btn" data-sheet="${sheet.code}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>${sheet.label}</span>
          </button>
        `,
      };
    case 5:
    default:
      return {
        title: "ส่งมอบใบเสร็จ / Sales Sheet ให้กับลูกค้า พร้อมทั้งแจ้งสิทธิในการขอยกเลิกกรมธรรม์",
        confirmLabel: null,
        bodyHtml: `
          <p class="mc-sec-heading">Script :</p>
          <p class="mc-script-text">ขอแจ้งสิทธิผู้เอาประกันภัยให้ลูกค้าทราบ ดังนี้ ค่ะ/ครับ</p>
          <ul class="mc-rights-list">
            <li>${checkIcon}<span>แจ้งสิทธิในการเวนคืนกรมธรรม์ ลูกค้าจะได้รับเงินคืนไม่เต็มจำนวน ตามเงื่อนไขผลิตภัณฑ์นั้นๆ</span></li>
            <li>${checkIcon}<span>หากลูกค้ามีข้อสงสัยหรือข้อร้องเรียนสามารถติดต่อได้ที่ <strong>02-555-0555</strong> หรือติดต่อบริษัทประกันตามเอกสารกรมธรรม์</span></li>
            <li>${checkIcon}<span>แจ้งระยะเวลาการจัดส่งกรมธรรม์</span></li>
          </ul>
        `,
      };
  }
}

function stopMcCountdown() {
  if (mcState.timerId) {
    clearInterval(mcState.timerId);
    mcState.timerId = null;
  }
}

function syncMcAckButton() {
  if (!mcAckBtn) return;
  const requiresCheck = mcState.step <= 3;
  const isChecked = !requiresCheck || Boolean(mcState.checkedSteps[mcState.step]);
  const waiting = mcState.countdown > 0;

  mcAckBtn.disabled = waiting || !isChecked;
  mcAckBtn.textContent = waiting ? `รับทราบ (${mcState.countdown})` : "รับทราบ";
}

function startMcCountdown(seconds = 3) {
  stopMcCountdown();
  mcState.countdown = seconds;
  syncMcAckButton();

  if (seconds <= 0) return;
  mcState.timerId = setInterval(() => {
    mcState.countdown -= 1;
    if (mcState.countdown <= 0) {
      mcState.countdown = 0;
      stopMcCountdown();
    }
    syncMcAckButton();
  }, 1000);
}

function renderMcStepper() {
  if (!mcStepperEl) return;
  const fillPct = ((mcState.step - 1) / 4) * 100;
  const nodesHtml = [1, 2, 3, 4, 5]
    .map((num) => {
      const isDone = num < mcState.step;
      const isActive = num === mcState.step;
      const isClickable = num <= mcState.maxUnlockedStep && num !== mcState.step;
      const cls = [
        "mc-step-node",
        isDone ? "is-done" : "",
        isActive ? "is-active" : "",
        isClickable ? "is-clickable" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `
        <button type="button" class="${cls}" data-mc-step="${num}" ${isClickable ? "" : "disabled"} aria-label="ขั้นตอนที่ ${num}" ${isActive ? 'aria-current="step"' : ""}>
          <span class="mc-step-dot">${num}</span>
        </button>
      `;
    })
    .join("");

  mcStepperEl.innerHTML = `
    <div class="mc-stepper-track" aria-hidden="true">
      <div class="mc-stepper-fill" style="width: ${fillPct}%;"></div>
    </div>
    ${nodesHtml}
  `;
}

function renderMcStep(step, withDelay = true) {
  mcState.step = step;
  if (step > mcState.maxUnlockedStep) {
    mcState.maxUnlockedStep = step;
  }

  const cfg = getMcStepConfig(step);
  renderMcStepper();
  mcStepTitleEl.textContent = cfg.title;
  mcStepBodyEl.innerHTML = cfg.bodyHtml;

  if (cfg.confirmLabel) {
    mcConfirmWrap.hidden = false;
    mcConfirmText.textContent = cfg.confirmLabel;
    mcConfirmCheckbox.checked = Boolean(mcState.checkedSteps[step]);
  } else {
    mcConfirmWrap.hidden = true;
    mcConfirmCheckbox.checked = false;
  }

  const dlBtn = document.getElementById("mc-sales-sheet-btn");
  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      const sheet = getSelectedSalesSheetInfo();
      showToast(`กำลังดาวน์โหลดเอกสาร: ${sheet.label}`);
    });
  }

  // หน่วงเวลาปุ่ม 3 วินาทีตามสเปก Figma (#13956)
  startMcCountdown(withDelay ? 3 : 0);
}

mcStepperEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-mc-step]");
  if (!btn || btn.disabled) return;
  const targetStep = Number(btn.dataset.mcStep);
  if (targetStep <= mcState.maxUnlockedStep) {
    renderMcStep(targetStep, false);
  }
});

mcConfirmCheckbox?.addEventListener("change", () => {
  mcState.checkedSteps[mcState.step] = mcConfirmCheckbox.checked;
  syncMcAckButton();
});

mcAckBtn?.addEventListener("click", () => {
  if (mcState.step < 5) {
    renderMcStep(mcState.step + 1, true);
  } else {
    stopMcCountdown();
    mcState.completed = true;
    mcBtn?.classList.add("is-mc-done");
    mcDialog?.close();
    showToast("ยืนยันขั้นตอน Market Conduct ครบทั้ง 5 ขั้นตอนแล้ว");
  }
});

document.getElementById("mc-close-btn")?.addEventListener("click", () => {
  stopMcCountdown();
  mcDialog?.close();
});

mcDialog?.addEventListener("click", (e) => {
  if (e.target === mcDialog) {
    stopMcCountdown();
    mcDialog.close();
  }
});

mcDialog?.addEventListener("cancel", () => {
  stopMcCountdown();
});

// Top & Footer Actions
mcBtn?.addEventListener("click", () => {
  if (!mcDialog) return;
  mcState.step = 1;
  mcState.maxUnlockedStep = mcState.completed ? 5 : 1;
  mcState.checkedSteps = { 1: false, 2: false, 3: false };
  renderMcStep(1, true);
  mcDialog.showModal();
});
document.getElementById("btn-summary-doc").addEventListener("click", () => {
  showToast("เปิดใบสรุปรายละเอียด");
});
document.getElementById("btn-save-draft").addEventListener("click", () => {
  showToast("บันทึกร่างใบเสนอราคาเรียบร้อยแล้ว");
});
document.getElementById("btn-create-app").addEventListener("click", () => {
  if (!validateQuotationForm()) return;
  showToast("กำลังสร้างใบคำขอเอาประกันชีวิต...");
  setTimeout(() => {
    window.location.href = "./application.html";
  }, 600);
});
document.querySelectorAll("[data-nav-toast]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(`กำลังไปที่หน้า: ${el.dataset.navToast}`);
  });
});
