
const videoTitle = document.getElementById("videoTitle");
const videoStatus = document.getElementById("videoStatus");
const currentTime = document.getElementById("currentTime");
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNote");
const notesList = document.getElementById("notesList");
const noteCount = document.getElementById("noteCount");
const exportBtn = document.getElementById("exportNotes");
const status = document.getElementById("status");

let currentVideoId = null;
let currentVideoTitle = "";
let videoTimestamp = 0;
let notes = [];
let activeTabId = null;

function formatTime(seconds) {
  const total = Math.floor(seconds || 0);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${mm}:${ss}`;
  }

  return `${mm}:${ss}`;
}

function setStatus(message, color = "#4ade80") {
  status.textContent = `● ${message}`;
  status.style.color = color;
}

async function sendToContentScript(message) {
  if (activeTabId === null) {
    throw new Error("No active YouTube tab");
  }

  return chrome.tabs.sendMessage(activeTabId, message);
}

async function initialize() {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    activeTabId = tab?.id;

    if (!tab?.url?.startsWith("https://www.youtube.com/")) {
      showUnavailable();
      return;
    }

    const info = await sendToContentScript({
      action: "GET_VIDEO_INFO"
    });

    if (!info?.videoId) {
      showUnavailable("Open a YouTube video to start taking notes.");
      return;
    }

    currentVideoId = info.videoId;
    currentVideoTitle = info.title;
    videoTimestamp = info.currentTime;

    videoTitle.textContent = currentVideoTitle;
    videoStatus.textContent = "Ready to capture your ideas";
    currentTime.textContent = formatTime(videoTimestamp);

    await loadNotes();
    setStatus("Connected");

  } catch (error) {
    showUnavailable(
      "Unable to connect. Refresh the YouTube page and try again."
    );
  }
}

function showUnavailable(message = "No active YouTube video found.") {
  videoTitle.textContent = "No video detected";
  videoStatus.textContent = message;
  currentTime.textContent = "--:--";
  addNoteBtn.disabled = true;
  setStatus("Not connected", "#fb7185");
}

async function loadNotes() {
  const result = await chrome.storage.local.get("videoNotes");

  const allNotes = result.videoNotes || {};

  notes = allNotes[currentVideoId] || [];

  renderNotes();
}

async function saveNotes() {
  const result = await chrome.storage.local.get("videoNotes");

  const allNotes = result.videoNotes || {};

  allNotes[currentVideoId] = notes;

  await chrome.storage.local.set({
    videoNotes: allNotes
  });
}

async function addNote() {
  const text = noteInput.value.trim();

  if (!text || !currentVideoId) {
    setStatus("Write a note first", "#fbbf24");
    return;
  }

  addNoteBtn.disabled = true;

  try {
    const info = await sendToContentScript({
      action: "GET_VIDEO_INFO"
    });

    videoTimestamp = info.currentTime;

    const note = {
      id: crypto.randomUUID(),
      text,
      timestamp: videoTimestamp,
      createdAt: new Date().toISOString()
    };

    notes.push(note);

    await saveNotes();

    noteInput.value = "";
    currentTime.textContent = formatTime(videoTimestamp);

    renderNotes();
    setStatus("Note saved!");

  } catch (error) {
    setStatus("Could not save note", "#fb7185");
  } finally {
    addNoteBtn.disabled = false;
  }
}

function renderNotes() {
  noteCount.textContent =
    `${notes.length} ${notes.length === 1 ? "note" : "notes"} saved`;

  notesList.replaceChildren();

  if (notes.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";

    const icon = document.createElement("div");
    icon.className = "empty-icon";
    icon.textContent = "✎";

    const heading = document.createElement("h3");
    heading.textContent = "No notes yet";

    const description = document.createElement("p");
    description.textContent =
      "Your timestamped notes will appear here.";

    empty.append(icon, heading, description);
    notesList.appendChild(empty);
    return;
  }

  [...notes].reverse().forEach(note => {
    const item = document.createElement("div");
    item.className = "note-item";

    const time = document.createElement("button");
    time.className = "note-time";
    time.textContent = formatTime(note.timestamp);
    time.title = "Jump to this timestamp";

    time.addEventListener("click", async () => {
      try {
        await sendToContentScript({
          action: "SEEK_VIDEO",
          time: note.timestamp
        });

        setStatus("Jumped to timestamp");
      } catch (error) {
        setStatus("Could not seek video", "#fb7185");
      }
    });

    const content = document.createElement("div");
    content.className = "note-text";
    content.textContent = note.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "×";
    deleteButton.title = "Delete note";

    deleteButton.addEventListener("click", async () => {
      notes = notes.filter(n => n.id !== note.id);

      await saveNotes();
      renderNotes();
      setStatus("Note deleted");
    });

    item.append(time, content, deleteButton);
    notesList.appendChild(item);
  });
}

function exportNotes() {
  if (!currentVideoId || notes.length === 0) {
    setStatus("No notes to export", "#fbbf24");
    return;
  }

  const videoUrl =
    `https://www.youtube.com/watch?v=${encodeURIComponent(currentVideoId)}`;

  const markdown = [
    `# ${currentVideoTitle}`,
    "",
    `Video: ${videoUrl}`,
    "",
    "## Timestamped Notes",
    "",
    ...[...notes]
      .sort((a, b) => a.timestamp - b.timestamp)
      .map(note =>
        `- [${formatTime(note.timestamp)}] ${note.text.replace(/\n/g, "\n  ")}`
      ),
    ""
  ].join("\n");

  const blob = new Blob([markdown], {
    type: "text/markdown;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `${currentVideoId}-notes.md`;

  link.click();

  URL.revokeObjectURL(url);

  setStatus("Exported successfully");
}

addNoteBtn.addEventListener("click", addNote);

noteInput.addEventListener("keydown", event => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    addNote();
  }
});

exportBtn.addEventListener("click", exportNotes);

initialize();
