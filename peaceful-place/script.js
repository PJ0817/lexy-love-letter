
// ==========================================
// A LITTLE PLACE OF PEACE
// Daily Verse, Saved Verses, Personal Journal
// Scripture Study Library - 80 Passages
// Bible Search - Top Search + Study Search
// ==========================================


// ==========================================
// DAILY VERSE ELEMENTS
// ==========================================

const verseText = document.getElementById("verse-text");
const verseReference = document.getElementById("verse-reference");
const verseReflection = document.getElementById("verse-reflection");
const verseDate = document.getElementById("verse-date");
const saveVerseButton = document.getElementById("save-verse-button");


// ==========================================
// JOURNAL ELEMENTS
// ==========================================

const noteForm = document.getElementById("note-form");
const noteTitle = document.getElementById("note-title");
const noteReference = document.getElementById("note-reference");
const noteContent = document.getElementById("note-content");
const savedNotesList = document.getElementById("saved-notes-list");
const saveNoteButton = document.getElementById("save-note-button");


// ==========================================
// SCRIPTURE STUDY ELEMENTS
// ==========================================

const studySection = document.getElementById("scripture-study");
const studyTitle = document.getElementById("study-category-title");
const studyDescription = document.getElementById("study-category-description");
const scriptureList = document.getElementById("scripture-list");
const backToCategoriesButton = document.getElementById("back-to-categories");

const readingCard = document.getElementById("scripture-reading-card");
const selectedScriptureReference = document.getElementById("selected-scripture-reference");
const selectedScriptureText = document.getElementById("selected-scripture-text");

const annotationInput = document.getElementById("scripture-annotation");
const personalNotesInput = document.getElementById("scripture-personal-notes");
const scripturePrayerInput = document.getElementById("scripture-prayer");

const saveStudyButton = document.getElementById("save-scripture-study");
const studySaveMessage = document.getElementById("study-save-message");
const savedStudiesContainer = document.getElementById("saved-scripture-studies");


// ==========================================
// ORIGINAL SCRIPTURE SEARCH ELEMENTS
// ==========================================

const scriptureSearchForm = document.getElementById("scripture-search-form");
const scriptureSearchInput = document.getElementById("scripture-search-input");
const scriptureSearchMessage = document.getElementById("scripture-search-message");


// ==========================================
// NEW TOP-OF-PAGE BIBLE SEARCH ELEMENTS
// ==========================================

const topSearchForm = document.getElementById("top-bible-search-form");
const topSearchInput = document.getElementById("top-bible-search-input");
const topSearchMessage = document.getElementById("top-bible-search-message");

const topReadingCard = document.getElementById("top-bible-reading-card");
const topBibleReference = document.getElementById("top-bible-reference");
const topBibleText = document.getElementById("top-bible-text");

const topAnnotationInput = document.getElementById("top-bible-annotation");
const topPersonalNotesInput = document.getElementById("top-bible-personal-notes");
const topPrayerInput = document.getElementById("top-bible-prayer");

const topSaveStudyButton = document.getElementById("top-bible-save-study");
const topSaveMessage = document.getElementById("top-bible-save-message");


// ==========================================
// STORAGE KEYS
// ==========================================

const DAILY_VERSE_KEY = "peacefulPlaceDailyVerse";
const VERSE_HISTORY_KEY = "peacefulPlaceVerseHistory";
const SAVED_VERSES_KEY = "peacefulPlaceSavedVerses";
const NOTES_KEY = "peacefulPlaceJournalNotes";
const STUDIES_KEY = "peacefulPlaceScriptureStudies";

let currentVerse = null;
let editingNoteId = null;

let currentStudyCategory = null;
let currentStudyReference = null;
let currentStudyText = "";
let currentStudyTranslation = "World English Bible (WEB)";


// ==========================================
// SCRIPTURE STUDY COLLECTIONS
// 20 PASSAGES PER CATEGORY
// 80 PASSAGES TOTAL
// ==========================================

