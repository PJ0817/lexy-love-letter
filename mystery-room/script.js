const startButton = document.getElementById("start-button");

startButton.addEventListener("click", showInvestigation);

function showInvestigation() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">INVESTIGATION IN PROGRESS</div>
        <p class="case-number">LOCATION: BLACKWOOD MANSION</p>
        <h1>THE <span>STUDY</span></h1>
        <div class="divider"></div>
        <p class="subtitle">
            Three suspicious objects have caught your attention.
            Investigate the room carefully.
        </p>
        <div class="case-file">
            <div class="file-header">
                <span>SCENE INVESTIGATION</span>
                <span class="status">ACTIVE</span>
            </div>
            <p>
                A desk sits near the window. An old bookshelf covers
                one wall, and a fireplace stands opposite the entrance.
            </p>
            <p class="warning">Where would you like to investigate?</p>
            <div class="evidence-counter">
                EVIDENCE COLLECTED:
                <span id="evidence-count">0</span> / 3
            </div>
            <div class="investigation-options">
                <button class="clue-button" data-clue="desk">Inspect the desk</button>
                <button class="clue-button" data-clue="bookshelf">Inspect the bookshelf</button>
                <button class="clue-button" data-clue="fireplace">Inspect the fireplace</button>
            </div>
            <div id="clue-result"></div>
            <button id="next-stage" class="next-stage-button">
                PROCEED TO THE NEXT STAGE →
            </button>
        </div>
        <p class="footer-text">EVERY DETAIL MATTERS.</p>
    `;

    const clues = {
        desk: "You discover a torn note: 'The truth is hidden where stories sleep.'",
        bookshelf: "One book sticks out from the others. Its title reads: 'The Last Secret.'",
        fireplace: "Among the ashes, you discover a brass key engraved with the number 17."
    };

    const collectedClues = new Set();
    const result = document.getElementById("clue-result");
    const evidenceCount = document.getElementById("evidence-count");
    const nextButton = document.getElementById("next-stage");

    document.querySelectorAll(".clue-button").forEach(button => {
        button.addEventListener("click", () => {
            const clue = button.dataset.clue;
            if (collectedClues.has(clue)) return;

            collectedClues.add(clue);
            result.textContent = clues[clue];
            result.classList.add("clue-revealed");

            button.textContent = "✓ " + button.textContent;
            button.disabled = true;
            evidenceCount.textContent = collectedClues.size;

            if (collectedClues.size === 3) {
                result.textContent +=
                    " All evidence collected. The bookshelf deserves another look.";
                nextButton.style.display = "block";
            }
        });
    });

    nextButton.addEventListener("click", showHiddenCompartment);
}

function showHiddenCompartment() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">NEW LOCATION DISCOVERED</div>
        <p class="case-number">BLACKWOOD MANSION • STUDY</p>
        <h1>THE <span>HIDDEN</span><br>COMPARTMENT</h1>
        <div class="divider"></div>
        <p class="subtitle">
            The clues point toward the bookshelf.
            Something is hiding behind that mysterious book.
        </p>
        <div class="case-file">
            <div class="file-header">
                <span>OBJECT INSPECTION</span>
                <span class="status">UNLOCKED</span>
            </div>
            <div class="mystery-book" id="mystery-book">
                📕
                <p>THE LAST SECRET</p>
                <span>Click to inspect the book</span>
            </div>
            <div id="book-discovery"></div>
        </div>
        <p class="footer-text">
            THINK CAREFULLY. THE ANSWER IS IN THE EVIDENCE.
        </p>
    `;

    document.getElementById("mystery-book").addEventListener("click", () => {
        const discovery = document.getElementById("book-discovery");
        if (discovery.innerHTML !== "") return;

        discovery.innerHTML = `
            <p class="warning">You pull the book from the shelf...</p>
            <p>
                A small metal keypad is hidden behind it.
                There are two digits on the lock.
            </p>
            <p>
                The fireplace key was engraved with a number.
                Could that be the combination?
            </p>
            <div class="lock-panel">
                <label for="secret-code">ENTER THE TWO-DIGIT CODE</label>
                <input
                    type="text"
                    id="secret-code"
                    maxlength="2"
                    inputmode="numeric"
                    placeholder="??"
                    autocomplete="off"
                >
                <button id="unlock-button" class="next-stage-button">
                    UNLOCK COMPARTMENT
                </button>
                <p id="lock-result"></p>
            </div>
        `;

        const codeInput = document.getElementById("secret-code");
        const unlockButton = document.getElementById("unlock-button");
        const lockResult = document.getElementById("lock-result");

        unlockButton.style.display = "block";

        unlockButton.addEventListener("click", () => {
            if (codeInput.value.trim() === "17") {
                showUnlockedCompartment();
            } else {
                lockResult.textContent =
                    "ACCESS DENIED. Revisit the evidence, Detective.";
                lockResult.className = "wrong-code";
                codeInput.value = "";
                codeInput.focus();
            }
        });

        codeInput.addEventListener("keydown", event => {
            if (event.key === "Enter") unlockButton.click();
        });
    });
}

