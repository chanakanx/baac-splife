// Interactive logic for calculator.html (adapted from SP Life calculator)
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

const planEl = document.getElementById("calc-plan");
const dayEl = document.getElementById("calc-day");
const monthEl = document.getElementById("calc-month");
const yearEl = document.getElementById("calc-year");
const sumEl = document.getElementById("calc-sum");
const sumHelper = document.getElementById("calc-sum-helper");
const termEl = document.getElementById("calc-term");
const termHelper = document.getElementById("calc-term-helper");
const resultDialog = document.getElementById("calc-result-dialog");

// Populate Day (01-31), Month (01-12), Year BE (2549 down to 2510)
for (let d = 1; d <= 31; d += 1) {
  const v = String(d).padStart(2, "0");
  dayEl.insertAdjacentHTML("beforeend", `<option value="${v}">${v}</option>`);
}
for (let m = 1; m <= 12; m += 1) {
  const v = String(m).padStart(2, "0");
  monthEl.insertAdjacentHTML("beforeend", `<option value="${v}">${v}</option>`);
}
for (let y = 2549; y >= 2510; y -= 1) {
  yearEl.insertAdjacentHTML("beforeend", `<option value="${y}">${y}</option>`);
}

let computedAge = null;

function clearFieldError(el) {
  if (!el) return;
  el.classList.remove("is-invalid");
  if (el.dataset.origPlaceholder !== undefined) {
    el.placeholder = el.dataset.origPlaceholder;
    delete el.dataset.origPlaceholder;
  }
  if (el.tagName === "SELECT" && el.options[0]?.dataset.origText !== undefined) {
    el.options[0].textContent = el.options[0].dataset.origText;
    delete el.options[0].dataset.origText;
  }
  const container = el.closest(".qt-field") || el.parentElement;
  const err = container?.querySelector(".field-error");
  if (err) err.remove();
}

function setFieldError(el, msg) {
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
  if (!container) return;
  let err = container.querySelector(".field-error");
  if (!err) {
    err = document.createElement("span");
    err.className = "field-error";
    container.appendChild(err);
  }
  err.textContent = `⚠ ${msg}`;
}

const MIN_SUM = 50000;
const MAX_SUM = 100000000;

function isValidCalendarDateBE(d, m, beY) {
  const day = Number(d);
  const month = Number(m);
  const ceYear = Number(beY) - 543;
  if (!day || !month || ceYear < 1900 || month < 1 || month > 12) return false;
  const dt = new Date(ceYear, month - 1, day);
  return dt.getFullYear() === ceYear && dt.getMonth() === month - 1 && dt.getDate() === day;
}

function calcAgeFromBE(day, month, beYear) {
  const ceYear = Number(beYear) - 543;
  const today = new Date();
  let age = today.getFullYear() - ceYear;
  const mDiff = today.getMonth() + 1 - Number(month);
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < Number(day))) {
    age -= 1;
  }
  return age;
}

function updateDobAndTerms() {
  const d = dayEl.value;
  const m = monthEl.value;
  const y = yearEl.value;

  if (d && m && y) {
    if (!isValidCalendarDateBE(d, m, y)) {
      computedAge = null;
      termEl.innerHTML = `<option value="">กรุณากรอก</option>`;
      termEl.disabled = true;
      termHelper.hidden = false;
      setFieldError(dayEl, "วันที่เกิดไม่ถูกต้องตามปฏิทิน");
      return;
    }
    computedAge = calcAgeFromBE(d, m, y);
    const prevTerm = termEl.value;
    termEl.innerHTML = `<option value="">กรุณากรอก</option>`;
    for (let yr = 1; yr <= 20; yr += 1) {
      termEl.insertAdjacentHTML("beforeend", `<option value="${yr}">${yr} ปี</option>`);
    }
    if (prevTerm && Number(prevTerm) <= 20) termEl.value = prevTerm;
    termEl.disabled = false;
    termHelper.hidden = true;
    clearFieldError(dayEl);
  } else {
    computedAge = null;
    termEl.innerHTML = `<option value="">กรุณากรอก</option>`;
    termEl.disabled = true;
    termHelper.hidden = false;
  }
}

// 1. Plan change -> enable DOB & show minimum sum helper
planEl.addEventListener("change", () => {
  const hasPlan = Boolean(planEl.value);
  dayEl.disabled = !hasPlan;
  monthEl.disabled = !hasPlan;
  yearEl.disabled = !hasPlan;
  sumHelper.hidden = !hasPlan;
  if (hasPlan) clearFieldError(planEl);
  if (!hasPlan) {
    dayEl.value = "";
    monthEl.value = "";
    yearEl.value = "";
    updateDobAndTerms();
  }
});

// 2. DOB change
[dayEl, monthEl, yearEl].forEach((el) => {
  el.addEventListener("change", () => {
    clearFieldError(el);
    updateDobAndTerms();
  });
});

// 3. Gender change
document.querySelectorAll('input[name="calcGender"]').forEach((r) => {
  r.addEventListener("change", () => {
    const err = document.getElementById("calc-gender-field").querySelector(".field-error");
    if (err) err.remove();
  });
});

// 4. Sum insured formatting & blur validation
function parseSum() {
  return Number(sumEl.value.replace(/,/g, "").trim());
}

