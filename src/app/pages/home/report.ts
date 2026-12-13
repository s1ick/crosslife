import { jsPDF } from 'jspdf';
import type { City } from '../../models/city.model';

// Rasterize the labels with the browser's Cyrillic font, not PDF's Latin-only Helvetica.
export function downloadReport(first: City[], second: City[], chartImage: string): void {
  const page = document.createElement('canvas');
  page.width = 1240;
  page.height = 1754;
  const ctx = page.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, page.width, page.height);
  ctx.fillStyle = '#132842';
  ctx.font = 'bold 46px sans-serif';
  ctx.fillText('Население городов', 76, 110);
  const number = new Intl.NumberFormat('ru-RU');
  let y = 188;
  for (const [index, cities] of [first, second].entries()) {
    ctx.fillStyle = index === 0 ? '#17679e' : '#9d3a26';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(index === 0 ? 'Выбранные города' : 'Город для сравнения', 76, y);
    ctx.font = '26px sans-serif';
    ctx.fillStyle = '#132842';
    for (const city of cities) {
      y += 38;
      ctx.fillText(city.name, 76, y, 770);
      ctx.textAlign = 'right';
      ctx.fillText(number.format(city.population), 1164, y);
      ctx.textAlign = 'left';
    }
    y += 60;
  }

  const pdf = new jsPDF({ unit: 'px', format: [page.width, page.height], hotfixes: ['px_scaling'] });
  pdf.addImage(page, 'PNG', 0, 0, page.width, page.height, undefined, 'FAST');
  const { width, height } = pdf.getImageProperties(chartImage);
  const scale = Math.min(1088 / width, (page.height - y - 64) / height);
  pdf.addImage(chartImage, 'PNG', (page.width - width * scale) / 2, y, width * scale, height * scale);
  pdf.save('report.pdf');
}
