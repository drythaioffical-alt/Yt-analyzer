
# 🎬 YouTube Smart Notes

A lightweight Chrome extension that lets you take timestamped notes while watching YouTube videos.

Never lose an important moment in a video again!

## ✨ Features

- 📝 Take notes while watching YouTube.
- ⏱️ Automatically capture the current video timestamp.
- 🎯 Click timestamps to jump to specific moments.
- 💾 Save notes locally using Chrome Storage.
- 📚 Keep notes organized separately for each video.
- 📤 Export notes as Markdown files.
- 🗑️ Delete individual notes.
- 🌙 Beautiful modern dark-mode interface.
- ⚡ Lightweight and easy to use.

## 🖥️ Preview

The extension includes a modern dark interface with:
- Current video information
- Quick note editor
- Timestamp display
- Saved notes list
- Markdown export

## 🛠️ Built With

- HTML5
- CSS3
- JavaScript
- Chrome Extension Manifest V3
- Chrome Storage API

## 📂 Project Structure

```text
youtube-smart-notes/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── content.js
├── README.md
├── LICENSE
└── .gitignore
```

## 🚀 Installation

### Step 1: Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/youtube-smart-notes.git
```

### Step 2: Open Chrome Extensions

Navigate to:

```text
chrome://extensions/
```

### Step 3: Enable Developer Mode

Turn on **Developer mode** in the top-right corner.

### Step 4: Load the extension

1. Click **Load unpacked**.
2. Select the `youtube-smart-notes` folder.
3. The extension will be installed.

### Step 5: Start taking notes

1. Open any YouTube video.
2. Click the YouTube Smart Notes extension icon.
3. Write something in the Quick Note section.
4. Click Save timestamped note.
5. Click any saved timestamp to jump to that moment.

## 📤 Export Notes

Click the Export button to download your notes as a Markdown file.

## 💾 Data Storage

Notes are stored locally using Chrome's `chrome.storage.local` API.

- No account required.
- No external database.
- No backend server.
- Notes are separated by YouTube video ID.

Your notes remain available in the same Chrome profile unless the extension's stored data is cleared.

## 🔒 Privacy

YouTube Smart Notes does not send your notes to an external server.

The extension only accesses YouTube video information needed for timestamped note-taking.

## 🗺️ Roadmap

Potential future improvements:

- [ ] Search through saved notes.
- [ ] Edit existing notes.
- [ ] Organize notes with tags.
- [ ] Import previously exported notes.
- [ ] Add a dedicated notes dashboard.
- [ ] Support keyboard shortcuts.
- [ ] Add cloud synchronization.

## 🤝 Contributing

Contributions are welcome!

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Submit a pull request.

## 📄 License

This project is licensed under the MIT License.

See [LICENSE](LICENSE) for details.

---

Made with ❤️ for better learning.

**YouTube Smart Notes — Watch. Learn. Remember.**
