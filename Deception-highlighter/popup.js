document.getElementById("scan").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, "SCAN_PAGE", (findings) => {
    const results = document.getElementById("results");
    results.innerHTML = "";
    if (!findings || findings.length === 0) {
      results.textContent = "✅ No obvious dark patterns found!";
    } else {
      findings.forEach(f => {
        const div = document.createElement("div");
        div.textContent = f;
        results.appendChild(div);
      });
    }
  });
});
