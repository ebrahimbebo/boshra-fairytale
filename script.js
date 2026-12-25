
"use strict";

const SECRET_PASSWORD = "21052008";

// SCREENS
const introScreen = document.getElementById("introScreen");
const passwordScreen = document.getElementById("passwordScreen");
const galaxyScreen = document.getElementById("galaxyScreen");

// PASSWORD
const startButton = document.getElementById("startButton");
const unlockButton = document.getElementById("unlockButton");
const passwordInput = document.getElementById("passwordInput");
const passwordFeedback = document.getElementById("passwordFeedback");

// MAP
const chapters = document.querySelectorAll(".chapter");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

// MODAL
const chapterModal = document.getElementById("chapterModal");
const closeModal = document.getElementById("closeModal");
const chapterNumber = document.getElementById("chapterNumber");
const chapterTitle = document.getElementById("chapterTitle");
const storyText = document.getElementById("storyText");
const continueButton = document.getElementById("continueButton");

// QUIZ
const challengeArea = document.getElementById("challengeArea");
const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const answerFeedback = document.getElementById("answerFeedback");

// SYMBOL PUZZLE
const symbolPuzzle = document.getElementById("symbolPuzzle");
const symbolOptions = document.getElementById("symbolOptions");
const symbolSequence = document.getElementById("symbolSequence");
const symbolHint = document.getElementById("symbolHint");
const showHintButton = document.getElementById("showHintButton");
const checkSymbolsButton = document.getElementById("checkSymbolsButton");
const clearSymbolsButton = document.getElementById("clearSymbolsButton");
const symbolFeedback = document.getElementById("symbolFeedback");

// WORD PUZZLE
const wordPuzzle = document.getElementById("wordPuzzle");
const wordOptions = document.getElementById("wordOptions");
const wordSequence = document.getElementById("wordSequence");
const checkWordsButton = document.getElementById("checkWordsButton");
const clearWordsButton = document.getElementById("clearWordsButton");
const wordFeedback = document.getElementById("wordFeedback");

// ENDING
const finalEnding = document.getElementById("finalEnding");