function showUnlockedCompartment() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">ACCESS GRANTED</div>
        <p class="case-number">BLACKWOOD MANSION • SECRET COMPARTMENT</p>
        <h1>WELL <span>DONE</span>,<br>DETECTIVE.</h1>
        <div class="divider"></div>
        <div class="case-file">
            <div class="file-header">
                <span>HIDDEN EVIDENCE</span>
                <span class="status">UNLOCKED</span>
            </div>
            <p>
                The lock clicks open. Behind the bookshelf,
                you discover a small sealed envelope.
            </p>
            <p class="warning">Inside is a message:</p>
            <p>
                "You found what was hidden, but the biggest secret
                in this mansion is still waiting to be discovered."
            </p>
            <p>
                The envelope contains another mysterious symbol.
                Your investigation is far from over.
            </p>
            <button id="open-envelope" class="next-stage-button" style="display:block">
                OPEN THE ENVELOPE →
            </button>
        </div>
        <p class="footer-text">CASE NO. 0017 • MORE TO BE DISCOVERED</p>
    `;

    document.getElementById("open-envelope").addEventListener("click", showCipherPuzzle);
}

function showCipherPuzzle() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">NEW EVIDENCE DISCOVERED</div>
        <p class="case-number">BLACKWOOD MANSION • SEALED ENVELOPE</p>
        <h1>THE <span>CODED</span><br>MESSAGE</h1>
        <div class="divider"></div>
        <p class="subtitle">
            Detective Lexy, the envelope contains a strange message.
            Someone wanted to make sure only the right person could read it.
        </p>
        <div class="case-file">
            <div class="file-header">
                <span>CONFIDENTIAL DOCUMENT</span>
                <span class="status">ENCRYPTED</span>
            </div>
            <p>Inside the envelope, you find a handwritten note:</p>
            <div class="mystery-book">
                <p style="font-size:25px; letter-spacing:5px;">UIF</p>
                <p style="font-size:25px; letter-spacing:5px;">LFZ</p>
                <span>THE MESSAGE WAS SHIFTED</span>
            </div>
            <p class="warning">A note is written underneath:</p>
            <p>
                "Every letter has moved one step forward.
                Move each letter one step backward to reveal the truth."
            </p>
            <p>What two-word message does the note reveal?</p>
            <div class="lock-panel">
                <label for="cipher-answer">ENTER THE TWO-WORD MESSAGE</label>
                <input
                    type="text"
                    id="cipher-answer"
                    maxlength="20"
                    placeholder="YOUR ANSWER"
                    autocomplete="off"
                    style="width:min(100%, 260px); font-size:16px; letter-spacing:2px;"
                >
                <button id="cipher-submit" class="next-stage-button" style="display:block">
                    DECODE MESSAGE
                </button>
                <p id="cipher-result"></p>
            </div>
            <div id="hint-area">
                <button id="hint-button" class="clue-button">REQUEST A HINT</button>
                <p id="hint-text"></p>
            </div>
        </div>
        <p class="footer-text">THE SMALLEST DETAILS CAN REVEAL THE BIGGEST SECRETS.</p>
    `;

    const answerInput = document.getElementById("cipher-answer");
    const submitButton = document.getElementById("cipher-submit");
    const result = document.getElementById("cipher-result");
    const hintButton = document.getElementById("hint-button");
    const hintText = document.getElementById("hint-text");

    function checkAnswer() {
        const answer = answerInput.value.trim().toUpperCase().replace(/\s+/g, " ");

        if (answer === "THE KEY") {
            showCipherSolved();
        } else {
            result.textContent =
                "That message doesn't seem right. Look closely at the note's instructions.";
            result.className = "wrong-code";
            answerInput.focus();
        }
    }

    submitButton.addEventListener("click", checkAnswer);

    answerInput.addEventListener("keydown", event => {
        if (event.key === "Enter") checkAnswer();
    });

    hintButton.addEventListener("click", () => {
        hintText.textContent =
            "Hint: If the first letter is U, move it backward one place in the alphabet. Try the same with every letter.";
        hintText.style.color = "#d3b77e";
        hintText.style.marginTop = "15px";
        hintText.style.lineHeight = "1.8";
    });
}

