const tools = [
  { name: "ChatGPT", desc: "OpenAI", url: "https://chat.openai.com", tone: "#10a37f", mark: "G" },
  { name: "Claude", desc: "Anthropic", url: "https://claude.ai", tone: "#d97706", mark: "C" },
  { name: "Gemini", desc: "Google", url: "https://gemini.google.com", tone: "#4285F4", mark: "Ge" },
  { name: "Cursor", desc: "AI Code Editor", url: "https://cursor.com", tone: "#1f2937", mark: "Cu" },
  { name: "Perplexity", desc: "AI Search", url: "https://perplexity.ai", tone: "#20808d", mark: "P" },
  { name: "Midjourney", desc: "AI Image", url: "https://midjourney.com", tone: "#000000", mark: "M" },
  { name: "Runway", desc: "AI Video", url: "https://runwayml.com", tone: "#3b0764", mark: "R" },
  { name: "Notion AI", desc: "AI Notes", url: "https://www.notion.so", tone: "#1a1a1a", mark: "N" },
  { name: "Copilot", desc: "GitHub Copilot", url: "https://github.com/features/copilot", tone: "#24292f", mark: "Co" },
  { name: "NotebookLM", desc: "Google NotebookLM", url: "https://notebooklm.google.com", tone: "#1a73e8", mark: "NL" },
];

const toolsGrid = document.getElementById("tools-grid");

if (toolsGrid) {
  tools.forEach((tool) => {
    const card = document.createElement("a");
    card.className = "tool-card";
    card.href = tool.url;
    card.target = "_blank";
    card.rel = "noreferrer noopener";
    card.innerHTML = `
      <div class="tool-icon" style="background:${tool.tone}">
        <span>${tool.mark}</span>
      </div>
      <div class="tool-copy">
        <span class="tool-kicker">Portal</span>
        <span class="tool-name">${tool.name}</span>
        <span class="tool-desc">${tool.desc}</span>
      </div>
    `;
    toolsGrid.appendChild(card);
  });
}

document.querySelectorAll(".tags button").forEach((button) => {
  button.addEventListener("click", () => {
    button.animate(
      [
        { transform: "translateY(0px)" },
        { transform: "translateY(-2px)" },
        { transform: "translateY(0px)" },
      ],
      { duration: 220, easing: "ease-out" },
    );
  });
});