// STORY DATA
const chapterData = [
    {
        title: "النجمة الضائعة",
        story: `في ليلة من الليالي، كانت السما هادية بشكل غريب.
النجوم كانت منورة، والقمر كان واقف في نص السما كأنه بيراقب العالم كله.

وإنتِ كنتِ قاعدة في مكان هادي، بتبصي لفوق، وبتفكري في حاجات كتير.
وفجأة، وسط كل النجوم دي، لفت نظرك ضوء صغير بيتحرك بطريقة غريبة.

قربتي من الشباك، ولقيتي نجمة صغيرة بتنزل من السما واحدة واحدة،
لحد ما استقرت قدامك في حديقة بيتك.

كانت النجمة صغيرة جدًا، وضوءها ضعيف، لكن كان فيها حاجة مختلفة.
أول ما قربتي منها، سمعتي صوت رقيق بيقول:

"أخيرًا... لقيت حد يقدر يسمعني."

بصيتي حواليكي باستغراب، وبعدين رجعتي بصيتي للنجمة.
قالتلك إنها تايهة، وإنها نسيت الطريق اللي بيرجعها لمكانها وسط النجوم.

حاولتي تطمنيها، وقلتي لها إنك هتساعديها.
وفجأة ظهر قدامك طريق من النور، ممتد لحد بوابة بعيدة.

قبل ما تدخلي، النجمة قالتلك:
"فيه سر صغير لازم تعرفيه... النور الحقيقي مش دايمًا بييجي من اللي حوالينا."

ابتسمتي، وخدتي أول خطوة في الرحلة.
ومن اللحظة دي، بدأت حكايتك الحقيقية.`,
        question: "إيه اللي بيميز النجوم عن الكواكب؟",
        options: [
            "النجوم بتنتج ضوءها بنفسها",
            "النجوم بتعكس ضوء القمر",
            "النجوم كلها قريبة من الأرض",
            "النجوم مش بتتحرك"
        ],
        answer: "النجوم بتنتج ضوءها بنفسها"
    },
    {
        title: "حديقة الأمنيات",
        story: `أول ما عديتي البوابة، لقيتي نفسك في مكان عمرك ما شفتي زيه.

كانت حديقة واسعة، مليانة زهور بألوان مختلفة،
وفي السما فراشات مضيئة بتتحرك كأنها نقط نور صغيرة.

كل زهرة كانت ليها صوت، وكل شجرة كانت بتحكي حكاية.
وفي وسط الحديقة كان فيه نهر صغير، مياهه بتلمع بلون وردي هادي.

مشيتِ وسط الزهور، وكل واحدة كنتِ تقربي منها كانت تفتح أوراقها كأنها بترحب بيكي.
لحد ما وصلتي لزهرة كبيرة لونها وردي، وكانت مختلفة عن كل اللي حواليها.

قالتلك الزهرة:
"أنا بحرس أمنيات الناس... وكل يوم بسمع أمنيات كتير،
بس فيه أمنيات بتفضل مجرد كلام، وأمنيات بتتحول لحقيقة."

سألتيها عن الفرق بينهم.
ابتسمت وقالت:
"الأمنية محتاجة قلب يؤمن بيها، وخطوة صغيرة تبدأ بيها."

وبعدين فتحت أوراقها، وخرج منها مفتاح صغير من نور.
قالتلك إن المفتاح ده هيفتح الطريق للغابة السحرية.

حطيتي المفتاح في إيدك، وشكرتي الزهرة.
وقبل ما تمشي، قالتلك:
"متنسيش إن أجمل الأمنيات هي اللي بنسعى عشانها."`,
        question: "إيه اللي بيحوّل الأمنية من مجرد حلم لحقيقة؟",
        options: [
            "الانتظار من غير محاولة",
            "الأمل والسعي والعمل",
            "الحظ وحده",
            "نسيان الأمنية"
        ],
        answer: "الأمل والسعي والعمل"
    },
    {
        title: "الغابة السحرية",
        story: `بعد ما خرجتي من الحديقة، لقيتي طريق طويل بيودّي لغابة كبيرة.

الأشجار كانت عالية لدرجة إنك مش قادرة تشوفي نهايتها،
والضوء اللي داخل من بين الأغصان كان عامل أشكال جميلة على الأرض.

دخلتي الغابة بحذر، وكان كل صوت حواليكي بيخليكي تبصي وراكي.
لكن المفتاح اللي معاكي كان بينور كل ما تقربي من الطريق الصحيح.

بعد شوية، قابلتي حارس الغابة.
كان راجل عجوز، لابس عباءة طويلة، وفي إيده عصاية من الخشب.

بصلك وابتسم وقال:
"كنت مستنيكي... مش أي حد يقدر يوصل للمكان ده."

سألتيه إزاي عرف إنك جاية.
قالك إن الغابة بتعرف الأشخاص اللي عندهم شجاعة يكملوا طريقهم.

وبعدين حكى لك عن ممر مظلم لازم تعدي منه عشان توصلي للقصر.
قلتي له إنك مش متأكدة إذا كنتِ تقدري تعملي كده.

ابتسم وقال:
"الشجاعة مش إنك متخافيش أبدًا...
الشجاعة إنك تكملي حتى وإنتِ خايفة."

أخدتي نفس عميق، ومشيتي في الممر.
ومع كل خطوة، الظلام كان بيقل والنور بيزيد.

وفي آخر الطريق ظهر قصر جميل، وفوقه قمر كبير.
وعلى باب القصر كانت مكتوبة جملة:
"اللي يعرف يكمل طريقه، يقدر يوصل للنور."`,
        question: "إيه المعنى الأقرب للشجاعة؟",
        options: [
            "إن الإنسان عمره ما يخاف",
            "إنه يواجه خوفه ويكمل",
            "إنه يهرب من الصعوبات",
            "إنه يتجنب أي تجربة جديدة"
        ],
        answer: "إنه يواجه خوفه ويكمل"
    },
    {
        title: "ساعة القمر",
        story: `دخلتي القصر، وكان هادي بشكل مدهش.

السقف كان مليان رسومات للنجوم، والأرض كانت بتلمع كأنها مراية.
وفي آخر القاعة الكبيرة، كان فيه باب دائري عليه أربع علامات غريبة.

فتح الباب، وظهر قدامك مكان واسع فيه ساعة ضخمة.
عقارب الساعة كانت واقفة، ومفيش أي صوت غير صوت الهوا.

قربتي منها، ولقيتي أربع رموز منقوشة على الحجر:
القمر، والنجمة، والقلب، واللمعة.

ظهر حارس القصر وقال:
"الساعة دي مش بتقيس الوقت العادي...
دي بتحفظ اللحظات اللي بتسيب أثر جوانا."

سألتيه إزاي تقدري تشغليها.
قالك إن كل رمز ليه مكان محدد، وإن ترتيبهم هو المفتاح.

بصيتي للرموز، وحسيتي إن كل واحد فيهم بيحكي جزء من رحلتك:
القمر اللي رافقك في البداية،
والنجمة اللي قابلتيها،
والقلب اللي خلاكي تكملي،
واللمعة اللي ظهرت في آخر الطريق.

الحارس ابتسم وقال:
"رتبيهم زي ما الحكاية علمتك، وساعتها هتسمعي صوت الساعة من جديد."`,
        type: "symbols"
    },
    {
        title: "السر الأخير",
        story: `أول ما الساعة اشتغلت، القصر كله اتملأ بالنور.

الأبواب بدأت تفتح واحدة ورا التانية،
والنجوم اللي كانت مرسومة على السقف اتحولت لنجوم حقيقية بتلمع فوقك.

وفي آخر القاعة، ظهر باب أبيض كبير.
كان مختلف عن كل الأبواب اللي شفتيها قبل كده.

قربتي منه، ولقيتي خمس كلمات مضيئة بتظهر وتختفي.
حاولتي تقريها، لكن الكلمات كانت متبعترة ومش مفهومة.

ظهر صوت النجمة الصغيرة اللي قابلتيها في أول الرحلة:
"وصلتي للنهاية... بس لسه فيه حاجة لازم تعرفيها."

قالتلك إن كل فصل من الرحلة كان بيسيب جزء من رسالة.
وإن الرسالة دي كانت موجودة من البداية، لكن محتاجة حد يجمعها.

بصيتي للكلمات، وبدأتي تفكري في كل اللي عديتي بيه:
النجمة، والأمنيات، والشجاعة، والذكريات.

وبعدين فهمتي إن الرحلة كلها كانت بتقربك من رسالة واحدة.

قالتلك النجمة:
"خدي وقتك... آخر سر في الحكاية مستنيكي."`,
        type: "words"
    }
];

