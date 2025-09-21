function detectDarkPatterns() {
  const findings = [];

  // Hidden cancel button
  document.querySelectorAll("a,button").forEach(el => {
    if (/cancel|unsubscribe/i.test(el.innerText)) {
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") {
        findings.push("❌ Hidden or hard-to-find cancel option");
      }
    }
  });

  // Auto-checked boxes
  document.querySelectorAll("input[type=checkbox]").forEach(cb => {
    if (cb.checked && cb.defaultChecked) {
      findings.push("❌ Pre-checked opt-in detected");
    }
  });

  // Misleading text
  const text = document.body.innerText;
  if (/free trial/i.test(text) && /auto-?renew/i.test(text)) {
    findings.push("❌ Free trial with auto-renewal");
  }
  if (/are you sure|don’t leave|you will lose/i.test(text)) {
    findings.push("❌ Confirm-shaming language detected");
  }

  return findings;
}

chrome.runtime.onMessage.addListener((msg, _, sendResponse) => {
  if (msg === "SCAN_PAGE") {
    sendResponse(detectDarkPatterns());
  }
});
