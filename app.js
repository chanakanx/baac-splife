// Mock Data ตรงตามภาพหน้าจอ 01-Landing & 02-Landing ใน Figma
const TRANSACTIONS = [
  {
    refNo: "QUOTE-2026112400008",
    idCard: "1-1001-00008-01-1",
    firstName: "กิตติพงศ์",
    lastName: "วัฒนศิริกุลไพศาล",
    phone: "061-639-9191",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "บมจ. ไทยประกันชีวิต",
    status: "สร้างใบเสนอราคา",
    statusClass: "status-quote",
    currentStep: 1,
    deadlineNote: "รอจัดทำใบคำขอ",
  },
  {
    refNo: "100167000017",
    idCard: "6-5219-10944-89-5",
    firstName: "ปภาวรินทร์",
    lastName: "รัตนมหาศิริกุล",
    phone: "080-456-7890",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "อาคเนย์ประกันชีวิต",
    status: "สร้างใบคำขอ",
    statusClass: "status-app-create",
    currentStep: 5,
    deadlineNote: "เหลือ 2 วัน · ครบกำหนด 4 ธ.ค. 2569",
  },
  {
    refNo: "100167000020",
    idCard: "1-1001-00020-03-4",
    firstName: "พงศกร",
    lastName: "สุวรรณวัฒนไพศาลกุล",
    phone: "090-567-8901",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "เมืองไทยประกันชีวิต",
    status: "บันทึกใบคำขอ",
    statusClass: "status-app-save",
    currentStep: 3,
    deadlineNote: "รอชำระเงิน",
  },
  {
    refNo: "100167000024",
    idCard: "1-1001-00024-04-5",
    firstName: "ชญานิศา",
    lastName: "ธนสิริวัฒนากร",
    phone: "060-678-9012",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "ไทยสมุทรประกันชีวิต",
    status: "ยกเลิกใบคำขอ",
    statusClass: "status-cancel",
    currentStep: 3,
    deadlineNote: "ยกเลิกรายการแล้ว",
  },
  {
    refNo: "100167000032",
    idCard: "1-1001-00032-05-6",
    firstName: "ธีรภัทร",
    lastName: "มหัทธนวรากุลไพศาล",
    phone: "080-789-0123",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "อาคเนย์ประกันชีวิต",
    status: "ชำระเงินแล้ว",
    statusClass: "status-paid",
    currentStep: 4,
    deadlineNote: "ชำระวันที่ 27 พ.ย. 2569",
  },
  {
    refNo: "QUOTE-2026112400012",
    idCard: "1-1001-00012-06-7",
    firstName: "ณัฐกานต์",
    lastName: "ศิริวัฒนเมธากุล",
    phone: "090-234-5678",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "บมจ. ไทยประกันชีวิต",
    status: "สร้างใบเสนอราคา",
    statusClass: "status-quote",
    currentStep: 1,
    deadlineNote: "รอจัดทำใบคำขอ",
  },
  {
    refNo: "100167000038",
    idCard: "1-1001-00038-07-8",
    firstName: "กัญญาวีร์",
    lastName: "พิพัฒน์ศิริวัฒนกุล",
    phone: "095-890-1234",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "อาคเนย์ประกันชีวิต",
    status: "รอใบคำขอ",
    statusClass: "status-waiting",
    currentStep: 5,
    deadlineNote: "เหลือ 2 วัน · ครบกำหนด 4 ธ.ค. 2569",
  },
  {
    refNo: "100167000044",
    idCard: "1-1001-00044-08-9",
    firstName: "ณัฐพงศ์",
    lastName: "อัครมหาธนทรัพย์กุล",
    phone: "063-901-2345",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "เมืองไทยประกันชีวิต",
    status: "บริษัทรับใบคำขอ",
    statusClass: "status-received",
    currentStep: 6,
    deadlineNote: "อยู่ระหว่างพิจารณารับประกัน",
  },
  {
    refNo: "100167000042",
    idCard: "1-1001-00042-09-0",
    firstName: "ธนภัทร",
    lastName: "เจริญทรัพย์วัฒนานนท์",
    phone: "065-345-6789",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "ไทยสมุทรประกันชีวิต",
    status: "อนุมัติกรมธรรม์",
    statusClass: "status-approved",
    currentStep: 7,
    deadlineNote: "เลขกรมธรรม์ 69-00142",
  },
  {
    refNo: "100167000018",
    idCard: "1-1001-00018-10-1",
    firstName: "สิริกัญญา",
    lastName: "วรเศรษฐธนวัฒนานนท์",
    phone: "090-234-5678",
    receivedAt: "26/11/2569 15.39",
    branch: "ศูนย์ราชการเฉลิมพระ...",
    insurer: "บมจ. ไทยประกันชีวิต",
    status: "ไม่อนุมัติกรมธรรม์",
    statusClass: "status-rejected",
    currentStep: 7,
    deadlineNote: "ไม่ผ่านเกณฑ์พิจารณารับประกัน",
  },
];

