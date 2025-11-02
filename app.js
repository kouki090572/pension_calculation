'use strict';
// ========== ユーティリティ ==========
const man = (x) => isFinite(x) ? x.toLocaleString("ja-JP", { maximumFractionDigits: 0 }) + "万円" : "—";
const yen = (x) => isFinite(x) ? x.toLocaleString("ja-JP", { maximumFractionDigits: 0 }) + "円" : "—";
const toYen = (manYen) => Number(manYen) * 10000;

// ========== 要素 ==========
const wantPerMonthEl = document.getElementById("wantPerMonth");
const yearsEl = document.getElementById("years");
const pensionPerMonthEl = document.getElementById("pensionPerMonth");
const calcBtn = document.getElementById("calcBtn");
const resetBtn = document.getElementById("resetBtn");
const errEl = document.getElementById("err");

const resultsSec = document.getElementById("results");
const kpiA = document.getElementById("kpiA");
const kpiAyen = document.getElementById("kpiAyen");
const kpiB = document.getElementById("kpiB");
const kpiByen = document.getElementById("kpiByen");
const kpiC = document.getElementById("kpiC");
const kpiCyen = document.getElementById("kpiCyen");
const kpiD = document.getElementById("kpiD");
const kpiDyen = document.getElementById("kpiDyen");

// 準備プラン
const planSec = document.getElementById("plan");
const yearsToRetireEl = document.getElementById("yearsToRetire");
const expReturnEl = document.getElementById("expReturn");
const calcSavingBtn = document.getElementById("calcSaving");
const savingBox = document.getElementById("savingBox");
const svTargetEl = document.getElementById("svTarget");
const svPerMonthEl = document.getElementById("svPerMonth");

// ========== コア計算 ==========
function validate() {
                    const A = Number(wantPerMonthEl.value);
                    const Y = Number(yearsEl.value);
                    const C = Number(pensionPerMonthEl.value);
                    const ok = [A, Y, C].every(v => isFinite(v) && v >= 0);
                    errEl.hidden = ok;
                    return ok;
}

function computeABCD() {
                    if (!validate()) return;

                    const A_man = Number(wantPerMonthEl.value);      // 万円/月
                    const Y = Number(yearsEl.value);             // 年
                    const C_man = Number(pensionPerMonthEl.value);   // 万円/月

                    const B_man = A_man * 12 * Y;     // 必要総額（万円）
                    const Ctot_man = C_man * 12 * Y;  // 年金総額（万円）
                    const D_man = Math.max(B_man - Ctot_man, 0); // 不足（万円・負なら0）

                    // 表示
                    kpiA.textContent = man(A_man);
                    kpiAyen.textContent = yen(toYen(A_man));

                    kpiB.textContent = man(B_man);
                    kpiByen.textContent = yen(toYen(B_man));

                    kpiC.textContent = man(Ctot_man);
                    kpiCyen.textContent = yen(toYen(Ctot_man));

                    kpiD.textContent = man(D_man);
                    kpiDyen.textContent = yen(toYen(D_man));

                    // セクション表示
                    resultsSec.hidden = false;
                    planSec.hidden = false;

                    // 準備プラン初期化
                    savingBox.hidden = true;
}

function computeSaving() {
                    // D（不足額）を毎月積立で貯める額（将来価値目標）
                    const D_text = kpiD.textContent;
                    if (!D_text || D_text === "—") return;

                    // D（万円）を抽出
                    const D_man = Number((D_text || "0").replace(/[^0-9.]/g, ""));
                    const targetYen = toYen(D_man);

                    const yrs = Number(yearsToRetireEl.value);
                    const rYear = Number(expReturnEl.value) / 100;
                    if (!(isFinite(yrs) && yrs > 0 && isFinite(rYear) && rYear >= 0)) return;

                    const n = Math.round(yrs * 12);           // 月数
                    const r = rYear / 12;                     // 月利
                    const monthly = (r === 0)
                                        ? targetYen / n
                                        : targetYen * (r) / (Math.pow(1 + r, n) - 1);

                    svTargetEl.textContent = yen(targetYen);
                    svPerMonthEl.textContent = yen(Math.ceil(monthly));
                    savingBox.hidden = false;
}

// ========== イベント ==========
calcBtn.addEventListener("click", computeABCD);
resetBtn.addEventListener("click", () => {
                    wantPerMonthEl.value = 25;
                    yearsEl.value = 30;
                    pensionPerMonthEl.value = 15;
                    errEl.hidden = true;
                    resultsSec.hidden = true;
                    planSec.hidden = true;
                    savingBox.hidden = true;
});

calcSavingBtn.addEventListener("click", computeSaving);