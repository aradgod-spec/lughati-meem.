<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>مغامرات لغتي - المنهج السعودي</title>
  <link href="https://googleapis.com" rel="stylesheet">
  <style>
    :root {
      --primary: #4F46E5;
      --secondary: #10B981;
      --accent: #F59E0B;
      --danger: #EF4444;
      --bg: #F0F9FF;
      --card: #FFFFFF;
    }

    * { box-sizing: border-box; font-family: 'Tajawal', sans-serif; user-select: none; }
    body { margin: 0; background: var(--bg); color: #1E293B; overflow-x: hidden; }

    /* الشريط العلوي */
    header {
      background: linear-gradient(135deg, #4F46E5, #7C3AED);
      color: white; padding: 15px 20px; display: flex;
      justify-content: space-between; align-items: center;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.2);
    }
    .stars-badge {
      background: rgba(255,255,255,0.2); padding: 8px 18px;
      border-radius: 30px; font-size: 1.3rem; font-weight: 900;
      display: flex; align-items: center; gap: 8px;
    }
    .btn-home {
      background: white; color: var(--primary); border: none;
      padding: 8px 16px; border-radius: 15px; font-weight: 700;
      font-size: 1rem; cursor: pointer; box-shadow: 0 3px 0 #CBD5E1;
    }
    .btn-home:active { transform: translateY(3px); box-shadow: none; }

    .container { max-width: 900px; margin: 25px auto; padding: 0 15px; }

    /* البطاقات والقوائم */
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
    .card {
      background: var(--card); border-radius: 24px; padding: 25px;
      text-align: center; box-shadow: 0 8px 0 #E2E8F0;
      border: 3px solid #E2E8F0; cursor: pointer; transition: 0.2s;
    }
    .card:hover { transform: translateY(-5px); border-color: var(--primary); }
    .card:active { transform: translateY(4px); box-shadow: 0 2px 0 #E2E8F0; }
    .card-emoji { font-size: 4rem; margin-bottom: 10px; display: block; }
    .card-title { font-size: 1.4rem; font-weight: 900; color: #0F172A; margin: 5px 0; }
    .card-sub { color: #64748B; font-size: 1rem; font-weight: 700; }

    /* شريط التقدم والمراحل */
    .stage-box {
      background: white; border-radius: 28px; padding: 25px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.06); text-align: center;
    }
    .progress-bar {
      height: 16px; background: #E2E8F0; border-radius: 20px;
      overflow: hidden; margin-bottom: 20px;
    }
    .progress-fill {
      height: 100%; background: linear-gradient(90deg, #10B981, #34D399);
      width: 33%; transition: width 0.4s ease;
    }
    .mascot { font-size: 3.5rem; animation: bounce 2s infinite; display: inline-block; }
    @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

    /* أزرار التفاعل */
    .btn-action {
      background: var(--secondary); color: white; border: none;
      padding: 14px 32px; border-radius: 20px; font-size: 1.3rem;
      font-weight: 900; cursor: pointer; box-shadow: 0 6px 0 #059669;
      margin-top: 20px;
    }
    .btn-action:active { transform: translateY(4px); box-shadow: 0 2px 0 #059669; }

    /* لعبة البالونات */
    #balloon-arena {
      position: relative; height: 360px; background: linear-gradient(180deg, #BAE6FD, #E0F2FE);
      border-radius: 24px; overflow: hidden; border: 4px solid #7DD3FC; margin-top: 15px;
    }
    .balloon {
      position: absolute; bottom: -90px; width: 75px; height: 90px;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      font-size: 2.2rem; font-weight: 900; color: white; cursor: pointer;
      box-shadow: inset -8px -8px 15px rgba(0,0,0,0.15);
      animation: floatUp linear forwards;
    }
    @keyframes floatUp { to { transform: translateY(-480px); } }

    /* أزرار الاختبار */
    .quiz-options { display: flex; justify-content: center; gap: 15px; flex-wrap: wrap; margin-top: 20px; }
    .quiz-btn {
      background: #EEF2FF; border: 3px solid #C7D2FE; color: var(--primary);
      padding: 15px 30px; border-radius: 20px; font-size: 1.6rem;
      font-weight: 900; cursor: pointer; box-shadow: 0 5px 0 #C7D2FE;
    }
    .quiz-btn:active { transform: translateY(4px); box-shadow: none; }

    .hidden { display: none !important; }
  </style>
</head>
<body>

<header>
  <button class="btn-home" onclick="showGrades()">🏠 الرئيسية</button>
  <div style="font-size: 1.3rem; font-weight: 900;">مغامرات لغتي 🌟</div>
  <div class="stars-badge">⭐ <span id="star-count">0</span></div>
</header>

<div class="container">
  <!-- 1. اختيار الصف الدراسي -->
  <div id="view-grades">
    <h1 style="text-align:center; color:#1E293B;">اختر صفك الدراسي يا بطل! 🚀</h1>
    <div class="grid" id="grades-list"></div>
  </div>

  <!-- 2. اختيار الدرس -->
  <div id="view-lessons" class="hidden">
    <h1 id="selected-grade-title" style="text-align:center;"></h1>
    <div class="grid" id="lessons-list"></div>
  </div>

  <!-- 3. ساحة التعلم واللعب -->
  <div id="view-game" class="hidden stage-box">
    <div class="progress-bar"><div class="progress-fill" id="progress-fill"></div></div>
    
    <!-- المرحلة الأولى: القصة والكلمات -->
    <div id="stage-1">
      <div class="mascot">🦁</div>
      <h2 id="lesson-header" style="color:var(--primary); margin:5px 0;"></h2>
      <p style="font-size:1.2rem; font-weight:700;">اضغط على كل صورة لتسمع نطق الحرف والكلمة!</p>
      <div class="grid" id="words-cards"></div>
      <button class="btn-action" onclick="startBalloonGame()">هيا نلعب لعبة البالونات! 🎈</button>
    </div>

    <!-- المرحلة الثانية: صيد البالونات -->
    <div id="stage-2" class="hidden">
      <h2 style="color:var(--primary); margin:5px 0;">فرقع بالونات حرف (<span id="target-letter-display" style="color:var(--danger);"></span>) فقط!</h2>
      <p style="font-size:1.2rem; font-weight:700;">الهدف: اجمع <span id="balloons-left">5</span> بالونات صحيحة 🎈</p>
      <div id="balloon-arena"></div>
    </div>

    <!-- المرحلة الثالثة: تحدي الحركات -->
    <div id="stage-3" class="hidden">
      <div class="mascot">🏆</div>
      <h2 style="color:var(--primary);">تحدي الأبطال!</h2>
      <div id="quiz-hint" style="font-size:4.5rem; margin:10px 0;"></div>
      <h3 id="quiz-question" style="font-size:1.5rem;"></h3>
      <div class="quiz-options" id="quiz-options"></div>
    </div>

    <!-- شاشة الفوز -->
    <div id="stage-win" class="hidden">
      <div style="font-size:5rem;">🎉🏆🎉</div>
      <h1 style="color:var(--secondary);">أحسنت يا بطل! أنهيت الدرس بنجاح!</h1>
      <p style="font-size:1.3rem; font-weight:700;">لقد حصلت على مكافأة +5 نجوم ذهبية ⭐</p>
      <button class="btn-action" onclick="showGrades()">العودة للدروس 🏠</button>
    </div>
  </div>
</div>

<!-- ربط ملف الدروس -->
<script src="lessons.js"></script>

<script>
  let stars = 0;
  let currentLesson = null;
  let balloonsPopped = 0;
  let balloonInterval = null;
  let currentQuizIndex = 0;

  // توليد أصوات مبهجة برمجياً بدون الحاجة لملفات خارجية
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  function playTone(freq, type, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + duration);
  }
  function soundSuccess() { playTone(523.25, 'sine', 0.15); setTimeout(() => playTone(659.25, 'sine', 0.25), 120); }
  function soundError() { playTone(200, 'sawtooth', 0.3); }

  // نطق الكلمات العربية
  function speakArabic(text) {
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'ar-SA';
    msg.rate = 0.85;
    window.speechSynthesis.speak(msg);
  }

  function addStars(amount) {
    stars += amount;
    document.getElementById('star-count').innerText = stars;
  }

  function hideAllViews() {
    ['view-grades', 'view-lessons', 'view-game'].forEach(id => document.getElementById(id).classList.add('hidden'));
    clearInterval(balloonInterval);
  }

  // عرض الصفوف
  function showGrades() {
    hideAllViews();
    document.getElementById('view-grades').classList.remove('hidden');
    const container = document.getElementById('grades-list');
    container.innerHTML = '';
    curriculumData.forEach(grade => {
      container.innerHTML += `
        <div class="card" onclick="showLessons('${grade.gradeId}')">
          <span class="card-emoji">${grade.icon}</span>
          <div class="card-title">${grade.gradeTitle}</div>
          <div class="card-sub">${grade.lessons.length} دروس متاحة</div>
        </div>
      `;
    });
  }

  // عرض دروس الصف المختار
  function showLessons(gradeId) {
    hideAllViews();
    document.getElementById('view-lessons').classList.remove('hidden');
    const grade = curriculumData.find(g => g.gradeId === gradeId);
    document.getElementById('selected-grade-title').innerText = grade.gradeTitle;
    const container = document.getElementById('lessons-list');
    container.innerHTML = '';
    grade.lessons.forEach(lesson => {
      container.innerHTML += `
        <div class="card" onclick="startLesson('${gradeId}', '${lesson.id}')">
          <span class="card-emoji">${lesson.words[0].emoji}</span>
          <div class="card-title">${lesson.title}</div>
          <div class="card-sub">${lesson.subtitle}</div>
        </div>
      `;
    });
  }

  // بدء الدرس (المرحلة 1)
  function startLesson(gradeId, lessonId) {
    hideAllViews();
    const grade = curriculumData.find(g => g.gradeId === gradeId);
    currentLesson = grade.lessons.find(l => l.id === lessonId);

    document.getElementById('view-game').classList.remove('hidden');

  // بدء الدرس (المرحلة 1)
  function startLesson(gradeId, lessonId) {
    hideAllViews();
    const grade = curriculumData.find(g => g.gradeId === gradeId);
    currentLesson = grade.lessons.find(l => l.id === lessonId);

    document.getElementById('view-game').classList.remove('hidden');
    ['stage-1', 'stage-2', 'stage-3', 'stage-win'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('stage-1').classList.remove('hidden');
    document.getElementById('progress-fill').style.width = '33%';
    document.getElementById('lesson-header').innerText = currentLesson.title;

    const wordsContainer = document.getElementById('words-cards');
    wordsContainer.innerHTML = '';
    currentLesson.words.forEach(item => {
      wordsContainer.innerHTML += `
        <div class="card" onclick="speakArabic('${item.speakText}'); addStars(1); soundSuccess();">
          <span class="card-emoji">${item.emoji}</span>
          <div class="card-title" style="font-size:2rem; color:var(--primary);">${item.word}</div>
          <div class="card-sub">${item.harakah}</div>
        </div>
      `;
    });
    speakArabic("مرحباً يا بطل! " + currentLesson.title);
  }

  // المرحلة 2: لعبة البالونات
  function startBalloonGame() {
    document.getElementById('stage-1').classList.add('hidden');
    document.getElementById('stage-2').classList.remove('hidden');
    document.getElementById('progress-fill').style.width = '66%';
    document.getElementById('target-letter-display').innerText = currentLesson.targetLetter;

    balloonsPopped = 0;
    document.getElementById('balloons-left').innerText = 5;
    const arena = document.getElementById('balloon-arena');
    arena.innerHTML = '';

    const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'];
    speakArabic("فرقع بالونات حرف " + currentLesson.targetLetter);

    balloonInterval = setInterval(() => {
      const balloon = document.createElement('div');
      balloon.className = 'balloon';
      const isTarget = Math.random() > 0.45;
      const letter = isTarget ? currentLesson.targetLetter : currentLesson.distractorLetters[Math.floor(Math.random() * currentLesson.distractorLetters.length)];

      balloon.innerText = letter;
      balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      balloon.style.left = Math.random() * 80 + '%';
      balloon.style.animationDuration = (Math.random() * 2 + 3.5) + 's';

      balloon.onclick = () => {
        if (letter === currentLesson.targetLetter) {
          soundSuccess();
          addStars(2);
          balloon.remove();
          balloonsPopped++;
          document.getElementById('balloons-left').innerText = 5 - balloonsPopped;
          if (balloonsPopped >= 5) {
            clearInterval(balloonInterval);
            startQuizStage();
          }
        } else {
          soundError();
          balloon.style.opacity = '0.3';
        }
      };

      arena.appendChild(balloon);
      setTimeout(() => { if (balloon.parentNode) balloon.remove(); }, 5500);
    }, 800);
  }

  // المرحلة 3: الاختبار التفاعلي
  function startQuizStage() {
    document.getElementById('stage-2').classList.add('hidden');
    document.getElementById('stage-3').classList.remove('hidden');
    document.getElementById('progress-fill').style.width = '90%';
    currentQuizIndex = 0;
    loadQuizQuestion();
  }

  function loadQuizQuestion() {
    const q = currentLesson.quiz[currentQuizIndex];
    document.getElementById('quiz-hint').innerText = q.hint;
    document.getElementById('quiz-question').innerText = q.question;
    speakArabic(q.question);

    const optionsDiv = document.getElementById('quiz-options');
    optionsDiv.innerHTML = '';
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-btn';
      btn.innerText = opt;
      btn.onclick = () => {
        if (opt === q.correct) {
          soundSuccess();
          addStars(3);
          currentQuizIndex++;
          if (currentQuizIndex < currentLesson.quiz.length) {
            loadQuizQuestion();
          } else {
            finishLesson();
          }
        } else {
          soundError();
          btn.style.background = '#FEE2E2';
          btn.style.borderColor = '#EF4444';
        }
      };
      optionsDiv.appendChild(btn);
    });
  }

  function finishLesson() {
    document.getElementById('stage-3').classList.add('hidden');
    document.getElementById('stage-win').classList.remove('hidden');
    document.getElementById('progress-fill').style.width = '100%';
    addStars(5);
    soundSuccess();
    speakArabic("أحسنت يا بطل! لقد أنهيت الدرس بنجاح");
  }

  // تشغيل التطبيق
  showGrades();
</script>
</body>
</html>
