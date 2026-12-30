const welcomeCard = document.querySelector(".welcome-card");

let countdownInterval = null;

// ==========================================
// BACKGROUND MUSIC ❤️
// ==========================================

const backgroundMusic = document.getElementById("backgroundMusic");

backgroundMusic.volume = 0.35;
backgroundMusic.loop = true;

let musicStarted = false;

function startBackgroundMusic() {
    if (musicStarted) return;

    backgroundMusic.play()
        .then(() => {
            musicStarted = true;
        })
        .catch(error => {
            console.log("Music could not start yet:", error);
        });
}


// ==========================================
// 1. WELCOME SCREEN
// ==========================================

document.getElementById("startButton")
    .addEventListener("click", showWelcomeMessage);

function showWelcomeMessage() {

    // Start music through the visitor's button interaction.
    startBackgroundMusic();

    welcomeCard.innerHTML = `
        <div class="teddy">🥹💗</div>
        <p class="small-heading">A little message for you</p>
        <h1>Hey Prajakta!</h1>
        <h2>You're my favourite person ❤️</h2>

        <p class="message">
            Before we enter another beautiful year,
            I wanted to take you on a little journey
            through our memories, smiles and moments.
        </p>

        <p class="dedication">
            And trust me... there are surprises waiting! 🎀
        </p>

        <button id="curiousButton">I'm curious! 💕</button>
    `;

    document.getElementById("curiousButton")
        .addEventListener("click", showGifts);
}


// ==========================================
// 2. GIFT SECTION
// ==========================================

function showGifts() {
    welcomeCard.innerHTML = `
        <p class="small-heading">A little game for you</p>
        <h1>Pick a Gift! 🎁</h1>
        <h2>Three little surprises are waiting...</h2>

        <div class="gift-container">
            <button class="gift-box" data-gift="0">
                🎁<span>Gift 1</span>
            </button>

            <button class="gift-box" data-gift="1">
                🎀<span>Gift 2</span>
            </button>

            <button class="gift-box" data-gift="2">
                💝<span>Gift 3</span>
            </button>
        </div>

        <button id="lettersButton" class="next-button">
            Open My Letters 💌
        </button>
    `;

    const messages = [
        "You're the sweetest part of my everyday life. 🥹❤️",
        "Your smile is one of my favourite things in this world. 🌷",
        "My wish for 2027? More beautiful memories with you. 💗"
    ];

    const titles = [
        "A Little Secret",
        "My Favourite Thing",
        "My New Year Wish"
    ];

    document.querySelectorAll(".gift-box").forEach(gift => {
        gift.addEventListener("click", function() {
            const number = Number(this.dataset.gift);

            showSurprisePopup(
                ["🎁", "🎀", "💝"][number],
                titles[number],
                messages[number]
            );
        });
    });

    document.getElementById("lettersButton")
        .addEventListener("click", showLetters);
}


// ==========================================
// 3. LETTER SECTION
// ==========================================

function showLetters() {
    welcomeCard.innerHTML = `
        <p class="small-heading">A few words from my heart</p>
        <h1>For You, Baby 💌</h1>
        <h2>Choose an envelope to open!</h2>

        <div class="letter-container">
            <button class="letter-box" data-letter="0">
                💌<span>Letter 1</span>
            </button>

            <button class="letter-box" data-letter="1">
                💌<span>Letter 2</span>
            </button>

            <button class="letter-box" data-letter="2">
                💌<span>Letter 3</span>
            </button>
        </div>

        <button id="quizButton" class="next-button">
            Let's Play a Game! 🧸
        </button>
    `;

    const letters = [
        "Dear Prajakta, I hope you always remember how special you are to me. Your presence makes my ordinary days feel beautiful. ❤️",

        "Some of my favourite moments are the little moments we share. I hope we make countless more memories together. 🥹",

        "My wish for 2027 is simple: more laughter, more adventures, more hugs and more years with you. Happy New Year, Baby! 💗"
    ];

    const titles = [
        "A Letter for You",
        "Our Little Memories",
        "A Wish for Us"
    ];

    document.querySelectorAll(".letter-box").forEach(letter => {
        letter.addEventListener("click", function() {
            const number = Number(this.dataset.letter);

            showSurprisePopup(
                "💌",
                titles[number],
                letters[number]
            );
        });
    });

    document.getElementById("quizButton")
        .addEventListener("click", showQuiz);
}


// ==========================================
// 4. QUIZ INTRODUCTION
// ==========================================

