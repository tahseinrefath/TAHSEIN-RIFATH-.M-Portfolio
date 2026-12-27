export function createBoltSegments(x1, y1, x2, y2, displace, depth = 0) {
  if (displace < 3.5 || depth > 6) {
    return [{ x1, y1, x2, y2, depth }];
  }
  const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
  const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace * 0.7;
  let segs = [
    ...createBoltSegments(x1, y1, midX, midY, displace * 0.55, depth + 1),
    ...createBoltSegments(midX, midY, x2, y2, displace * 0.55, depth + 1)
  ];
  if (depth < 3 && Math.random() < 0.42) {
    const angle = (Math.random() - 0.5) * 1.35;
    const len = Math.hypot(x2 - x1, y2 - y1) * 0.58;
    const bx = midX + Math.sin(angle) * len;
    const by = midY + Math.cos(angle) * len;
    segs = segs.concat(createBoltSegments(midX, midY, bx, by, displace * 0.45, depth + 2));
  }
  return segs;
}

export function drawBolt(ctx, segments, alpha, mainWidth = 1.9) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.globalAlpha = alpha * 0.34;
  ctx.strokeStyle = "#8fa8d6";
  ctx.shadowColor = "#8fa8d6";
  ctx.shadowBlur = 10;
  ctx.lineWidth = mainWidth * 3.0;
  ctx.beginPath();
  for (const s of segments) {
    if (s.depth <= 4) {
      ctx.moveTo(s.x1, s.y1);
      ctx.lineTo(s.x2, s.y2);
    }
  }
  ctx.stroke();

  ctx.globalAlpha = alpha * 0.85;
  ctx.strokeStyle = "#d4a5a5";
  ctx.shadowColor = "#d4a5a5";
  ctx.shadowBlur = 5;
  ctx.lineWidth = mainWidth * 1.25;
  ctx.beginPath();
  for (const s of segments) {
    ctx.moveTo(s.x1, s.y1);
    ctx.lineTo(s.x2, s.y2);
  }
  ctx.stroke();

  ctx.globalAlpha = alpha * 0.95;
  ctx.strokeStyle = "#f3f1f5";
  ctx.shadowColor = "#f3f1f5";
  ctx.shadowBlur = 3;
  ctx.lineWidth = mainWidth * 0.52;
  ctx.beginPath();
  for (const s of segments) {
    if (s.depth <= 3) {
      ctx.moveTo(s.x1, s.y1);
      ctx.lineTo(s.x2, s.y2);
    }
  }
  ctx.stroke();
  ctx.restore();
}
