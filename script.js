let currentLang = 'zh';
let scoreA = 0;
let scoreB = 0;
let foulsA = 0;
let foulsB = 0;
let isCountingDown = false;

// 5國語言資料庫 (含日文 Beyblade X 官方用語)
const i18n = {
  zh: {
    title: "BEYBLADE X 競技場",
    subtitle: "// 賽博對戰計分系統 v2.0 //",
    ready: "3, 2, 1 GO SHOOT!",
    launchBtn: "啟動發射倒數",
    targetLabel: "目標勝分：",
    resetBtn: "重置對戰",
    player1: "選手 01",
    player2: "選手 02",
    xtremeBtn: "+3 極限勝利",
    overBtn: "+2 擊飛勝利",
    burstBtn: "+2 爆裂勝利",
    spinBtn: "+1 迴轉勝利",
    foulBtn: "犯規警告",
    logHeader: "// 對戰履歷紀錄",
    logReset: "對戰分數與紀錄已重置。",
    winAlert: "🏆 恭喜 {name} 獲勝！",
    reasonXtreme: "極限勝利 (Xtreme)",
    reasonOver: "擊飛勝利 (Over)",
    reasonBurst: "爆裂勝利 (Burst)",
    reasonSpin: "迴轉勝利 (Spin)",
    foulWarnLog: "{name} 犯規 1 次！",
    foulPenaltyLog: "{name} 累計 2 次犯規！{opponent} 獲得 +1 分"
  },
  ja: {
    title: "ベイブレードX アリーナ",
    subtitle: "// サイバー対戦スコアシステム v2.0 //",
    ready: "3, 2, 1 GO SHOOT!",
    launchBtn: "シュートカウントダウン",
    targetLabel: "勝利目標ポイント:",
    resetBtn: "バトルリセット",
    player1: "ブレーダー 01",
    player2: "ブレーダー 02",
    xtremeBtn: "+3 エクストリーム",
    overBtn: "+2 オーバー",
    burstBtn: "+2 バースト",
    spinBtn: "+1 スピン",
    foulBtn: "反則警告",
    logHeader: "// バトル履歴",
    logReset: "スコアと記録がリセットされました。",
    winAlert: "🏆 勝利！ {name} の勝ち！",
    reasonXtreme: "エクストリームフィニッシュ",
    reasonOver: "オーバーフィニッシュ",
    reasonBurst: "バーストフィニッシュ",
    reasonSpin: "スピンフィニッシュ",
    foulWarnLog: "{name} 反則 1 回！",
    foulPenaltyLog: "{name} 反則 2 回累計！ {opponent} に +1 ポイント"
  },
  en: {
    title: "BEYBLADE X ARENA",
    subtitle: "// CYBER BATTLE SCORE SYSTEM v2.0 //",
    ready: "3, 2, 1 GO SHOOT!",
    launchBtn: "LAUNCH COUNTDOWN",
    targetLabel: "TARGET SCORE:",
    resetBtn: "RESET MATCH",
    player1: "PLAYER 01",
    player2: "PLAYER 02",
    xtremeBtn: "+3 Xtreme Finish",
    overBtn: "+2 Over Finish",
    burstBtn: "+2 Burst Finish",
    spinBtn: "+1 Spin Finish",
    foulBtn: "Foul Warning",
    logHeader: "// BATTLE LOG",
    logReset: "Match Reset.",
    winAlert: "🏆 {name} WINS THE MATCH!",
    reasonXtreme: "Xtreme Finish",
    reasonOver: "Over Finish",
    reasonBurst: "Burst Finish",
    reasonSpin: "Spin Finish",
    foulWarnLog: "{name} Foul Warning!",
    foulPenaltyLog: "{name} 2 Fouls! +1 point to {opponent}"
  },
  ko: {
    title: "베이블레이드 X 경기장",
    subtitle: "// 사이버 배틀 스코어 시스템 v2.0 //",
    ready: "3, 2, 1 GO SHOOT!",
    launchBtn: "카운트다운 시작",
    targetLabel: "목표 점수:",
    resetBtn: "매치 리셋",
    player1: "선수 01",
    player2: "선수 02",
    xtremeBtn: "+3 익스트림 피니시",
    overBtn: "+2 오버 피니시",
    burstBtn: "+2 버스트 피니시",
    spinBtn: "+1 스핀 피니시",
    foulBtn: "반칙 경고",
    logHeader: "// 배틀 기록",
    logReset: "매치가 리셋되었습니다.",
    winAlert: "🏆 축하합니다! {name} 승리!",
    reasonXtreme: "익스트림 피니시",
    reasonOver: "오버 피니시",
    reasonBurst: "버스트 피니시",
    reasonSpin: "스핀 피니시",
    foulWarnLog: "{name} 반칙 1회 경고!",
    foulPenaltyLog: "{name} 반칙 2회 누적! {opponent} +1점 획득"
  },
  th: {
    title: "สนามเบย์เบลด X",
    subtitle: "// ระบบนับคะแนนไซเบอร์ v2.0 //",
    ready: "3, 2, 1 GO SHOOT!",
    launchBtn: "เริ่มนับถอยหลัง",
    targetLabel: "คะแนนเป้าหมาย:",
    resetBtn: "รีเซ็ตการแข่งขัน",
    player1: "ผู้เล่น 01",
    player2: "ผู้เล่น 02",
    xtremeBtn: "+3 เอ็กซ์ตรีมฟินิช",
    overBtn: "+2 โอเวอร์ฟินิช",
    burstBtn: "+2 เบิร์สต์ฟินิช",
    spinBtn: "+1 สปินฟินิช",
    foulBtn: "เตือนฟาวล์",
    logHeader: "// บันทึกการต่อสู้",
    logReset: "รีเซ็ตคะแนนและบันทึกแล้ว",
    winAlert: "🏆 ยินดีด้วย! {name} เป็นผู้ชนะ!",
    reasonXtreme: "เอ็กซ์ตรีมฟินิช",
    reasonOver: "โอเวอร์ฟินิช",
    reasonBurst: "เบิร์สต์ฟินิช",
    reasonSpin: "สปินฟินิช",
    foulWarnLog: "{name} ฟาวล์ 1 ครั้ง!",
    foulPenaltyLog: "{name} ฟาวล์ครบ 2 ครั้ง! {opponent} ได้ +1 คะแนน"
  }
};