const scriptureCategories = {

    peace: {
        title: "🌿 Finding Peace in God",
        description: "Take a moment to breathe, release your worries, and remember that God is with you.",
        scriptures: [
            { reference: "Philippians 4:6-7", description: "Bringing worries to God through prayer." },
            { reference: "John 14:27", description: "The peace Jesus gives." },
            { reference: "Psalm 46:1-3", description: "God as our refuge and strength." },
            { reference: "Isaiah 26:3", description: "Keeping your mind focused on God." },
            { reference: "Matthew 6:25-34", description: "Trusting God instead of worrying about tomorrow." },
            { reference: "Psalm 4:8", description: "Finding peaceful rest in God's protection." },
            { reference: "Psalm 23:1-4", description: "God's presence through every valley." },
            { reference: "Psalm 29:11", description: "God blessing His people with peace." },
            { reference: "Psalm 34:17-18", description: "God drawing near to the brokenhearted." },
            { reference: "Psalm 55:22", description: "Giving your burdens to the Lord." },
            { reference: "Psalm 62:1-2", description: "Resting quietly in God." },
            { reference: "Psalm 94:19", description: "God's comfort when anxious thoughts multiply." },
            { reference: "Proverbs 3:5-6", description: "Trusting God even when you cannot see the way." },
            { reference: "Isaiah 41:10", description: "Remembering that God is with you." },
            { reference: "Isaiah 43:1-2", description: "God's presence through difficult seasons." },
            { reference: "Matthew 11:28-30", description: "Finding rest in Jesus." },
            { reference: "John 16:33", description: "Finding peace in Christ during trouble." },
            { reference: "Romans 8:6", description: "The peace that comes from the Spirit." },
            { reference: "Colossians 3:15", description: "Allowing Christ's peace to rule in your heart." },
            { reference: "1 Peter 5:7", description: "Casting every anxiety on God." }
        ]
    },

    strength: {
        title: "🌷 Finding Strength in God",
        description: "Remember that you do not have to face every challenge in your own strength.",
        scriptures: [
            { reference: "Isaiah 40:28-31", description: "God gives strength to the weary." },
            { reference: "Philippians 4:13", description: "Finding strength through Christ." },
            { reference: "Joshua 1:9", description: "Being courageous because God is with you." },
            { reference: "2 Corinthians 12:9-10", description: "God's power made perfect in weakness." },
            { reference: "Psalm 28:7", description: "Trusting God as your strength and shield." },
            { reference: "Exodus 15:2", description: "The Lord as your strength and song." },
            { reference: "Deuteronomy 31:6", description: "Being strong and courageous because God will not forsake you." },
            { reference: "1 Chronicles 16:11", description: "Seeking God's strength continually." },
            { reference: "Nehemiah 8:10", description: "Finding strength in the joy of the Lord." },
            { reference: "Psalm 18:1-2", description: "God as your rock, fortress, and deliverer." },
            { reference: "Psalm 27:1", description: "The Lord as your light and salvation." },
            { reference: "Psalm 31:24", description: "Taking courage while waiting on the Lord." },
            { reference: "Psalm 73:26", description: "God as the strength of your heart." },
            { reference: "Psalm 118:14", description: "The Lord as your strength and salvation." },
            { reference: "Isaiah 12:2", description: "Trusting God without being afraid." },
            { reference: "Habakkuk 3:17-19", description: "Rejoicing in God through difficult circumstances." },
            { reference: "Romans 5:3-5", description: "How perseverance develops character and hope." },
            { reference: "Ephesians 6:10-18", description: "Putting on the full armor of God." },
            { reference: "2 Timothy 1:7", description: "God gives a spirit of power, love, and self-control." },
            { reference: "1 Peter 5:10", description: "God restoring and strengthening you." }
        ]
    },

    grace: {
        title: "🤍 Growing in God's Grace",
        description: "Spend time reflecting on forgiveness, mercy, and the grace God offers.",
        scriptures: [
            { reference: "Ephesians 2:4-10", description: "Saved by grace through faith." },
            { reference: "1 John 1:9", description: "Confession and God's forgiveness." },
            { reference: "Romans 8:1-4", description: "Freedom from condemnation in Christ." },
            { reference: "Lamentations 3:22-23", description: "God's mercies are new every morning." },
            { reference: "Titus 2:11-14", description: "Grace that teaches us to live differently." },
            { reference: "Romans 3:23-24", description: "Being justified freely through God's grace." },
            { reference: "Romans 5:1-5", description: "Peace with God and hope through Christ." },
            { reference: "Romans 5:8", description: "God demonstrating His love for us." },
            { reference: "Romans 6:14", description: "Living under grace rather than sin's dominion." },
            { reference: "2 Corinthians 12:9", description: "God's grace being sufficient." },
            { reference: "Galatians 2:20-21", description: "Living by faith in the Son of God." },
            { reference: "Ephesians 1:7-8", description: "Redemption and forgiveness through Christ." },
            { reference: "Ephesians 2:8-9", description: "Salvation as a gift of grace." },
            { reference: "Colossians 3:12-13", description: "Showing compassion, patience, and forgiveness." },
            { reference: "Hebrews 4:14-16", description: "Approaching God's throne of grace with confidence." },
            { reference: "James 4:6", description: "God giving grace to the humble." },
            { reference: "1 Peter 4:10", description: "Using your gifts to serve others." },
            { reference: "1 Peter 5:10", description: "The God of all grace restoring you." },
            { reference: "Micah 7:18-19", description: "God delighting in mercy and forgiveness." },
            { reference: "John 1:16-17", description: "Receiving grace upon grace through Jesus Christ." }
        ]
    },

    hope: {
        title: "☀️ Holding on to Hope",
        description: "Remember God's promises and keep trusting Him through every season.",
        scriptures: [
            { reference: "Jeremiah 29:11", description: "God's plans and His promised future." },
            { reference: "Romans 15:13", description: "Finding hope through faith." },
            { reference: "Romans 8:28", description: "God working through all things." },
            { reference: "Hebrews 11:1", description: "Understanding faith and hope." },
            { reference: "Psalm 42:11", description: "Choosing to put your hope in God." },
            { reference: "Psalm 27:13-14", description: "Waiting patiently and courageously for the Lord." },
            { reference: "Psalm 33:18", description: "Keeping hope in God's unfailing love." },
            { reference: "Psalm 39:7", description: "Placing your hope in the Lord." },
            { reference: "Psalm 62:5-8", description: "Finding hope and refuge in God." },
            { reference: "Psalm 71:5", description: "Trusting God as your hope." },
            { reference: "Psalm 130:5", description: "Waiting for the Lord and trusting His word." },
            { reference: "Isaiah 40:31", description: "Renewed strength for those who hope in God." },
            { reference: "Jeremiah 17:7-8", description: "The blessing of trusting in the Lord." },
            { reference: "Lamentations 3:21-24", description: "Finding hope in God's unfailing compassion." },
            { reference: "Romans 8:24-25", description: "Learning to wait patiently for what we hope for." },
            { reference: "Romans 12:12", description: "Rejoicing in hope and remaining patient in trouble." },
            { reference: "Romans 15:4", description: "Finding encouragement and hope through Scripture." },
            { reference: "1 Corinthians 13:13", description: "The lasting importance of faith, hope, and love." },
            { reference: "2 Corinthians 4:16-18", description: "Keeping an eternal perspective during hardship." },
            { reference: "Colossians 1:27", description: "Christ in you, the hope of glory." }
        ]
    }

};