function showCipherSolved() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">MESSAGE DECODED</div>
        <p class="case-number">BLACKWOOD MANSION • EVIDENCE ROOM</p>
        <h1>THE <span>KEY</span></h1>
        <div class="divider"></div>
        <div class="case-file">
            <div class="file-header">
                <span>NEW LEAD IDENTIFIED</span>
                <span class="status">SOLVED</span>
            </div>
            <p>Excellent work, Detective. The coded message reads:</p>
            <h1 style="font-size:clamp(35px, 8vw, 55px); margin:25px 0;">
                <span>THE KEY</span>
            </h1>
            <p>
                You turn the envelope over and notice a small drawing
                of a key beside a set of coordinates.
            </p>
            <p class="warning">Someone left another trail.</p>
            <p>
                Three people were inside Blackwood Mansion that evening.
                One of them knows more than they're admitting.
            </p>
            <button id="meet-suspects" class="next-stage-button" style="display:block">
                INTERVIEW THE SUSPECTS →
            </button>
        </div>
        <p class="footer-text">CASE NO. 0017 • INVESTIGATION CONTINUES</p>
    `;

    document.getElementById("meet-suspects").addEventListener("click", showSuspectInvestigation);
}

function showSuspectInvestigation() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">PERSONS OF INTEREST</div>
        <p class="case-number">BLACKWOOD MANSION • INTERROGATION ROOM</p>
        <h1>THREE <span>SUSPECTS</span></h1>
        <div class="divider"></div>
        <p class="subtitle">
            Detective Lexy, three people were inside the mansion
            on the night the missing heart disappeared.
            Examine their statements carefully.
        </p>
        <div class="case-file">
            <div class="file-header">
                <span>SUSPECT FILES</span>
                <span class="status">3 PERSONS</span>
            </div>
            <div class="investigation-options">
                <button class="clue-button suspect-button" data-suspect="evelyn">
                    👩 Evelyn Hart — Housekeeper
                </button>
                <button class="clue-button suspect-button" data-suspect="theo">
                    👨 Theo Brooks — Groundskeeper
                </button>
                <button class="clue-button suspect-button" data-suspect="victor">
                    👨 Victor Blackwood — Archivist
                </button>
            </div>
            <div id="suspect-result"></div>
            <div class="evidence-counter">
                SUSPECTS INTERVIEWED:
                <span id="suspect-count">0</span> / 3
            </div>
            <div id="suspect-choice" style="display:none; margin-top:25px;">
                <p class="warning">You've heard all three stories.</p>
                <p>
                    One suspect's statement contradicts the physical
                    evidence. Who is lying?
                </p>
                <div class="investigation-options">
                    <button class="clue-button accusation-button" data-answer="evelyn">ACCUSE EVELYN</button>
                    <button class="clue-button accusation-button" data-answer="theo">ACCUSE THEO</button>
                    <button class="clue-button accusation-button" data-answer="victor">ACCUSE VICTOR</button>
                </div>
                <p id="accusation-result"></p>
            </div>
        </div>
        <p class="footer-text">LISTEN TO THEIR STORIES. TRUST THE EVIDENCE.</p>
    `;

    const statements = {
        evelyn: `
            <strong>EVELYN HART — HOUSEKEEPER</strong><br><br>
            "I was in the kitchen all evening. At exactly nine o'clock,
            I heard the grandfather clock chime. I never went near the study."
        `,
        theo: `
            <strong>THEO BROOKS — GROUNDSKEEPER</strong><br><br>
            "I was outside checking the garden during the storm.
            I came inside only when the rain became too heavy.
            I never entered the study."
        `,
        victor: `
            <strong>VICTOR BLACKWOOD — ARCHIVIST</strong><br><br>
            "I spent the evening organizing old documents in the library.
            I did hear a door close upstairs, but I didn't investigate.
            I know nothing about the missing heart."
        `
    };

    const interviewed = new Set();
    const result = document.getElementById("suspect-result");
    const count = document.getElementById("suspect-count");
    const choice = document.getElementById("suspect-choice");

    document.querySelectorAll(".suspect-button").forEach(button => {
        button.addEventListener("click", () => {
            const suspect = button.dataset.suspect;
            if (interviewed.has(suspect)) return;

            interviewed.add(suspect);
            result.innerHTML = statements[suspect];
            result.classList.add("clue-revealed");

            button.textContent = "✓ " + button.textContent;
            button.disabled = true;
            count.textContent = interviewed.size;

            if (interviewed.size === 3) {
                choice.style.display = "block";
                result.innerHTML += `
                    <br><br>
                    <strong>INVESTIGATION NOTE:</strong>
                    You remember something important from the mansion:
                    the grandfather clock may hold the answer.
                `;
            }
        });
    });

    document.querySelectorAll(".accusation-button").forEach(button => {
        button.addEventListener("click", () => {
            const answer = button.dataset.answer;
            const accusationResult = document.getElementById("accusation-result");

            if (answer === "evelyn") {
                showCorrectAccusation();
            } else {
                accusationResult.textContent =
                    "That accusation doesn't fit the evidence. Think about the grandfather clock and what the suspects claimed.";
                accusationResult.className = "wrong-code";
            }
        });
    });
}

function showCorrectAccusation() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">SUSPECT IDENTIFIED</div>
        <p class="case-number">BLACKWOOD MANSION • INTERROGATION ROOM</p>
        <h1>YOU CAUGHT <span>HER.</span></h1>
        <div class="divider"></div>
        <div class="case-file">
            <div class="file-header">
                <span>CASE EVIDENCE</span>
                <span class="status">BREAKTHROUGH</span>
            </div>
            <p class="warning">EVELYN HART — STATEMENT CONTRADICTION</p>
            <p>
                Evelyn claimed she heard the grandfather clock chime
                at nine o'clock.
            </p>
            <p>
                But earlier evidence reveals that the clock had stopped
                at 8:17 that evening.
            </p>
            <p>
                It couldn't have chimed at nine.
                Evelyn knew something she shouldn't have known.
            </p>
            <p class="warning">Her alibi doesn't hold up.</p>
            <p>
                As you confront her, she looks toward the door.
                Then she quietly says:
            </p>
            <p>
                "Fine. I wasn't telling you everything.
                But I didn't take the heart. I was protecting someone..."
            </p>
            <button id="continue-investigation" class="next-stage-button" style="display:block">
                FIND OUT WHO SHE WAS PROTECTING →
            </button>
        </div>
        <p class="footer-text">CASE NO. 0017 • A NEW SECRET REVEALED</p>
    `;

    document.getElementById("continue-investigation").addEventListener("click", showNextLead);
}

function showNextLead() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">NEW LEAD UNLOCKED</div>
        <p class="case-number">BLACKWOOD MANSION • PRIVATE RECORDS</p>
        <h1>THE <span>REAL</span><br>SECRET</h1>
        <div class="divider"></div>
        <div class="case-file">
            <div class="file-header">
                <span>CONFIDENTIAL TESTIMONY</span>
                <span class="status">SEALED</span>
            </div>
            <p>
                Evelyn hands you a folded photograph.
                On the back, someone has written:
            </p>
            <p class="warning">
                "The person who owns the mansion isn't the person
                who knows its secrets."
            </p>
            <p>
                There is a name written beneath the message,
                but the ink has been smudged.
            </p>
            <p>
                The investigation has uncovered a lie.
                Now you must discover the truth behind it.
            </p>
            <button id="examine-photo" class="next-stage-button" style="display:block">
                EXAMINE THE PHOTOGRAPH →
            </button>
        </div>
        <p class="footer-text">CASE NO. 0017 • TO BE CONTINUED</p>
    `;

    document.getElementById("examine-photo").addEventListener("click", showPhotoInvestigation);
}

