export async function exportTryOnToPng(
  svgElement: SVGSVGElement | null,
  filename: string,
  title: string,
  subtitle: string
): Promise<boolean> {
  if (!svgElement) return false;

  try {
    const serializer = new XMLSerializer();
    const cloned = svgElement.cloneNode(true) as SVGSVGElement;
    cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    const viewBox = svgElement.getAttribute('viewBox')?.split(' ').map(Number) || [0, 0, 290, 560];
    const svgW = viewBox[2] || 290;
    const svgH = viewBox[3] || 560;

    const svgString = serializer.serializeToString(cloned);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('SVG load error'));
      img.src = url;
    });

    const canvas = document.createElement('canvas');
    const outW = 900;
    const outH = 1280;
    canvas.width = outW;
    canvas.height = outH;

    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    // Soft pastel studio backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, outW, outH);
    bgGrad.addColorStop(0, '#FFFDFD');
    bgGrad.addColorStop(0.5, '#FCEBF2');
    bgGrad.addColorStop(1, '#F2EEFA');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, outW, outH);

    // Draw scaled phone + case composite
    const targetH = 920;
    const targetW = (svgW / svgH) * targetH;
    const drawX = (outW - targetW) / 2;
    const drawY = 120;
    ctx.drawImage(img, drawX, drawY, targetW, targetH);

    // Brand & Look Caption
    ctx.fillStyle = '#241722';
    ctx.font = '600 34px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Charmorra', outW / 2, 76);

    ctx.fillStyle = '#241722';
    ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(title, outW / 2, 1110);

    ctx.fillStyle = '#6B5668';
    ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subtitle, outW / 2, 1152);

    URL.revokeObjectURL(url);

    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}