// ==========================================
// DAILY REFLECTIONS
// ==========================================

const reflections = [
    "Take a breath. You do not have to carry everything at once. Let God meet you in this moment.",
    "When life feels uncertain, remember that you can bring your worries to God instead of facing them alone.",
    "You are allowed to grow at your own pace. Keep seeking God, even through the difficult days.",
    "Grace means that a difficult moment does not have to define your entire journey.",
    "Make room for stillness today. You do not need to have every answer right now.",
    "Let this verse remind you to keep your heart rooted in faith, even when your feelings change."
];


// ==========================================
// DATE FUNCTIONS
// ==========================================

function getTodayKey() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function getTodayFormatted() {
    return new Date().toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}


// ==========================================
// STORAGE FUNCTIONS
// ==========================================

function getStoredArray(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Could not read saved information:", error);
        return [];
    }
}


function saveStoredArray(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Could not save information:", error);
        alert("Your browser could not save this information. Please try again.");
        return false;
    }
}


function getSavedVerses() {
    return getStoredArray(SAVED_VERSES_KEY);
}


function getVerseHistory() {
    return getStoredArray(VERSE_HISTORY_KEY);
}


function getNotes() {
    return getStoredArray(NOTES_KEY);
}


function getStudies() {
    return getStoredArray(STUDIES_KEY);
}


// ==========================================
// DAILY VERSE DISPLAY
// ==========================================

function displayVerse(verse) {
    currentVerse = verse;

    verseText.textContent = verse.text;
    verseReference.textContent = verse.reference;
    verseReflection.textContent = verse.reflection;
    verseDate.textContent = getTodayFormatted();

    updateSaveButton();
}


// ==========================================
// SAVE DAILY VERSE
// ==========================================

function updateSaveButton() {
    if (!currentVerse || !saveVerseButton) return;

    const savedVerses = getSavedVerses();

    const alreadySaved = savedVerses.some(
        verse => verse.reference === currentVerse.reference
    );

    saveVerseButton.textContent = alreadySaved
        ? "♥ Verse saved"
        : "♡ Save this verse";
}