// PUZZLE DATA
const correctSymbols = ["moon", "star", "heart", "sparkle"];

const symbolIcons = {
    moon: "🌙",
    star: "⭐",
    heart: "💗",
    sparkle: "✨"
};

const correctWords = ["كل", "شيء", "جميل", "يبدأ", "بكِ"];
const wordChoices = ["يبدأ", "بكِ", "كل", "جميل", "شيء"];

// STATE
let completedChapters = [];
let currentChapter = null;
let storyFinished = false;
let answeredCorrectly = false;
let selectedSymbols = [];
let selectedWords = [];

try {
    const saved = JSON.parse(localStorage.getItem("boshraFairytaleProgress"));

    if (Array.isArray(saved)) {
        completedChapters = [...new Set(saved)].filter(
            index => Number.isInteger(index) && index >= 0 && index < 5
        );
    }
} catch (error) {
    completedChapters = [];
}

// NAVIGATION
function showScreen(screen) {
    [introScreen, passwordScreen, galaxyScreen].forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");
}

// PASSWORD
startButton.addEventListener("click", () => {
    showScreen(passwordScreen);
    passwordInput.focus();
});

function checkPassword() {
    if (passwordInput.value.trim() === SECRET_PASSWORD) {
        passwordFeedback.textContent = "";
        passwordInput.value = "";
        showScreen(galaxyScreen);
        updateMap();
    } else {
        passwordFeedback.textContent = "الرمز مش صحيح... جربي تاني يا بطلة.";
        passwordInput.value = "";
        passwordInput.focus();
    }
}

unlockButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        checkPassword();
    }
});

// PROGRESS
function saveProgress() {
    try {
        localStorage.setItem(
            "boshraFairytaleProgress",
            JSON.stringify(completedChapters)
        );
    } catch (error) {
        console.warn("Could not save progress.", error);
    }
}

function updateMap() {
    const count = completedChapters.length;

    progressText.textContent = `${count} / 5`;
    progressBar.style.width = `${(count / 5) * 100}%`;

    chapters.forEach((chapter, index) => {
        const unlocked = index === 0 || completedChapters.includes(index - 1);
        const completed = completedChapters.includes(index);

        chapter.disabled = !unlocked;

        const status = chapter.querySelector(".chapter-status");
        status.textContent = completed ? "✓" : unlocked ? "●" : "🔒";
    });
}

function unlockChapter(index) {
    return index === 0 || completedChapters.includes(index - 1);
}

