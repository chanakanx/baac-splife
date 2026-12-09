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

const MIN_COVERAGE = 50000;
const MAX_COVERAGE = 100000000;

function isValidThaiId(digits) {
  if (!/^\d{13}$/.test(digits)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i += 1) {
    sum += Number(digits[i]) * (13 - i);
  }
  const check = (11 - (sum % 11)) % 10;
  return check === Number(digits[12]);
}

function isValidThaiPhone(val) {
  const digits = String(val || "").replace(/[\s-]/g, "");
  return /^0\d{8,9}$/.test(digits);
}

function isValidLoanAcc(val) {
  return /^\d{6,20}$/.test(String(val || "").replace(/[\s-]/g, ""));
}

function recalcPremium() {
  const raw = Number(coverageInput.value.replace(/,/g, ""));
  const years = Number(termSelect.value);
  if (!raw || !years) {
    showToast("กรุณากรอกทุนประกันและเลือกระยะเวลาคุ้มครอง");
    return;
  }
  if (raw < MIN_COVERAGE || raw > MAX_COVERAGE) {
    addFieldError(
      coverageInput,
      raw < MIN_COVERAGE
        ? "ทุนประกันขั้นต่ำ 50,000.00 บาท"
        : "ทุนประกันสูงสุดไม่เกิน 100,000,000.00 บาท"
    );
    showToast(
      raw < MIN_COVERAGE
        ? "ทุนประกันต้องไม่ต่ำกว่า 50,000 บาท"
        : "ทุนประกันต้องไม่เกิน 100,000,000 บาท"
    );
    return;
  }
  const rate = planSelect.value === "MLTA" ? 0.0072 : 0.0058;
  const premium = raw * rate * years;

  coverageInput.value = raw.toLocaleString("en-US");
  sumCoverage.textContent = formatMoney(raw);
  sumTerm.textContent = `${years} ปี`;
  sumPremium.textContent = formatMoney(premium);
  showToast(`คำนวณเบี้ยประกันสำเร็จ: ${formatMoney(premium)} บาท`);
}

document.getElementById("btn-calc-premium").addEventListener("click", recalcPremium);

// CIF Search (demo with all 11 mock profiles from mock-cif-data.json, or any 13-digit ID)
const MOCK_CIF = {
  "1234567890121": { prefix: "นาย", first: "คนไทย", last: "ใจดี", id: "1-2345-67890-12-1", dob: "14/01/2528", phone: "098-123-4567", loanAcc: "012345678901" },
  "1100100008011": { prefix: "นาย", first: "กิตติพงศ์", last: "วัฒนศิริกุลไพศาล", id: "1-1001-00008-01-1", dob: "12/03/2530", phone: "061-639-9191", loanAcc: "012345678908" },
  "6521910944895": { prefix: "นางสาว", first: "ปภาวรินทร์", last: "รัตนมหาศิริกุล", id: "6-5219-10944-89-5", dob: "01/05/2532", phone: "080-456-7890", loanAcc: "012345678917" },
  "1100100020034": { prefix: "นาย", first: "พงศกร", last: "สุวรรณวัฒนไพศาลกุล", id: "1-1001-00020-03-4", dob: "19/07/2529", phone: "090-567-8901", loanAcc: "012345678920" },
  "1100100024045": { prefix: "นางสาว", first: "ชญานิศา", last: "ธนสิริวัฒนากร", id: "1-1001-00024-04-5", dob: "08/11/2534", phone: "060-678-9012", loanAcc: "012345678924" },
  "1100100032056": { prefix: "นาย", first: "ธีรภัทร", last: "มหัทธนวรากุลไพศาล", id: "1-1001-00032-05-6", dob: "22/02/2528", phone: "080-789-0123", loanAcc: "012345678932" },
  "1100100012067": { prefix: "นางสาว", first: "ณัฐกานต์", last: "ศิริวัฒนเมธากุล", id: "1-1001-00012-06-7", dob: "14/09/2533", phone: "090-234-5678", loanAcc: "012345678912" },
  "1100100038078": { prefix: "นางสาว", first: "กัญญาวีร์", last: "พิพัฒน์ศิริวัฒนกุล", id: "1-1001-00038-07-8", dob: "03/06/2531", phone: "095-890-1234", loanAcc: "012345678938" },
  "1100100044089": { prefix: "นาย", first: "ณัฐพงศ์", last: "อัครมหาธนทรัพย์กุล", id: "1-1001-00044-08-9", dob: "27/12/2526", phone: "063-901-2345", loanAcc: "012345678944" },
  "1100100042090": { prefix: "นาย", first: "ธนภัทร", last: "เจริญทรัพย์วัฒนานนท์", id: "1-1001-00042-09-0", dob: "05/04/2527", phone: "065-345-6789", loanAcc: "012345678942" },
  "1100100018101": { prefix: "นางสาว", first: "สิริกัญญา", last: "วรเศรษฐธนวัฒนานนท์", id: "1-1001-00018-10-1", dob: "17/08/2525", phone: "090-234-5678", loanAcc: "012345678918" },
};

