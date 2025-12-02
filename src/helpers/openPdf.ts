export const openPdf = (unit: string, pdfPath: string) => {
  const pdfUrl = `public/data/${unit}/${pdfPath}`;
  const windowFeatures = `
    width=900,
    height=700,
    top=100,
    left=100,
    resizable=yes,
    scrollbars=yes,
    status=no,
    toolbar=no,
    menubar=no,
    location=no
  `;

  window.open(pdfUrl, '_blank', windowFeatures);
}