function showPhotoInvestigation() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">PHYSICAL EVIDENCE</div>
        <p class="case-number">BLACKWOOD MANSION • PHOTOGRAPH ANALYSIS</p>
        <h1>THE <span>PHOTOGRAPH</span></h1>
        <div class="divider"></div>

        <p class="subtitle">
            Three details stand out in this old photograph.
            Examine each one. The truth is hidden in the smallest details.
        </p>

        <div class="case-file">
            <div class="file-header">
                <span>PHOTO EVIDENCE NO. 04</span>
                <span class="status">UNDER REVIEW</span>
            </div>

            <div class="mystery-book" style="max-width:100%; cursor:default;">
                <p style="font-size:42px;">🏚️</p>
                <p>BLACKWOOD FAMILY • 1998</p>
                <span>A photograph taken inside the mansion</span>
                <div class="divider"></div>
                <p style="font-size:15px;">🕰️　🔑　🖼️</p>
                <span>THREE DETAILS REQUIRE INSPECTION</span>
            </div>

            <p class="warning">Select each detail to examine it:</p>

            <div class="evidence-counter">
                DETAILS EXAMINED:
                <span id="photo-count">0</span> / 3
            </div>

            <div class="investigation-options">
                <button class="clue-button photo-clue" data-photo="clock">
                    🕰️ Examine the clock in the background
                </button>

                <button class="clue-button photo-clue" data-photo="key">
                    🔑 Examine the key on the table
                </button>

                <button class="clue-button photo-clue" data-photo="portrait">
                    🖼️ Examine the portrait on the wall
                </button>
            </div>

            <div id="photo-result"></div>

            <div id="photo-puzzle" style="display:none; margin-top:25px;">
                <p class="warning">THE PHOTOGRAPH REVEALS A NAME</p>

                <p>
                    The three details form a pattern. The person
                    connected to the photograph has a name beginning
                    with the letter hidden in the evidence.
                </p>

                <p>
                    Look at the initials you uncovered:
                    <strong>V — A — L</strong>
                </p>

                <p>Enter the three-letter name.</p>

                <div class="lock-panel">
                    <label for="photo-answer">ENTER THE NAME</label>

                    <input
                        type="text"
                        id="photo-answer"
                        maxlength="3"
                        placeholder="???"
                        autocomplete="off"
                    >

                    <button id="photo-submit" class="next-stage-button" style="display:block">
                        SUBMIT EVIDENCE
                    </button>

                    <p id="photo-answer-result"></p>
                </div>
            </div>
        </div>

        <p class="footer-text">PHOTOGRAPH ANALYSIS • CASE NO. 0017</p>
    `;

    const evidence = {
        clock: "The clock in the photograph has stopped at 8:17. On its frame, you find a tiny engraved letter: V.",
        key: "The key has a small tag attached to it. The tag reads 'ARCHIVE'. On its back is the letter A.",
        portrait: "The portrait shows a woman standing beside the mansion's original owner. On the frame, someone carved the letter L."
    };

    const examined = new Set();
    const result = document.getElementById("photo-result");
    const count = document.getElementById("photo-count");
    const puzzle = document.getElementById("photo-puzzle");

    document.querySelectorAll(".photo-clue").forEach(button => {
        button.addEventListener("click", () => {
            const clue = button.dataset.photo;

            if (examined.has(clue)) return;

            examined.add(clue);
            result.textContent = evidence[clue];
            result.classList.add("clue-revealed");

            button.textContent = "✓ " + button.textContent;
            button.disabled = true;

            count.textContent = examined.size;

            if (examined.size === 3) {
                puzzle.style.display = "block";
            }
        });
    });

    const answerInput = document.getElementById("photo-answer");
    const submitButton = document.getElementById("photo-submit");
    const answerResult = document.getElementById("photo-answer-result");

    submitButton.addEventListener("click", () => {
        const answer = answerInput.value.trim().toUpperCase();

        if (answer === "VAL") {
            showPhotoSolved();
        } else {
            answerResult.textContent =
                "That doesn't match the evidence. Recheck the three initials.";
            answerResult.className = "wrong-code";
            answerInput.focus();
        }
    });

    answerInput.addEventListener("keydown", event => {
        if (event.key === "Enter") submitButton.click();
    });
}

function showPhotoSolved() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">EVIDENCE CONFIRMED</div>
        <p class="case-number">BLACKWOOD MANSION • FAMILY ARCHIVE</p>

        <h1>THE <span>NAME</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>IDENTITY REVEALED</span>
                <span class="status">CONFIRMED</span>
            </div>

            <h1 style="font-size:55px; margin:25px 0;">
                <span>VAL</span>
            </h1>

            <p>
                The initials match. VAL appears in the mansion's
                original family records.
            </p>

            <p class="warning">But who is Val?</p>

            <p>
                You discover another note tucked behind the photograph:
            </p>

            <p>
                "Find the room where the past is kept.
                The truth is filed under the name that should not exist."
            </p>

            <p>
                The archive key from the photograph may finally
                have a purpose.
            </p>

            <button id="continue-photo" class="next-stage-button" style="display:block">
                CONTINUE TO THE ARCHIVE →
            </button>
        </div>

        <p class="footer-text">CASE NO. 0017 • NEW EVIDENCE RECOVERED</p>
    `;

    document.getElementById("continue-photo").addEventListener("click", () => {
        showArchiveTeaser();
    });
}