function saveDailyVerse() {
    if (!currentVerse) return;

    const savedVerses = getSavedVerses();

    const alreadySaved = savedVerses.some(
        verse => verse.reference === currentVerse.reference
    );

    let updatedVerses;

    if (alreadySaved) {
        updatedVerses = savedVerses.filter(
            verse => verse.reference !== currentVerse.reference
        );
    } else {
        updatedVerses = [...savedVerses, currentVerse];
    }

    if (saveStoredArray(SAVED_VERSES_KEY, updatedVerses)) {
        updateSaveButton();
        renderSavedVerses();
    }
}


// ==========================================
// SAVED VERSES COLLECTION
// ==========================================

function renderSavedVerses() {
    const container = document.getElementById("saved-verses-list");

    if (!container) return;

    const savedVerses = getSavedVerses();

    container.replaceChildren();

    if (savedVerses.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        const icon = document.createElement("span");
        icon.className = "empty-icon";
        icon.textContent = "🤍";

        const heading = document.createElement("h3");
        heading.textContent = "Your collection starts here";

        const paragraph = document.createElement("p");
        paragraph.textContent = "When you save a daily verse, it will appear here.";

        emptyState.append(icon, heading, paragraph);
        container.appendChild(emptyState);

        return;
    }

    savedVerses.forEach((verse, index) => {
        const card = document.createElement("article");
        card.className = "saved-verse-card";

        const scripture = document.createElement("blockquote");
        scripture.textContent = `"${verse.text}"`;

        const reference = document.createElement("p");
        reference.className = "saved-verse-reference";
        reference.textContent = verse.reference;

        const translation = document.createElement("p");
        translation.className = "saved-verse-translation";
        translation.textContent = verse.translation || "World English Bible (WEB)";

        const actions = document.createElement("div");
        actions.className = "saved-verse-actions";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "delete-button";
        removeButton.textContent = "Remove verse";

        removeButton.addEventListener("click", () => {
            removeSavedVerse(index);
        });

        actions.appendChild(removeButton);

        card.append(scripture, reference, translation, actions);
        container.appendChild(card);
    });
}


function removeSavedVerse(index) {
    const savedVerses = getSavedVerses();

    savedVerses.splice(index, 1);

    if (saveStoredArray(SAVED_VERSES_KEY, savedVerses)) {
        renderSavedVerses();
        updateSaveButton();
    }
}


// ==========================================
// FETCH A NEW DAILY VERSE
// ==========================================

async function fetchNewVerse() {
    let history = getVerseHistory();

    if (history.length >= 365) {
        history = [];
        saveStoredArray(VERSE_HISTORY_KEY, history);
    }

    for (let attempt = 0; attempt < 20; attempt++) {
        const response = await fetch(
            "https://bible-api.com/data/web/random"
        );

        if (!response.ok) {
            throw new Error("The scripture service is unavailable.");
        }

        const data = await response.json();
        const randomVerse = data.random_verse;

        if (!randomVerse || !randomVerse.text) {
            continue;
        }

        const reference =
            `${randomVerse.book} ${randomVerse.chapter}:${randomVerse.verse}`;

        const alreadySeen = history.some(
            item => item.toLowerCase() === reference.toLowerCase()
        );

        if (alreadySeen) {
            continue;
        }

        const newVerse = {
            text: randomVerse.text.trim(),
            reference: reference,
            translation: "World English Bible (WEB)",
            reflection: reflections[history.length % reflections.length]
        };

        history.push(reference);

        if (!saveStoredArray(VERSE_HISTORY_KEY, history)) {
            throw new Error("Could not save verse history.");
        }

        return newVerse;
    }

    throw new Error("Could not find a new verse. Please try again later.");
}


// ==========================================
// LOAD DAILY VERSE
// ==========================================

async function loadDailyVerse() {
    if (!verseText) return;

    verseText.textContent = "Preparing today's scripture...";
    verseReference.textContent = "";
    verseReflection.textContent = "";

    const today = getTodayKey();

    try {
        const storedVerse = JSON.parse(
            localStorage.getItem(DAILY_VERSE_KEY)
        );

        if (storedVerse && storedVerse.date === today) {
            displayVerse(storedVerse.verse);
            return;
        }

        const newVerse = await fetchNewVerse();

        localStorage.setItem(
            DAILY_VERSE_KEY,
            JSON.stringify({
                date: today,
                verse: newVerse
            })
        );

        displayVerse(newVerse);

    } catch (error) {
        console.error("Daily verse error:", error);

        verseText.textContent =
            "Today's scripture could not load right now. Please check your internet connection and try again.";

        verseReference.textContent = "A Little Place of Peace 🤍";

        verseReflection.textContent =
            "Your quiet moment with God will still be here when you return.";

        if (saveVerseButton) {
            saveVerseButton.textContent = "♡ Save this verse";
        }
    }
}