const WORKFLOW_STEPS = [
  { title: "สร้างใบเสนอราคา", desc: "QT-000128 · 27 พ.ย. 2569" },
  { title: "สร้างใบคำขอ", desc: "APP-000128 · 27 พ.ย. 2569" },
  { title: "บันทึกใบคำขอ", desc: "27 พ.ย. 2569 · 10:05 น." },
  { title: "ชำระเงินแล้ว", desc: "ชำระวันที่ 27 พ.ย. 2569" },
  { title: "รอใบคำขอ (7 วัน)", desc: "เหลือ 2 วัน : ครบกำหนด 4 ธ.ค. 2569" },
  { title: "บริษัทรับใบคำขอ", desc: "ยังไม่ถึงขั้นตอนนี้" },
  { title: "ผลพิจารณากรรมธรรม์", desc: "ยังไม่ถึงขั้นตอนนี้" },
];

const state = {
  currentPage: 1,
  searchType: "",
  query: "",
  filtered: [...TRANSACTIONS],
};

const tableBody = document.getElementById("table-body");
const pageNumbersEl = document.getElementById("page-numbers");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const trackingDialog = document.getElementById("tracking-dialog");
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

function renderTable() {
  if (state.filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align:center; padding: 36px 16px; color: #777777;">
          ไม่พบข้อมูลที่ค้นหา
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = state.filtered
    .map(
      (row) => `
      <tr>
        <td data-label="Ref. No.">${row.refNo}</td>
        <td data-label="ชื่อ">${row.firstName}</td>
        <td data-label="นามสกุล">${row.lastName}</td>
        <td data-label="เบอร์โทรศัพท์">${row.phone}</td>
        <td data-label="วันที่รับเรื่อง">${row.receivedAt}</td>
        <td data-label="ชื่อสาขาธนาคาร">${row.branch}</td>
        <td data-label="สถานะ">
          <span class="status-label ${row.statusClass}">${row.status}</span>
        </td>
        <td data-label="จัดการ" class="col-actions">
          <div class="action-group">
            <button type="button" class="icon-btn" data-action="track" data-ref="${row.refNo}" title="ติดตามใบคำขอ" aria-label="ติดตามใบคำขอ ${row.refNo}">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M11 0C4.92708 0 0 4.92708 0 11C0 17.0729 4.92708 22 11 22C17.0729 22 22 17.0729 22 11C22 4.92708 17.0729 0 11 0ZM16.7979 15.3771C14.3917 18.5854 9.83125 19.2271 6.62292 16.7979C6.62292 16.7979 6.62292 16.7979 6.6 16.7979C6.1875 16.4771 6.09583 15.8583 6.43958 15.4458C6.76042 15.0333 7.37917 14.9417 7.79167 15.2854C8.70833 15.9729 9.85417 16.3625 11 16.3625C13.9104 16.3396 16.2479 13.9792 16.2708 11.0917C16.3167 8.13542 13.9333 5.72917 11 5.68333C9.4875 5.68333 8.04375 6.325 7.03542 7.44792C6.30208 8.27291 5.84375 9.30416 5.70625 10.4042L5.79792 10.3354C6.1875 9.99167 6.80625 10.0146 7.15 10.4271C7.49375 10.8167 7.47083 11.4354 7.05833 11.7792L5.24792 13.3604C4.85833 13.7042 4.23958 13.6812 3.89583 13.2687L2.31458 11.4583C1.97083 11.0687 1.99375 10.45 2.40625 10.1062C2.79583 9.7625 3.41458 9.78542 3.75833 10.1979C4.17083 6.53125 7.26458 3.73542 10.9771 3.73542C14.9875 3.73542 18.2417 6.98958 18.2417 11C18.2417 12.5812 17.7375 14.1167 16.775 15.3771H16.7979ZM13.0854 10.0375C13.6125 10.0375 14.0479 10.4729 14.0479 11C14.0479 11.5271 13.6125 11.9625 13.0854 11.9625H10.9771C10.45 11.9625 10.0146 11.5271 10.0146 11V8.27292C10.0146 7.74583 10.45 7.31042 10.9771 7.31042C11.5042 7.31042 11.9396 7.74583 11.9396 8.27292V10.0375H13.0625H13.0854Z" fill="#333333"/>
              </svg>
            </button>
            <button type="button" class="icon-btn" data-action="view" data-ref="${row.refNo}" title="ดูรายละเอียด" aria-label="ดูรายละเอียด ${row.refNo}">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M11 0C17.0751 0 22 4.92487 22 11C22 17.0751 17.0751 22 11 22C4.92487 22 0 17.0751 0 11C0 4.92487 4.92487 0 11 0ZM10.9961 4.40039C7.47983 4.40039 4.49152 6.67213 3.4043 9.83496C3.2666 10.2357 3.26665 10.6716 3.4043 11.0723C4.49139 14.2354 7.47966 16.5078 10.9961 16.5078C14.5124 16.5077 17.5009 14.2353 18.5879 11.0723C18.7255 10.6717 18.7256 10.2356 18.5879 9.83496C17.5008 6.67213 14.5123 4.40047 10.9961 4.40039ZM10.9961 6.6709C13.0856 6.671 14.7793 8.36458 14.7793 10.4541C14.7793 12.5436 13.0856 14.2372 10.9961 14.2373C8.90652 14.2373 7.21194 12.5437 7.21191 10.4541C7.21191 8.36451 8.90651 6.6709 10.9961 6.6709ZM10.9961 8.35254C9.83521 8.35254 8.89355 9.29322 8.89355 10.4541C8.89358 11.615 9.83523 12.5557 10.9961 12.5557C12.1569 12.5556 13.0976 11.6149 13.0977 10.4541C13.0977 9.29328 12.1569 8.35264 10.9961 8.35254Z" fill="#333333"/>
              </svg>
            </button>
            <button type="button" class="icon-btn" data-action="edit" data-ref="${row.refNo}" title="แก้ไขข้อมูล" aria-label="แก้ไขข้อมูล ${row.refNo}">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M11 0C17.0751 0 22 4.92487 22 11C22 17.0751 17.0751 22 11 22C4.92487 22 0 17.0751 0 11C0 4.92487 4.92487 0 11 0ZM5.5 14.209V16.5H7.79102L14.5488 9.73633L12.2578 7.44434L5.5 14.209ZM14.8916 5.67871C14.6656 5.44047 14.2686 5.44059 14.0303 5.67871L12.9053 6.79688L15.1973 9.08789L16.3994 7.87402C16.5559 7.63526 16.5298 7.30625 16.3213 7.1084L14.8916 5.67871Z" fill="#333333"/>
              </svg>
            </button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderPagination() {
  const pages = [1, 2, 3, 4, 5];
  pageNumbersEl.innerHTML =
    pages
      .map(
        (p) =>
          `<button type="button" class="page-num ${p === state.currentPage ? "is-active" : ""}" data-page="${p}">${p}</button>`
      )
      .join("") +
    `<span class="page-ellipsis" aria-hidden="true">••••</span>` +
    `<button type="button" class="page-num ${state.currentPage === 10 ? "is-active" : ""}" data-page="10">10</button>`;
}

function openTrackingModal(refNo) {
  const item = TRANSACTIONS.find((t) => t.refNo === refNo);
  if (!item) return;

  document.getElementById("dialog-subtitle").textContent = `${item.refNo} : ${item.insurer}`;
  document.getElementById("dialog-status-value").textContent = item.status === "สร้างใบคำขอ" ? "รอใบคำขอ" : item.status;
  document.getElementById("dialog-status-sub").textContent = item.deadlineNote;

  const activeStep = item.currentStep;
  const timelineHtml = WORKFLOW_STEPS.map((st, idx) => {
    const stepNum = idx + 1;
    let cls = "is-pending";
    if (stepNum < activeStep) cls = "is-done";
    else if (stepNum === activeStep) cls = "is-current";

    let desc = st.desc;
    if (stepNum > activeStep) desc = "ยังไม่ถึงขั้นตอนนี้";
    else if (stepNum === activeStep && item.deadlineNote) desc = item.deadlineNote;

    return `
      <li class="timeline-item ${cls}">
        <span class="timeline-badge">${stepNum}</span>
        <div>
          <div class="timeline-step-title">${st.title}</div>
          <div class="timeline-step-desc">${desc}</div>
        </div>
      </li>
    `;
  }).join("");

  document.getElementById("dialog-timeline").innerHTML = timelineHtml;
  trackingDialog.showModal();
}

// Search & Filter Events
searchForm.addEventListener("change", (e) => {
  if (e.target.name === "searchType") {
    state.searchType = e.target.value;
  }
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    state.filtered = [...TRANSACTIONS];
  } else {
    state.filtered = TRANSACTIONS.filter((row) => {
      if (state.searchType === "idCard") return row.idCard.replace(/-/g, "").includes(q.replace(/-/g, ""));
      if (state.searchType === "firstName") return row.firstName.toLowerCase().includes(q);
      if (state.searchType === "lastName") return row.lastName.toLowerCase().includes(q);
      if (state.searchType === "refNo") return row.refNo.toLowerCase().includes(q);
      return (
        row.refNo.toLowerCase().includes(q) ||
        row.firstName.toLowerCase().includes(q) ||
        row.lastName.toLowerCase().includes(q) ||
        row.idCard.replace(/-/g, "").includes(q.replace(/-/g, ""))
      );
    });
  }
  renderTable();
  showToast(`พบข้อมูลทั้งหมด ${state.filtered.length} รายการ`);
});

// Table Row Actions
tableBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action, ref } = btn.dataset;
  if (action === "track") openTrackingModal(ref);
  else if (action === "view") showToast(`เปิดดูรายละเอียดรายการ ${ref}`);
  else if (action === "edit") showToast(`เปิดแก้ไขรายการ ${ref}`);
});

// Pagination Events
document.querySelector(".pagination").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-page]");
  if (!btn) return;
  const val = btn.dataset.page;
  if (val === "prev") state.currentPage = Math.max(1, state.currentPage - 1);
  else if (val === "next") state.currentPage = Math.min(10, state.currentPage + 1);
  else state.currentPage = Number(val);
  renderPagination();
});

// Modal Close
document.getElementById("dialog-close-btn").addEventListener("click", () => {
  trackingDialog.close();
});
trackingDialog.addEventListener("click", (e) => {
  if (e.target === trackingDialog) trackingDialog.close();
});

// Header & Calc buttons
document.getElementById("calc-btn").addEventListener("click", () => {
  window.location.href = "./calculator.html";
});
document.querySelectorAll("[data-nav-toast]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(`กำลังไปที่หน้า: ${el.dataset.navToast}`);
  });
});

// Responsive Navbar Popover Sync
const header = document.querySelector(".site-header");
const siteMenu = document.getElementById("site-menu");
function syncNavLayout() {
  const isNarrow = window.innerWidth <= 1100;
  header.classList.toggle("is-wide", !isNarrow);
  if (isNarrow) {
    siteMenu.setAttribute("popover", "auto");
  } else {
    siteMenu.removeAttribute("popover");
  }
}
window.addEventListener("resize", syncNavLayout);
syncNavLayout();

// Initial Render
renderTable();
renderPagination();