// CHAPTER OPENING
chapters.forEach(chapter => {
    chapter.addEventListener("click", () => {
        const index = Number(chapter.dataset.index);

        if (!unlockChapter(index)) return;

        openChapter(index);
    });
});

function resetChapterView() {
    storyText.classList.remove("hidden");
    challengeArea.classList.add("hidden");
    symbolPuzzle.classList.add("hidden");
    wordPuzzle.classList.add("hidden");
    finalEnding.classList.add("hidden");

    continueButton.classList.remove("hidden");
    continueButton.textContent = "كمّلي الحكاية ✦";

    answerOptions.innerHTML = "";
    answerFeedback.textContent = "";
    answerFeedback.className = "feedback";

    symbolFeedback.textContent = "";
    wordFeedback.textContent = "";

    symbolHint.classList.add("hidden");

    selectedSymbols = [];
    selectedWords = [];
    answeredCorrectly = false;
    storyFinished = false;
}

function openChapter(index) {
    currentChapter = index;
    resetChapterView();

    const data = chapterData[index];

    chapterNumber.textContent = `CHAPTER 0${index + 1}`;
    chapterTitle.textContent = data.title;
    storyText.textContent = data.story;

    chapterModal.classList.remove("hidden");
}

// CONTINUE
continueButton.addEventListener("click", () => {
    if (currentChapter === null) return;

    if (!storyFinished) {
        storyFinished = true;
        showChallenge();
    } else {
        closeChapter();
    }
});

// CHALLENGES
function showChallenge() {
    const data = chapterData[currentChapter];

    if (data.type === "symbols") {
        prepareSymbolPuzzle();
    } else if (data.type === "words") {
        prepareWordPuzzle();
    } else {
        prepareQuiz(data);
    }
}

// NORMAL QUIZZES
function prepareQuiz(data) {
    challengeArea.classList.remove("hidden");
    questionTitle.textContent = "اختبار الحكاية ✦";
    questionText.textContent = data.question;

    continueButton.classList.add("hidden");
    answerOptions.innerHTML = "";

    data.options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            if (answeredCorrectly) return;

            answerOptions.querySelectorAll("button").forEach(item => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            if (option === data.answer) {
                answeredCorrectly = true;
                button.classList.add("correct");

                answerFeedback.textContent =
                    "إجابة صحيحة! الحكاية لسه مخبية ليكي مفاجآت ❤️";

                answerFeedback.className = "feedback success";

                completeCurrentChapter();
            } else {
                button.classList.add("wrong");

                answerFeedback.textContent =
                    "مش دي الإجابة... فكري في الحكاية وجربي تاني.";

                answerFeedback.className = "feedback";

                setTimeout(() => {
                    button.classList.remove("wrong");
                }, 700);
            }
        });

        answerOptions.appendChild(button);
    });
}

// SYMBOL PUZZLE
function prepareSymbolPuzzle() {
    symbolPuzzle.classList.remove("hidden");
    continueButton.classList.add("hidden");

    selectedSymbols = [];
    renderSymbolSequence();
    updateSymbolButtons();

    showHintButton.onclick = () => {
        symbolHint.classList.remove("hidden");
    };

    clearSymbolsButton.onclick = () => {
        selectedSymbols = [];
        symbolFeedback.textContent = "";
        renderSymbolSequence();
        updateSymbolButtons();
    };

    checkSymbolsButton.onclick = checkSymbolAnswer;
}

symbolOptions.querySelectorAll(".symbol-choice").forEach(button => {
    button.addEventListener("click", () => {
        const symbol = button.dataset.symbol;

        if (selectedSymbols.length >= correctSymbols.length) return;
        if (selectedSymbols.includes(symbol)) return;

        selectedSymbols.push(symbol);
        symbolFeedback.textContent = "";

        renderSymbolSequence();
        updateSymbolButtons();
    });
});

function renderSymbolSequence() {
    symbolSequence.innerHTML = "";

    if (selectedSymbols.length === 0) {
        symbolSequence.textContent = "اختاري الرموز بالترتيب...";
        return;
    }

    selectedSymbols.forEach((symbol, index) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "sequence-item";
        item.textContent = symbolIcons[symbol];
        item.title = "اضغطي لإزالة الرمز";

        item.addEventListener("click", () => {
            selectedSymbols.splice(index, 1);
            renderSymbolSequence();
            updateSymbolButtons();
            symbolFeedback.textContent = "";
        });

        symbolSequence.appendChild(item);
    });
}

