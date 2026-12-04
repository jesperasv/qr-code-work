import "./styles.css";
import { downloadQr } from "./download.js";
import { PRESETS } from "./presets.js";
import { createQrSvg, getFileName } from "./qr-code.js";

const form = document.querySelector("#settings-form");
const controls = {
  preset: document.querySelector("#preset"),
  message: document.querySelector("#message"),
  color: document.querySelector("#foreground-color"),
  backgroundColor: document.querySelector("#background-color"),
  inverseLogoColor: document.querySelector("#inverse-logo-color"),
  removeLogo: document.querySelector("#remove-logo"),
  padding: document.querySelector("#padding"),
  exportSize: document.querySelector("#export-size"),
  exportType: form.elements.namedItem("export-type"),
};
const preview = document.querySelector("#preview");
const status = document.querySelector("#status");
const saveButton = document.querySelector("#save-button");
const inverseLogoLabel = document.querySelector("#inverse-logo-label");
let exportInProgress = false;

function readSettings() {
  const preset = PRESETS[controls.preset.value];
  return {
    message: controls.message.value,
    color: controls.color.value,
    backgroundColor: controls.backgroundColor.value,
    padding: controls.padding.checked,
    inverseLogoColor: controls.inverseLogoColor.checked,
    removeLogo: controls.removeLogo.checked,
    errorCorrectionLevel: preset.errorCorrectionLevel,
    logoSource: preset.logoSource,
  };
}

function setStatus(message) {
  status.textContent = message;
}

function renderPreview() {
  const settings = readSettings();
  controls.inverseLogoColor.disabled = settings.removeLogo;
  if (!settings.message) {
    preview.replaceChildren();
    saveButton.disabled = true;
    setStatus("Enter data to generate a QR code.");
    return;
  }

  try {
    preview.replaceChildren(createQrSvg(document, settings));
    saveButton.disabled = exportInProgress;
    setStatus("");
  } catch (error) {
    preview.replaceChildren();
    saveButton.disabled = true;
    setStatus(error.message || "Could not generate the QR code.");
  }
}

function applyPreset() {
  const preset = PRESETS[controls.preset.value];
  controls.color.value = preset.color;
  controls.backgroundColor.value = preset.backgroundColor;
  controls.padding.checked = preset.padding;
  controls.inverseLogoColor.checked = preset.inverseLogoColor;
  inverseLogoLabel.textContent = preset.logoSource
    ? "Inverse circle colors"
    : "Inverse logo colors";
  renderPreview();
}

for (const [id, preset] of Object.entries(PRESETS)) {
  const option = document.createElement("option");
  option.value = id;
  option.textContent = preset.label;
  controls.preset.add(option);
}

for (const input of [
  controls.message,
  controls.color,
  controls.backgroundColor,
  controls.removeLogo,
  controls.inverseLogoColor,
  controls.padding,
]) {
  input.addEventListener("input", renderPreview);
}
controls.preset.addEventListener("change", applyPreset);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (exportInProgress) return;

  const svg = preview.firstElementChild;
  if (!svg) return;

  exportInProgress = true;
  saveButton.disabled = true;
  setStatus("Preparing your download…");
  try {
    await downloadQr(
      svg,
      controls.exportSize.valueAsNumber,
      controls.exportType.value,
      getFileName(controls.message.value),
    );
    if (preview.firstElementChild === svg) setStatus("Download started.");
  } catch (error) {
    if (preview.firstElementChild === svg) {
      setStatus(error.message || "Could not save the QR code.");
    }
  } finally {
    exportInProgress = false;
    saveButton.disabled = !preview.firstElementChild;
  }
});

applyPreset();