sumEl.addEventListener("input", () => {
  const val = parseSum();
  if (sumEl.classList.contains("is-invalid") && val >= MIN_SUM && val <= MAX_SUM) {
    clearFieldError(sumEl);
  }
});

sumEl.addEventListener("blur", () => {
  const val = parseSum();
  if (!sumEl.value.trim()) return;
  if (Number.isNaN(val) || val < MIN_SUM) {
    setFieldError(sumEl, "ทุนประกันเริ่มต้น 50,000.00 บาท");
  } else if (val > MAX_SUM) {
    setFieldError(sumEl, "ทุนประกันสูงสุดไม่เกิน 100,000,000.00 บาท");
  } else {
    sumEl.value = val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    clearFieldError(sumEl);
  }
});

termEl.addEventListener("change", () => {
  if (termEl.value) clearFieldError(termEl);
});

// 5. Premium calculation (calibrated to SP Life MLTA: age 36, M, 100k, 10y => 4,124.00)
function computePremium(sumAssurance, years, age, gender) {
  const baseRate10yAge36M = 41.24; // per 1,000 sum assured
  const ageFactor = 1 + (age - 36) * 0.025;
  const genderFactor = gender === "หญิง" ? 0.92 : 1;
  const termFactor = years / 10;
  const rate = baseRate10yAge36M * ageFactor * genderFactor * termFactor;
  return Math.round((sumAssurance / 1000) * rate);
}

// 6. Submit validation + Result modal
document.getElementById("calc-form").addEventListener("submit", (e) => {
  e.preventDefault();
  let firstInvalid = null;

  if (!planEl.value) {
    setFieldError(planEl, "กรุณาเลือกแบบประกัน");
    firstInvalid = firstInvalid || planEl;
  }

  const gender = document.querySelector('input[name="calcGender"]:checked')?.value;
  if (!gender) {
    const gf = document.getElementById("calc-gender-field");
    let err = gf.querySelector(".field-error");
    if (!err) {
      err = document.createElement("span");
      err.className = "field-error";
      gf.appendChild(err);
    }
    err.textContent = "⚠ กรุณาเลือกเพศ";
    firstInvalid = firstInvalid || gf;
  }

  if (planEl.value) {
    if (!dayEl.value) {
      setFieldError(dayEl, "กรุณาเลือกวันเกิด");
      firstInvalid = firstInvalid || dayEl;
    } else if (!monthEl.value) {
      setFieldError(monthEl, "กรุณาเลือกเดือนเกิด");
      firstInvalid = firstInvalid || monthEl;
    } else if (!yearEl.value) {
      setFieldError(yearEl, "กรุณาเลือกปี พ.ศ. เกิด");
      firstInvalid = firstInvalid || yearEl;
    } else if (!isValidCalendarDateBE(dayEl.value, monthEl.value, yearEl.value)) {
      setFieldError(dayEl, "วันที่เกิดไม่ถูกต้องตามปฏิทิน");
      firstInvalid = firstInvalid || dayEl;
    }
  }

  const sumVal = parseSum();
  if (!sumEl.value.trim() || Number.isNaN(sumVal) || sumVal < MIN_SUM) {
    setFieldError(sumEl, "กรุณากรอกทุนประกัน (ขั้นต่ำ 50,000.00 บาท)");
    firstInvalid = firstInvalid || sumEl;
  } else if (sumVal > MAX_SUM) {
    setFieldError(sumEl, "ทุนประกันสูงสุดไม่เกิน 100,000,000.00 บาท");
    firstInvalid = firstInvalid || sumEl;
  }

  if (!termEl.disabled && !termEl.value) {
    setFieldError(termEl, "กรุณากรอกระยะเวลาคุ้มครอง (ปี)");
    firstInvalid = firstInvalid || termEl;
  } else if (termEl.disabled) {
    setFieldError(termEl, "กรุณาเลือกแบบประกันและวันเกิดก่อนเลือกระยะเวลาคุ้มครอง");
    firstInvalid = firstInvalid || termEl;
  }

  if (firstInvalid) {
    showToast("กรุณากรอกข้อมูลที่จำเป็น (*) ให้ครบถ้วน");
    firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const years = Number(termEl.value);
  const premium = computePremium(sumVal, years, computedAge, gender);
  const planText = planEl.options[planEl.selectedIndex].text;

  document.getElementById("calc-res-premium").textContent = premium.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  document.getElementById("res-gender").textContent = gender;
  document.getElementById("res-age").textContent = String(computedAge);
  document.getElementById("res-plan").textContent = planText;
  document.getElementById("res-sum").textContent = sumVal.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  document.getElementById("res-term").textContent = `${years} ปี`;

  clearTimeout(toastTimer);
  toastEl.hidden = true;
  resultDialog.showModal();
});

document.getElementById("btn-recalc").addEventListener("click", () => {
  resultDialog.close();
});

resultDialog.addEventListener("click", (e) => {
  if (e.target === resultDialog) resultDialog.close();
});

document.querySelectorAll("[data-nav-toast]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(`เมนู "${el.dataset.navToast}" (อยู่ระหว่างพัฒนา)`);
  });
});