function showArchiveTeaser() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">NEW LOCATION UNLOCKED</div>
        <p class="case-number">BLACKWOOD MANSION • ARCHIVE ROOM</p>

        <h1>THE <span>ARCHIVE</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>ARCHIVE ACCESS</span>
                <span class="status">LOCKED</span>
            </div>

            <p>
                The photograph's brass key has a tag marked ARCHIVE.
                You try it in the heavy door.
            </p>

            <div class="mystery-book" style="max-width:100%; cursor:default;">
                <p style="font-size:42px;">🗝️</p>
                <p>BLACKWOOD FAMILY ARCHIVE</p>
                <span>AUTHORIZED ACCESS REQUIRED</span>
            </div>

            <p class="warning">
                The key turns. The archive door slowly opens.
            </p>

            <button id="enter-archive" class="next-stage-button" style="display:block">
                ENTER THE ARCHIVE →
            </button>
        </div>

        <p class="footer-text">CASE NO. 0017 • THE PAST HAS A PAPER TRAIL</p>
    `;

    document.getElementById("enter-archive").addEventListener("click", showArchiveInvestigation);
}

function showArchiveInvestigation() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">ARCHIVE INVESTIGATION</div>
        <p class="case-number">BLACKWOOD MANSION • PRIVATE RECORDS</p>

        <h1>THE <span>FAMILY FILES</span></h1>
        <div class="divider"></div>

        <p class="subtitle">
            Dust covers rows of old documents. Three records have been
            pulled from a locked drawer. Examine all three before drawing
            your conclusion.
        </p>

        <div class="case-file">
            <div class="file-header">
                <span>SEALED FAMILY RECORDS</span>
                <span class="status">UNDER REVIEW</span>
            </div>

            <div class="evidence-counter">
                RECORDS EXAMINED:
                <span id="archive-count">0</span> / 3
            </div>

            <div class="investigation-options">
                <button class="clue-button archive-record" data-record="birth">
                    📜 Open the birth register
                </button>
                <button class="clue-button archive-record" data-record="ledger">
                    📒 Open the household ledger
                </button>
                <button class="clue-button archive-record" data-record="order">
                    ✉️ Open the sealed removal order
                </button>
            </div>

            <div id="archive-record-result"></div>

            <div id="archive-deduction" style="display:none; margin-top:25px;">
                <div class="divider"></div>
                <p class="warning">DETECTIVE'S DEDUCTION</p>
                <p>
                    Compare the three records. Someone was deliberately
                    removed from the Blackwood family history, while
                    Evelyn quietly arranged their care elsewhere.
                </p>
                <p>What was Evelyn really protecting?</p>

                <div class="investigation-options">
                    <button class="clue-button archive-answer" data-answer="jewel">
                        The missing heart, a valuable jewel
                    </button>
                    <button class="clue-button archive-answer" data-answer="heir">
                        A hidden heir to the Blackwood family
                    </button>
                    <button class="clue-button archive-answer" data-answer="victor">
                        Victor's position as family archivist
                    </button>
                </div>
                <p id="archive-answer-result"></p>
            </div>
        </div>

        <p class="footer-text">READ EVERY RECORD. CONNECT THE EVIDENCE.</p>
    `;

    const records = {
        birth: `
            <strong>BLACKWOOD BIRTH REGISTER — 12 MAY 1998</strong><br><br>
            Child: <strong>Valerie Blackwood</strong><br>
            Father: Adrian Blackwood<br>
            Mother: Eleanor Vale<br><br>
            A red line has been drawn through Valerie's entry.
            Beside it, someone has written: "Keep the original.
            Remove her from the public register."
        `,
        ledger: `
            <strong>HOUSEHOLD LEDGER — 2006</strong><br><br>
            Monthly payments were sent to the North Cottage for
            "V. Blackwood."<br><br>
            The payments were authorized by E. Hart — Evelyn Hart.
            A note in the margin reads: "School fees and living costs.
            Keep this arrangement private."
        `,
        order: `
            <strong>CONFIDENTIAL REMOVAL ORDER — 2006</strong><br><br>
            "Valerie Blackwood is to be removed from the public family
            register. The original birth record is to remain sealed.
            She must not be allowed to claim the Blackwood inheritance."<br><br>
            Authorized and signed: <strong>Victor Blackwood</strong>.
        `
    };

    const examined = new Set();
    const result = document.getElementById("archive-record-result");
    const count = document.getElementById("archive-count");
    const deduction = document.getElementById("archive-deduction");

    document.querySelectorAll(".archive-record").forEach(button => {
        button.addEventListener("click", () => {
            const record = button.dataset.record;
            if (examined.has(record)) return;

            examined.add(record);
            result.innerHTML = `
                <div class="clue-revealed" style="margin-top:20px; line-height:1.8;">
                    ${records[record]}
                </div>
            `;

            button.textContent = "✓ " + button.textContent;
            button.disabled = true;
            count.textContent = examined.size;

            if (examined.size === 3) {
                deduction.style.display = "block";
            }
        });
    });

    document.querySelectorAll(".archive-answer").forEach(button => {
        button.addEventListener("click", () => {
            const answerResult = document.getElementById("archive-answer-result");

            if (button.dataset.answer === "heir") {
                showArchiveSolved();
            } else {
                answerResult.textContent =
                    "That conclusion doesn't explain all three records. Compare the birth register with the removal order and Evelyn's payments.";
                answerResult.className = "wrong-code";
            }
        });
    });
}

