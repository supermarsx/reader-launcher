(() => {
  "use strict";
  const path = (value, suffix, label) => {
    // A drive-qualified Windows file path, not a command, UNC URL or relative path.
    if (!/^[A-Za-z]:\\/.test(value) || /[\u0000-\u001f\u007f<>:"/|?*‘’]/.test(value.slice(2))
        || value.slice(3).split("\\").some(piece => !piece || /[ .]$/.test(piece))
        || !value.toLowerCase().endsWith(suffix)) {
      throw new Error("Enter an absolute local " + suffix + " path for " + label + ".");
    }
    return value;
  };
  const ps = value => "'" + value.replaceAll("'", "''") + "'";
  const buildCommand = (launcher, pdf) => {
    const exe = path(launcher, ".exe", "the launcher");
    const documentPath = path(pdf, ".pdf", "the PDF");
    if (/ {2,}/.test(documentPath)) throw new Error("Release 0.26.1 may open the wrong file with repeated spaces. Open it directly in the viewer.");
    return "& " + ps(exe) + " " + ps(documentPath);
  };
  const buildIni = (viewer, delay) => {
    const exe = path(viewer, ".exe", "your installed viewer");
    if (/[^\x20-\x7e]/.test(exe)) throw new Error("Use a simple ASCII viewer path in this builder.");
    if (!/^\d{1,5}$/.test(delay) || Number(delay) > 60000) throw new Error("Enter a whole delay from 0 to 60000 ms.");
    return ["[general]", "execpath=" + exe, "autodiscover=0", "autodiscover_persist=0", "sleep=" + Number(delay), "sleeprand=0", "execstyle=ShellExecute", "logenabled=0", ""].join("\r\n");
  };
  if (typeof module !== "undefined" && module.exports) module.exports = {buildCommand, buildIni};
  if (typeof document === "undefined") return;
  const byId = id => document.getElementById(id);
  const connect = (name, build) => {
    const form = byId(name + "-form");
    const status = byId(name + "-status");
    const output = byId(name + "-output");
    const copy = byId(name + "-copy");
    let result = "";
    const render = () => {
      try { result = build(); status.textContent = ""; }
      catch (error) { result = ""; status.textContent = error.message; }
      output.value = result;
      copy.disabled = !result;
    };
    form.addEventListener("input", render);
    form.addEventListener("submit", event => event.preventDefault());
    copy.addEventListener("click", async () => {
      if (!result) return;
      try { await navigator.clipboard.writeText(result); status.textContent = "Copied."; }
      catch { output.select(); status.textContent = "Select and copy the preview manually."; }
    });
    render();
  };
  connect("command", () => buildCommand(byId("launcher-path").value, byId("pdf-path").value));
  connect("ini", () => buildIni(byId("viewer-path").value, byId("delay").value));
})();
