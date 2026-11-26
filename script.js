/* ---------- Sample data (edit freely) ---------- */
const COURSES = [
  { id: "elec", name: "Electrical Wiring and Repair", field: "Technical", weeks: 16, placed: 92,
    modules: ["Electrical safety", "Circuits and wiring", "Switchboards and fittings", "Fault finding", "Customer site practice"],
    skills: ["Reads a basic circuit diagram", "Uses a multimeter correctly", "Wires a switchboard safely", "Finds and fixes a common fault", "Follows lockout safety steps"],
    practicals: ["Wire a two-way lighting circuit", "Diagnose a tripped MCB", "Install a ceiling fan"] },
  { id: "net", name: "Computer Hardware and Networking", field: "IT", weeks: 12, placed: 88,
    modules: ["PC parts and assembly", "Operating system setup", "LAN cabling", "Router and Wi-Fi setup", "Troubleshooting"],
    skills: ["Assembles a desktop PC", "Installs an operating system", "Crimps an Ethernet cable", "Configures a Wi-Fi router", "Diagnoses boot problems"],
    practicals: ["Build and boot a PC from parts", "Set up a small office network", "Recover a PC that will not start"] },
  { id: "tail", name: "Tailoring and Garment Making", field: "Craft", weeks: 14, placed: 81,
    modules: ["Measurements and patterns", "Machine stitching", "Garment construction", "Finishing and quality check"],
    skills: ["Takes accurate body measurements", "Cuts fabric from a pattern", "Operates a sewing machine", "Stitches a shirt or kurta", "Checks seams and finish"],
    practicals: ["Stitch a school shirt", "Alter a trouser hem and waist", "Make a pattern from measurements"] },
  { id: "weld", name: "Welding and Fabrication", field: "Technical", weeks: 20, placed: 90,
    modules: ["Workshop safety", "Arc welding basics", "MIG welding", "Reading fabrication drawings", "Inspection"],
    skills: ["Wears and checks safety gear", "Strikes a steady arc", "Welds a butt joint", "Reads a fabrication drawing", "Inspects weld quality"],
    practicals: ["Weld a flat butt joint", "Fabricate a small gate frame", "Pass a visual weld inspection"] },
  { id: "retail", name: "Retail and Customer Service", field: "Service", weeks: 8, placed: 94,
    modules: ["Customer communication", "Billing and POS systems", "Stock handling", "Handling complaints"],
    skills: ["Greets and helps customers politely", "Operates a billing system", "Counts and records stock", "Handles a complaint calmly", "Keeps the shelf area tidy"],
    practicals: ["Complete a bill with a discount", "Role-play a refund request", "Reconcile a stock count"] },
  { id: "office", name: "Data Entry and Office Skills", field: "IT", weeks: 10, placed: 85,
    modules: ["Typing and keyboard skills", "Spreadsheets", "Email and documents", "Basic bookkeeping"],
    skills: ["Types 30 words per minute", "Builds a simple spreadsheet", "Uses formulas for totals", "Writes a clear business email", "Records daily accounts"],
    practicals: ["Enter 200 records with under 2% errors", "Make a monthly expense sheet", "Draft and send a formal email"] },
];

const JOBS = [
  { id: 1, role: "Junior Electrician", employer: "BrightGrid Services", city: "Ludhiana", pay: "₹16,000 to 20,000 / month", course: "elec", posted: "2 days ago" },
  { id: 2, role: "Maintenance Technician Trainee", employer: "Navkar Industries", city: "Jalandhar", pay: "₹15,000 to 18,000 / month", course: "elec", posted: "5 days ago" },
  { id: 3, role: "IT Support Associate", employer: "Pixelnet Solutions", city: "Chandigarh", pay: "₹17,000 to 22,000 / month", course: "net", posted: "1 day ago" },
  { id: 4, role: "Network Installation Helper", employer: "FiberLine Telecom", city: "Amritsar", pay: "₹14,000 to 18,000 / month", course: "net", posted: "1 week ago" },
  { id: 5, role: "Machine Operator, Garments", employer: "Satluj Apparels", city: "Ludhiana", pay: "₹13,000 to 17,000 / month", course: "tail", posted: "3 days ago" },
  { id: 6, role: "Welder Fitter", employer: "Ironcraft Fabricators", city: "Phagwara", pay: "₹18,000 to 24,000 / month", course: "weld", posted: "4 days ago" },
  { id: 7, role: "Sales Associate", employer: "UrbanMart Retail", city: "Jalandhar", pay: "₹12,000 to 16,000 / month", course: "retail", posted: "Today" },
  { id: 8, role: "Billing Executive", employer: "FreshBasket Stores", city: "Phagwara", pay: "₹13,000 to 17,000 / month", course: "retail", posted: "2 days ago" },
  { id: 9, role: "Data Entry Operator", employer: "Medilink Health", city: "Chandigarh", pay: "₹14,000 to 18,000 / month", course: "office", posted: "6 days ago" },
];

