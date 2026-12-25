const CERTIFICATE_ID = "INIO-2026-000016";

function recordUrl() {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("id", CERTIFICATE_ID);
  return url.toString();
}

function showRecord() {
  const entered = document.getElementById("certificateId").value.trim().toUpperCase();
  const record = document.getElementById("record");
  const message = document.getElementById("searchMessage");
  if (entered === CERTIFICATE_ID) {
    record.hidden = false;
    message.textContent = "";
    const url = new URL(window.location.href);
    url.searchParams.set("id", CERTIFICATE_ID);
    history.replaceState({}, "", url);
  } else {
    record.hidden = true;
    message.textContent = "No personal record found for this certificate ID.";
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const initialId = params.get("id") || CERTIFICATE_ID;
  document.getElementById("certificateId").value = initialId;
  showRecord();
  const qrTarget = recordUrl();
  document.getElementById("qrUrl").textContent = qrTarget;
  const qrContainer = document.getElementById("qrcode");
  if (window.QRCode) {
    new QRCode(qrContainer, { text: qrTarget, width: 116, height: 116, correctLevel: QRCode.CorrectLevel.M });
  } else {
    qrContainer.textContent = "QR library needs internet access";
  }
  document.getElementById("verifyButton").addEventListener("click", showRecord);
  document.getElementById("certificateId").addEventListener("keydown", e => {
    if (e.key === "Enter") showRecord();
  });
  document.getElementById("downloadQr").addEventListener("click", () => {
    const canvas = qrContainer.querySelector("canvas");
    const img = qrContainer.querySelector("img");
    const dataUrl = canvas ? canvas.toDataURL("image/png") : (img ? img.src : null);
    if (!dataUrl) { alert("QR code is not ready. Check your internet connection and reload."); return; }
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "INIO-2026-000016-QR.png";
    a.click();
  });
});