// ==========================================
// PERSONAL JOURNAL
// ==========================================

function renderNotes() {
    if (!savedNotesList) return;

    const notes = getNotes();

    savedNotesList.replaceChildren();

    if (notes.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        const icon = document.createElement("span");
        icon.className = "empty-icon";
        icon.textContent = "🌱";

        const heading = document.createElement("h3");
        heading.textContent = "Your journal is waiting";

        const paragraph = document.createElement("p");
        paragraph.textContent = "Your saved reflections will appear here.";

        emptyState.append(icon, heading, paragraph);
        savedNotesList.appendChild(emptyState);

        return;
    }

    notes.forEach(note => {
        const card = document.createElement("article");
        card.className = "saved-note-card";

        const heading = document.createElement("h4");
        heading.textContent = note.title;

        const reference = document.createElement("p");
        reference.className = "saved-note-reference";
        reference.textContent = note.reference || "Personal reflection";

        const content = document.createElement("p");
        content.className = "saved-note-content";
        content.textContent = note.content;

        const date = document.createElement("p");
        date.className = "saved-note-date";
        date.textContent = `Saved ${note.date}`;

        const actions = document.createElement("div");
        actions.className = "saved-note-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "edit-note-button";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editNote(note.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteNote(note.id);
        });

        actions.append(editButton, deleteButton);

        card.append(heading, reference, content, date, actions);
        savedNotesList.appendChild(card);
    });
}


// ==========================================
// SAVE OR UPDATE A NOTE
// ==========================================

function saveNote(event) {
    event.preventDefault();

    const title = noteTitle.value.trim();
    const reference = noteReference.value.trim();
    const content = noteContent.value.trim();

    if (!title || !content) {
        alert("Please enter a title and your reflection.");
        return;
    }

    const notes = getNotes();

    if (editingNoteId !== null) {
        const noteIndex = notes.findIndex(
            note => note.id === editingNoteId
        );

        if (noteIndex !== -1) {
            notes[noteIndex].title = title;
            notes[noteIndex].reference = reference;
            notes[noteIndex].content = content;
            notes[noteIndex].date = getTodayFormatted();
        }

    } else {
        const newNote = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            title: title,
            reference: reference,
            content: content,
            date: getTodayFormatted()
        };

        notes.unshift(newNote);
    }

    if (saveStoredArray(NOTES_KEY, notes)) {
        resetNoteForm();
        renderNotes();
    }
}


// ==========================================
// EDIT A NOTE
// ==========================================

function editNote(id) {
    const notes = getNotes();
    const note = notes.find(item => item.id === id);

    if (!note) return;

    editingNoteId = id;

    noteTitle.value = note.title;
    noteReference.value = note.reference;
    noteContent.value = note.content;

    saveNoteButton.textContent = "Update my reflection";

    noteForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    noteTitle.focus();
}


// ==========================================
// DELETE A NOTE
// ==========================================

function deleteNote(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this reflection?"
    );

    if (!confirmed) return;

    const notes = getNotes().filter(note => note.id !== id);

    if (saveStoredArray(NOTES_KEY, notes)) {
        if (editingNoteId === id) {
            resetNoteForm();
        }

        renderNotes();
    }
}


// ==========================================
// RESET JOURNAL FORM
// ==========================================

function resetNoteForm() {
    noteForm.reset();

    editingNoteId = null;

    saveNoteButton.textContent = "Save my reflection";
}


// ==========================================
// SHARED BIBLE API REQUEST
// ==========================================

async function fetchBiblePassage(reference) {
    const url =
        `https://bible-api.com/${encodeURIComponent(reference)}?translation=web`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Passage not found.");
    }

    const data = await response.json();

    if (!data.text || !data.reference) {
        throw new Error("Passage not found.");
    }

    return {
        reference: data.reference,
        text: data.text.trim(),
        translation: "World English Bible (WEB)"
    };
}


// ==========================================
// TOP-OF-PAGE BIBLE SEARCH
// ==========================================