/* ---------- Helpers ---------- */
const $ = (s) => document.querySelector(s);
const course = (id) => COURSES.find((c) => c.id === id);
const FIELDS = ["All fields", ...new Set(COURSES.map((c) => c.field))];

function store(key, fallback, value) {
  try {
    if (value === undefined) return JSON.parse(localStorage.getItem(key)) ?? fallback;
    localStorage.setItem(key, JSON.stringify(value));
  } catch { return fallback; }
  return value;
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function fillSelect(sel, items, valueFn, labelFn) {
  sel.innerHTML = "";
  items.forEach((i) => {
    const o = el("option", "", labelFn(i));
    o.value = valueFn(i);
    sel.appendChild(o);
  });
}

/* ---------- Stats ---------- */
$("#s-courses").textContent = COURSES.length;
$("#s-rate").textContent = Math.round(COURSES.reduce((s, c) => s + c.placed, 0) / COURSES.length) + "%";
$("#s-jobs").textContent = JOBS.length;

/* ---------- Course catalog ---------- */
function renderCourses() {
  const q = $("#c-search").value.trim().toLowerCase();
  const f = $("#c-field").value;
  const list = $("#course-list");
  list.innerHTML = "";
  const shown = COURSES.filter((c) =>
    (f === FIELDS[0] || c.field === f) && (!q || (c.name + " " + c.modules.join(" ")).toLowerCase().includes(q)));
  $("#course-empty").hidden = shown.length > 0;

  shown.forEach((c) => {
    const card = el("article", "card");
    card.appendChild(el("span", "tag", c.field));
    card.appendChild(el("h3", "", c.name));
    card.appendChild(el("p", "meta", `${c.weeks} weeks · ${c.modules.length} modules`));

    const rate = el("div", "rate");
    rate.append(el("span", "", "Placement rate"), el("span", "", `${c.placed}% Placed`));
    const bar = el("div", "bar");
    const fill = el("i");
    fill.style.width = c.placed + "%";
    bar.appendChild(fill);
    bar.setAttribute("role", "img");
    bar.setAttribute("aria-label", `${c.placed} percent of graduates placed`);
    card.append(rate, bar);

    const det = el("details");
    det.appendChild(el("summary", "", "Curriculum modules"));
    const ol = el("ol");
    c.modules.forEach((m) => ol.appendChild(el("li", "", m)));
    det.appendChild(ol);
    card.appendChild(det);

    const btn = el("button", "btn small", "Enroll in this course");
    btn.type = "button";
    btn.onclick = () => { $("#e-course").value = c.id; location.hash = "enroll"; $("#e-name").focus({ preventScroll: true }); };
    card.appendChild(btn);
    list.appendChild(card);
  });
}

/* ---------- Enrollment ---------- */
const goal = $("#e-goal");
goal.addEventListener("input", () => { $("#goal-count").textContent = `${goal.value.length} / 200`; });

$("#enroll-form").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const v = (id) => $(id).value.trim();
  const err = $("#e-error");
  const age = Number(v("#e-age"));
  let msg = "", bad = null;
  if (v("#e-name").length < 3) { msg = "Enter your full name (at least 3 characters)."; bad = "#e-name"; }
  else if (!(age >= 15 && age <= 35)) { msg = "Age must be between 15 and 35."; bad = "#e-age"; }
  else if (!/^[0-9]{10}$/.test(v("#e-phone"))) { msg = "Phone number must be exactly 10 digits."; bad = "#e-phone"; }
  else if (!/^\S+@\S+\.\S+$/.test(v("#e-email"))) { msg = "Enter a valid email address."; bad = "#e-email"; }
  else if (!v("#e-edu")) { msg = "Select your highest education."; bad = "#e-edu"; }
  else if (v("#e-goal").length < 10) { msg = "Tell us your career goal in at least 10 characters."; bad = "#e-goal"; }
  else if (v("#e-goal").length > 200) { msg = "Keep your career goal under 200 characters."; bad = "#e-goal"; }

  document.querySelectorAll(".bad").forEach((n) => n.classList.remove("bad"));
  err.textContent = msg;
  if (msg) { $(bad).classList.add("bad"); $(bad).focus(); return; }

  const list = store("sb-enrollments", []);
  if (list.some((e) => e.email.toLowerCase() === v("#e-email").toLowerCase() && e.course === v("#e-course"))) {
    err.textContent = "This email is already enrolled in that course.";
    return;
  }
  const rec = { id: "SB-" + String(list.length + 1).padStart(4, "0"), name: v("#e-name"), email: v("#e-email"), course: v("#e-course") };
  list.push(rec);
  store("sb-enrollments", [], list);

  const box = $("#e-done");
  box.textContent = `Welcome, ${rec.name}. You are enrolled in ${course(rec.course).name}. Your enrollment ID is ${rec.id}.`;
  box.hidden = false;
  ev.target.reset();
  goal.dispatchEvent(new Event("input"));
  toast("Enrollment saved");
});

