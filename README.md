# 👶💻 Little Coder Curriculum

A 6-week interactive coding curriculum app for 7-year-olds, built with **Next.js 14**.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) version 18 or higher
- A terminal (VS Code's built-in terminal works great)

### Installation & Running

1. **Open this folder in VS Code**

2. **Open the terminal** (`Ctrl + `` ` `` ` on Windows/Linux, `Cmd + `` ` `` ` on Mac)

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser** and go to [http://localhost:3000](http://localhost:3000)

That's it! 🎉

---

## Project Structure

```
little-coder-curriculum/
├── src/
│   └── app/
│       ├── page.js              # Main page
│       ├── layout.js            # Root layout
│       ├── globals.css          # Global styles
│       ├── data.js              # Curriculum content
│       └── components/
│           ├── WeekCard.js      # Week detail card
│           ├── WeekSelector.js  # Week tab buttons
│           ├── ParentTip.js     # Rotating parent tips
│           └── ProgressBar.js   # Completion progress bar
├── public/                      # Static assets
├── package.json
├── next.config.js
└── README.md
```

## Customising the Curriculum

All lesson content lives in `src/app/data.js`. You can:
- Edit week titles, goals, and activity descriptions
- Add or remove activities
- Change the week colours (any CSS hex colour)
- Add more parent tips to the `tips` array

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Check for code issues |

---

Made with ❤️ for curious young minds. All tools referenced in the curriculum are free!
