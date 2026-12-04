function canvasBlob(canvas, mimeType) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== mimeType) {
        reject(new Error(`This browser could not create a ${mimeType} file.`));
        return;
      }
      resolve(blob);
    }, mimeType, 1);
  });
}

function download(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function svgForExport(svg, size) {
  const exportSvg = svg.cloneNode(true);
  exportSvg.setAttribute("width", size);
  exportSvg.setAttribute("height", size);
  return new XMLSerializer().serializeToString(exportSvg);
}

async function rasterize(svgMarkup, size, mimeType) {
  const svgUrl = URL.createObjectURL(
    new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" }),
  );
  try {
    const image = await new Promise((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Could not render the QR code image."));
      element.src = svgUrl;
    });
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    canvas.getContext("2d").drawImage(image, 0, 0, size, size);
    return canvasBlob(canvas, mimeType);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

export async function downloadQr(svg, size, format, fileName) {
  const svgMarkup = svgForExport(svg, size);
  if (format === "SVG") {
    download(
      new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" }),
      `${fileName}.svg`,
    );
    return;
  }

  const mimeTypes = {
    PNG: "image/png",
    JPG: "image/jpeg",
    WEBP: "image/webp",
  };
  const blob = await rasterize(svgMarkup, size, mimeTypes[format]);
  download(blob, `${fileName}.${format.toLowerCase()}`);
}