/* ---------- Skill checklist + assessment ---------- */
function renderSkills() {
  const c = course($("#k-course").value);
  const saved = store("sb-skills-" + c.id, { checks: [], scores: [] });
  const list = $("#k-list"), prac = $("#k-practicals");
  list.innerHTML = ""; prac.innerHTML = "";

  c.skills.forEach((s, i) => {
    const li = el("li"), lab = el("label");
    const cb = el("input"); cb.type = "checkbox"; cb.checked = !!saved.checks[i];
    cb.addEventListener("change", () => { saved.checks[i] = cb.checked; store("sb-skills-" + c.id, null, saved); updateScore(c, saved); });
    lab.append(cb, el("span", "", s));
    li.appendChild(lab); list.appendChild(li);
  });

  c.practicals.forEach((p, i) => {
    const box = el("div", "prac"), lab = el("label");
    const rng = el("input"); rng.type = "range"; rng.min = 0; rng.max = 10; rng.value = saved.scores[i] ?? 0;
    const out = el("output", "", rng.value + "/10");
    rng.addEventListener("input", () => { out.textContent = rng.value + "/10"; saved.scores[i] = Number(rng.value); store("sb-skills-" + c.id, null, saved); updateScore(c, saved); });
    lab.append(el("span", "", p), rng, out);
    box.appendChild(lab); prac.appendChild(box);
  });
  updateScore(c, saved);
}

function updateScore(c, saved) {
  const done = c.skills.filter((_, i) => saved.checks[i]).length;
  const pct = Math.round((done / c.skills.length) * 100);
  const total = c.practicals.reduce((s, _, i) => s + (saved.scores[i] || 0), 0);
  const avg = total / c.practicals.length;
  const ok = pct >= 80 && avg >= 7;

  const box = $("#k-score");
  box.innerHTML = "";
  const a = el("div"); a.append(el("b", "", `${done} of ${c.skills.length}`), "skills checked (" + pct + "%)");
  const b = el("div"); b.append(el("b", "", avg.toFixed(1) + " / 10"), "practical average");
  const r = el("span", "badge" + (ok ? " ok" : ""), ok ? "Competent: ready for placement" : "In progress: need 80% skills and 7.0 practical average");
  box.append(a, b, r);
}

/* ---------- Job board ---------- */
function renderJobs() {
  const q = $("#j-search").value.trim().toLowerCase();
  const f = $("#j-field").value;
  const applied = store("sb-applied", []);
  const list = $("#job-list");
  list.innerHTML = "";
  const shown = JOBS.filter((j) => {
    const c = course(j.course);
    return (f === FIELDS[0] || c.field === f) && (!q || (j.role + j.employer + j.city).toLowerCase().includes(q));
  });
  $("#job-empty").hidden = shown.length > 0;

  shown.forEach((j) => {
    const card = el("article", "card");
    card.appendChild(el("span", "tag", course(j.course).name));
    card.appendChild(el("h3", "", j.role));
    card.appendChild(el("p", "meta", `${j.employer} · ${j.city}`));
    card.appendChild(el("p", "pay", j.pay));
    card.appendChild(el("p", "meta", "Posted " + j.posted));
    const isDone = applied.includes(j.id);
    const btn = el("button", "btn small", isDone ? "Applied" : "Apply");
    btn.type = "button"; btn.disabled = isDone;
    btn.onclick = () => { applied.push(j.id); store("sb-applied", [], applied); toast(`Application sent to ${j.employer}`); renderJobs(); };
    card.appendChild(btn);
    list.appendChild(card);
  });
}

/* ---------- Init ---------- */
["#c-field", "#j-field"].forEach((s) => fillSelect($(s), FIELDS, (x) => x, (x) => x));
["#e-course", "#k-course"].forEach((s) => fillSelect($(s), COURSES, (c) => c.id, (c) => c.name));
$("#c-search").addEventListener("input", renderCourses);
$("#c-field").addEventListener("change", renderCourses);
$("#j-search").addEventListener("input", renderJobs);
$("#j-field").addEventListener("change", renderJobs);
$("#k-course").addEventListener("change", renderSkills);
renderCourses(); renderSkills(); renderJobs();
