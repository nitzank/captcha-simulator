import type { Certificate } from './certificate';
import { INKS, lace } from './lace';

const W = 1080;
const H = 1350;
const SCALE = 1.5;
const LEFT = 92;
const PAPER = '#DCE8E0';
const CARD = '#EEF4EE';
const INK = '#2A2560';
const SOFT = '#4B4780';
const RED = '#B52F22';

/** Draws the certificate as a picture made for posting. `font` is the machine typeface. */
async function draw(certificate: Certificate, date: string, font: string): Promise<Blob> {
  await Promise.all([400, 500, 600].map((weight) => document.fonts.load(`${weight} 40px ${font}`)));

  const canvas = document.createElement('canvas');
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const c = canvas.getContext('2d');
  if (!c) throw new Error('No canvas');
  c.scale(SCALE, SCALE);
  c.fontVariantCaps = 'normal';
  c.textRendering = 'optimizeSpeed'; // keeps the << in the strip from joining up

  c.fillStyle = PAPER;
  c.fillRect(0, 0, W, H);
  c.beginPath();
  c.roundRect(40, 40, W - 80, H - 80, 24);
  c.fillStyle = CARD;
  c.fill();
  c.lineWidth = 3;
  c.strokeStyle = INK;
  c.stroke();

  // The woven portrait
  c.save();
  c.translate(W / 2, 400);
  c.scale(1.3, 1.3);
  for (const { ring, ink, stroke, opacity } of certificate.layers) {
    const x = ink === 'a' ? -250 : 250;
    const gradient = c.createLinearGradient(x, -250, -x, 250);
    gradient.addColorStop(0.15, INKS[ink].from);
    gradient.addColorStop(0.85, INKS[ink].to);
    c.strokeStyle = gradient;
    c.lineWidth = stroke;
    c.globalAlpha = opacity;
    c.stroke(new Path2D(lace(ring)));
  }
  c.restore();

  // The stamp
  c.save();
  c.translate(790, 640);
  c.rotate((-11 * Math.PI) / 180);
  c.beginPath();
  c.roundRect(-155, -64, 310, 128, 9);
  c.fillStyle = 'rgba(238, 244, 238, 0.86)';
  c.fill();
  c.lineWidth = 6;
  c.strokeStyle = RED;
  c.stroke();
  c.fillStyle = RED;
  c.textAlign = 'center';
  c.font = `600 52px ${font}`;
  c.fillText('Admitted', 0, 4);
  c.font = `500 24px ${font}`;
  c.fillText(date, 0, 42);
  c.restore();

  // The words
  c.fillStyle = SOFT;
  c.font = `400 24px ${font}`;
  c.fillText('Bureau of Human Affairs', LEFT, 790);
  c.textAlign = 'right';
  c.fillText('CAPTCHA Frontier', W - LEFT, 790);
  c.textAlign = 'left';

  c.fillStyle = INK;
  const long = certificate.headline.length > 2;
  const size = long ? 60 : 84;
  c.font = `600 ${size}px ${font}`;
  certificate.headline.forEach((line, i) => c.fillText(line, LEFT, (long ? 860 : 884) + i * size * 1.02));

  c.font = `400 27px ${font}`;
  certificate.findings.forEach((line, i) => c.fillText(line, LEFT, 1044 + i * 41, W - LEFT * 2));

  c.fillRect(LEFT, 1194, W - LEFT * 2, 3);
  c.font = `500 100px ${font}`;
  const fit = ((W - LEFT * 2) / c.measureText('<').width / certificate.strip[0].length) * 100;
  c.font = `500 ${fit}px ${font}`;
  // One character at a time, so every column lines up as it would in a passport.
  const step = (W - LEFT * 2) / certificate.strip[0].length;
  certificate.strip.forEach((line, row) =>
    [...line].forEach((char, i) => c.fillText(char, LEFT + i * step, 1232 + row * 38)),
  );

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No image'))), 'image/png'),
  );
}

/** Phones get the share sheet, which can save to photos. Everything else downloads. */
export async function saveCertificate(certificate: Certificate, date: string, font: string): Promise<boolean> {
  const file = new File([await draw(certificate, date, font)], 'human-certificate.png', { type: 'image/png' });

  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return true;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return false;
      // Sharing was refused, so fall through to a plain download.
    }
  }

  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return true;
}
