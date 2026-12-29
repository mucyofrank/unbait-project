window.addEventListener("load", () => {
  const pageText = document.body.innerText || "";
  const report = analyzeDarkPatterns(pageText);

  // Highlight pre-checked checkboxes on the live page
  const preChecked = document.querySelectorAll('input[type="checkbox"]:checked');
  preChecked.forEach(box => {
    if (box.parentElement) {
      box.parentElement.style.outline = "3px solid #ef4444";
      box.parentElement.style.backgroundColor = "rgba(239, 68, 68, 0.15)";
    }
  });

  if (report.findings.length > 0 || preChecked.length > 0) {
    const banner = document.createElement("div");
    banner.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:999999;background:#0f172a;color:#f8fafc;border:2px solid #ef4444;border-radius:10px;padding:14px 18px;font-family:system-ui,sans-serif;box-shadow:0 10px 25px rgba(0,0,0,0.4);max-width:320px;";
    banner.innerHTML = `
      <strong style="color:#ef4444;display:block;margin-bottom:4px;">Unbait Alert: ${report.score}/100 Risk</strong>
      <div style="font-size:13px;">Detected ${report.findings.length} text trap(s) and ${preChecked.length} pre-checked box(es) on this page.</div>
    `;
    document.body.appendChild(banner);
  }
});