async function searchTopBible(event) {
    event.preventDefault();

    const reference = topSearchInput.value.trim();

    if (!reference) {
        topSearchMessage.textContent =
            "Please enter a Bible passage to search.";
        return;
    }

    topSearchMessage.textContent = "Searching God's Word... 🤍";
    topSaveMessage.textContent = "";

    topReadingCard.hidden = false;

    topBibleReference.textContent = reference;
    topBibleText.textContent = "Loading scripture...";

    topAnnotationInput.value = "";
    topPersonalNotesInput.value = "";
    topPrayerInput.value = "";

    topSaveStudyButton.disabled = true;

    try {
        const passage = await fetchBiblePassage(reference);

        topBibleReference.textContent = passage.reference;
        topBibleText.textContent = passage.text;

        topReadingCard.dataset.reference = passage.reference;
        topReadingCard.dataset.text = passage.text;

        topReadingCard.dataset.translation = passage.translation;

        topSaveStudyButton.disabled = false;

        topSearchMessage.textContent =
            "Your scripture has been found. Take your time reading. 🤍";

        topReadingCard.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        console.error("Top Bible search error:", error);

        topReadingCard.dataset.reference = "";
        topReadingCard.dataset.text = "";

        topBibleText.textContent =
            "We couldn't find that passage. Check the book, chapter, and verse, then try again.";

        topSearchMessage.textContent =
            "Passage not found. Please check your reference and try again.";

    } finally {
        if (!topReadingCard.dataset.text) {
            topSaveStudyButton.disabled = true;
        }
    }
}


// ==========================================
// SAVE TOP-OF-PAGE BIBLE SEARCH
// ==========================================

function saveTopBibleStudy() {
    const reference = topReadingCard.dataset.reference;
    const text = topReadingCard.dataset.text;

    if (!reference || !text) {
        topSaveMessage.textContent =
            "Please search for a passage before saving.";
        return;
    }

    const studies = getStudies();

    const existingIndex = studies.findIndex(
        study =>
            study.reference === reference &&
            study.category === "top-search"
    );

    const studyData = {
        id: existingIndex !== -1
            ? studies[existingIndex].id
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`,

        category: "top-search",
        categoryTitle: "Bible Search",

        reference: reference,
        scriptureText: text,
        translation: "World English Bible (WEB)",

        annotation: topAnnotationInput.value.trim(),
        personalNotes: topPersonalNotesInput.value.trim(),
        prayer: topPrayerInput.value.trim(),

        date: getTodayFormatted()
    };

    if (existingIndex !== -1) {
        studies[existingIndex] = studyData;
    } else {
        studies.unshift(studyData);
    }

    if (saveStoredArray(STUDIES_KEY, studies)) {
        topSaveMessage.textContent =
            "Your scripture study has been saved. You can find it in My Scripture Studies. 🤍";

        renderSavedStudies();
    }
}


// ==========================================
// SCRIPTURE STUDY - OPEN CATEGORY
// ==========================================

function openStudyCategory(categoryKey) {
    const category = scriptureCategories[categoryKey];

    if (!category) return;

    currentStudyCategory = categoryKey;
    currentStudyReference = null;
    currentStudyText = "";

    studyTitle.textContent = category.title;
    studyDescription.textContent = category.description;

    readingCard.hidden = true;
    scriptureList.replaceChildren();

    category.scriptures.forEach(scripture => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "scripture-choice-card";

        const heading = document.createElement("h4");
        heading.textContent = scripture.reference;

        const description = document.createElement("p");
        description.textContent = scripture.description;

        button.append(heading, description);

        button.addEventListener("click", () => {
            loadStudyScripture(scripture.reference);
        });

        scriptureList.appendChild(button);
    });

    studySection.hidden = false;

    studySection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    renderSavedStudies();
}


// ==========================================
// SCRIPTURE STUDY - RETURN TO CATEGORIES
// ==========================================

function returnToCategories() {
    studySection.hidden = true;

    currentStudyCategory = null;
    currentStudyReference = null;
    currentStudyText = "";

    if (scriptureSearchMessage) {
        scriptureSearchMessage.textContent = "";
    }

    document.getElementById("encouragement").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// ORIGINAL BIBLE SEARCH - INSIDE STUDY
// ==========================================

async function searchBible(event) {
    event.preventDefault();

    const reference = scriptureSearchInput.value.trim();

    if (!reference) {
        scriptureSearchMessage.textContent =
            "Please enter a Bible passage to search.";
        return;
    }

    currentStudyCategory = "search";
    currentStudyReference = reference;
    currentStudyText = "";

    scriptureSearchMessage.textContent =
        "Searching God's Word... 🤍";

    studySaveMessage.textContent = "";

    annotationInput.value = "";
    personalNotesInput.value = "";
    scripturePrayerInput.value = "";

    readingCard.hidden = false;

    selectedScriptureReference.textContent = reference;
    selectedScriptureText.textContent = "Loading scripture...";

    try {
        const passage = await fetchBiblePassage(reference);

        currentStudyReference = passage.reference;
        currentStudyText = passage.text;
        currentStudyTranslation = passage.translation;

        selectedScriptureReference.textContent = passage.reference;
        selectedScriptureText.textContent = passage.text;

        scriptureSearchMessage.textContent =
            "Your scripture has been found. Take your time reading. 🤍";

        readingCard.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        console.error("Bible search error:", error);

        currentStudyText = "";

        selectedScriptureText.textContent =
            "We couldn't find that passage. Check the book, chapter, and verse, then try again.";

        scriptureSearchMessage.textContent =
            "Passage not found. Please check your reference and try again.";
    }
}


// ==========================================
// SCRIPTURE STUDY - LOAD PASSAGE
// ==========================================

async function loadStudyScripture(reference, existingStudy = null) {
    currentStudyReference = reference;
    currentStudyText = "";

    selectedScriptureReference.textContent = reference;
    selectedScriptureText.textContent = "Loading scripture...";

    annotationInput.value = existingStudy?.annotation || "";
    personalNotesInput.value = existingStudy?.personalNotes || "";
    scripturePrayerInput.value = existingStudy?.prayer || "";

    studySaveMessage.textContent = "";

    readingCard.hidden = false;

    readingCard.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    try {
        const passage = await fetchBiblePassage(reference);

        currentStudyReference = passage.reference;
        currentStudyText = passage.text;
        currentStudyTranslation = passage.translation;

        selectedScriptureReference.textContent =
            currentStudyReference;

        selectedScriptureText.textContent =
            currentStudyText;

    } catch (error) {
        console.error("Scripture study error:", error);

        currentStudyText = "";

        selectedScriptureText.textContent =
            "This passage could not load right now. Please check your internet connection and try again.";
    }
}


// ==========================================
// SCRIPTURE STUDY - SAVE STUDY
// ==========================================

function saveScriptureStudy() {
    if (!currentStudyReference || !currentStudyCategory) {
        alert("Please choose a scripture first.");
        return;
    }

    if (!currentStudyText) {
        alert("Please wait for the scripture to finish loading before saving.");
        return;
    }

    const studies = getStudies();

    const categoryTitle =
        currentStudyCategory === "search"
            ? "Bible Search"
            : scriptureCategories[currentStudyCategory]?.title || "Scripture Study";

    const existingIndex = studies.findIndex(
        study =>
            study.reference === currentStudyReference &&
            study.category === currentStudyCategory
    );

    const studyData = {
        id: existingIndex !== -1
            ? studies[existingIndex].id
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`,

        category: currentStudyCategory,
        categoryTitle: categoryTitle,
        reference: currentStudyReference,
        scriptureText: currentStudyText,
        translation: currentStudyTranslation,

        annotation: annotationInput.value.trim(),
        personalNotes: personalNotesInput.value.trim(),
        prayer: scripturePrayerInput.value.trim(),

        date: getTodayFormatted()
    };

    if (existingIndex !== -1) {
        studies[existingIndex] = studyData;
    } else {
        studies.unshift(studyData);
    }

    if (saveStoredArray(STUDIES_KEY, studies)) {
        studySaveMessage.textContent =
            "Your scripture study has been saved. 🤍";

        renderSavedStudies();
    }
}