const MOCK_CIF_FULL = {};

fetch("./mock-cif-data.json")
  .then((res) => (res.ok ? res.json() : null))
  .then((data) => {
    if (!data?.cifProfiles) return;
    Object.entries(data.cifProfiles).forEach(([digits, profile]) => {
      MOCK_CIF_FULL[digits] = profile;
      const ins = profile.insured || {};
      MOCK_CIF[digits] = {
        prefix: ins.prefix || "",
        first: ins.firstName || "",
        last: ins.lastName || "",
        id: ins.idCard || digits,
        dob: ins.dobBE || "-",
        phone: ins.mobilePhone || "",
        loanAcc: profile.loan?.loanAccountNo || "",
      };
    });
  })
  .catch(() => {});

const cifInputEl = document.getElementById("cif-input");
cifInputEl?.addEventListener("input", (e) => {
  const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 13);
  if (e.target.value !== digitsOnly) {
    e.target.value = digitsOnly;
  }
});

document.getElementById("btn-cif-search").addEventListener("click", () => {
  const cifInput = document.getElementById("cif-input");
  const val = cifInput.value.replace(/\D/g, "").slice(0, 13);
  cifInput.value = val;
  if (val.length !== 13) {
    cifInput.classList.add("is-invalid");
    showToast("กรุณากรอกหมายเลขบัตรประชาชนให้ครบ 13 หลัก");
    return;
  }
  const match = MOCK_CIF[val];
  if (match) {
    cifInput.classList.remove("is-invalid");
    document.getElementById("cif-prefix").textContent = match.prefix;
    document.getElementById("cif-first").textContent = match.first;
    document.getElementById("cif-last").textContent = match.last;
    document.getElementById("cif-id").textContent = match.id;
    document.getElementById("cif-dob").textContent = match.dob;
    const phoneEl = document.getElementById("phone-input");
    const loanEl = document.getElementById("loan-acc-input");
    if (phoneEl && match.phone) phoneEl.value = match.phone;
    if (loanEl && match.loanAcc) loanEl.value = match.loanAcc;
    showToast(`ดึงข้อมูลลูกค้าจาก CIF สำเร็จ (${match.first} ${match.last})`);
  } else {
    ["cif-prefix", "cif-first", "cif-last", "cif-id", "cif-dob"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "-";
    });
    cifInput.classList.add("is-invalid");
    if (!isValidThaiId(val)) {
      showToast("หมายเลขบัตรประชาชนไม่ถูกต้อง กรุณาตรวจสอบเลข 13 หลัก");
    } else {
      const formatted = `${val[0]}-${val.slice(1, 5)}-${val.slice(5, 10)}-${val.slice(10, 12)}-${val[12]}`;
      showToast(`ไม่พบข้อมูลลูกค้าในระบบ CIF สำหรับเลขบัตร ${formatted}`);
    }
  }
});