function showQuiz() {
    welcomeCard.innerHTML = `
        <div class="teddy">🧸</div>

        <p class="small-heading">Let's see how well you know us!</p>
        <h1>Our Little Love Quiz 💗</h1>
        <h2>Made with love, just for you!</h2>

        <p class="message">
            Five little questions about our story.
            Let's see if you remember everything, Baby! 🥹
        </p>

        <button id="beginQuizButton">
            Let's Start! ❤️
        </button>
    `;

    document.getElementById("beginQuizButton")
        .addEventListener("click", startQuiz);
}


// ==========================================
// 5. QUIZ QUESTIONS
// ==========================================

const quizQuestions = [
    {
        question: "How did we first get connected? 💕",
        options: [
            "Through mutual friends",
            "At college",
            "Through a random stranger",
            "At a party"
        ],
        correct: 0
    },

    {
        question: "Where did we first interact? 📱",
        options: [
            "WhatsApp",
            "Instagram",
            "Facebook",
            "In person"
        ],
        correct: 1
    },

    {
        question: "Who sent the first message? 👀",
        options: [
            "You messaged me on my birthday!",
            "I messaged you first",
            "Our mutual friend messaged us",
            "We never messaged"
        ],
        correct: 0
    },

    {
        question: "What was my first impression of you? 🌷",
        options: [
            "Your fashion sense",
            "Your sense of humour",
            "Your simplicity",
            "Your confidence"
        ],
        correct: 2
    },

    {
        question: "What makes you so special to me? 🥹",
        options: [
            "Your smile, your confidence and your style",
            "Your smile, the way you talk and your caring side",
            "Your humour, your kindness and your simplicity",
            "Your eyes, your voice and your personality"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let quizScore = 0;


// ==========================================
// 6. START QUIZ
// ==========================================

function startQuiz() {
    currentQuestion = 0;
    quizScore = 0;

    displayQuestion();
}


// ==========================================
// 7. DISPLAY QUESTIONS
// ==========================================

function displayQuestion() {
    const question = quizQuestions[currentQuestion];

    welcomeCard.innerHTML = `
        <p class="small-heading">A little test of our love 💗</p>

        <h1>Question ${currentQuestion + 1} of ${quizQuestions.length}</h1>

        <div class="quiz-progress">
            ${currentQuestion + 1} / ${quizQuestions.length}
        </div>

        <h2 class="quiz-question">${question.question}</h2>

        <div class="quiz-options">
            ${question.options.map((option, index) => `
                <button class="quiz-option" data-answer="${index}">
                    ${option}
                </button>
            `).join("")}
        </div>

        <p id="quizFeedback" class="quiz-feedback">
            Choose your answer, Baby! 💕
        </p>

        <button id="nextQuestionButton" class="next-button" disabled>
            Next Question →
        </button>
    `;

    document.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", function() {
            checkAnswer(Number(this.dataset.answer));
        });
    });

    document.getElementById("nextQuestionButton")
        .addEventListener("click", nextQuestion);
}


// ==========================================
// 8. CHECK ANSWERS
// ==========================================

function checkAnswer(selectedAnswer) {
    const question = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll(".quiz-option");
    const feedback = document.getElementById("quizFeedback");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === question.correct) {
        quizScore++;

        buttons[selectedAnswer].classList.add("correct");

        feedback.textContent =
            "Yayyy! You got it right, Baby! 🥹❤️";

    } else {
        buttons[selectedAnswer].classList.add("wrong");
        buttons[question.correct].classList.add("correct");

        feedback.textContent =
            "Oops! Here's the right answer, Baby! 💗";
    }

    const nextButton =
        document.getElementById("nextQuestionButton");

    nextButton.disabled = false;

    if (currentQuestion === quizQuestions.length - 1) {
        nextButton.textContent = "See My Surprise ❤️";
    }
}


// ==========================================
// 9. NEXT QUESTION
// ==========================================

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        displayQuestion();
    } else {
        showQuizResult();
    }
}


// ==========================================
// 10. QUIZ RESULT
// ==========================================

function showQuizResult() {
    welcomeCard.innerHTML = `
        <div class="teddy">🥹💗</div>

        <p class="small-heading">You completed our little quiz!</p>

        <h1>Look at You, Baby! ❤️</h1>

        <div class="quiz-score">
            ${quizScore} / ${quizQuestions.length}
        </div>

        <h2>${getQuizMessage()}</h2>

        <p class="message">
            But honestly, Baby, you don't need to get
            every answer right. You're already my
            favourite part of this story. 💗
        </p>

        <button id="finalButton">
            One Last Surprise! 🎀
        </button>
    `;

    document.getElementById("finalButton")
        .addEventListener("click", showMemories);
}