function showArchiveSolved() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">MAJOR BREAKTHROUGH</div>
        <p class="case-number">BLACKWOOD MANSION • FAMILY ARCHIVE</p>

        <h1>THE HIDDEN <span>HEIR</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>IDENTITY CONFIRMED</span>
                <span class="status">CASE EVIDENCE</span>
            </div>

            <p class="warning">VAL WAS VALERIE BLACKWOOD.</p>

            <p>
                The birth register proves Valerie was the daughter of
                Adrian Blackwood and Eleanor Vale. She was part of the
                Blackwood family before someone erased her from its
                public history.
            </p>

            <p>
                The household ledger reveals that Evelyn secretly paid
                for Valerie's care at the North Cottage.
            </p>

            <p>
                And the removal order exposes the person behind the
                cover-up: Victor Blackwood.
            </p>

            <div class="divider"></div>

            <p class="warning">EVELYN'S SECRET FINALLY MAKES SENSE.</p>

            <p>
                Evelyn wasn't protecting a stolen jewel or a lie for
                herself. She was protecting Valerie — the hidden heir —
                from Victor.
            </p>

            <p>
                But if Valerie was sent away, where did the missing
                heart go? The North Cottage may hold the answer.
            </p>

            <button id="follow-north-cottage" class="next-stage-button" style="display:block">
                FOLLOW THE NORTH COTTAGE LEAD →
            </button>
        </div>

        <p class="footer-text">CASE NO. 0017 • THE TRUTH IS GETTING CLOSER</p>
    `;

    document.getElementById("follow-north-cottage").addEventListener("click", showNorthCottageLead);
}

function showNorthCottageLead() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">NEXT LOCATION IDENTIFIED</div>
        <p class="case-number">BLACKWOOD ESTATE • OUTER GROUNDS</p>

        <h1>THE <span>NORTH COTTAGE</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>NEW LEAD</span>
                <span class="status">LOCATION FOUND</span>
            </div>

            <p>
                The archive records point to a small cottage beyond
                the northern garden wall. Evelyn's payments stopped
                several years ago, but the final entry contains one
                handwritten instruction:
            </p>

            <p class="warning">
                "If Valerie ever comes home, give her what her mother left behind."
            </p>

            <p>
                The missing heart may not be what you thought it was.
                Someone left something for Valerie — and it may still
                be waiting at the cottage.
            </p>

            <button id="enter-cottage" class="next-stage-button" style="display:block">
                ENTER THE COTTAGE →
            </button>
        </div>

        <p class="footer-text">CASE NO. 0017 • THE NEXT CLUE IS WAITING</p>
    `;

    document.getElementById("enter-cottage").addEventListener("click", showCottageInvestigation);
}

function showCottageInvestigation() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">COTTAGE INVESTIGATION</div>
        <p class="case-number">BLACKWOOD ESTATE • NORTH COTTAGE</p>

        <h1>WHAT SHE <span>LEFT BEHIND</span></h1>
        <div class="divider"></div>

        <p class="subtitle">
            The cottage has been empty for years. Dust covers the furniture,
            but three objects seem to have been deliberately left untouched.
            Examine them carefully.
        </p>

        <div class="case-file">
            <div class="file-header">
                <span>PROPERTY SEARCH</span>
                <span class="status">IN PROGRESS</span>
            </div>

            <div class="mystery-book" style="max-width:100%; cursor:default;">
                <p style="font-size:42px;">🏡</p>
                <p>VALERIE'S CHILDHOOD HOME</p>
                <span>THREE OBJECTS • ONE HIDDEN SECRET</span>
            </div>

            <div class="evidence-counter">
                OBJECTS EXAMINED:
                <span id="cottage-count">0</span> / 3
            </div>

            <div class="investigation-options">
                <button class="clue-button cottage-clue" data-object="music">
                    🎵 Inspect the music box
                </button>

                <button class="clue-button cottage-clue" data-object="basket">
                    🧵 Inspect the sewing basket
                </button>

                <button class="clue-button cottage-clue" data-object="fireplace">
                    🔥 Inspect the fireplace
                </button>
            </div>

            <div id="cottage-result"></div>

            <div id="cottage-deduction" style="display:none; margin-top:25px;">
                <div class="divider"></div>

                <p class="warning">PUT THE CLUES TOGETHER</p>

                <p>
                    Valerie's mother left a note describing the place
                    where she hid something important:
                </p>

                <p class="warning">
                    "I taught my daughter to mend what was torn.
                    When the world tried to unravel our family,
                    I left her a piece of us where her little hands
                    first learned to sew."
                </p>

                <p>
                    Which object should Detective Lexy investigate more closely?
                </p>

                <div class="investigation-options">
                    <button class="clue-button cottage-answer" data-answer="music">
                        The music box
                    </button>

                    <button class="clue-button cottage-answer" data-answer="basket">
                        The sewing basket
                    </button>

                    <button class="clue-button cottage-answer" data-answer="fireplace">
                        The fireplace
                    </button>
                </div>

                <p id="cottage-answer-result"></p>
            </div>
        </div>

        <p class="footer-text">EVERY OBJECT HAS A STORY. FIND THE ONE THAT MATTERS.</p>
    `;

    const clues = {
        music: `
            <strong>THE MUSIC BOX</strong><br><br>
            The music box is still wound, but it won't play.
            Inside the lid, someone has engraved:
            "A song can preserve a memory, but it cannot hold
            what belongs to the heart."
        `,

        basket: `
            <strong>THE SEWING BASKET</strong><br><br>
            The basket contains old needles, thread, and a half-finished
            piece of blue fabric. You notice the lining has been carefully
            restitched. One section feels much thicker than the rest.
            It looks as though someone hid something inside it.
        `,

        fireplace: `
            <strong>THE FIREPLACE</strong><br><br>
            You search the fireplace and find a small metal tin.
            It contains old ashes and a note:
            "Some things must be allowed to burn so others can survive."
            There is nothing else hidden here.
        `
    };

    const examined = new Set();
    const result = document.getElementById("cottage-result");
    const count = document.getElementById("cottage-count");
    const deduction = document.getElementById("cottage-deduction");

    document.querySelectorAll(".cottage-clue").forEach(button => {
        button.addEventListener("click", () => {
            const object = button.dataset.object;

            if (examined.has(object)) return;

            examined.add(object);

            result.innerHTML = `
                <div class="clue-revealed" style="margin-top:20px; line-height:1.8;">
                    ${clues[object]}
                </div>
            `;

            button.textContent = "✓ " + button.textContent;
            button.disabled = true;

            count.textContent = examined.size;

            if (examined.size === 3) {
                deduction.style.display = "block";
            }
        });
    });

    document.querySelectorAll(".cottage-answer").forEach(button => {
        button.addEventListener("click", () => {
            const answerResult = document.getElementById("cottage-answer-result");

            if (button.dataset.answer === "basket") {
                showCottageDiscovery();
            } else {
                answerResult.textContent =
                    "That object doesn't match the mother's message. Think about what Valerie learned to do with her hands, and the clue about mending something torn.";
                answerResult.className = "wrong-code";
            }
        });
    });
}

function showCottageDiscovery() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">HIDDEN OBJECT DISCOVERED</div>
        <p class="case-number">NORTH COTTAGE • VALERIE'S CHILDHOOD HOME</p>

        <h1>THE <span>HEART</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>PERSONAL BELONGINGS</span>
                <span class="status">RECOVERED</span>
            </div>

            <p>
                You carefully remove the thick stitching from the
                basket's lining. Hidden inside is a small velvet pouch.
            </p>

            <div class="mystery-book" style="max-width:100%; cursor:default;">
                <p style="font-size:48px;">❤️</p>
                <p>THE BLACKWOOD HEART</p>
                <span>A KEEPSAKE LEFT FOR VALERIE</span>
            </div>

            <p class="warning">Inside the pouch is a heart-shaped locket.</p>

            <p>
                It is not simply a valuable jewel. When you open it,
                you find a tiny photograph of a young Valerie with her
                mother, Eleanor Vale.
            </p>

            <p>
                Behind the photograph is a folded letter addressed
                in Eleanor's handwriting:
            </p>

            <p class="warning">
                "My dearest Valerie, if you are reading this,
                then someone has finally brought you home."
            </p>

            <button id="read-mothers-letter" class="next-stage-button" style="display:block">
                READ ELEANOR'S LETTER →
            </button>
        </div>

        <p class="footer-text">CASE NO. 0017 • THE MISSING HEART HAS BEEN FOUND</p>
    `;

    document.getElementById("read-mothers-letter").addEventListener("click", showMothersLetter);
}

