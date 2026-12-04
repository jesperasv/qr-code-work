import edropLogo from "./assets/presets/edrop_logo_upscaled.png?inline";
import nowasteLogo from "./assets/presets/nowaste_logo.png?inline";

export const PRESETS = {
  original: {
    label: "Original",
    color: "#000000",
    backgroundColor: "#ffffff",
    padding: false,
    inverseLogoColor: false,
    errorCorrectionLevel: "Q",
    logoSource: null,
  },
  edrop: {
    label: "e-drop",
    color: "#1E6372",
    backgroundColor: "#FFFFFF",
    padding: true,
    inverseLogoColor: true,
    errorCorrectionLevel: "H",
    logoSource: edropLogo,
  },
  nowaste: {
    label: "Nowaste",
    color: "#91B11B",
    backgroundColor: "#FFFFFF",
    padding: true,
    inverseLogoColor: true,
    errorCorrectionLevel: "H",
    logoSource: nowasteLogo,
  },
};
