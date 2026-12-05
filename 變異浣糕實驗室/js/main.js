
// ==============================
// 取得 HTML 元素
// ==============================

const startButton = document.getElementById("start-button");
const homePage = document.getElementById("home");
const quizForm = document.getElementById("quiz-form");
const preface = document.getElementById("preface");
const readyButton = document.getElementById("ready");

const questions = quizForm.querySelectorAll(".question");
const submitPage = document.getElementById("submit");

const result = document.getElementById("result");
const resultImage = document.getElementById("result-image");
const scoreText = document.getElementById("score");
const interpretation = document.getElementById("interpretation");

const restartButton = document.getElementById("restart-button");
const downloadLink = document.getElementById("download");
const instagramButton = document.getElementById("instergram");

const backgroundMusic = document.getElementById("background-music");
const submitMusic = document.getElementById("submit-music");


// ==============================
// 首頁：開始按鈕
// ==============================

startButton.addEventListener("click", function () {
  homePage.style.display = "none";
  preface.style.display = "block";

  if (backgroundMusic) {
    backgroundMusic.play().catch(() => {});
  }
});


// ==============================
// 開始實驗：進入第一題
// ==============================

readyButton.addEventListener("click", function () {
  preface.style.display = "none";
  quizForm.style.display = "block";

  showQuestion(1);
});


// ==============================
// 顯示指定題目
// ==============================

function showQuestion(questionNumber) {
  questions.forEach((question) => {
    const number = parseInt(
      question.getAttribute("data-question"),
      10
    );

    question.style.display =
      number === questionNumber ? "block" : "none";
  });
}


// ==============================
// 選擇答案後，自動跳到下一題
// ==============================

questions.forEach((question) => {
  const options = question.querySelectorAll('input[type="radio"]');

  options.forEach((option) => {
    option.addEventListener("change", function () {
      const nextQuestionNumber = parseInt(
        option.getAttribute("data-next-question"),
        10
      );

      if (!Number.isNaN(nextQuestionNumber)) {
        showQuestion(nextQuestionNumber);
      }
    });
  });
});


// ==============================
// 計算分數及顯示結果
// ==============================

quizForm.addEventListener("submit", function (event) {
  event.preventDefault();

  calculateAndDisplayResult();
});


function calculateAndDisplayResult() {

  // ------------------------------
  // 讀取 Q1 ~ Q12 的答案
  // ------------------------------

  let score = 0;

  for (let i = 1; i <= 12; i++) {
    const selectedAnswer = quizForm.querySelector(
      `input[name="q${i}"]:checked`
    );

    // 如果有題目沒有作答，停止計算
    if (!selectedAnswer) {
      alert(`請完成第 ${i} 題！`);
      showQuestion(i);
      return;
    }

    score += Number(selectedAnswer.value);
  }


  // ------------------------------
  // 根據分數判斷 MBTI
  // ------------------------------

  // E / I
  const EI = score > 4600 ? "E" : "I";

  // N / S
  const SN = score % 1000 > 460 ? "N" : "S";

  // T / F
  const TF = score % 100 > 46 ? "T" : "F";

  // J / P
  const JP = score % 10 > 4 ? "J" : "P";

  // 組合人格類型
  const personality = EI + SN + TF + JP;


  // ------------------------------
  // 16 種人格對應動物圖片
  // ------------------------------

  const personalityImages = {
    INTJ: "貓頭鷹.jpg",
    INTP: "糕利袋.jpg",
    ENTJ: "吉娃娃.jpg",
    ENTP: "貓熊.jpg",

    INFJ: "烏龜.jpg",
    INFP: "老鼠.jpg",
    ENFJ: "北極熊.jpg",
    ENFP: "河馬.jpg",

    ISTP: "蜜蜂.jpg",
    ISFP: "鴨子.jpg",
    ESTP: "狐狸.jpg",
    ESFP: "貓咪.jpg",

    ISTJ: "企鵝.jpg",
    ISFJ: "浣糕.jpg",
    ESTJ: "螞蟻.jpg",
    ESFJ: "鯊魚.jpg"
  };


  // ------------------------------
  // 取得對應圖片
  // ------------------------------

  const imageFile = personalityImages[personality];

  if (!imageFile) {
    alert("找不到對應的人格圖片，請檢查分數設定。");
    return;
  }

  const imagePath = "./img/" + imageFile;


  // ------------------------------
  // 顯示結果
  // ------------------------------

  scoreText.textContent = "測驗分數：" + score;

  interpretation.textContent = personality;

  resultImage.src = imagePath;
  resultImage.alt = personality;
  resultImage.style.display = "block";

  // 設定下載圖片
  downloadLink.href = imagePath;

  // 隱藏測驗，顯示結果
  quizForm.style.display = "none";
  result.style.display = "block";

  // 播放結果音效
  if (submitMusic) {
    submitMusic.play().catch(() => {});
  }

  console.log("總分：", score);
  console.log("人格類型：", personality);
  console.log("圖片：", imagePath);
}


// ==============================
// Instagram 分享按鈕
// ==============================

instagramButton.addEventListener("click", function () {
  window.location.href = "https://www.instagram.com/raccake222/";
});


// ==============================
// 重新測驗
// ==============================

restartButton.addEventListener("click", function () {

  // 隱藏結果頁面
  result.style.display = "none";
  resultImage.style.display = "none";

  // 重設所有答案
  questions.forEach((question) => {
    const options = question.querySelectorAll('input[type="radio"]');

    options.forEach((option) => {
      option.checked = false;
    });
  });

  // 清空結果文字
  scoreText.textContent = "";
  interpretation.textContent = "";

  // 重設下載連結
  downloadLink.removeAttribute("href");

  // 回到第一題
  quizForm.style.display = "block";
  showQuestion(1);

  // 停止結果音效
  if (submitMusic) {
    submitMusic.pause();
    submitMusic.currentTime = 0;
  }

  // 背景音樂繼續播放
  if (backgroundMusic && backgroundMusic.paused) {
    backgroundMusic.play().catch(() => {});
  }
});


// ==============================
// 初始化：先顯示第一題
// ==============================

showQuestion(1);