const countdownEl = document.getElementById('countdown');
const startLaunchBtn = document.getElementById('start-launch-btn');
const scoreAEl = document.getElementById('score-a');
const scoreBEl = document.getElementById('score-b');
const foulAEl = document.getElementById('foul-count-a');
const foulBEl = document.getElementById('foul-count-b');
const targetScoreInput = document.getElementById('target-score');
const resetBtn = document.getElementById('reset-btn');
const logList = document.getElementById('log-list');

function changeLanguage(lang, event) {
  currentLang = lang;
  const t = i18n[lang];

  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  if (event && event.target) {
    event.target.classList.add('active');
  }

  document.getElementById('txt-title').innerText = t.title;
  document.getElementById('txt-subtitle').innerText = t.subtitle;
  if (!isCountingDown) countdownEl.innerText = t.ready;
  startLaunchBtn.innerText = t.launchBtn;
  document.getElementById('txt-target-label').innerText = t.targetLabel;
  resetBtn.innerText = t.resetBtn;
  document.getElementById('txt-log-header').innerText = t.logHeader;

  document.querySelectorAll('.btn-lbl-xtreme').forEach(b => b.innerText = t.xtremeBtn);
  document.querySelectorAll('.btn-lbl-over').forEach(b => b.innerText = t.overBtn);
  document.querySelectorAll('.btn-lbl-burst').forEach(b => b.innerText = t.burstBtn);
  document.querySelectorAll('.btn-lbl-spin').forEach(b => b.innerText = t.spinBtn);
  document.querySelectorAll('.btn-lbl-foul').forEach(b => b.innerText = t.foulBtn);
}

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playCyberBeep(freq, type, duration, isFinal = false) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

  if (isFinal) {
    osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
  } else {
    gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
  }

  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

