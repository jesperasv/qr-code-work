import QRCode from "qrcode-svg";
const LOGO_SCALE = 0.198;
const PREVIEW_SIZE = 350;
const PADDING_MODULES = 4;

const GITHUB_URL = "https://github.com";
const GITHUB_LOGO_PATH = "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z";

function createElement(document, name, attributes) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
  return element;
}

function qrMarkup(settings) {
  return new QRCode({
    content: settings.message,
    padding: settings.padding ? PADDING_MODULES : 0,
    width: PREVIEW_SIZE,
    height: PREVIEW_SIZE,
    color: settings.color,
    background: settings.backgroundColor,
    ecl: settings.errorCorrectionLevel,
    join: true,
    pretty: false,
  }).svg();
}

export function createQrSvg(document, settings) {
  const renderedQr = new DOMParser().parseFromString(qrMarkup(settings), "image/svg+xml");
  const svg = renderedQr.documentElement;
  svg.setAttribute("viewBox", `0 0 ${PREVIEW_SIZE} ${PREVIEW_SIZE}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Generated QR code");
  if (settings.removeLogo) return svg;

  const logoColor = settings.inverseLogoColor ? settings.backgroundColor : settings.color;
  const logoBackgroundColor = settings.inverseLogoColor ? settings.color : settings.backgroundColor;
  const logoSize = PREVIEW_SIZE * LOGO_SCALE;
  const logoStart = (PREVIEW_SIZE - logoSize) / 2;
  if (settings.logoSource) {
    svg.append(createElement(document, "circle", {
      fill: logoBackgroundColor,
      cx: PREVIEW_SIZE / 2,
      cy: PREVIEW_SIZE / 2,
      r: logoSize / 2 + 8.4,
    }));
  }
  svg.append(createElement(document, "circle", {
    fill: logoBackgroundColor,
    stroke: logoColor,
    "stroke-width": 3.6,
    cx: PREVIEW_SIZE / 2,
    cy: PREVIEW_SIZE / 2,
    r: logoSize / 2 + 4.8,
  }));
  if (settings.logoSource) {
    svg.append(createElement(document, "image", {
      x: logoStart,
      y: logoStart,
      width: logoSize,
      height: logoSize,
      preserveAspectRatio: "xMidYMid meet",
      href: settings.logoSource,
    }));
  } else {
    const logo = createElement(document, "svg", {
      x: logoStart,
      y: logoStart,
      width: logoSize,
      height: logoSize,
      viewBox: "0 0 24 24",
      fill: logoColor,
    });
    logo.append(createElement(document, "path", { d: GITHUB_LOGO_PATH }));
    svg.append(logo);
  }
  return svg;
}

export function getFileName(message) {
  try {
    const url = new URL(message);
    const accountName = url.pathname.split("/").filter(Boolean)[0];
    if (accountName && url.origin === GITHUB_URL && /^[A-Za-z0-9-]+$/.test(accountName)) {
      return `QR-for-${accountName}`;
    }
  } catch {
    // A QR value may be arbitrary text rather than a URL.
  }
  return "QR-code";
}
