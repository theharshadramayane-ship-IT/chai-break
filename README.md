# ☕ Chai Break

> **Fair chai rotation tracker** — kiski turn, kab banaya, sab yaad rakhega.

![Status](https://img.shields.io/badge/status-planning-yellow)
![License](https://img.shields.io/badge/license-MIT-blue)
![Commits](https://img.shields.io/badge/commits-0%2F25-brightgreen)

A tiny app for offices, colleges, and hostels to fairly rotate who makes chai/coffee — no more daily arguments.

---

## 🌟 Vision

Chai Break is a **zero-backend, zero-login** web app that tracks whose turn it is to make chai in a group. It rotates fairly, logs history, and ends the daily "aaj kaun banayega?" debate.

_Commit 1/25 · Documentation-First Development_



## 😤 The Problem

Every office, college, or hostel group has this daily conversation:

> "Aaj chai kaun banayega?"
> "Main kal banaya tha!"
> "Nahi, maine parso banaya tha!"

There is **no record**, **no fair rotation**, and **no proof**. Small problem, but it causes daily friction and unnecessary arguments among friends and colleagues.

### Pain Points

- 🧠 Nobody remembers whose turn it is
- 🗣️ Arguments over "I made it last time"
- 📋 No history to verify claims
- ⏰ Wasted time every single day


## 👥 Target Users

| User | Context |
|---|---|
| 🏢 Office teams | Small teams with shared chai/coffee breaks |
| 🎓 College groups | Hostel mates, project groups |
| 🏠 Hostel rooms | Roommates sharing kitchen duties |
| 👨‍👩‍👧 Families | Households with rotating tea duties |

**Group size:** 2–10 members (sweet spot: 3–6)


## 💡 The Solution

**Chai Break** is a tiny web app that:

1. 🧑‍🤝‍🧑 Lets you add group members
2. 🔄 Auto-rotates whose turn it is
3. ✅ One-tap "Done" to mark today's chai made
4. 📜 Keeps a fair history of who made it when
5. 💾 Saves everything in your browser (no login, no server)

**Philosophy:** Zero friction. Open, tap, done.


## ✨ Features (v1.0)

| # | Feature | Description |
|---|---|---|
| 1 | 👥 Member management | Add/remove group members |
| 2 | 🔄 Auto rotation | Fair turn order, no repeats |
| 3 | ✅ One-tap Done | Mark today's chai complete |
| 4 | 📜 History log | Last 30 entries visible |
| 5 | 🎯 Today's turn banner | Big, obvious display |
| 6 | 💾 Local persistence | localStorage — no backend |
| 7 | 📱 Responsive UI | Works on mobile & desktop |


## 📖 User Stories

- **As a group member**, I want to see whose turn it is today so I know if it's me.
- **As a group member**, I want to mark when chai is made so the rotation moves forward.
- **As a group admin**, I want to add new members so we can include everyone.
- **As a group member**, I want to view history so I can verify fairness.
- **As a new user**, I want to use the app without signup so it's instant.


## 🛠️ Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Markup | HTML5 | Universal, zero build |
| Styling | Vanilla CSS | Small, no dependencies |
| Logic | Vanilla JavaScript | No framework needed |
| Storage | `localStorage` | Instant, free, private |
| Hosting | GitHub Pages | Free forever |

**No build step. No npm. No backend. Just 3 files.**


## 🏗️ Architecture

```mermaid
flowchart TD
    A[Browser loads index.html] --> B[app.js initializes]
    B --> C{localStorage has data?}
    C -- No --> D[Show empty state]
    C -- Yes --> E[Load members + history + currentIndex]
    E --> F[Render today's turn]
    D --> G[User adds members]
    G --> E
    F --> H[User clicks Done]
    H --> I[Log to history]
    I --> J[Increment currentIndex]
    J --> K[Save to localStorage]
    K --> F


    
## 🗃️ Data Model

Stored in `localStorage` under key `chaiBreakData`:

```javascript
{
  members: ["Amit", "Priya", "Rahul"],
  currentIndex: 0,
  history: [
    { name: "Rahul", date: "2026-12-03T18:30:00Z" },
    { name: "Priya", date: "2026-12-04T17:45:00Z" }
  ]
}

## 🔄 User Flow

```mermaid
flowchart LR
    A[Open App] --> B{Members exist?}
    B -- No --> C[Add Members]
    C --> B
    B -- Yes --> D[Show Today's Turn]
    D --> E[User Clicks Done]
    E --> F[Log to History]
    F --> G[Rotate to Next]
    G --> D

    
## 🔁 Rotation Logic

The rotation is dead simple and perfectly fair:

```javascript
const nextIndex = (currentIndex + 1) % members.length;


📁 Folder Structure
chai-break/
├── README.md ← full spec (you are here)
├── index.html ← markup
├── style.css ← styles
└── app.js ← logic


## 🤝 Contributing

Contributions welcome! Follow these steps:

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit: `git commit -m "feat: add your feature"`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

### Commit Convention

| Prefix | Use |
|---|---|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation |
| `style:` | Formatting |
| `refactor:` | Code restructure |



## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

Free to use, modify, and share. Attribution appreciated but not required.



## ❓ FAQ

**Q: Data kahan save hota hai?**
A: Aapke browser ke `localStorage` mein. Koi server nahi. Koi account nahi.

**Q: Kya data doosre devices pe sync hoga?**
A: Nahi. Ye intentionally local hai — privacy-first.

**Q: Browser data clear kar diya toh?**
A: Data chala jayega. Backup nahi hota.

**Q: Kitne members add kar sakte hain?**
A: Technically unlimited, practically 2–10 best.

**Q: Kya ye mobile pe chalega?**
A: Haan, fully responsive.


## 🗺️ Roadmap

### v1.0 ✅ (current)
- Member management
- Fair rotation
- History log
- localStorage persistence

### v1.1 🚧
- Dark mode
- Export history as CSV

### v2.0 💡
- Multiple groups
- Optional cloud sync
- PWA install support

### Won't do ❌
- User accounts (against philosophy)
- Ads
- Backend database



## 📅 Changelog

### [0.1.0] — 2026-12-04
- Initial README
- Project vision, problem, solution
- Features, user stories, tech stack
- Architecture, data model, user flow
- Rotation logic documented
- `index.html`, `style.css`, `app.js` complete
- Member management working
- Fair rotation working
- History log working
- localStorage persistence working


## 🚀 Getting Started

### Option 1: Use Live (recommended)
Open the live app: `https://theharshadramayane-ship-IT.github.io/chai-break/`

### Option 2: Run Locally

```bash
git clone https://github.com/theharshadramayane-ship-IT/chai-break.git
cd chai-break
# Just open index.html in your browser — no build step!



## 📘 How to Use

1. **Add members** — form mein naam likho, Add dabao
2. **See today's turn** — bada banner batayega kiski turn hai
3. **Mark done** — jब chai ban jaye, `Done ✅` dabao
4. **Check history** — kon kab banaya, list mein dekho
5. **Remove member** — `×` button se
6. **Reset all** — sab data clear karne ke liye



## 🩺 Troubleshooting

| Issue | Fix |
|---|---|
| Data save nahi ho raha | Browser settings → check localStorage enabled |
| Turn change nahi ho raha | `Done ✅` button dabao — manually rotate nahi hota |
| History empty | Abhi tak `Done` nahi dabaya |
| Members delete nahi ho rahe | `×` button dabao + confirm karo |
| Page blank | `F12` → Console → errors check karo |



## 🙏 Credits

- **Author:** Harshad Ramayane ([@theharshadramayane-ship-IT](https://github.com/theharshadramayane-ship-IT))
- **Inspiration:** Daily office chai arguments (universal truth ☕)
- **Built with:** Pure HTML, CSS, JavaScript
- **Hosted on:** GitHub Pages
- **Icons:** Emoji (universal, free)


## 📑 Table of Contents

- [Problem](#-the-problem)
- [Target Users](#-target-users)
- [Solution](#-the-solution)
- [Features](#-features-v10)
- [User Stories](#-user-stories)
- [Tech Stack](#️-tech-stack)
- [Architecture](#️-architecture)
- [Data Model](#️-data-model)
- [User Flow](#-user-flow)
- [Rotation Logic](#-rotation-logic)
- [Folder Structure](#-folder-structure)
- [Getting Started](#-getting-started)
- [How to Use](#-how-to-use)
- [Contributing](#-contributing)
- [FAQ](#-faq)
- [Roadmap](#️-roadmap)
- [Changelog](#-changelog)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)
- [Credits](#-credits)

![Status](https://img.shields.io/badge/status-live-brightgreen)
![Commits](https://img.shields.io/badge/commits-25-brightgreen)