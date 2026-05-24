export const curriculum = [
  {
    week: 1,
    title: "What is coding?",
    emoji: "🤔",
    color: "#4F46E5",
    light: "#EEF2FF",
    duration: "45 min",
    goal: "Understand that code gives instructions to computers",
    activities: [
      {
        name: "Human Robot Game",
        desc: "Give step-by-step instructions to a parent to make a sandwich — just like a computer follows code!",
        type: "offline",
      },
      {
        name: "Watch: What is Code?",
        desc: "A fun 5-minute video showing how code powers video games, apps, and robots.",
        type: "video",
      },
      {
        name: "Draw a Sequence",
        desc: "Draw 4 pictures showing how to brush teeth, in order. This is an algorithm!",
        type: "activity",
      },
    ],
    tools: ["Paper & pencil", "YouTube (kid-safe)", "Sandwich ingredients 🥪"],
    achievement: "Algorithm Artist",
  },
  {
    week: 2,
    title: "Scratch Jr — My First App",
    emoji: "🐱",
    color: "#0891B2",
    light: "#ECFEFF",
    duration: "60 min",
    goal: "Move a character on screen using drag-and-drop blocks",
    activities: [
      {
        name: "Meet Scratch Jr",
        desc: "Download the free Scratch Jr app (iPad/tablet). Make the cat walk across the screen.",
        type: "hands-on",
      },
      {
        name: "Animate a Story",
        desc: "Pick a background, add two characters, make them move toward each other.",
        type: "project",
      },
      {
        name: "Share & Show Off",
        desc: "Show your animation to someone and explain what each block does.",
        type: "social",
      },
    ],
    tools: ["Scratch Jr (free app)", "Tablet or iPad", "Imagination 🌟"],
    achievement: "Animation Creator",
  },
  {
    week: 3,
    title: "Loops — Do it again!",
    emoji: "🔄",
    color: "#059669",
    light: "#ECFDF5",
    duration: "45 min",
    goal: "Understand that loops repeat actions to save time",
    activities: [
      {
        name: "Clapping Loop Game",
        desc: "Clap 3 times. Now clap 3 times, 5 times in a row. Which was easier to say? That's a loop!",
        type: "offline",
      },
      {
        name: "Scratch Jr Loop Blocks",
        desc: "Use the 'repeat' block to make your character dance 10 times with just 1 block!",
        type: "hands-on",
      },
      {
        name: "Loop Art",
        desc: "Use stamps or stickers to make a repeating pattern — a loop you can see!",
        type: "activity",
      },
    ],
    tools: ["Scratch Jr app", "Stickers or stamps", "Paper"],
    achievement: "Loop Legend",
  },
  {
    week: 4,
    title: "Events — When things happen",
    emoji: "🎯",
    color: "#D97706",
    light: "#FFFBEB",
    duration: "45 min",
    goal: "Learn that code runs when triggered by an event",
    activities: [
      {
        name: "If-Then Simon Says",
        desc: "Play Simon Says but use 'When I say X, you do Y' — that's an event trigger!",
        type: "offline",
      },
      {
        name: "Tap to Trigger",
        desc: "In Scratch Jr, make a character jump when you tap it. Explore all the 'when' blocks.",
        type: "hands-on",
      },
      {
        name: "Interactive Story",
        desc: "Build a short story where tapping characters makes something happen.",
        type: "project",
      },
    ],
    tools: ["Scratch Jr app", "Energy & giggles 😄"],
    achievement: "Event Explorer",
  },
  {
    week: 5,
    title: "Intro to Scratch — Level Up!",
    emoji: "🚀",
    color: "#7C3AED",
    light: "#F5F3FF",
    duration: "60 min",
    goal: "Graduate from Scratch Jr to full Scratch (age 8 preview!)",
    activities: [
      {
        name: "Explore Scratch 3.0",
        desc: "Visit scratch.mit.edu — everything works in a browser, no download needed.",
        type: "hands-on",
      },
      {
        name: "Make a Mini Game",
        desc: "Use the arrow keys to move a sprite. Avoid the bouncing ball!",
        type: "project",
      },
      {
        name: "Remix Someone's Project",
        desc: "Find a project you like in the Scratch community and remix it with your own twist.",
        type: "social",
      },
    ],
    tools: ["scratch.mit.edu (free)", "Computer or browser tablet", "Mouse or trackpad"],
    achievement: "Scratch Star",
  },
  {
    week: 6,
    title: "Celebrate & Show!",
    emoji: "🎉",
    color: "#DB2777",
    light: "#FDF2F8",
    duration: "60 min",
    goal: "Reflect, celebrate, and plan what to learn next",
    activities: [
      {
        name: "Build a Portfolio",
        desc: "Pick your 2 favourite projects from the past 6 weeks and write 1 sentence about each.",
        type: "activity",
      },
      {
        name: "Mini Code Show",
        desc: "Present your work to family or friends. Explain what loops and events are in your own words!",
        type: "social",
      },
      {
        name: "What's Next?",
        desc: "Explore: Minecraft Education Edition, Code.org, or LEGO Spike. Pick your next adventure!",
        type: "explore",
      },
    ],
    tools: ["All your projects!", "Proud family 🎊", "Snacks"],
    achievement: "Young Coder Champion",
  },
];

export const typeColors = {
  offline:    { bg: "#FEF3C7", text: "#92400E", label: "Offline" },
  video:      { bg: "#DBEAFE", text: "#1E40AF", label: "Video" },
  activity:   { bg: "#D1FAE5", text: "#065F46", label: "Activity" },
  "hands-on": { bg: "#EDE9FE", text: "#5B21B6", label: "Hands-on" },
  project:    { bg: "#FCE7F3", text: "#9D174D", label: "Project" },
  social:     { bg: "#FFEDD5", text: "#9A3412", label: "Social" },
  explore:    { bg: "#F0FDF4", text: "#14532D", label: "Explore" },
};

export const tips = [
  "⏰ Keep sessions short — 45 mins max. Fun > duration!",
  "🙌 Celebrate every small win. 'It works!' is magical.",
  "🐛 Bugs are normal! 'Let's figure this out' beats frustration.",
  "🎮 Let them lead — follow their curiosity.",
  "📵 No pressure to finish. Exploring IS the lesson.",
  "🤝 Code together sometimes — kids love teaching YOU.",
];
