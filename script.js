let currentMood = "";

function recordMood(mood) {
    currentMood = mood;  // Remove the 'let' here!
    
    const prompts = {
        happy: "What brought you joy today?",
        peaceful: "What made you feel at peace today?",
        sad: "What is making you feel sad today?",
        anxious: "What is causing your anxiety today?",
        angry: "What is making you feel angry today",
        tired: "What is tiring you today?",
        excited: "What are you excited about today?"
    };

    document.getElementById("output").innerText = "Mood selected: " + mood;
    document.getElementById("journalPrompt").placeholder = prompts[mood];
    document.getElementById("journalSec").style.display = "block";
    document.getElementById("journalPrompt").value = "";
}

async function saveJournal() {
    let entry = document.getElementById("journalPrompt").value;
    if(entry.trim() === "") {
        alert("Please write something in your journal entry.");
        return;
    }
    
    // Get affirmation
    let affirmation = await getAffirmation(currentMood);
    
    // Create journal entry object
    const journalEntry = {
        mood: currentMood,
        entry: entry,
        affirmation: affirmation,
        date: new Date().toLocaleString(),
        timestamp: Date.now()
    };
    
    // Get existing entries from localStorage
    let entries = [];
    const existingEntries = localStorage.getItem('journal-entries');
    if (existingEntries) {
        entries = JSON.parse(existingEntries);
    }
    
    // Add new entry
    entries.push(journalEntry);
    
    // Save back to localStorage
    localStorage.setItem('journal-entries', JSON.stringify(entries));
    
    alert("Journal entry saved!\n\n💭 " + affirmation);
    resetJournal();
}

async function goToJournalPage() {
    const entriesData = localStorage.getItem('journal-entries');
    const entries = entriesData ? JSON.parse(entriesData) : [];
    
    sessionStorage.setItem('journalEntries', JSON.stringify(entries));
    window.location.href = "journal.html";
}
async function getAffirmation(mood) {
    try {
        const response = await fetch('https://dummyjson.com/quotes/random');
        const data = await response.json();
        return data.quote + " - " + data.author;
    } catch (error) {
        console.error('API Error:', error);
        return "You're doing great! Keep going! 💪";
    }
}

function resetJournal() {
    document.getElementById("journalPrompt").value = "";
    document.getElementById("journalSec").style.display = "none";
    document.getElementById("output").innerText = "Select a mood to record your feelings 💭";
    currentMood = "";
}