// ==========================================
// SCRIPTURE STUDY - DISPLAY SAVED STUDIES
// ==========================================

function renderSavedStudies() {
    if (!savedStudiesContainer) return;

    const studies = getStudies();

    savedStudiesContainer.replaceChildren();

    if (studies.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        const icon = document.createElement("span");
        icon.className = "empty-icon";
        icon.textContent = "📖";

        const heading = document.createElement("h3");
        heading.textContent = "Your studies will appear here";

        const paragraph = document.createElement("p");
        paragraph.textContent =
            "Once you save a scripture study, you can revisit it.";

        emptyState.append(icon, heading, paragraph);
        savedStudiesContainer.appendChild(emptyState);

        return;
    }

    studies.forEach(study => {
        const card = document.createElement("article");
        card.className = "saved-scripture-study-card";

        const heading = document.createElement("h4");
        heading.textContent = study.reference;

        const category = document.createElement("p");
        category.textContent = study.categoryTitle || "Scripture Study";

        const annotation = document.createElement("p");
        annotation.textContent = study.annotation
            ? `My annotations: ${study.annotation}`
            : "No annotations added.";

        const personalNotes = document.createElement("p");
        personalNotes.textContent = study.personalNotes
            ? `My personal notes: ${study.personalNotes}`
            : "No personal notes added.";

        const prayer = document.createElement("p");
        prayer.textContent = study.prayer
            ? `My prayer: ${study.prayer}`
            : "No prayer added.";

        const date = document.createElement("p");
        date.className = "saved-note-date";
        date.textContent = `Last saved ${study.date}`;

        const actions = document.createElement("div");
        actions.className = "saved-study-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "edit-study-button";
        editButton.textContent = "Continue studying";

        editButton.addEventListener("click", () => {
            continueStudy(study);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-study-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteStudy(study.id);
        });

        actions.append(editButton, deleteButton);

        card.append(
            heading,
            category,
            annotation,
            personalNotes,
            prayer,
            date,
            actions
        );

        savedStudiesContainer.appendChild(card);
    });
}