document.getElementById("cif-input")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    document.getElementById("btn-cif-search")?.click();
  }
});

// Broker dropdown -> update license & expiry
document.getElementById("broker-select").addEventListener("change", (e) => {
  const [lic, exp] = (e.target.value || "").split("|");
  document.getElementById("broker-lic").textContent = lic || "-";
  document.getElementById("broker-exp").textContent = exp || "-";
});

// Option Cards Active State (Select vs Allocate)
const insurerRadios = document.querySelectorAll('input[name="insurer"]');
const syncCompanyMode = (mode, notify = false) => {
  const isAlloc = mode === "allocate";
  document.getElementById("opt-select-company")?.classList.toggle("is-selected", !isAlloc);
  document.getElementById("opt-allocate-company")?.classList.toggle("is-selected", isAlloc);
  insurerRadios.forEach((ir) => {
    ir.disabled = isAlloc;
  });
  if (notify && isAlloc) showToast("ระบบ Allocate จะจัดสรรบริษัทประกันให้อัตโนมัติ 1 ครั้ง");
};
syncCompanyMode(document.querySelector('input[name="companyMode"]:checked')?.value || "allocate", false);
document.querySelectorAll('input[name="companyMode"]').forEach((radio) => {
  radio.addEventListener("change", (e) => syncCompanyMode(e.target.value, true));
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
  checkRequired(
    coverageInput,
    "ทุนประกัน (50,000 - 100,000,000 บาท)",
    (v) => {
      const n = Number(v.replace(/,/g, ""));
      return !Number.isNaN(n) && n >= MIN_COVERAGE && n <= MAX_COVERAGE;
    }
  );
  checkRequired(termSelect, "ระยะเวลาคุ้มครอง");
  checkRequired(document.getElementById("phone-input"), "เบอร์มือถือ (9-10 หลัก ขึ้นต้นด้วย 0)", isValidThaiPhone);
  const loanAccInput = document.getElementById("loan-acc-input");
  if (loanAccInput && loanAccInput.value.trim() && !isValidLoanAcc(loanAccInput.value)) {
    addFieldError(loanAccInput, "เลขที่บัญชีเงินกู้ต้องเป็นตัวเลข 6-20 หลัก");
    missing.push("เลขที่บัญชีเงินกู้ (ตัวเลข 6-20 หลัก)");
    if (!firstInvalid) firstInvalid = loanAccInput;
  }
  checkRequired(document.getElementById("broker-select"), "รายชื่อนายหน้าประกันชีวิต");

  const payMethod = document.querySelector('input[name="payMethod"]:checked')?.value;
  if (!payMethod) {
    missing.push("วิธีชำระเบี้ย");
    if (!firstInvalid) firstInvalid = document.getElementById("opt-pay-spin");
  } else if (payMethod === "SPIN") {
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
  if (!sel?.value) return "....................";
  return sel.options[sel.selectedIndex]?.text || "....................";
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
// ============================================================================
// Summary Document Preview Popup (ใบสรุปการทำประกันชีวิต A4 + 3 Barcodes + Print)
// ============================================================================
const sdDialog = document.getElementById("summary-doc-dialog");
const sdSheetEl = document.getElementById("summary-doc-sheet");
const sdPrintBtn = document.getElementById("btn-print-summary-doc");
const sdCloseBtn = document.getElementById("sd-close-btn");

const INSURER_META = {
  อาคเนย์ประกันชีวิต: {
    code: "1",
    shortName: "อาคเนย์ประกันชีวิต",
    fullName: "บริษัท อาคเนย์ประกันชีวิต จำกัด (มหาชน)",
    taxId: "0107555000180",
    barcodePrefix: "N10101",
  },
  ไทยสมุทรประกันชีวิต: {
    code: "2",
    shortName: "ไทยสมุทรประกันชีวิต",
    fullName: "บริษัท ไทยสมุทรประกันชีวิต จำกัด (มหาชน)",
    taxId: "0107555000210",
    barcodePrefix: "N10103",
  },
  ไทยประกันชีวิต: {
    code: "3",
    shortName: "ไทยประกันชีวิต",
    fullName: "บริษัท ไทยประกันชีวิต จำกัด (มหาชน)",
    taxId: "0107555000228",
    barcodePrefix: "N10102",
  },
  เมืองไทยประกันชีวิต: {
    code: "4",
    shortName: "เมืองไทยประกันชีวิต",
    fullName: "บริษัท เมืองไทยประกันชีวิต จำกัด (มหาชน)",
    taxId: "0107555000236",
    barcodePrefix: "N10104",
  },
};

const sdState = {
  refNo: "100569003710",
  copyCount: 0,
};

// Compact Code 128B SVG Generator (zero external dependencies)
const CODE128_PATTERNS = [
  "212222","222122","222221","121223","121322","131222","122213","122312","132212","221213",
  "221312","231212","112232","122132","122231","113222","123122","123221","223211","221132",
  "221231","213212","223112","312131","311222","321122","321221","312212","322112","322211",
  "212123","212321","232121","111323","131123","131321","112313","132113","132311","211313",
  "231113","231311","112133","112331","132131","113123","113321","133121","313121","211331",
  "231131","213113","213311","213131","311123","311321","331121","312113","312311","332111",
  "314111","221411","431111","111224","111422","121124","121421","141122","141221","112214",
  "112412","122114","122411","142112","142211","241211","221114","413111","241112","134111",
  "111242","121142","121241","114212","124112","124211","411212","421112","421211","212141",
  "214121","412121","111143","111341","131141","114113","114311","411113","411311","113141",
  "114131","311141","411131","211412","211214","211232","2331112",
];

function createCode128Svg(text, height = 44) {
  const safe = String(text || "").replace(/[^\x20-\x7E]/g, "");
  const codes = [104]; // Start Code B
  for (let i = 0; i < safe.length; i += 1) {
    codes.push(safe.charCodeAt(i) - 32);
  }
  let checksum = codes[0];
  for (let i = 1; i < codes.length; i += 1) {
    checksum += codes[i] * i;
  }
  codes.push(checksum % 103);
  codes.push(106); // Stop

  let x = 10; // Quiet zone
  const rects = [];
  codes.forEach((code) => {
    const pat = CODE128_PATTERNS[code] || CODE128_PATTERNS[0];
    for (let i = 0; i < pat.length; i += 1) {
      const w = Number(pat[i]);
      if (i % 2 === 0) {
        rects.push(`<rect x="${x}" y="0" width="${w}" height="${height}" fill="#111111"/>`);
      }
      x += w;
    }
  });
  const totalW = x + 10;
  return `<svg class="sd-barcode-svg" viewBox="0 0 ${totalW} ${height}" preserveAspectRatio="none" aria-hidden="true">${rects.join("")}</svg>`;
}

function calcAgeFromDobBE(dobStr) {
  const m = String(dobStr || "").trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return "-";
  const day = Number(m[1]);
  const month = Number(m[2]);
  const ceYear = Number(m[3]) - 543;
  const now = new Date();
  let age = now.getFullYear() - ceYear;
  const mDiff = now.getMonth() + 1 - month;
  if (mDiff < 0 || (mDiff === 0 && now.getDate() < day)) age -= 1;
  return `${age} ปี`;
}

function inferGenderFromPrefix(prefix) {
  const p = String(prefix || "").trim();
  if (/หญิง|นาง|น\.ส\.|เด็กหญิง|ด\.ญ\./.test(p)) return "หญิง";
  return "ชาย";
}

function formatNowThaiBE() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear() + 543;
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} - ${hh}:${min}`;
}

function renderSummaryDocument() {
  if (!sdSheetEl) return;
  sdState.copyCount += 1;

  const selectedInsurerVal =
    document.querySelector('input[name="insurer"]:checked')?.value || "ไทยสมุทรประกันชีวิต";
  const ins = INSURER_META[selectedInsurerVal] || INSURER_META["ไทยสมุทรประกันชีวิต"];

  const branchRaw = document.querySelector(".branch-text")?.textContent || "";
  const branchClean = branchRaw.replace(/^ชื่อสาขาธนาคาร\s*:\s*/, "").trim();
  const branchName = branchClean.includes("ศูนย์ราชการ")
    ? "ศูนย์ราชการเฉลิมพระเกียรติฯ (อาคาร B)"
    : branchClean || "ศูนย์ราชการเฉลิมพระเกียรติฯ (อาคาร B)";

  const brokerSel = document.getElementById("broker-select");
  const brokerName = brokerSel?.value ? getBrokerDisplayName() : "-";
  const brokerLic = document.getElementById("broker-lic")?.textContent?.trim() || "-";
  const txDateTime = formatNowThaiBE();

  const planRaw = planSelect?.options[planSelect.selectedIndex]?.text || "";
  const planName = planRaw.replace(/^(MLTA|MRTA)\s*[–-]\s*/i, "").trim() || planRaw;
  const coverageText = sumCoverage?.textContent?.trim() || "-";
  const termText = sumTerm?.textContent?.trim() || "-";
  const premiumText = sumPremium?.textContent?.trim() || "0.00";
  const premiumSatang = Math.round((Number(premiumText.replace(/,/g, "")) || 0) * 100);

  const prefixRaw = document.getElementById("cif-prefix")?.textContent?.trim() || "";
  const firstRaw = document.getElementById("cif-first")?.textContent?.trim() || "";
  const lastRaw = document.getElementById("cif-last")?.textContent?.trim() || "";
  const prefix = prefixRaw === "-" ? "" : prefixRaw;
  const first = firstRaw === "-" ? "" : firstRaw;
  const last = lastRaw === "-" ? "" : lastRaw;
  const customerFullName = `${prefix}${first ? " " + first : ""}${last ? "  " + last : ""}`.trim() || "-";
  const gender = prefix ? inferGenderFromPrefix(prefix) : "-";
  const dob = document.getElementById("cif-dob")?.textContent?.trim() || "-";
  const ageText = calcAgeFromDobBE(dob);
  const phone = document.getElementById("phone-input")?.value?.trim() || "-";
  const loanAcc = document.getElementById("loan-acc-input")?.value?.trim() || "-";
  const idDigits = (document.getElementById("cif-id")?.textContent || "").replace(/\D/g, "");
  const barcodeId = idDigits || "0000000000000";

  const payMethod = document.querySelector('input[name="payMethod"]:checked')?.value || "";
  let payDesc =
    payMethod === "PAYMENT"
      ? "ชำระผ่านระบบ Frontend Payment ภายใน 60 วัน นับจากวันที่ทำรายการ"
      : "-";
  if (payMethod === "SPIN") {
    const acc = spinAccountEl?.value || "-";
    const d = spinDayEl?.value || "วว";
    const m = spinMonthEl?.value || "ดด";
    const y = spinYearEl?.value || "ปปปป";
    payDesc = `ชำระโดยหักจากบัญชีเงินฝาก (SPIN) เลขที่บัญชี ${acc} (วันที่รอตัดบัญชี ${d}/${m}/${y})`;
  }

  const refNo = sdState.refNo;
  const refSuffix = `80${refNo.slice(4)}`;
  const verifyCode = `${refNo}1501016`;
  const billPaymentText = `| ${ins.taxId} 00 ${refSuffix} ${barcodeId} ${premiumSatang}`;
  const insurerBarcodeText = `${ins.barcodePrefix}|${refSuffix}`;

  sdSheetEl.innerHTML = `
    <div class="sd-top-row">
      <div class="sd-important-note">เป็นเอกสารสำคัญส่งบริษัทประกัน</div>
      <div class="sd-bank-barcode-box">
        <div class="sd-bank-label">สำหรับธนาคาร เพื่อชำระเงิน</div>
        ${createCode128Svg(billPaymentText.replace(/\s+/g, " "), 46)}
        <div class="sd-barcode-caption">${billPaymentText}</div>
      </div>
    </div>

    <div class="sd-title-bar">
      <div>
        <div class="sd-doc-heading">ใบสรุปการทำประกันชีวิต</div>
        <div class="sd-doc-sub">หมายเลข: ${refNo}</div>
      </div>
      <div class="sd-insurer-right">
        <div class="sd-doc-heading">${ins.code} ${ins.shortName}</div>
        <div class="sd-doc-sub">(สำเนาครั้งที่ ${sdState.copyCount})</div>
      </div>
    </div>

    <table class="sd-table">
      <tbody>
        <tr>
          <th class="sd-th-w1">ชื่อสาขาธนาคาร</th>
          <td colspan="3">${branchName}</td>
        </tr>
        <tr>
          <th class="sd-th-w1">นายหน้าประกันชีวิต</th>
          <td class="sd-td-w2">${brokerName}</td>
          <th class="sd-th-w3">เลขที่ใบอนุญาต</th>
          <td class="sd-td-w4">${brokerLic}</td>
        </tr>
        <tr>
          <th class="sd-th-w1">วันที่ทำรายการ</th>
          <td colspan="3">${txDateTime}</td>
        </tr>
      </tbody>
    </table>

    <div class="sd-section-title">ส่วนที่ 1: ข้อมูลผู้รับประกัน</div>
    <table class="sd-table">
      <tbody>
        <tr>
          <th class="sd-th-w1">บริษัท</th>
          <td colspan="3">${ins.fullName}</td>
        </tr>
        <tr>
          <th class="sd-th-w1">ชื่อแบบประกัน</th>
          <td colspan="3">${planName}</td>
        </tr>
        <tr>
          <th class="sd-th-w1">ทุนประกัน(บาท)</th>
          <td class="sd-td-w2">${coverageText}</td>
          <th class="sd-th-w3">ระยะเวลาคุ้มครอง (ปี)</th>
          <td class="sd-td-w4">${termText}</td>
        </tr>
        <tr>
          <th class="sd-th-w1">เบี้ยประกัน(บาท)</th>
          <td class="sd-td-w2">${premiumText}</td>
          <th class="sd-th-w3">รหัสตรวจสอบ</th>
          <td class="sd-td-w4">${verifyCode}</td>
        </tr>
      </tbody>
    </table>

    <div class="sd-section-title">ส่วนที่ 2: ข้อมูลผู้เอาประกัน</div>
    <table class="sd-table">
      <tbody>
        <tr>
          <th class="sd-th-w1">เลขที่บัญชีเงินกู้</th>
          <td colspan="3">${loanAcc}</td>
        </tr>
        <tr>
          <th class="sd-th-w1">ชื่อ/นามสกุล</th>
          <td colspan="3">${customerFullName}</td>
        </tr>
        <tr>
          <th class="sd-th-w1">เพศ</th>
          <td class="sd-td-w2">${gender}</td>
          <th class="sd-th-w3">อายุ (ปี)</th>
          <td class="sd-td-w4">${ageText}</td>
        </tr>
        <tr>
          <th class="sd-th-w1">วัน/เดือน/ปีเกิด</th>
          <td class="sd-td-w2">${dob}</td>
          <th class="sd-th-w3">เบอร์โทรศัพท์</th>
          <td class="sd-td-w4">${phone}</td>
        </tr>
      </tbody>
    </table>

    <div class="sd-section-title">ส่วนที่ 3: วิธีการชำระเบี้ย</div>
    <table class="sd-table">
      <tbody>
        <tr>
          <th class="sd-th-w1">รูปแบบการชำระเบี้ย</th>
          <td colspan="3">${payDesc}</td>
        </tr>
      </tbody>
    </table>

    <div class="sd-footer-barcodes">
      <div class="sd-footer-bc-col">
        <div class="sd-footer-bc-label">สำหรับ AdminPool</div>
        ${createCode128Svg(verifyCode, 38)}
        <div class="sd-barcode-caption">${verifyCode}</div>
      </div>
      <div class="sd-footer-bc-col sd-footer-bc-right">
        <div class="sd-footer-bc-label">สำหรับ${ins.shortName}</div>
        ${createCode128Svg(insurerBarcodeText, 38)}
        <div class="sd-barcode-caption">${insurerBarcodeText}</div>
      </div>
    </div>
  `;
}

sdCloseBtn?.addEventListener("click", () => sdDialog?.close());
sdDialog?.addEventListener("click", (e) => {
  if (e.target === sdDialog) sdDialog.close();
});
sdPrintBtn?.addEventListener("click", () => {
  document.body.classList.add("is-printing-summary");
  window.print();
});
window.addEventListener("afterprint", () => {
  document.body.classList.remove("is-printing-summary");
});

document.getElementById("btn-summary-doc").addEventListener("click", () => {
  if (!sdDialog) return;
  renderSummaryDocument();
  sdDialog.showModal();
});
document.getElementById("btn-save-draft").addEventListener("click", () => {
  showToast("บันทึกร่างใบเสนอราคาเรียบร้อยแล้ว");
});
document.getElementById("btn-create-app").addEventListener("click", () => {
  if (!validateQuotationForm()) return;
  const prefix = document.getElementById("cif-prefix")?.textContent?.trim() || "";
  const firstName = document.getElementById("cif-first")?.textContent?.trim() || "";
  const lastName = document.getElementById("cif-last")?.textContent?.trim() || "";
  const idCard = document.getElementById("cif-id")?.textContent?.trim() || "";
  const idDigits = idCard.replace(/\D/g, "");
  const dob = document.getElementById("cif-dob")?.textContent?.trim() || "";
  const phone = document.getElementById("phone-input")?.value?.trim() || "";
  const loanAcc = document.getElementById("loan-acc-input")?.value?.trim() || "";
  const planText = planSelect?.options[planSelect.selectedIndex]?.textContent?.trim() || "";
  const ageOnly = calcAgeFromDobBE(dob).replace(/[^\d]/g, "");

  const draftPayload = {
    prefix,
    firstName,
    lastName,
    idCard,
    idDigits,
    gender: inferGenderFromPrefix(prefix),
    dob,
    age: ageOnly,
    phone,
    loanAcc,
    plan: planText,
    coverage: sumCoverage?.textContent?.trim() || "100,000.00",
    term: sumTerm?.textContent?.trim() || "5 ปี",
    premium: sumPremium?.textContent?.trim() || "3,600.00",
    profile: MOCK_CIF_FULL[idDigits] || null,
  };
  try {
    sessionStorage.setItem("spLifeDraftApp", JSON.stringify(draftPayload));
  } catch (_) {}

  showToast("กำลังสร้างใบคำขอเอาประกันชีวิต...");
  setTimeout(() => {
    window.location.href = "./application.html?from=quotation";
  }, 600);
});
document.querySelectorAll("[data-nav-toast]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(`กำลังไปที่หน้า: ${el.dataset.navToast}`);
  });
});

// ============================================================================
// Edit Mode Hydration (เมื่อกดปุ่ม Edit จากหน้าแรกสำหรับสถานะ "สร้างใบเสนอราคา")
// ============================================================================
(async function hydrateQuotationEditMode() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("mode") !== "edit") return;
  const refParam = params.get("ref") || "";
  let record = null;
  try {
    const raw = sessionStorage.getItem("spLifeEditRecord");
    if (raw) record = JSON.parse(raw);
  } catch (_) {
    record = null;
  }
  if (!record || (refParam && record.refNo !== refParam)) {
    try {
      const res = await fetch("./mock-cif-data.json");
      if (res.ok) {
        const data = await res.json();
        record = (data.indexTransactions || []).find((t) => t.refNo === refParam) || null;
      }
    } catch (_) {
      record = null;
    }
  }
  if (!record) return;

  // 1. Update page heading/subtitle
  const titleEl = document.querySelector(".qt-title");
  const subtitleEl = document.querySelector(".qt-subtitle");
  if (titleEl) titleEl.textContent = "แก้ไขใบเสนอราคา";
  if (subtitleEl) subtitleEl.textContent = `หมายเลขรายการ (Ref. No.) : ${record.refNo} · สถานะ : ${record.status}`;

  // 2. Plan, Coverage, Term, Premium
  const planCode = /^MRTA/i.test(record.plan || "") ? "MRTA" : "MLTA";
  if (planSelect) {
    planSelect.value = planCode;
    projectRow.hidden = planCode !== "MLTA";
  }
  const covNum = Number(String(record.coverage || "100000").replace(/,/g, "")) || 100000;
  if (coverageInput) coverageInput.value = covNum.toLocaleString("en-US");
  const termMatch = String(record.term || "5").match(/\d+/);
  if (termSelect && termMatch) termSelect.value = termMatch[0];
  if (sumCoverage) sumCoverage.textContent = record.coverage || formatMoney(covNum);
  if (sumTerm) sumTerm.textContent = record.term || `${termSelect?.value || 5} ปี`;
  if (sumPremium && record.premium) sumPremium.textContent = record.premium;

  // 3. Customer Info (CIF)
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };
  setText("cif-prefix", record.prefix);
  setText("cif-first", record.firstName);
  setText("cif-last", record.lastName);
  setText("cif-id", record.idCard);
  setText("cif-dob", record.dob);
  const cifInputEl = document.getElementById("cif-input");
  if (cifInputEl && record.idCard) cifInputEl.value = record.idCard;
  const phoneEl = document.getElementById("phone-input");
  if (phoneEl && record.phone) phoneEl.value = record.phone;
  const loanEl = document.getElementById("loan-acc-input");
  if (loanEl && record.loanAcc) loanEl.value = record.loanAcc;

  // 4. Broker
  const brokerSel = document.getElementById("broker-select");
  if (brokerSel && record.broker) {
    const opt = Array.from(brokerSel.options).find((o) => o.text.trim() === record.broker.trim());
    if (opt) {
      brokerSel.value = opt.value;
      const [lic, exp] = opt.value.split("|");
      setText("broker-lic", lic);
      setText("broker-exp", exp);
    }
  }

  // 5. Insurer
  if (record.insurer) {
    const cleanInsurer = record.insurer.replace(/^บมจ\.\s*/, "").trim();
    const radio = Array.from(insurerRadios).find((r) => r.value === cleanInsurer);
    if (radio) radio.checked = true;
  }

  // 6. Payment Method
  const isSpin = /SPIN/i.test(record.paymentMethod || "");
  const payRadio = document.querySelector(`input[name="payMethod"][value="${isSpin ? "SPIN" : "PAYMENT"}"]`);
  if (payRadio) {
    payRadio.checked = true;
    document.getElementById("opt-pay-spin")?.classList.toggle("is-selected", isSpin);
    document.getElementById("opt-pay-counter")?.classList.toggle("is-selected", !isSpin);
    if (spinFields) spinFields.hidden = !isSpin;
    if (isSpin && spinAccountEl) {
      const accMatch = String(record.paymentMethod || "").match(/\d{10,12}/);
      if (accMatch) spinAccountEl.value = accMatch[0];
    }
  }

  // 7. Sync Summary Doc Ref No.
  if (record.refNo) sdState.refNo = record.refNo;

  showToast(`โหลดข้อมูลรายการ ${record.refNo} สำหรับแก้ไขแล้ว`);
})();