function getQuizMessage() {
    if (quizScore === 5) {
        return "Perfect score! You know our story! 🥹";
    }

    if (quizScore >= 3) {
        return "Awww! You know us pretty well! 💕";
    }

    return "Our story has many more chapters to learn! ❤️";
}


// ==========================================
// 11. GENERAL POPUP FUNCTION
// ==========================================

function showSurprisePopup(emoji, title, message) {
    const oldPopup = document.querySelector(".surprise-overlay");

    if (oldPopup) oldPopup.remove();

    const overlay = document.createElement("div");
    overlay.className = "surprise-overlay";

    overlay.innerHTML = `
        <div class="surprise-popup">
            <div class="popup-emoji">${emoji}</div>
            <h2>${title}</h2>
            <p>${message}</p>
            <button class="close-popup">Close ♡</button>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector(".close-popup")
        .addEventListener("click", () => overlay.remove());

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            overlay.remove();
        }
    });
}


// ==========================================
// 12. OUR LITTLE MEMORIES GALLERY
// ==========================================

function showMemories() {
    const memories = [
        {
            image: "images/memory1.jpeg",
            title: "A Moment to Remember ❤️",
            caption: "Some moments are too beautiful to ever forget."
        },

        {
            image: "images/memory2.webp",
            title: "A Little Closer 🥹",
            caption: "My favourite place will always be close to you."
        },

        {
            image: "images/memory3.webp",
            title: "My Happy Place 🌷",
            caption: "A smile, a hug and a moment with you."
        },

        {
            image: "images/memory4.webp",
            title: "Just Us 💗",
            caption: "Nothing fancy, just two people making memories."
        },

        {
            image: "images/memory5.webp",
            title: "Endless Affection 💋",
            caption: "If I could save moments, I'd save every one with you."
        }
    ];

    welcomeCard.innerHTML = `
        <p class="small-heading">A little collection of us</p>

        <h1>Our Little Memories 📸</h1>

        <h2>Every picture holds a little piece of us... ♡</h2>

        <p class="message">
            Five pictures, countless feelings
            and memories I wish to keep forever. 🥹
        </p>

        <div class="memory-gallery">
            ${memories.map((memory, index) => `
                <button class="memory-card" data-memory="${index}">
                    <img
                        src="${memory.image}"
                        alt="${memory.title}"
                        loading="lazy"
                    >

                    <div class="memory-info">
                        <h3>${memory.title}</h3>
                        <p>${memory.caption}</p>
                        <span>Tap to view ♡</span>
                    </div>
                </button>
            `).join("")}
        </div>

        <button id="memoryNextButton" class="next-button">
            One More Thing, Baby... 💌
        </button>
    `;

    document.querySelectorAll(".memory-card").forEach(card => {
        card.addEventListener("click", function() {
            const number = Number(this.dataset.memory);
            showMemoryPopup(memories[number]);
        });
    });

    document.getElementById("memoryNextButton")
        .addEventListener("click", showFinalLoveMessage);
}


// ==========================================
// 13. PHOTO POPUP
// ==========================================

function showMemoryPopup(memory) {
    const oldPopup = document.querySelector(".surprise-overlay");

    if (oldPopup) oldPopup.remove();

    const overlay = document.createElement("div");
    overlay.className = "surprise-overlay";

    overlay.innerHTML = `
        <div class="memory-popup">
            <img src="${memory.image}" alt="${memory.title}">
            <h2>${memory.title}</h2>
            <p>${memory.caption}</p>
            <button class="close-popup">Close ♡</button>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector(".close-popup")
        .addEventListener("click", () => overlay.remove());

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            overlay.remove();
        }
    });
}


// ==========================================
// 14. FINAL LOVE MESSAGE
// ==========================================

function showFinalLoveMessage() {
    welcomeCard.innerHTML = `
        <div class="teddy">🧸💗</div>

        <p class="small-heading">
            Before this little journey ends...
        </p>

        <h1>My Favourite Chapter ❤️</h1>

        <h2>And it's you, Baby.</h2>

        <p class="message">
            Out of all the unexpected things life brings,
            meeting you was one of my favourites.

            <br><br>

            Thank you for your smile, your care,
            your little talks and every beautiful
            moment we've shared.

            <br><br>

            I don't know what every chapter of 2027
            will bring, but I hope we get to write
            many of them together.

            <br><br>

            Happy New Year, Prajakta! 🥹❤️
        </p>

        <div class="teddy">💑</div>

        <p class="dedication">
            Forever my favourite person. ♡
        </p>

        <button id="countdownButton" class="next-button">
            Let's Welcome 2027 Together! 🎆
        </button>
    `;

    document.getElementById("countdownButton")
        .addEventListener("click", showCountdown);
}