// ==========================================
// CONTINUE A SAVED TOP-OF-PAGE SEARCH
// ==========================================

async function continueTopSearch(study) {
    topReadingCard.hidden = false;

    topSearchInput.value = study.reference;

    topBibleReference.textContent = study.reference;
    topBibleText.textContent = "Loading scripture...";

    topAnnotationInput.value = study.annotation || "";
    topPersonalNotesInput.value = study.personalNotes || "";
    topPrayerInput.value = study.prayer || "";

    topSaveMessage.textContent = "";

    topSaveStudyButton.disabled = true;

    document.getElementById("bible-search").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    try {
        const passage = await fetchBiblePassage(study.reference);

        topBibleReference.textContent = passage.reference;
        topBibleText.textContent = passage.text;

        topReadingCard.dataset.reference = passage.reference;
        topReadingCard.dataset.text = passage.text;
        topReadingCard.dataset.translation = passage.translation;

        topSaveStudyButton.disabled = false;

        topSearchMessage.textContent =
            "Your saved study is ready to continue. 🤍";

    } catch (error) {
        console.error("Could not reopen saved Bible search:", error);

        topBibleText.textContent =
            "This passage could not load right now. Please try again.";

        topSearchMessage.textContent =
            "We couldn't reopen this passage. Please try again later.";
    }
}


// ==========================================
// SCRIPTURE STUDY - CONTINUE STUDYING
// ==========================================

function continueStudy(study) {
    if (study.category === "top-search") {
        continueTopSearch(study);
        return;
    }

    const category = study.category;

    if (category !== "search" && !scriptureCategories[category]) {
        return;
    }

    currentStudyCategory = category;

    studyTitle.textContent =
        study.categoryTitle || "Bible Search";

    studyDescription.textContent =
        category === "search"
            ? "Return to a passage you found through Bible Search."
            : scriptureCategories[category].description;

    readingCard.hidden = false;
    studySection.hidden = false;

    studySection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    loadStudyScripture(study.reference, study);
}


// ==========================================
// SCRIPTURE STUDY - DELETE STUDY
// ==========================================

function deleteStudy(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this scripture study?"
    );

    if (!confirmed) return;

    const updatedStudies = getStudies().filter(
        study => study.id !== id
    );

    if (saveStoredArray(STUDIES_KEY, updatedStudies)) {
        renderSavedStudies();
    }
}


// ==========================================
// INITIALIZE THE PAGE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Daily verse and existing collections
    loadDailyVerse();
    renderSavedVerses();
    renderNotes();
    renderSavedStudies();

    // Save daily verse
    if (saveVerseButton) {
        saveVerseButton.addEventListener(
            "click",
            saveDailyVerse
        );
    }

    // Personal journal
    if (noteForm) {
        noteForm.addEventListener(
            "submit",
            saveNote
        );
    }

    // Scripture study category buttons
    document.querySelectorAll(".encouragement-card-button").forEach(button => {
        button.addEventListener("click", () => {
            const category = button.dataset.category;
            openStudyCategory(category);
        });
    });

    // Back to categories
    if (backToCategoriesButton) {
        backToCategoriesButton.addEventListener(
            "click",
            returnToCategories
        );
    }

    // Original Bible search inside Scripture Study
    if (scriptureSearchForm) {
        scriptureSearchForm.addEventListener(
            "submit",
            searchBible
        );
    }

    // New Bible search near the top of the page
    if (topSearchForm) {
        topSearchForm.addEventListener(
            "submit",
            searchTopBible
        );
    }

    // Save top Bible search and annotations
    if (topSaveStudyButton) {
        topSaveStudyButton.addEventListener(
            "click",
            saveTopBibleStudy
        );

        topSaveStudyButton.disabled = true;
    }

    // Save Scripture Study category passages
    if (saveStudyButton) {
        saveStudyButton.addEventListener(
            "click",
            saveScriptureStudy
        );
    }

});
