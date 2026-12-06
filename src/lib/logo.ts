export async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(new Error('This image could not be read. Please try another file.'));
    image.src = src;
  });
}

export async function prepareLogo(file: File) {
  if (file.size > 2 * 1024 * 1024) throw new Error('Choose a PNG or SVG smaller than 2 MB.');
  let source: string;
  if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
    const text = await file.text();
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    const allowed = new Set([
      'svg',
      'g',
      'path',
      'rect',
      'circle',
      'ellipse',
      'polygon',
      'polyline',
      'line',
      'text',
      'tspan',
      'defs',
      'linearGradient',
      'radialGradient',
      'stop',
      'clipPath',
      'title',
      'desc',
    ]);
    const attrs = new Set([
      'xmlns',
      'viewBox',
      'width',
      'height',
      'x',
      'y',
      'x1',
      'x2',
      'y1',
      'y2',
      'cx',
      'cy',
      'r',
      'rx',
      'ry',
      'd',
      'points',
      'fill',
      'fill-rule',
      'fill-opacity',
      'stroke',
      'stroke-width',
      'stroke-linecap',
      'stroke-linejoin',
      'stroke-opacity',
      'stroke-dasharray',
      'opacity',
      'transform',
      'id',
      'offset',
      'stop-color',
      'stop-opacity',
      'gradientUnits',
      'gradientTransform',
      'clip-path',
      'text-anchor',
      'font-size',
      'font-family',
      'font-weight',
      'dx',
      'dy',
    ]);
    if (doc.querySelector('parsererror') || doc.documentElement.localName !== 'svg')
      throw new Error('This SVG is not valid.');
    for (const element of Array.from(doc.querySelectorAll('*'))) {
      if (!allowed.has(element.localName))
        throw new Error(
          'Use a simple SVG with paths and shapes, without scripts, embedded images or styles.'
        );
      for (const attr of Array.from(element.attributes)) {
        if (!attrs.has(attr.name))
          throw new Error(
            'Please export a simplified SVG with presentation attributes, or upload a PNG.'
          );
        if (/url\s*\(/i.test(attr.value) && !/^url\(#[\w-]+\)$/.test(attr.value))
          throw new Error('SVG files cannot contain external resources.');
      }
    }
    source = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(doc)], { type: 'image/svg+xml' })
    );
  } else if (file.type === 'image/png') {
    source = URL.createObjectURL(file);
  } else throw new Error('Please upload a PNG or a simple SVG file.');
  try {
    const image = await loadImage(source);
    if (
      !image.naturalWidth ||
      !image.naturalHeight ||
      image.naturalWidth > 10000 ||
      image.naturalHeight > 10000
    )
      throw new Error('Choose an image no larger than 10,000 pixels on either side.');
    const ratio = Math.min(1, 480 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image preview is unavailable in this browser.');
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/png');
    if (dataUrl.length > 900000) throw new Error('Please use a simpler or smaller logo image.');
    return dataUrl;
  } finally {
    URL.revokeObjectURL(source);
  }
}

export async function renderMockup(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute('width', '1200');
  copy.setAttribute('height', '1200');
  // The guide marks are UI only and should not be printed.
  copy.querySelectorAll('[stroke-dasharray="5 5"]').forEach((el) => el.remove());
  const source = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(copy)], { type: 'image/svg+xml;charset=utf-8' })
  );
  try {
    const img = await loadImage(source);
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Cannot render the mockup.');
    ctx.fillStyle = '#f0f3ee';
    ctx.fillRect(0, 0, 1200, 1200);
    ctx.drawImage(img, 0, 0, 1200, 1200);
    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(source);
  }
}