// ==========================================
// 15. NEW YEAR COUNTDOWN
// ==========================================

function showCountdown() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }

    // Midnight on 1 January 2027 in India (IST).
    const newYearDate = new Date(
        "2027-01-01T00:00:00+05:30"
    ).getTime();

    if (Date.now() >= newYearDate) {
        showNewYearCelebration();
        return;
    }

    welcomeCard.innerHTML = `
        <div class="teddy">🎀🧸</div>

        <p class="small-heading">
            A brand-new chapter is almost here...
        </p>

        <h1>Our Countdown to 2027 💗</h1>

        <h2>Let's welcome another year together, Baby!</h2>

        <div class="countdown-container">

            <div class="countdown-box">
                <span id="countdownDays">00</span>
                <small>Days</small>
            </div>

            <div class="countdown-box">
                <span id="countdownHours">00</span>
                <small>Hours</small>
            </div>

            <div class="countdown-box">
                <span id="countdownMinutes">00</span>
                <small>Minutes</small>
            </div>

            <div class="countdown-box">
                <span id="countdownSeconds">00</span>
                <small>Seconds</small>
            </div>

        </div>

        <div class="countdown-heart">💗</div>

        <p class="message">
            No matter what the clock says,
            every second with you is special.

            <br><br>

            Here's to more smiles, more memories
            and more beautiful chapters together. 🥹
        </p>

        <p class="dedication">
            Waiting for midnight with you... ♡
        </p>
    `;

    updateCountdown(newYearDate);

    countdownInterval = setInterval(() => {
        updateCountdown(newYearDate);
    }, 1000);
}


// ==========================================
// 16. UPDATE COUNTDOWN EVERY SECOND
// ==========================================

function updateCountdown(targetDate) {
    const now = Date.now();
    const difference = targetDate - now;

    if (difference <= 0) {
        clearInterval(countdownInterval);
        countdownInterval = null;

        showNewYearCelebration();
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("countdownDays").textContent =
        String(days).padStart(2, "0");

    document.getElementById("countdownHours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("countdownMinutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("countdownSeconds").textContent =
        String(seconds).padStart(2, "0");
}


// ==========================================
// 17. MIDNIGHT CELEBRATION 🎆
// ==========================================

function showNewYearCelebration() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }

    welcomeCard.innerHTML = `
        <div class="celebration-fireworks">🎆✨🎇</div>

        <div class="teddy">🥹💗</div>

        <p class="small-heading">
            A new chapter begins...
        </p>

        <h1 class="celebration-title">
            HAPPY NEW YEAR!
        </h1>

        <h2>Welcome to 2027, Prajakta! ❤️</h2>

        <div class="celebration-year">2027</div>

        <p class="message">
            Another year has arrived, and there's
            one person I want to make countless
            beautiful memories with.

            <br><br>

            You.

            <br><br>

            May this year bring you endless happiness,
            beautiful surprises, success and everything
            your heart wishes for.

            <br><br>

            And I hope I get to be beside you
            through as many moments as possible.

            <br><br>

            Thank you for being my favourite part
            of this story.

            <br><br>

            I love you, Baby! 🥹❤️
        </p>

        <div class="celebration-fireworks">💖 🎉 💖</div>

        <p class="dedication">
            Here's to our next chapter together. ♡
        </p>

        <button id="celebrationButton" class="next-button">
            One Last Hug! 🧸
        </button>
    `;

    document.getElementById("celebrationButton")
        .addEventListener("click", showFinalHug);
}


// ==========================================
// 18. ONE LAST HUG
// ==========================================

function showFinalHug() {
    welcomeCard.innerHTML = `
        <div class="teddy final-hug">🧸💗</div>

        <p class="small-heading">
            A little hug from me to you...
        </p>

        <h1>Come Here, Baby! 🥹</h1>

        <h2>Sending you the biggest hug ever! ❤️</h2>

        <p class="message">
            If I could be next to you right now,
            I'd give you the warmest hug and remind
            you how much you mean to me.

            <br><br>

            Happy New Year once again, my favourite girl.

            <br><br>

            I hope 2027 is as beautiful as your smile.
        </p>

        <div class="teddy">🤗❤️</div>

        <p class="dedication">
            Yours, with lots of love. ♡
        </p>
    `;
}