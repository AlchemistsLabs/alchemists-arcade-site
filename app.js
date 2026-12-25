"use strict";
const commands = [
  {
    "name": "menu",
    "description": "Open your personal Arcade menu",
    "category": "Arcade",
    "admin": false
  },
  {
    "name": "ping",
    "description": "Check bot connection",
    "category": "Arcade",
    "admin": false
  },
  {
    "name": "version",
    "description": "Show the current Arcade version",
    "category": "Arcade",
    "admin": false
  },
  {
    "name": "donate",
    "description": "View optional support link",
    "category": "Arcade",
    "admin": false
  },
  {
    "name": "join",
    "description": "Join your voice channel",
    "category": "Music",
    "admin": false
  },
  {
    "name": "play",
    "description": "Search or queue a track",
    "category": "Music",
    "admin": false
  },
  {
    "name": "queue",
    "description": "Show the music queue",
    "category": "Music",
    "admin": false
  },
  {
    "name": "skip",
    "description": "Play the next queued track",
    "category": "Music",
    "admin": false
  },
  {
    "name": "pause",
    "description": "Pause music",
    "category": "Music",
    "admin": false
  },
  {
    "name": "resume",
    "description": "Resume music",
    "category": "Music",
    "admin": false
  },
  {
    "name": "stop",
    "description": "Stop playback",
    "category": "Music",
    "admin": false
  },
  {
    "name": "leave",
    "description": "Disconnect the radio",
    "category": "Music",
    "admin": false
  },
  {
    "name": "volume",
    "description": "Set shared volume from 0 to 100",
    "category": "Music",
    "admin": false
  },
  {
    "name": "mute",
    "description": "Mute radio",
    "category": "Music",
    "admin": false
  },
  {
    "name": "unmute",
    "description": "Unmute radio",
    "category": "Music",
    "admin": false
  },
  {
    "name": "now",
    "description": "Show what is playing",
    "category": "Music",
    "admin": false
  },
  {
    "name": "setintro",
    "description": "Upload your own permitted MP3 WAV or OGG intro",
    "category": "Intros",
    "admin": false
  },
  {
    "name": "introtest",
    "description": "Test your personal intro",
    "category": "Intros",
    "admin": false
  },
  {
    "name": "myintro",
    "description": "View your stored intro",
    "category": "Intros",
    "admin": false
  },
  {
    "name": "removeintro",
    "description": "Archive your active custom intro",
    "category": "Intros",
    "admin": false
  },
  {
    "name": "freegames",
    "description": "List free game offers",
    "category": "Games",
    "admin": false
  },
  {
    "name": "price",
    "description": "Search for PC game prices",
    "category": "Games",
    "admin": false
  },
  {
    "name": "gameadd",
    "description": "Add a game to this server list",
    "category": "Games",
    "admin": false
  },
  {
    "name": "gamelist",
    "description": "View this server game list",
    "category": "Games",
    "admin": false
  },
  {
    "name": "watchadd",
    "description": "Add a movie to this server watchlist",
    "category": "Games",
    "admin": false
  },
  {
    "name": "watchlist",
    "description": "View this server watchlist",
    "category": "Games",
    "admin": false
  },
  {
    "name": "rank",
    "description": "View your player rank",
    "category": "Progress",
    "admin": false
  },
  {
    "name": "leaderboard",
    "description": "View server XP leaderboard",
    "category": "Progress",
    "admin": false
  },
  {
    "name": "achievements",
    "description": "View your achievements",
    "category": "Progress",
    "admin": false
  },
  {
    "name": "ask",
    "description": "Ask Gemini; your request is sent to Google",
    "category": "AI",
    "admin": false
  },
  {
    "name": "aion",
    "description": "Enable explicit AI commands",
    "category": "AI",
    "admin": true
  },
  {
    "name": "aioff",
    "description": "Disable AI for this server",
    "category": "AI",
    "admin": true
  },
  {
    "name": "setup",
    "description": "Configure Arcade: basic or full",
    "category": "Admin",
    "admin": true
  },
  {
    "name": "checkpermissions",
    "description": "Check Arcade channel permissions without changing anything",
    "category": "Admin",
    "admin": true
  },
  {
    "name": "repair",
    "description": "Repair eligible bot permissions in one selected channel",
    "category": "Admin",
    "admin": true
  },
  {
    "name": "setchannel",
    "description": "Choose where the Arcade menu runs",
    "category": "Admin",
    "admin": true
  },
  {
    "name": "settings",
    "description": "Show Arcade admin controls for this server",
    "category": "Admin",
    "admin": true
  },
  {
    "name": "status",
    "description": "Show this server's Arcade status",
    "category": "Admin",
    "admin": false
  },
  {
    "name": "communitystatus",
    "description": "Check this server Arcade settings",
    "category": "Admin",
    "admin": false
  },
  {
    "name": "refreshmenu",
    "description": "Refresh the official Arcade menu without changing settings",
    "category": "Admin",
    "admin": true
  },
  {
    "name": "introson",
    "description": "Enable automatic entry intros",
    "category": "Admin",
    "admin": true
  },
  {
    "name": "introsoff",
    "description": "Disable automatic entry intros",
    "category": "Admin",
    "admin": true
  },
  {
    "name": "privacy",
    "description": "See what Arcade stores and how to manage it",
    "category": "Privacy",
    "admin": false
  },
  {
    "name": "mydata",
    "description": "Privately export your stored records for this server",
    "category": "Privacy",
    "admin": false
  },
  {
    "name": "deletedata",
    "description": "Delete your covered local records in this server",
    "category": "Privacy",
    "admin": false
  },
  {
    "name": "xpprivacy",
    "description": "Enable or disable future XP collection for yourself",
    "category": "Privacy",
    "admin": false
  },
  {
    "name": "purgeintro",
    "description": "Permanently delete your own uploaded intro and archives",
    "category": "Privacy",
    "admin": false
  }
];
const $ = selector => document.querySelector(selector);
const categories = ["All", ...new Set(commands.map(c => c.category))];
let selected = "All";
let expanded = false;
let toastTimer;
const search = $("#command-search");
const filters = $("#filters");
const list = $("#command-list");
const count = $("#results-count");
const more = $("#show-more");
function toast(message) {
  const box = $("#toast");
  box.textContent = message;
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {box.hidden = true;}, 2700);
}
async function copyCommand(value) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
    else {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      const old = document.activeElement;
      area.select();
      let success = false;
      try { success = document.execCommand("copy"); } finally { area.remove(); old?.focus(); }
      if (!success) throw new Error("Clipboard unavailable");
    }
    toast("Copied " + value + " — choose it in Discord.");
  } catch {
    toast("Clipboard unavailable. Type " + value + " in Discord.");
  }
}
function setCategory(name) {
  selected = name;
  expanded = false;
  for (const button of filters.querySelectorAll("button")) {
    const active = button.dataset.category === selected;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  }
  render();
}
for (const category of categories) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "filter";
  btn.dataset.category = category;
  btn.textContent = category;
  btn.addEventListener("click", () => setCategory(category));
  filters.append(btn);
}
function render() {
  const q = search.value.trim().toLowerCase().replace(/^\//, "");
  const matched = commands.filter(c =>
    (selected === "All" || c.category === selected) &&
    (!q || (c.name + " " + c.description + " " + c.category).toLowerCase().includes(q))
  );
  const limit = expanded || q || selected !== "All" ? matched.length : 10;
  list.replaceChildren();
  count.textContent = matched.length + (matched.length === 1 ? " command" : " commands");
  for (const command of matched.slice(0, limit)) {
    const row = document.createElement("div");
    row.className = "command-row";
    const copy = document.createElement("div");
    copy.className = "command-copy";
    const code = document.createElement("code");
    code.textContent = "/" + command.name;
    copy.append(code);
    if (command.admin) {
      const badge = document.createElement("span");
      badge.className = "admin-tag";
      badge.textContent = "ADMIN";
      copy.append(badge);
    }
    const p = document.createElement("p");
    p.textContent = command.description;
    copy.append(p);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button";
    button.dataset.copy = "/" + command.name;
    button.textContent = "COPY";
    button.setAttribute("aria-label", "Copy /" + command.name);
    row.append(copy, button);
    list.append(row);
  }
  if (!matched.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No matching commands. Try another search or category.";
    list.append(empty);
  }
  more.hidden = Boolean(q) || selected !== "All" || matched.length <= 10;
  more.textContent = expanded ? "Show fewer commands ↑" : "Show all " + matched.length + " commands ↓";
  more.setAttribute("aria-expanded", String(expanded));
}
search.addEventListener("input", () => {expanded = false; render();});
more.addEventListener("click", () => {
  expanded = !expanded; render();
  if (!expanded) $("#commands").scrollIntoView({block:"start"});
});
document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
  search.value = "";
  setCategory(button.dataset.filter);
  $("#commands").scrollIntoView({block:"start"});
}));
const modes = {
  music: {label:"FM / AUTO DJ", title:"Music Lounge", description:"Join, queue a track and tune the volume.", command:"/join", symbol:"♫"},
  games: {label:"GAMES / RADAR", title:"Free Game Radar", description:"Find available game giveaways and deals.", command:"/freegames", symbol:"◇ ◇ ◇"},
  xp: {label:"PLAYER / PROGRESS", title:"Achievement Vault", description:"Check your server rank and milestones.", command:"/achievements", symbol:"★ ★ ★"},
  ai: {label:"AI / OPTIONAL", title:"AION Assistant", description:"Ask a question when Gemini is enabled.", command:"/ask", symbol:"✦ ✦ ✦"}
};
function renderMode(name) {
  const mode = modes[name];
  if (!mode) return;
  document.querySelectorAll(".mode").forEach(button => {
    const active = button.dataset.mode === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const panel = $("#screen-panel");
  const label = document.createElement("p"); label.className = "screen-label"; label.textContent = mode.label;
  const title = document.createElement("h2"); title.textContent = mode.title;
  const visual = document.createElement("div");
  visual.className = name === "music" ? "equalizer" : "pixel-symbol";
  visual.setAttribute("aria-hidden", "true");
  if (name === "music") for (let i=0;i<12;i++) visual.append(document.createElement("i"));
  else visual.textContent = mode.symbol;
  const desc = document.createElement("p"); desc.textContent = mode.description;
  const btn = document.createElement("button"); btn.className = "screen-command"; btn.type = "button"; btn.dataset.copy = mode.command;
  btn.textContent = mode.command + " ";
  const copy = document.createElement("span"); copy.textContent = "COPY"; btn.append(copy);
  panel.replaceChildren(label,title,visual,desc,btn);
}
document.querySelectorAll(".mode").forEach(button => button.addEventListener("click", () => renderMode(button.dataset.mode)));
document.addEventListener("click", event => {
  const button = event.target.closest("[data-copy]");
  if (button) copyCommand(button.dataset.copy);
});
const nav = $("#nav");
const navToggle = $(".nav-toggle");
function closeNav() {nav.classList.remove("open");navToggle.setAttribute("aria-expanded","false");navToggle.setAttribute("aria-label","Open navigation");}
navToggle.addEventListener("click", () => {
  if (nav.classList.contains("open")) closeNav();
  else {nav.classList.add("open");navToggle.setAttribute("aria-expanded","true");navToggle.setAttribute("aria-label","Close navigation");}
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click",closeNav));
document.addEventListener("keydown",event => { if (event.key === "Escape" && nav.classList.contains("open")) {closeNav();navToggle.focus();}});
setCategory("All");