function showMothersLetter() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">FINAL MESSAGE RECOVERED</div>
        <p class="case-number">NORTH COTTAGE • ELEANOR VALE'S LETTER</p>

        <h1>A MOTHER'S <span>TRUTH</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>PERSONAL LETTER</span>
                <span class="status">PRIVATE</span>
            </div>

            <p class="warning">MY DEAREST VALERIE,</p>

            <p>
                If this letter has found its way into your hands,
                then I hope you are old enough to understand why
                I had to leave you here.
            </p>

            <p>
                You were never unwanted. You were never forgotten.
                Your father loved you, and I loved you more than
                these walls could ever hold.
            </p>

            <p>
                Victor believed your existence threatened everything
                he wanted to control. He thought that by removing
                your name from the family records, he could erase
                your place in this family.
            </p>

            <p>He was wrong.</p>

            <p>
                The locket is yours. The heart inside it belonged
                to your grandmother, and it was passed down to you.
                It is not valuable because of what it is made of.
                It is valuable because it proves where you came from.
            </p>

            <p class="warning">
                You were always a Blackwood, Valerie.
                No paper, no signature, and no secret can change that.
            </p>

            <p>With all my love,<br><strong>Mother</strong></p>

            <div class="divider"></div>

            <p>
                Detective Lexy closes the letter. The missing heart
                was never just a jewel. It was the one thing Victor
                could not destroy: proof of Valerie's place in the family.
            </p>

            <p class="warning">
                CASE NO. 0017 — THE NORTH COTTAGE INVESTIGATION COMPLETE.
            </p>

            <p>
                But one question remains. The records bear Victor's signature.
                The locket has been found. It is time to face the man who tried
                to erase Valerie.
            </p>

            <button id="confront-victor" class="next-stage-button" style="display:block">
                RETURN TO BLACKWOOD MANSION →
            </button>
        </div>

        <p class="footer-text">SOME TRUTHS CAN NEVER BE ERASED.</p>
    `;

    document.getElementById("confront-victor").addEventListener("click", showVictorConfrontation);
}

function showVictorConfrontation() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">FINAL INTERROGATION</div>
        <p class="case-number">BLACKWOOD MANSION • GRAND STUDY</p>

        <h1>THE MAN <span>BEHIND IT</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>FINAL SUSPECT</span>
                <span class="status">CONFRONTATION</span>
            </div>

            <p>
                Victor stands beside the grandfather clock. When you place
                the birth register, household ledger, and removal order
                on his desk, his expression changes.
            </p>

            <p class="warning">VICTOR BLACKWOOD</p>

            <p>
                "Where did you get those? Those records were sealed.
                You have no idea what you're interfering with."
            </p>

            <p>
                Detective Lexy lays the heart-shaped locket beside the papers.
                The tiny photograph of Eleanor and Valerie faces upward.
            </p>

            <p>
                Victor falls silent. For the first time, he has no explanation
                ready.
            </p>

            <div class="divider"></div>

            <p class="warning">PRESENT THE EVIDENCE</p>

            <div class="investigation-options">
                <button class="clue-button victor-evidence" data-evidence="birth">
                    📜 The original birth register
                </button>

                <button class="clue-button victor-evidence" data-evidence="order">
                    ✉️ The removal order with his signature
                </button>

                <button class="clue-button victor-evidence" data-evidence="locket">
                    ❤️ Eleanor's locket and letter
                </button>
            </div>

            <div class="evidence-counter">
                EVIDENCE PRESENTED:
                <span id="victor-count">0</span> / 3
            </div>

            <div id="victor-response"></div>

            <div id="victor-confession" style="display:none; margin-top:25px;">
                <div class="divider"></div>

                <p class="warning">VICTOR'S CONFESSION</p>

                <p>
                    "Adrian was gone. Valerie was the rightful heir, and
                    everyone knew it. If she returned, the estate would no
                    longer be mine to control."
                </p>

                <p>
                    "I ordered her name removed. I took the family heart
                    from the mansion because it was proof of her inheritance.
                    Evelyn discovered what I had done. She got the locket
                    away from me and hid it where I would never think to look."
                </p>

                <p>
                    "I told myself I was protecting the family. The truth is,
                    I was protecting my own power."
                </p>

                <p>
                    Victor looks down at the evidence. "I cannot undo what
                    I did. But you have found her. What happens now is no
                    longer mine to decide."
                </p>

                <button id="continue-to-choice" class="next-stage-button" style="display:block">
                    DECIDE WHAT HAPPENS NEXT →
                </button>
            </div>
        </div>

        <p class="footer-text">THE TRUTH HAS NOW BEEN SPOKEN.</p>
    `;

    const presented = new Set();
    const count = document.getElementById("victor-count");
    const response = document.getElementById("victor-response");
    const confession = document.getElementById("victor-confession");

    const evidenceMessages = {
        birth: "The original register proves Valerie was born a Blackwood. Victor cannot deny her place in the family.",
        order: "His signature is unmistakable. The order proves Victor personally arranged to erase Valerie from the public record.",
        locket: "Eleanor's letter and the family locket connect Valerie to the inheritance Victor tried to keep for himself."
    };

    document.querySelectorAll(".victor-evidence").forEach(button => {
        button.addEventListener("click", () => {
            const item = button.dataset.evidence;

            if (presented.has(item)) return;

            presented.add(item);

            button.textContent = "✓ " + button.textContent;
            button.disabled = true;

            count.textContent = presented.size;

            response.innerHTML = `
                <div class="clue-revealed" style="margin-top:18px; line-height:1.8;">
                    ${evidenceMessages[item]}
                </div>
            `;

            if (presented.size === 3) {
                confession.style.display = "block";
            }
        });
    });

    document.getElementById("continue-to-choice").addEventListener("click", showFinalDecision);
}