function updateSymbolButtons() {
    symbolOptions.querySelectorAll(".symbol-choice").forEach(button => {
        button.disabled = selectedSymbols.includes(button.dataset.symbol);
    });
}

function checkSymbolAnswer() {
    const correct =
        selectedSymbols.length === correctSymbols.length &&
        selectedSymbols.every(
            (symbol, index) => symbol === correctSymbols[index]
        );

    if (correct) {
        symbolFeedback.textContent =
            "الساعة بدأت تتحرك... عرفتي السر! ❤️";

        symbolFeedback.className = "feedback success";

        completeCurrentChapter();
    } else {
        symbolFeedback.textContent =
            "الساعة لسه واقفة... راجعي الترتيب وجربي تاني.";

        symbolFeedback.className = "feedback";
    }
}

// WORD PUZZLE
function prepareWordPuzzle() {
    wordPuzzle.classList.remove("hidden");
    continueButton.classList.add("hidden");

    selectedWords = [];
    createWordOptions();
    renderWordSequence();

    clearWordsButton.onclick = () => {
        selectedWords = [];
        wordFeedback.textContent = "";
        renderWordSequence();
        updateWordButtons();
    };

    checkWordsButton.onclick = checkWordAnswer;
}

function createWordOptions() {
    wordOptions.innerHTML = "";

    wordChoices.forEach(word => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "word-option";
        button.textContent = word;

        button.addEventListener("click", () => {
            if (selectedWords.includes(word)) return;
            if (selectedWords.length >= correctWords.length) return;

            selectedWords.push(word);

            renderWordSequence();
            updateWordButtons();

            wordFeedback.textContent = "";
        });

        wordOptions.appendChild(button);
    });

    updateWordButtons();
}

function renderWordSequence() {
    wordSequence.innerHTML = "";

    if (selectedWords.length === 0) {
        wordSequence.textContent = "رتبي الكلمات هنا...";
        return;
    }

    selectedWords.forEach((word, index) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "word-option selected-word";
        item.textContent = word;
        item.title = "اضغطي لإزالة الكلمة";

        item.addEventListener("click", () => {
            selectedWords.splice(index, 1);

            renderWordSequence();
            updateWordButtons();

            wordFeedback.textContent = "";
        });

        wordSequence.appendChild(item);
    });
}

function updateWordButtons() {
    wordOptions.querySelectorAll(".word-option").forEach(button => {
        button.disabled = selectedWords.includes(button.textContent);
    });
}

function checkWordAnswer() {
    const correct =
        selectedWords.length === correctWords.length &&
        selectedWords.every(
            (word, index) => word === correctWords[index]
        );

    if (correct) {
        wordFeedback.textContent =
            "وصلتي للحقيقة... الرسالة كانت مستنياكي من البداية ❤️";

        wordFeedback.className = "feedback success";

        completeCurrentChapter();
    } else {
        wordFeedback.textContent =
            "الكلمات لسه مش في مكانها... جربي ترتيب تاني.";

        wordFeedback.className = "feedback";
    }
}

// COMPLETE CHAPTER
function completeCurrentChapter() {
    if (currentChapter === null) return;

    if (!completedChapters.includes(currentChapter)) {
        completedChapters.push(currentChapter);
    }

    saveProgress();
    updateMap();

    if (currentChapter === 4) {
        setTimeout(showEnding, 1000);
    } else {
        setTimeout(() => {
            continueButton.classList.remove("hidden");
            continueButton.textContent = "كمّلي الرحلة ✦";
        }, 1000);
    }
}

// ENDING
function showEnding() {
    storyText.classList.add("hidden");
    challengeArea.classList.add("hidden");
    symbolPuzzle.classList.add("hidden");
    wordPuzzle.classList.add("hidden");
    continueButton.classList.add("hidden");

    finalEnding.classList.remove("hidden");

    chapterNumber.textContent = "THE LAST PAGE";
    chapterTitle.textContent = "كل شيء جميل يبدأ بكِ";
}

// CLOSE
function closeChapter() {
    chapterModal.classList.add("hidden");
    resetChapterView();
    currentChapter = null;
}

closeModal.addEventListener("click", closeChapter);

chapterModal.addEventListener("click", event => {
    if (event.target === chapterModal) {
        closeChapter();
    }
});

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        !chapterModal.classList.contains("hidden")
    ) {
        closeChapter();
    }
});

// INITIALIZE
updateMap();