startLaunchBtn.addEventListener('click', () => {
  if (isCountingDown) return;
  isCountingDown = true;
  startLaunchBtn.disabled = true;

  const steps = [
    { text: '3', sound: () => playCyberBeep(440, 'square', 0.25) },
    { text: '2', sound: () => playCyberBeep(440, 'square', 0.25) },
    { text: '1', sound: () => playCyberBeep(440, 'square', 0.25) },
    { text: 'GO SHOOT!', sound: () => playCyberBeep(600, 'sawtooth', 0.6, true) }
  ];

  let currentStep = 0;

  function runStep() {
    if (currentStep < steps.length) {
      const step = steps[currentStep];
      countdownEl.innerText = step.text;
      countdownEl.classList.add('active');
      step.sound();

      setTimeout(() => countdownEl.classList.remove('active'), 300);
      currentStep++;
      setTimeout(runStep, 900);
    } else {
      setTimeout(() => {
        countdownEl.innerText = i18n[currentLang].ready;
        isCountingDown = false;
        startLaunchBtn.disabled = false;
      }, 1200);
    }
  }

  runStep();
});

function addScore(player, points, type) {
  const targetScore = parseInt(targetScoreInput.value) || 4;
  const nameA = document.getElementById('name-a').innerText;
  const nameB = document.getElementById('name-b').innerText;
  const t = i18n[currentLang];

  let reasonStr = t.reasonSpin;
  if (type === 'xtreme') reasonStr = t.reasonXtreme;
  else if (type === 'over') reasonStr = t.reasonOver;
  else if (type === 'burst') reasonStr = t.reasonBurst;

  if (player === 'a') {
    scoreA = Math.max(0, scoreA + points);
    scoreAEl.innerText = scoreA;
    addLog(`${nameA} +${points} (${reasonStr})`);
  } else {
    scoreB = Math.max(0, scoreB + points);
    scoreBEl.innerText = scoreB;
    addLog(`${nameB} +${points} (${reasonStr})`);
  }

  checkWinner(targetScore, nameA, nameB);
}

function addFoul(player) {
  const targetScore = parseInt(targetScoreInput.value) || 4;
  const nameA = document.getElementById('name-a').innerText;
  const nameB = document.getElementById('name-b').innerText;
  const t = i18n[currentLang];

  if (player === 'a') {
    foulsA++;
    if (foulsA < 2) {
      foulAEl.innerText = `(${foulsA}/2)`;
      addLog(t.foulWarnLog.replace('{name}', nameA));
    } else {
      foulsA = 0;
      foulAEl.innerText = `(0/2)`;
      scoreB++;
      scoreBEl.innerText = scoreB;
      addLog(t.foulPenaltyLog.replace('{name}', nameA).replace('{opponent}', nameB));
      playCyberBeep(300, 'sawtooth', 0.4);
    }
  } else {
    foulsB++;
    if (foulsB < 2) {
      foulBEl.innerText = `(${foulsB}/2)`;
      addLog(t.foulWarnLog.replace('{name}', nameB));
    } else {
      foulsB = 0;
      foulBEl.innerText = `(0/2)`;
      scoreA++;
      scoreAEl.innerText = scoreA;
      addLog(t.foulPenaltyLog.replace('{name}', nameB).replace('{opponent}', nameA));
      playCyberBeep(300, 'sawtooth', 0.4);
    }
  }

  checkWinner(targetScore, nameA, nameB);
}

function checkWinner(target, nameA, nameB) {
  const t = i18n[currentLang];
  let winner = null;

  if (scoreA >= target) {
    winner = nameA;
  } else if (scoreB >= target) {
    winner = nameB;
  }

  if (winner) {
    playCyberBeep(880, 'triangle', 0.8, true);
    
    setTimeout(() => {
      alert(t.winAlert.replace('{name}', winner));
      resetMatch(false);
    }, 100);
  }
}

function addLog(text) {
  const time = new Date().toLocaleTimeString('zh-TW', { hour12: false });
  const li = document.createElement('li');
  li.innerText = `[${time}] ${text}`;
  logList.appendChild(li);
}

function resetMatch(manual = false) {
  scoreA = 0;
  scoreB = 0;
  foulsA = 0;
  foulsB = 0;
  scoreAEl.innerText = '0';
  scoreBEl.innerText = '0';
  foulAEl.innerText = '(0/2)';
  foulBEl.innerText = '(0/2)';
  logList.innerHTML = '';
  
  if (manual) {
    addLog(i18n[currentLang].logReset);
  }
}
