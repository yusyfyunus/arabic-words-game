const LESSONS = [{
  id: "lesson-1",
  title: "Урок 1",
  words: [
  ["نَاسٌ", "Люди"], ["مَلِكٌ", "Владыка"], ["إِلَهٌ", "Бог"],
  ["وَسْوَاسٌ", "Наущатель"], ["خَنَسَ", "Отступать"], ["وَسْوَسَ", "Наущать"],
  ["صَدْرٌ", "Грудь"], ["جِنَّةٌ", "Джинны"], ["خَنَّاسٌ", "Отступающий"],
  ["عَوَذَ", "Обращаться за защитой"], ["فَلَقٌ", "Рассвет"], ["شَرٌّ", "Зло"],
  ["خَلَقَ", "Сотворить"], ["غَاسِقٌ", "Мрак"], ["وَقَبَ", "Окутывать"],
  ["نَفَّاثَاتٌ", "Дующие, плюющие"], ["عُقَدٌ", "Узлы"], ["حَاسِدٌ", "Завистник"],
  ["حَسَدَ", "Завидовать"], ["أَحَدٌ", "Один"], ["الصَّمَدُ", "Тот, в Ком все нуждаются"],
  ["وَلَدَ", "Рожать"], ["كُفُوٌ", "Равный"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-2",
  title: "Урок 2",
  words: [
  ["ذَاتٌ", "Обладательница"], ["اِمْرَأَةٌ", "Жена, женщина"], ["حَمَّالَةٌ", "Носительница"],
  ["حَطَبٌ", "Дрова"], ["جِيدٌ", "Шея"], ["حَبْلٌ", "Верёвка"],
  ["مَسَدٌ", "Пальмовые волокна"], ["جَاءَ", "Приходить"], ["نَصْرٌ", "Помощь, победа"],
  ["فَتْحٌ", "Открытие"], ["رَأَى", "Видеть"], ["دَخَلَ", "Входить"],
  ["أَفْوَاجًا", "Толпами"], ["سَبَّحَ", "Славить"], ["حَمْدٌ", "Хвала"],
  ["اِسْتَغْفَرَ", "Просить прощение"], ["تَوَّابٌ", "Принимающий покаяние"], ["تَبَّ", "Погибать"],
  ["يَدٌ", "Рука"], ["أَغْنَى", "Обогащать, избавлять, быть заменителем"],
  ["مَالٌ", "Деньги, богатство, имущество"], ["كَسَبَ", "Зарабатывать"],
  ["صَلَّى", "Молить, жарить"], ["نَارٌ", "Огонь"], ["لَهَبٌ", "Пламя"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-3",
  title: "Урок 3",
  words: [
  ["كَافِرٌ", "Неверующий"], ["عَبَدَ", "Поклоняться"], ["عَابِدٌ", "Поклоняющийся"],
  ["أَنَا", "Я"], ["دِينٌ", "Религия"], ["أَعْطَى", "Давать"],
  ["نَحَرَ", "Резать, закалывать"], ["شَنَأَ", "Ненавидеть"], ["أَبْتَرُ", "Урезанный, куцый"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-4",
  title: "Урок 4",
  words: [
  ["أَلَّفَ", "Соединять"], ["إِيلَافٌ", "Единение"], ["رِحْلَةٌ", "Поездка"],
  ["شِتَاءٌ", "Зима"], ["صَيْفٌ", "Лето"], ["عَبَدَ", "Поклоняться"],
  ["رَبٌّ", "Господь"], ["بَيْتٌ", "Дом"], ["أَطْعَمَ", "Накормить"],
  ["جُوعٌ", "Голод"], ["آمَنَ", "Верить, обеспечивать безопасность"], ["خَوْفٌ", "Страх"],
  ["سَاهِي", "Небрежный"], ["مَنَعَ", "Препятствовать, мешать, запрещать"], ["مَاعُونٌ", "Мелочь"],
  ["كَذَّبَ", "Считать ложным, опровергать"], ["دِينٌ", "Религия, вера"], ["دَعَّ", "Отгонять"],
  ["يَتِيمٌ", "Сирота"], ["حَضَّ عَلَى", "Побуждать к"], ["طَعَامٌ", "Еда, кормление"],
  ["مِسْكِينٌ", "Бедняк"], ["وَيْلٌ", "Горе, беда"], ["مُصَلٍّ", "Молящийся"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-5",
  title: "Урок 5",
  words: [
  ["كَيْفَ", "Как"], ["فَعَلَ", "Делать, поступать"], ["صَاحِبٌ", "Друг, спутник, владелец"],
  ["فِيلٌ", "Слон"], ["كَيْدٌ", "Козни"], ["تَضْلِيلٌ", "Тщетность"],
  ["ضَلَّ", "Вводить в заблуждение"], ["أَرْسَلَ", "Отправлять"], ["طَيْرٌ", "Птицы"],
  ["أَبَابِيلُ", "Стаи"], ["رَمَى", "Бросать"], ["حِجَارَةٌ", "Камни"],
  ["سِجِّيلٌ", "Обожжённая глина"], ["جَعَلَ", "Сделать"], ["كَـ", "Как, подобно"],
  ["عَصْفٌ", "Сухие листья"], ["مَأْكُولٌ", "Изъеденный"], ["حُطَمَةٌ", "Сокрушилище"],
  ["أَدْرَى", "Давать знать, осведомлять"], ["نَارٌ", "Огонь"], ["مُوقَدَةٌ", "Разожжённый"],
  ["فُؤَادٌ", "Сердце"], ["مُؤْصَدَةٌ", "Сомкнутый"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-6",
  title: "Урок 6",
  words: [
  ["أَلْهَى", "Отвлекать"], ["تَكَاثُرٌ", "Увеличение, количественный рост"], ["زَارَ", "Навещать"],
  ["مَقْبَرٌ", "Могилы"], ["ثُمَّ", "Затем"], ["الْيَقِينُ", "Достоверное"],
  ["رَأَى", "Видеть"], ["سَأَلَ", "Спрашивать"], ["نَعِيمٌ", "Блага"],
  ["إِنْسَانٌ", "Человек"], ["خُسْرٌ", "Убыток"], ["ءَامَنَ", "Уверовать"],
  ["عَمِلَ", "Совершать, делать"], ["صَالِحَاتٌ", "Благие дела"], ["الْحَقُّ", "Истина"],
  ["صَبْرٌ", "Терпение"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-7",
  title: "Урок 7",
  words: [
  ["ثَقُلَ", "Быть тяжелым, много весить, отягощать"], ["مِيزَانٌ", "Весы"], ["عِيشَةٌ", "Жизнь"],
  ["رَاضٍ", "Довольный"], ["خَفَّ", "Быть легким"], ["هَاوِيَةٌ", "Бездна, пропасть"],
  ["نَارٌ", "Огонь"], ["حَامِي", "Пылающий, разогретый, горячий"], ["فَرَاشٌ", "Мотылек"],
  ["عِهْنٌ", "Шерсть"], ["نَفَشَ", "Расчесывать"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-8",
  title: "Урок 8 · Аль-Адият",
  words: [
  ["ضَبْحٌ", "Тяжёлое дыхание"], ["مُورِيَاتٌ", "Высекающие искры"],
  ["صُبْحٌ", "Утро, заря"], ["نَقْعٌ", "Пыль"], ["جَمْعٌ", "Собрание, толпа"],
  ["كَنُودٌ", "Неблагодарный"], ["شَهِيدٌ", "Свидетель"],
  ["خَيْرٌ", "Добро, земные блага"], ["قَبْرٌ", "Могила"],
  ["صَدْرٌ", "Грудь, внутренние помыслы"], ["خَبِيرٌ", "Знающий обо всём"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-9",
  title: "Урок 9 · Аз-Зильзаля",
  words: [
  ["زِلْزَالٌ", "Сотрясение, землетрясение"], ["أَثْقَالٌ", "Тяжести, ноши"],
  ["مَا", "Что?"], ["أَخْبَارٌ", "Вести, сообщения"],
  ["أَوْحَى", "Внушать"], ["أَشْتَاتٌ", "Разрозненные группы"],
    ["خَيْرٌ", "Добро"], ["شَرٌّ", "Зло"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-10",
  title: "Урок 10 · Аль-Баййина",
  words: [
    ["اِنْفَكَّ", "Прекращать, оставлять"], // Аят 1
    ["مُطَهَّرَةٌ", "Очищенная"], // Аят 2
    ["قَيِّمَةٌ", "Правильная, истинная"], // Аят 3
    ["تَفَرَّقَ", "Разделяться, расходиться"], // Аят 4
    ["مُخْلِصٌ", "Искренний в вере"], ["حَنِيفٌ", "Единобожник"], // Аят 5
    ["جَهَنَّمُ", "Ад, Джаханнам"], // Аят 6
    ["صَالِحَاتٌ", "Благие дела"], // Аят 7
    ["جَزَاءٌ", "Воздаяние, награда"], ["خَشِيَ", "Бояться, благоговеть"] // Аят 8
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-11",
  title: "Урок 11 · Аль-Кадр",
  words: [
    ["أَنْزَلَ", "Ниспосылать"], // Аят 1
    ["أَدْرَى", "Давать знать, разъяснять"], // Аят 2
    ["أَلْفٌ", "Тысяча"], // Аят 3
    ["تَنَزَّلَ", "Нисходить, спускаться"], ["مَلَائِكَةٌ", "Ангелы"], // Аят 4
    ["مَطْلَعٌ", "Наступление рассвета"] // Аят 5
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-12",
  title: "Урок 12 · Аль-Аляк",
  words: [
    ["اِقْرَأْ", "Читай"], // Аят 1
    ["عَلَقٌ", "Сгусток"], // Аят 2
    ["أَكْرَمُ", "Самый щедрый"], // Аят 3
    ["قَلَمٌ", "Перо"], // Аят 4
    ["عَلَّمَ", "Обучать"], // Аят 5
    ["طَغَى", "Переходить границы"], // Аят 6
    ["اِسْتَغْنَى", "Считать себя не нуждающимся"], // Аят 7
    ["رُجْعَى", "Возвращение"], // Аят 8
    ["نَهَى", "Запрещать"], // Аят 9
    ["عَبْدٌ", "Раб Аллаха"], // Аят 10
    ["هُدًى", "Верный путь, руководство"], // Аят 11
    ["تَقْوَى", "Богобоязненность"], // Аят 12
    ["تَوَلَّى", "Отвернуться"], // Аят 13
    ["يَرَى", "Видит"], // Аят 14
    ["اِنْتَهَى", "Переставать, прекращать"], // Аят 15
    ["نَاصِيَةٌ", "Чуб, передняя часть головы"], // Аят 16
    ["نَادٍ", "Собрание, сообщники"], // Аят 17
    ["زَبَانِيَةٌ", "Стражи Ада"], // Аят 18
    ["اِسْجُدْ", "Совершай земной поклон"] // Аят 19
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-13",
  title: "Урок 13 · Ат-Тин",
  surah: 95,
  words: [
    ["التِّينُ", "Смоковница, инжир"], // Аят 1
    ["طُورٌ", "Гора Синай"], // Аят 2
    ["الْأَمِينُ", "Безопасный"], // Аят 3
    ["تَقْوِيمٌ", "Совершенный вид, наилучший облик"], // Аят 4
    ["أَسْفَلُ سَافِلِينَ", "Самый низкий уровень"], // Аят 5
    ["غَيْرُ مَمْنُونٍ", "Нескончаемый, непрерывный"], // Аят 6
    ["الدِّينُ", "Воздаяние, Судный день"], // Аят 7
    ["أَحْكَمُ الْحَاكِمِينَ", "Лучший и мудрейший Судья"] // Аят 8
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-14",
  title: "Урок 14 · Аль-Инширах",
  surah: 94,
  words: [
    ["نَشْرَحْ", "Раскрывать, расширять"], // Аят 1
    ["وِزْرَكَ", "Твоё бремя"], // Аят 2
    ["أَنْقَضَ", "Отягощать"], // Аят 3
    ["رَفَعْنَا", "Мы возвысили"], // Аят 4
    ["الْعُسْرِ", "Трудность"], // Аят 5
    ["يُسْرًا", "Облегчение"], // Аят 6
    ["فَرَغْتَ", "Освободился, завершил дело"], // Аят 7
    ["فَارْغَبْ", "Устремись, стремись"] // Аят 8
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-15",
  title: "Урок 15 · Ад-Духа",
  surah: 93,
  words: [
    ["الضُّحَى", "Позднее утро"],
    ["سَجَى", "Темнеет, затихает (о ночи)"],
    ["مَا وَدَّعَكَ", "Не покинул тебя"],
    ["وَلَلْآخِرَةُ", "И, поистине, будущая жизнь"],
    ["فَتَرْضَى", "И ты будешь доволен"],
    ["فَآوَى", "И приютил"],
    ["فَهَدَى", "И наставил на верный путь"],
    ["عَائِلًا", "Бедным, нуждающимся"],
    ["فَلَا تَقْهَرْ", "Не обижай, не притесняй"],
    ["فَلَا تَنْهَرْ", "Не прогоняй"],
    ["فَحَدِّثْ", "Рассказывай"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-16",
  title: "Урок 16 · Аль-Ляйль",
  surah: 92,
  words: [
    ["يَغْشَى", "Покрывает тьмой"],
    ["تَجَلَّى", "Раскрывается, озаряет светом"],
    ["الْأُنْثَى", "Женщина"],
    ["سَعْيَكُمْ", "Ваши стремления"],
    ["وَاتَّقَى", "И проявил богобоязненность"],
    ["وَصَدَّقَ", "И поверил"],
    ["لِلْيُسْرَى", "К лёгкости"],
    ["بَخِلَ", "Был скуп"],
    ["وَكَذَّبَ", "И счёл ложью, не поверил"],
    ["لِلْعُسْرَى", "К тяжести"],
    ["تَرَدَّى", "Упал, низвергся"],
    ["لَلْهُدَى", "Поистине, наставление на верный путь"],
    ["الْأُولَى", "Земная жизнь"],
    ["فَأَنْذَرْتُكُمْ", "Я предостерёг вас"],
    ["الْأَشْقَى", "Самый несчастный"],
    ["وَتَوَلَّى", "И отвернулся от истины"],
    ["الْأَتْقَى", "Самый богобоязненный"],
    ["يَتَزَكَّى", "Очищается"],
    ["تُجْزَى", "Возмещается (о благе)"],
    ["اِبْتِغَاءَ", "В поисках, стремясь обрести"],
    ["يَرْضَى", "Он будет доволен"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}, {
  id: "lesson-17",
  title: "Урок 17 · Аш-Шамс",
  surah: 91,
  words: [
    ["الشَّمْسِ", "Солнце"],
    ["الْقَمَرِ", "Луна"],
    ["النَّهَارِ", "День"],
    ["اللَّيْلِ", "Ночь"],
    ["بَنَاهَا", "Соорудил его (небо)"],
    ["طَحَاهَا", "Расстелил её (землю)"],
    ["نَفْسٍ", "Душа"],
    ["فُجُورَهَا", "Её греховность"],
    ["زَكَّاهَا", "Очистил её (душу)"],
    ["دَسَّاهَا", "Запятнал её грехами"],
    ["ثَمُودُ", "Самудяне"],
    ["أَشْقَاهَا", "Самый несчастный из них"],
    ["نَاقَةَ اللَّهِ", "Верблюдица Аллаха"],
    ["فَعَقَرُوهَا", "И они убили её (верблюдицу)"],
    ["عُقْبَاهَا", "Последствия этого"]
  ].map(([arabic, russian]) => ({ arabic, russian }))
}];

// В этих уроках каждому аяту соответствует одна карточка, по порядку.
for (const lesson of LESSONS) {
  if (!lesson.surah) continue;
  lesson.words.forEach((word, i) => {
    word.surahNumber = lesson.surah;
    word.ayahNumber = i + 1;
  });
}
const WORDS = LESSONS.flatMap((lesson) => lesson.words);
const lessonButton = (i) => document.getElementById("scope-lesson" + (i ? i + 1 : ""));
function wordCountLabel(count) {
  const end = count % 10;
  const form = count % 100 >= 11 && count % 100 <= 14 ? "слов"
    : end === 1 ? "слово" : end >= 2 && end <= 4 ? "слова" : "слов";
  return count + " " + form;
}

const KEYBOARD = [
  ["ض", "ص", "ث", "ق", "ف", "غ", "ع", "ه", "خ", "ح", "ج", "د", "ذ"],
  ["ش", "س", "ي", "ب", "ل", "ا", "ت", "ن", "م", "ك", "ط"],
  ["ئ", "ء", "ؤ", "ر", "ى", "ة", "و", "ز", "ظ"]
];
const DIACRITICS = ["َ", "ِ", "ُ", "ً", "ٍ", "ٌ", "ْ", "ّ"];

let mode = "translate";
let scope = "lesson-1";
let deck = [];
let index = 0;
let score = 0;
let streak = 0;
let answered = false;
let started = false;
let finished = false;
let mistakes = [];
let hardWordIds = new Set();

try {
  hardWordIds = new Set(JSON.parse(localStorage.getItem("kalimat-hard-words") || "[]"));
} catch (_) {
  hardWordIds = new Set();
}

const $ = (id) => document.getElementById(id);
let answerAudioContext = null;

function playAnswerSound(correct) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  try {
    answerAudioContext ||= new AudioContextClass();
    const play = () => {
      const now = answerAudioContext.currentTime;
      const notes = correct ? [523.25, 659.25, 783.99] : [220, 174.61];

      notes.forEach((frequency, noteIndex) => {
        const start = now + noteIndex * (correct ? 0.075 : 0.11);
        const duration = correct ? 0.2 : 0.24;
        const oscillator = answerAudioContext.createOscillator();
        const gain = answerAudioContext.createGain();

        oscillator.type = correct ? "sine" : "triangle";
        oscillator.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(correct ? 0.12 : 0.1, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(gain);
        gain.connect(answerAudioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + duration + 0.02);
      });
    };

    if (answerAudioContext.state === "suspended") {
      answerAudioContext.resume().then(play).catch(() => {});
    } else {
      play();
    }
  } catch (_) {}
}

window.playAnswerSound = playAnswerSound;
const selectedHardWords = () => WORDS.filter((word) => hardWordIds.has(word.arabic));
const activeWords = () => scope === "all" ? WORDS : scope === "hard" ? selectedHardWords() : LESSONS.find((lesson) => lesson.id === scope).words;
const shuffle = (values) => {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const stripMarks = (value) => value.normalize("NFKD")
  .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
  .replace(/[\s،,.!?؟]/g, "")
  .replace(/ٱ/g, "ا")
  .trim();

function updateMeta() {
  const progress = !started ? 0 : finished ? 100 : ((index + (answered ? 1 : 0)) / deck.length) * 100;
  $("question-number").textContent = started ? `Задание ${index + 1} из ${deck.length}` : scope === "hard" ? "Выбери трудные слова" : "Перед началом теста";
  $("progress-percent").textContent = `${Math.round(progress)}%`;
  $("progress-bar").style.width = `${progress}%`;
  $("score").textContent = score;
  $("streak").textContent = streak;
}

function feedback(correct, current) {
  const box = document.createElement("div");
  box.className = `feedback ${correct ? "feedback-good" : "feedback-bad"}`;
  box.innerHTML = `
    <div class="feedback-icon" aria-hidden="true">${correct ? "✓" : "↺"}</div>
    <div><strong>${correct ? "Верно!" : "Почти. Запомни ответ:"}</strong>
    <p><span dir="rtl" lang="ar">${current.arabic}</span> — ${current.russian}</p></div>
    <button id="next-question">${index === deck.length - 1 ? "Посмотреть результат" : "Дальше →"}</button>`;
  $("question-block").append(box);
  $("next-question").addEventListener("click", next);
}

function grade(correct) {
  if (answered) return;
  answered = true;
  playAnswerSound(correct);
  if (correct) { score += 1; streak += 1; } else {
    streak = 0;
    if (!mistakes.some((word) => word.arabic === deck[index].arabic)) mistakes.push(deck[index]);
  }
  updateMeta();
  feedback(correct, deck[index]);
}

function renderTranslate(current) {
  const optionPool = scope === "hard" ? WORDS : activeWords();
  const options = shuffle([current, ...shuffle(optionPool.filter((word) => word.arabic !== current.arabic)).slice(0, 3)]);
  $("question-block").innerHTML = `
    <p class="prompt">Выбери правильный перевод</p>
    <div class="arabic-word" dir="rtl" lang="ar">${current.arabic}</div>
    <button class="reveal-answers" id="reveal-word-answers">Показать варианты ответов</button>
    <div class="answer-grid" id="word-answer-grid" hidden>${options.map((word, i) => `
      <button class="answer-option" data-answer="${word.russian.replaceAll('"', '&quot;')}">
        <span>${i + 1}</span>${word.russian}
      </button>`).join("")}</div>`;
  $("reveal-word-answers").addEventListener("click", () => {
    $("reveal-word-answers").hidden = true;
    $("word-answer-grid").hidden = false;
  });
  document.querySelectorAll(".answer-option").forEach((button) => {
    button.addEventListener("click", () => {
      if (answered) return;
      const correct = button.dataset.answer === current.russian;
      document.querySelectorAll(".answer-option").forEach((option) => {
        option.disabled = true;
        if (option.dataset.answer === current.russian) option.classList.add("right");
      });
      if (!correct) button.classList.add("wrong");
      grade(correct);
    });
  });
}

function renderArabicChoice(current) {
  const options = shuffle([current, ...shuffle(WORDS.filter((word) => word.arabic !== current.arabic)).slice(0, 3)]);
  $("question-block").innerHTML = `
    <p class="prompt">Выбери арабское слово</p>
    <div class="russian-word">${current.russian}</div>
    <button class="reveal-answers" id="reveal-word-answers">Показать варианты ответов</button>
    <div class="answer-grid" id="word-answer-grid" hidden>${options.map((word, i) => `
      <button class="answer-option arabic-option" data-answer="${word.arabic}">
        <span>${i + 1}</span><b dir="rtl" lang="ar">${word.arabic}</b>
      </button>`).join("")}</div>`;
  $("reveal-word-answers").addEventListener("click", () => {
    $("reveal-word-answers").hidden = true;
    $("word-answer-grid").hidden = false;
  });
  document.querySelectorAll(".answer-option").forEach((button) => {
    button.addEventListener("click", () => {
      if (answered) return;
      const correct = button.dataset.answer === current.arabic;
      document.querySelectorAll(".answer-option").forEach((option) => {
        option.disabled = true;
        if (option.dataset.answer === current.arabic) option.classList.add("right");
      });
      if (!correct) button.classList.add("wrong");
      grade(correct);
    });
  });
}

function renderSpell(current) {
  $("question-block").innerHTML = `
    <p class="prompt">Переведи с русского и напиши по-арабски</p>
    <div class="russian-word">${current.russian}</div>
    <div class="spell-area">
      <label for="arabic-answer">Твой ответ</label>
      <input id="arabic-answer" dir="rtl" lang="ar" autocomplete="off" autocapitalize="off" placeholder="اكتب هنا">
      <div class="arabic-keyboard" aria-label="Арабская экранная клавиатура">
        <div class="keyboard-label"><span>Арабская клавиатура</span><small>огласовки — в верхнем ряду</small></div>
        <div class="keyboard-row diacritics-row" dir="rtl">${DIACRITICS.map((key) => `<button type="button" data-key="${key}">${key}</button>`).join("")}</div>
        ${KEYBOARD.map((row) => `<div class="keyboard-row" dir="rtl">${row.map((key) => `<button type="button" data-key="${key}">${key}</button>`).join("")}</div>`).join("")}
        <div class="keyboard-tools"><button type="button" id="clear-input">Очистить</button><button type="button" id="backspace">⌫ Удалить</button></div>
      </div>
      <div class="spell-actions">
        <button class="hint-button" id="hint">Показать первую букву</button>
        <button class="check-button" id="check" disabled>Проверить</button>
      </div>
    </div>`;
  const input = $("arabic-answer");
  const check = $("check");
  input.focus();
  input.addEventListener("input", () => { check.disabled = !input.value.trim(); });
  document.querySelectorAll("[data-key]").forEach((key) => key.addEventListener("click", () => {
    input.value += key.dataset.key;
    input.dispatchEvent(new Event("input"));
    input.focus();
  }));
  $("clear-input").addEventListener("click", () => {
    input.value = "";
    input.dispatchEvent(new Event("input"));
    input.focus();
  });
  $("backspace").addEventListener("click", () => {
    input.value = Array.from(input.value).slice(0, -1).join("");
    input.dispatchEvent(new Event("input"));
    input.focus();
  });
  $("hint").addEventListener("click", () => { $("hint").textContent = `Начало: ${current.arabic.slice(0, 1)}`; });
  const checkAnswer = () => {
    if (answered || !input.value.trim()) return;
    const correct = stripMarks(input.value) === stripMarks(current.arabic);
    input.disabled = true;
    input.classList.add(correct ? "input-right" : "input-wrong");
    document.querySelector(".spell-actions").remove();
    grade(correct);
  };
  check.addEventListener("click", checkAnswer);
  input.addEventListener("keydown", (event) => { if (event.key === "Enter") checkAnswer(); });
}

function render() {
  stopWordAyah();
  answered = false;
  updateMeta();
  if (!started) {
    scope === "hard" ? renderHardSelector() : renderPreview();
    return;
  }
  if (scope === "hard") {
    const current = deck[index];
    current.task === "ar-ru"
      ? renderTranslate(current)
      : current.task === "ru-ar-choice"
        ? renderArabicChoice(current)
        : renderSpell(current);
    return;
  }
  if (mode === "translate") {
    deck[index].task === "ru-ar-choice" ? renderArabicChoice(deck[index]) : renderTranslate(deck[index]);
  } else {
    renderSpell(deck[index]);
  }
}

function saveHardWords() {
  localStorage.setItem("kalimat-hard-words", JSON.stringify([...hardWordIds]));
  $("scope-hard-count").textContent = `${hardWordIds.size} выбрано`;
}

function buildHardDeck(words) {
  return [
    ...shuffle(words).map((word) => ({ ...word, task: "ru-ar-choice" })),
    ...shuffle(words).map((word) => ({ ...word, task: "ru-ar" })),
    ...shuffle(words).map((word) => ({ ...word, task: "ar-ru" }))
  ];
}

function buildTranslateDeck(words, keepOrder = false) {
  const tasks = [
    ...words.map((word) => ({ ...word, task: "ar-ru" })),
    ...words.map((word) => ({ ...word, task: "ru-ar-choice" }))
  ];
  return keepOrder ? tasks : shuffle(tasks);
}

function renderHardSelector() {
  $("question-block").innerHTML = `
    <div class="hard-selector">
      <p class="eyebrow">Свой набор для повторения</p>
      <h2>Выбери трудные слова</h2>
      <p class="preview-intro">Каждое выбранное слово встретится три раза: выбрать арабское слово по русскому, написать перевод по-арабски и выбрать перевод на русский.</p>
      <div class="hard-tools"><button type="button" id="select-all-hard">Выбрать все</button><button type="button" id="clear-hard">Очистить</button><strong id="hard-selected-count">Выбрано: ${hardWordIds.size}</strong></div>
      <div class="hard-word-groups">${LESSONS.map((lesson) => `
        <section class="hard-word-group"><h3>${lesson.title}</h3><div class="hard-word-grid">${lesson.words.map((word) => `
          <label class="hard-word ${hardWordIds.has(word.arabic) ? "selected" : ""}">
            <input type="checkbox" value="${word.arabic}" ${hardWordIds.has(word.arabic) ? "checked" : ""}>
            <span dir="rtl" lang="ar">${word.arabic}</span><small>${word.russian}</small><i aria-hidden="true">✓</i>
          </label>`).join("")}</div></section>`).join("")}</div>
      <button class="start-test-button" id="start-hard-test" ${hardWordIds.size ? "" : "disabled"}>Начать тест · <span>${hardWordIds.size * 3}</span> заданий →</button>
    </div>`;

  const updateSelection = () => {
    saveHardWords();
    $("hard-selected-count").textContent = `Выбрано: ${hardWordIds.size}`;
    $("start-hard-test").disabled = hardWordIds.size === 0;
    $("start-hard-test").innerHTML = `Начать тест · <span>${hardWordIds.size * 3}</span> заданий →`;
  };
  document.querySelectorAll(".hard-word input").forEach((input) => input.addEventListener("change", () => {
    input.checked ? hardWordIds.add(input.value) : hardWordIds.delete(input.value);
    input.closest(".hard-word").classList.toggle("selected", input.checked);
    updateSelection();
  }));
  $("select-all-hard").addEventListener("click", () => {
    WORDS.forEach((word) => hardWordIds.add(word.arabic));
    renderHardSelector();
    saveHardWords();
  });
  $("clear-hard").addEventListener("click", () => {
    hardWordIds.clear();
    renderHardSelector();
    saveHardWords();
  });
  $("start-hard-test").addEventListener("click", () => {
    const words = selectedHardWords();
    if (!words.length) return;
    deck = buildHardDeck(words);
    index = 0; score = 0; streak = 0; answered = false; mistakes = []; finished = false; started = true;
    render();
  });
}

function renderPreview() {
  const previewLessons = scope === "all" ? LESSONS : LESSONS.filter((lesson) => lesson.id === scope);
  const heading = scope === "all" ? "Все слова для повторения" : `${previewLessons[0].title}: слова теста`;
  $("question-block").innerHTML = `
    <div class="lesson-preview">
      <p class="eyebrow">Сначала познакомься со словами</p>
      <h2>${heading}</h2>
      <p class="preview-intro">Прочитай арабские слова с огласовками и их перевод. Когда будешь готова — начинай тест.</p>
      <div class="preview-groups">${previewLessons.map((lesson) => `
        <section class="preview-group">
          ${scope === "all" ? `<h3>${lesson.title} · ${wordCountLabel(lesson.words.length)}</h3>` : ""}
          <div class="preview-word-grid">${lesson.words.map((word) => `
            <div class="preview-word"><span dir="rtl" lang="ar">${word.arabic}</span><small>${word.russian}</small>${wordAudioButton(word)}</div>`).join("")}
          </div>
        </section>`).join("")}</div>
      <button class="start-test-button" id="start-test">Начать тест →</button>
    </div>`;
  $("start-test").addEventListener("click", () => { started = true; render(); });
}

function renderResult() {
  const percent = Math.round((score / deck.length) * 100);
  const grade = percent >= 90 ? 5 : percent >= 70 ? 4 : percent >= 50 ? 3 : 2;
  const message = grade === 5
    ? "Отлично! Слова уже хорошо запомнились."
    : grade === 4
      ? "Очень хорошо! Ещё одно повторение закрепит результат."
      : grade === 3
        ? "Хорошее начало. Повтори слова и попробуй ещё раз."
        : "Не расстраивайся — повторение поможет запомнить слова.";
  $("question-block").innerHTML = `
    <div class="result-screen">
      <p class="eyebrow">Тест завершён</p>
      <div class="grade-badge grade-${grade}"><small>Оценка</small><strong>${grade}</strong></div>
      <h2>${message}</h2>
      <div class="result-stats">
        <div><strong>${score}<span>/${deck.length}</span></strong><small>правильных ответов</small></div>
        <div><strong>${percent}%</strong><small>результат теста</small></div>
        <div><strong>${mistakes.length}</strong><small>слов повторить</small></div>
      </div>
      <div class="mistakes-review ${mistakes.length ? "has-mistakes" : "no-mistakes"}">
        <h3>${mistakes.length ? "Слова, в которых были ошибки" : "Без ошибок — великолепно!"}</h3>
        ${mistakes.length ? `<div class="mistake-list">${mistakes.map((word) => `
          <div class="mistake-word"><span dir="rtl" lang="ar">${word.arabic}</span><small>${word.russian}</small></div>`).join("")}</div>` : ""}
      </div>
      <button class="result-restart" id="result-restart">↻ Пройти ещё раз</button>
    </div>`;
  $("result-restart").addEventListener("click", () => reset());
}

function reset(nextMode = mode, nextScope = scope) {
  stopWordAyah();
  mode = nextMode;
  scope = nextScope;
  const orderedQuranLesson = scope.startsWith("lesson-") && Number(scope.slice(7)) >= 10;
  deck = scope === "hard"
    ? []
    : mode === "translate"
      ? buildTranslateDeck(activeWords(), orderedQuranLesson)
      : orderedQuranLesson ? [...activeWords()] : shuffle(activeWords());
  index = 0; score = 0; streak = 0; answered = false; started = false; finished = false; mistakes = [];
  $("mode-translate").classList.toggle("active", mode === "translate");
  $("mode-spell").classList.toggle("active", mode === "spell");
  LESSONS.forEach((lesson, i) => lessonButton(i).classList.toggle("active", scope === lesson.id));
  $("scope-all").classList.toggle("active", scope === "all");
  $("scope-hard").classList.toggle("active", scope === "hard");
  $("mode-translate").parentElement.hidden = scope === "hard";
  render();
}

function next() {
  if (index === deck.length - 1) {
    finished = true;
    answered = false;
    updateMeta();
    renderResult();
  }
  else { index += 1; render(); }
}

$("mode-translate").addEventListener("click", () => mode !== "translate" && reset("translate"));
$("mode-spell").addEventListener("click", () => mode !== "spell" && reset("spell"));
LESSONS.forEach((lesson, i) => {
  lessonButton(i).addEventListener("click", () => {
    if (scope !== lesson.id) reset(mode, lesson.id);
  });
});
$("scope-all").addEventListener("click", () => scope !== "all" && reset(mode, "all"));
$("scope-hard").addEventListener("click", () => scope !== "hard" && reset(mode, "hard"));
$("restart").addEventListener("click", () => reset());

function wordAudioButton(word) {
  if (!word.ayahNumber) return "";
  return `<button type="button" class="word-ayah-play" data-word-surah="${word.surahNumber}" data-word-ayah="${word.ayahNumber}" aria-label="Послушать аят ${word.surahNumber}:${word.ayahNumber}" aria-pressed="false">▶ Аят ${word.ayahNumber}</button>`;
}

let wordAudio = null;
function stopWordAyah() {
  const playing = wordAudio;
  if (!playing) return;
  wordAudio = null;
  if (playing.player) playing.player.pause();
  else window.__hifzNativeAudio?.stop();
  playing.button.textContent = "▶ Аят " + playing.button.dataset.wordAyah;
  playing.button.setAttribute("aria-pressed", "false");
}

document.addEventListener("click", (event) => {
  const button = event.target.closest?.(".word-ayah-play");
  if (!button) {
    if (event.target.closest?.("[data-open-project], #close-dictionary, #open-dictionary") || event.target === backdrop) stopWordAyah();
    return;
  }
  const wasPlaying = wordAudio?.button === button;
  stopWordAyah();
  if (wasPlaying) return;
  const path = continueAyahAudioUrl(button.dataset.wordSurah, button.dataset.wordAyah);
  const playback = { button, player: null };
  wordAudio = playback;
  button.textContent = "■ Аят " + button.dataset.wordAyah;
  button.setAttribute("aria-pressed", "true");
  const done = (failed = false) => {
    if (wordAudio !== playback) return;
    stopWordAyah();
    if (failed) button.textContent = "Повторить ↻";
  };
  if (window.__hifzNativeAudio?.play) {
    window.__hifzNativeAudio.play(path).then(() => done(), () => done(true));
  } else {
    const player = playback.player = new Audio();
    player.crossOrigin = "anonymous";
    player.src = path;
    player.onended = () => done();
    player.onerror = () => done(true);
    player.play().catch(() => done(true));
  }
});
window.addEventListener("pagehide", stopWordAyah);

const backdrop = $("dictionary-backdrop");
let dictionaryOffset = 0;
$("word-list").innerHTML = LESSONS.map((lesson) => {
  const rows = lesson.words.map((word, i) => `
    <div class="word-row"><span class="word-index">${String(dictionaryOffset + i + 1).padStart(2, "0")}</span>
    <span class="word-russian">${word.russian}${wordAudioButton(word)}</span><span class="word-arabic" dir="rtl" lang="ar">${word.arabic}</span></div>`).join("");
  dictionaryOffset += lesson.words.length;
  return `<div class="lesson-list-label"><span>${lesson.title}</span><small>${wordCountLabel(lesson.words.length)}</small></div>${rows}`;
}).join("");
$("open-dictionary").addEventListener("click", () => { backdrop.hidden = false; });
$("close-dictionary").addEventListener("click", () => { backdrop.hidden = true; });
backdrop.addEventListener("click", (event) => { if (event.target === backdrop) backdrop.hidden = true; });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") { stopWordAyah(); backdrop.hidden = true; } });

saveHardWords();
reset();