function showFinalDecision() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">THE FINAL DECISION</div>
        <p class="case-number">BLACKWOOD MANSION • CASE NO. 0017</p>

        <h1>WHOSE <span>STORY?</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>THE EVIDENCE IS COMPLETE</span>
                <span class="status">YOUR DECISION</span>
            </div>

            <p>
                Victor has confessed. The evidence can restore Valerie's
                name, but it also contains the most private parts of her
                family's history.
            </p>

            <p>
                Detective Lexy realizes that solving the case does not mean
                taking control of Valerie's life. Valerie deserves to learn
                the truth, and she deserves to decide what the world gets
                to know.
            </p>

            <p class="warning">WHAT SHOULD HAPPEN TO THE EVIDENCE?</p>

            <div class="investigation-options">
                <button id="private-choice" class="clue-button">
                    Give Valerie the evidence privately
                </button>

                <button id="public-choice" class="clue-button">
                    Make the records public immediately
                </button>
            </div>

            <div id="decision-result"></div>
        </div>

        <p class="footer-text">JUSTICE SHOULD GIVE A VOICE BACK, NOT TAKE IT AWAY.</p>
    `;

    document.getElementById("private-choice").addEventListener("click", () => {
        showFinalEnding();
    });

    document.getElementById("public-choice").addEventListener("click", () => {
        const result = document.getElementById("decision-result");

        result.innerHTML = `
            <div class="clue-revealed" style="margin-top:20px; line-height:1.8;">
                You pause before releasing the records. Publishing them
                without Valerie's permission would repeat the same mistake
                Victor made: deciding what happens to her story without her.
                You choose to let Valerie see the truth first and make
                that decision herself.

                <br><br>

                <button id="respect-valerie" class="next-stage-button" style="display:block">
                    LET VALERIE DECIDE →
                </button>
            </div>
        `;

        document.getElementById("respect-valerie").addEventListener("click", () => {
            showFinalEnding();
        });
    });
}

function showFinalEnding() {
    const intro = document.querySelector(".intro-screen");

    intro.innerHTML = `
        <div class="case-label">CASE CLOSED</div>
        <p class="case-number">BLACKWOOD MANSION • CASE NO. 0017</p>

        <h1>THE TRUTH <span>RETURNS</span></h1>
        <div class="divider"></div>

        <div class="case-file">
            <div class="file-header">
                <span>FINAL CASE REPORT</span>
                <span class="status">SOLVED</span>
            </div>

            <p class="warning">THE BLACKWOOD HEART HAS BEEN RECOVERED.</p>

            <p>
                The locket is returned to Valerie, along with Eleanor's
                letter and the original family records. For the first time,
                Valerie can read the truth in her own family's words.
            </p>

            <p>
                She is given the choice to restore her name publicly,
                privately, or not at all. No one makes that decision for her.
            </p>

            <p>
                Victor's confession and the evidence are secured. The
                cover-up is exposed, Evelyn's loyalty is understood, and
                the missing heart is finally home.
            </p>

            <div class="divider"></div>

            <p class="warning">DETECTIVE LEXY'S FINAL NOTE</p>

            <p>
                "The case was never only about finding a missing object.
                It was about finding the person someone tried to erase.
                The truth belongs to Valerie. What she does with it belongs
                to her."
            </p>

            <p class="warning">
                CASE NO. 0017 — CLOSED.
            </p>
        </div>

        <p class="footer-text">INVESTIGATION COMPLETE • DETECTIVE LEXY</p>
    `;
}