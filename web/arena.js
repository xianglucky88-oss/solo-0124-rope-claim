export function arena(canvas, rope, line, label) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  ctx.fillStyle = '#262820'; ctx.fillRect(0, 0, width, height);
  const left = width * 0.125;
  const right = width - left;
  const center = height * 0.54;
  ctx.fillStyle = '#37352b'; ctx.fillRect(left, 72, right - left, height - 124);
  ctx.setLineDash([7, 7]); ctx.strokeStyle = '#c6b486'; ctx.lineWidth = 1;
  for (const x of [left, width / 2, right]) {
    ctx.beginPath(); ctx.moveTo(x, 72); ctx.lineTo(x, height - 52); ctx.stroke();
  }
  ctx.setLineDash([]); ctx.fillStyle = '#a58f6c'; ctx.fillRect(left - 34, center - 4, right - left + 68, 8);
  const marker = width / 2 + Math.min(1.07, Math.max(-1.07, rope.position / line)) * (width / 2 - left);
  ctx.fillStyle = '#ffd179'; ctx.fillRect(marker - 5, center - 28, 10, 56);
  ctx.fillStyle = '#f0e8d4'; ctx.font = '22px system-ui'; ctx.textAlign = 'center';
  ctx.fillText(label, width / 2, 44);
  ctx.font = '17px system-ui'; ctx.fillText('左线', left, height - 22); ctx.fillText('右线', right, height - 22);
}
