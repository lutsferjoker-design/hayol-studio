const ALLOWED_ELEMENTS = new Set([
  'svg', 'g', 'defs', 'linearGradient', 'radialGradient', 'stop', 'clipPath',
  'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'path',
  'text', 'tspan', 'title', 'desc', 'animate', 'animateTransform',
  'style', 'filter', 'feGaussianBlur', 'feTurbulence', 'feColorMatrix',
  'feDisplacementMap', 'feComposite', 'feMerge', 'feMergeNode', 'feOffset',
  'mask', 'pattern', 'marker', 'use', 'symbol',
]);
const ANIMATED_ATTRIBUTES = new Set([
  'transform', 'opacity', 'fill', 'stroke', 'stroke-width',
  'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry',
]);
const SAFE_ANIMATION_COLORS = /^(?:#[\da-f]{3,8}|[a-z]{1,24}|none|currentColor)$/i;

const ALLOWED_ATTRIBUTES = new Set([
  'id', 'class', 'xmlns', 'viewBox', 'preserveAspectRatio',
  'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height',
  'd', 'points', 'fill', 'fill-rule', 'fill-opacity', 'stroke', 'stroke-width',
  'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset',
  'opacity', 'transform', 'font-family', 'font-size', 'font-weight',
  'text-anchor', 'dominant-baseline', 'letter-spacing',
  'gradientUnits', 'gradientTransform', 'offset', 'stop-color', 'stop-opacity',
  'clip-path', 'mask', 'filter', 'style', 'href',
  'stdDeviation', 'baseFrequency', 'numOctaves', 'seed', 'result', 'in', 'in2',
  'scale', 'values', 'type', 'operator', 'k1', 'k2', 'k3', 'k4', 'dx', 'dy',
  'filterUnits', 'primitiveUnits', 'transform-origin', 'transform-box',
]);
const ALLOWED_ANIMATION_ATTRIBUTES = new Set([
  'attributeName', 'attributeType', 'from', 'to', 'by', 'values',
  'dur', 'begin', 'repeatCount', 'keyTimes', 'calcMode', 'type', 'additive', 'accumulate', 'fill',
]);

const NUMERIC_ATTRIBUTES = new Set([
  'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry',
  'width', 'height', 'stroke-width', 'fill-opacity', 'opacity',
  'stroke-dashoffset', 'font-size', 'letter-spacing', 'stop-opacity',
]);

function sanitizeCssContent(css: string): string {
  if (!css || typeof css !== 'string') return '';
  // Block any external network fetches or script injections
  if (/url\s*\(\s*['"]?(?:https?:|\/\/|data:|javascript:)/i.test(css)) {
    return '';
  }
  if (/@import/i.test(css) || /expression\s*\(/i.test(css) || /behavior\s*:/i.test(css) || /javascript:/i.test(css)) {
    return '';
  }
  return css;
}

function isSafeAttribute(name: string, value: string, tag = ''): boolean {
  if (!ALLOWED_ATTRIBUTES.has(name) || /[\u0000-\u001f]/.test(value)) return false;
  if (name === 'href') {
    return (tag === 'use' || tag === 'linearGradient' || tag === 'radialGradient') &&
      /^#[A-Za-z_][\w.-]{0,100}$/.test(value);
  }
  if (name === 'id' || name === 'class') return /^[A-Za-z_][\w\s.-]{0,120}$/.test(value);
  if (name === 'style') {
    return !/url\s*\(\s*['"]?(?:https?:|\/\/|data:|javascript:)/i.test(value) &&
      !/(?:expression|behavior|javascript:)/i.test(value) &&
      value.length <= 3000;
  }
  if (name === 'filter' || name === 'mask' || name === 'clip-path') {
    return /^url\(#[\w.-]{1,100}\)$/.test(value);
  }
  if (name === 'result' || name === 'in' || name === 'in2') {
    return /^[A-Za-z0-9_.-]{1,50}$/.test(value);
  }
  if (name === 'stdDeviation' || name === 'baseFrequency' || name === 'numOctaves' || name === 'seed' || name === 'scale' || name === 'dx' || name === 'dy') {
    return /^[\d\s.,eE+-]+$/.test(value);
  }
  if (name === 'operator') {
    return /^(?:over|in|out|atop|xor|arithmetic|erode|dilate)$/.test(value);
  }
  if (name === 'values') {
    return /^[\d\s.,eE+-]+$/.test(value);
  }
  if (name === 'transform-origin' || name === 'transform-box') {
    return /^[A-Za-z0-9\s.,%px-]+$/.test(value);
  }
  if (NUMERIC_ATTRIBUTES.has(name) || name === 'offset') return /^-?(?:\d+\.?\d*|\.\d+)%?$/.test(value);
  if (name === 'd' || name === 'points') return /^[\d\s.,eE+-A-Za-z]*$/.test(value) && value.length <= 50000;
  if (name === 'transform' || name === 'gradientTransform') {
    return /^(?:(?:matrix|translate|scale|rotate|skewX|skewY)\([\d\s.,eE+-]*\)\s*)+$/.test(value);
  }
  if (name === 'type') {
    return /^(?:matrix|saturate|hueRotate|luminanceToAlpha|fractalNoise|turbulence)$/.test(value);
  }
  if (name === 'fill' || name === 'stroke' || name === 'stop-color') {
    return /^(?:#[\da-f]{3,8}|[a-z]{1,24}|none|currentColor|url\(#[\w.-]{1,100}\)|rgba?\(\s*[\d.\s%,]+\s*\)|hsla?\(\s*[\d.\s%,]+\s*\))$/i.test(value);
  }
  if (name === 'font-family') return /^[A-Za-z0-9 ,'-]{1,80}$/.test(value);
  if (name === 'font-weight') return /^(?:normal|bold|[1-9]00)$/.test(value);
  if (name === 'text-anchor') return /^(?:start|middle|end)$/.test(value);
  if (name === 'dominant-baseline') return /^(?:auto|middle|central|hanging|text-before-edge|text-after-edge)$/.test(value);
  if (name === 'fill-rule') return /^(?:nonzero|evenodd)$/.test(value);
  if (name === 'stroke-linecap') return /^(?:butt|round|square)$/.test(value);
  if (name === 'stroke-linejoin') return /^(?:miter|round|bevel)$/.test(value);
  if (name === 'stroke-dasharray') return /^(?:none|[\d\s.,-]+)$/.test(value);
  if (name === 'gradientUnits' || name === 'filterUnits' || name === 'primitiveUnits') return /^(?:objectBoundingBox|userSpaceOnUse)$/.test(value);
  if (name === 'preserveAspectRatio') return /^(?:none|xMinYMin|xMidYMin|xMaxYMin|xMinYMid|xMidYMid|xMaxYMid|xMinYMax|xMidYMax|xMaxYMax)(?:\s+(?:meet|slice))?$/.test(value);
  return name === 'xmlns' && value === 'http://www.w3.org/2000/svg';
}

function isSafeAnimationAttribute(name: string, value: string, isTransform: boolean): boolean {
  if (name === 'id' || name === 'class') return /^[A-Za-z_][\w.-]{0,100}$/.test(value);
  if (name === 'attributeName') return ANIMATED_ATTRIBUTES.has(value);
  if (name === 'attributeType') return value === 'XML';
  if (name === 'type') return isTransform && /^(?:translate|rotate|scale|skewX|skewY)$/.test(value);
  if (name === 'calcMode') return /^(?:discrete|linear|paced|spline)$/.test(value);
  if (name === 'additive') return /^(?:replace|sum)$/.test(value);
  if (name === 'accumulate') return /^(?:none|sum)$/.test(value);
  if (name === 'fill') return /^(?:freeze|remove)$/.test(value);
  if (name === 'repeatCount') return value === 'indefinite' || /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value) && Number(value) <= 1000;
  if (name === 'dur' || name === 'begin') {
    const match = value.match(/^(\d+(?:\.\d+)?|\.\d+)(ms|s)$/);
    if (!match) return false;
    const amount = Number(match[1]);
    const max = match[2] === 's' ? 120 : 120_000;
    if (amount > max) return false;
    return name === 'begin' ? amount >= 0 : amount > 0;
  }
  if (name === 'keyTimes') {
    const times = value.split(';');
    return times.length <= 20 && times.every((time) => /^(?:0(?:\.\d+)?|1(?:\.0+)?|\.\d+)$/.test(time) && Number(time) <= 1);
  }
  if (name === 'from' || name === 'to' || name === 'by' || name === 'values') {
    if (!value || value.length > 400 || !/^[\da-zA-Z#.,;\s+\-()]*$/.test(value)) return false;
    const parts = name === 'values' ? value.split(';') : [value];
    if (!parts.length || parts.length > 20) return false;
    if (isTransform) {
      return parts.every((part) =>
        /^(?:-?(?:\d+\.?\d*|\.\d+)\s*,?\s*){1,3}$/.test(part.trim())
      );
    }
    return parts.every((part) =>
      SAFE_ANIMATION_COLORS.test(part.trim()) ||
      /^-?(?:\d+\.?\d*|\.\d+)$/.test(part.trim()) ||
      /^(?:(?:matrix|translate|scale|rotate|skewX|skewY)\([-?\d\s.,eE+]+\)\s*)+$/.test(part.trim())
    );
  }
  return ALLOWED_ANIMATION_ATTRIBUTES.has(name) && !/[\u0000-\u001f]/.test(value);
}

export function sanitizeGeneratedSvg(input: string, targetWidth = 1280, targetHeight = 720): string {
  if (!Number.isInteger(targetWidth) || !Number.isInteger(targetHeight) || targetWidth < 1 || targetHeight < 1) {
    throw new Error('Sahna o‘lchami noto‘g‘ri.');
  }
  if (input.length > 200_000) throw new Error('AI SVG juda katta. Qisqaroq tavsif bilan qayta urinib ko‘ring.');

  if (typeof DOMParser === 'undefined') return input;
  const document = new DOMParser().parseFromString(input, 'image/svg+xml');
  if (document.querySelector('parsererror') || document.documentElement.localName.toLowerCase() !== 'svg') {
    throw new Error('AI to‘g‘ri SVG rasm qaytarmadi. Qayta urinib ko‘ring.');
  }

  let elementCount = 0;
  let drawingElementCount = 0;
  const cleanElement = (element: Element, depth: number): void => {
    elementCount++;
    if (elementCount > 2500 || depth > 40) throw new Error('AI SVG belgilangan murakkablik chegarasidan oshdi.');
    const tag = element.localName;
    if (!ALLOWED_ELEMENTS.has(tag)) {
      element.remove();
      return;
    }
    if (tag === 'style') {
      element.textContent = sanitizeCssContent(element.textContent || '');
      return;
    }
    if (['rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'path', 'text', 'use'].includes(tag)) {
      drawingElementCount++;
    }
    for (const attribute of Array.from(element.attributes)) {
      const safe = tag === 'animate' || tag === 'animateTransform'
        ? isSafeAnimationAttribute(attribute.name, attribute.value, tag === 'animateTransform')
        : isSafeAttribute(attribute.name, attribute.value, tag);
      if (!safe) element.removeAttribute(attribute.name);
    }
    for (const child of Array.from(element.children)) cleanElement(child, depth + 1);
    for (const child of Array.from(element.childNodes)) {
      if (child.nodeType !== Node.ELEMENT_NODE && child.nodeType !== Node.TEXT_NODE) child.remove();
    }
  };

  const root = document.documentElement;
  const rawViewBox = (root.getAttribute('viewBox') || '0 0 1280 720').trim().split(/[\s,]+/).map(Number);
  const [minX, minY, sourceWidth, sourceHeight] = rawViewBox;
  if (rawViewBox.length !== 4 || !rawViewBox.every(Number.isFinite) || sourceWidth <= 0 || sourceHeight <= 0) {
    throw new Error('AI SVG dagi viewBox noto‘g‘ri.');
  }
  cleanElement(root, 0);
  if (drawingElementCount === 0) throw new Error('AI SVG ichida chizilgan shakllar topilmadi.');
  root.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const scale = Math.min(targetWidth / sourceWidth, targetHeight / sourceHeight);
  const translateX = (targetWidth - sourceWidth * scale) / 2 - minX * scale;
  const translateY = (targetHeight - sourceHeight * scale) / 2 - minY * scale;
  const needsTransform = Math.abs(scale - 1) > 0.001 || Math.abs(translateX) > 0.5 || Math.abs(translateY) > 0.5;
  if (needsTransform) {
    const content = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    content.setAttribute('transform', `matrix(${scale} 0 0 ${scale} ${translateX} ${translateY})`);
    const nodesToMove: Node[] = [];
    for (const child of Array.from(root.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const tag = (child as Element).localName.toLowerCase();
        if (tag === 'defs' || tag === 'style') continue;
      }
      nodesToMove.push(child);
    }
    for (const child of nodesToMove) content.append(child);
    root.append(content);
  }
  root.setAttribute('viewBox', `0 0 ${targetWidth} ${targetHeight}`);
  root.setAttribute('width', String(targetWidth));
  root.setAttribute('height', String(targetHeight));
  return new XMLSerializer().serializeToString(root);
}

export function sanitizeGeneratedSvgForViewBox(input: string): string {
  if (typeof DOMParser === 'undefined') return input;
  const document = new DOMParser().parseFromString(input, 'image/svg+xml');
  if (document.querySelector('parsererror') || document.documentElement.localName.toLowerCase() !== 'svg') {
    throw new Error('AI to‘g‘ri SVG rasm qaytarmadi.');
  }
  const viewBox = (document.documentElement.getAttribute('viewBox') || '0 0 1280 720').trim().split(/[\s,]+/).map(Number);
  if (viewBox.length !== 4 || !viewBox.every(Number.isFinite) || viewBox[2] <= 0 || viewBox[3] <= 0) {
    throw new Error('AI SVG dagi viewBox noto‘g‘ri.');
  }
  return sanitizeGeneratedSvg(input, Math.round(viewBox[2]), Math.round(viewBox[3]));
}
