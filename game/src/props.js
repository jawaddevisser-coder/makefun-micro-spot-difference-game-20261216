// Prop painters: every object that can appear in a diorama, drawn as a small
// ink-outlined paper cut-out. A prop is { kind, x, y, s, c, c2, flip, v }:
// (x, y) is its ground anchor inside a panel, s its scale, c/c2 its colours,
// flip mirrors it and v picks a variant. Painters draw in a unit box about
// 44 wide and 44 tall, sitting on y = 0 and rising into negative y.

import { INK } from './config.js';

function ink(ctx, width = 2.2) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
}

function shape(ctx, fill, path) {
  ctx.beginPath();
  path(ctx);
  ctx.fillStyle = fill;
  ctx.fill();
  ink(ctx);
  ctx.stroke();
}

function rect(ctx, x, y, w, h, fill) {
  shape(ctx, fill, (c) => c.rect(x, y, w, h));
}

function disc(ctx, x, y, r, fill) {
  shape(ctx, fill, (c) => c.arc(x, y, r, 0, Math.PI * 2));
}

function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  shape(ctx, fill, (c) => {
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.lineTo(x3, y3);
    c.closePath();
  });
}

function line(ctx, x1, y1, x2, y2, colour = INK, width = 2.2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function windows(ctx, xs, y, lit) {
  for (const x of xs) rect(ctx, x, y, 6, 8, lit);
}

const PAINTERS = {
  house(ctx, p) {
    rect(ctx, -16, -26, 32, 26, p.c);
    tri(ctx, -20, -26, 20, -26, 0, -42, p.c2);
    rect(ctx, -4, -14, 8, 14, '#6b4632');
    windows(ctx, [-13, 7], -21, '#ffe9a8');
    if (p.v % 2 === 0) rect(ctx, 9, -40, 6, 10, '#9a8f85');
  },

  chalet(ctx, p) {
    rect(ctx, -17, -22, 34, 22, p.c);
    tri(ctx, -23, -22, 23, -22, 0, -40, p.c2);
    tri(ctx, -13, -31, 13, -31, 0, -40, '#ffffff');
    rect(ctx, -17, -13, 34, 4, '#7a5230');
    windows(ctx, [-13, -3, 7], -20, '#ffd97a');
    rect(ctx, -3, -9, 7, 9, '#54371f');
  },

  shop(ctx, p) {
    rect(ctx, -18, -38, 36, 38, p.c);
    rect(ctx, -18, -38, 36, 6, p.c2);
    windows(ctx, [-14, -4, 6], -30, '#cfe8ef');
    for (let i = 0; i < 6; i += 1) {
      shape(ctx, i % 2 ? '#f6ead2' : p.c2, (c) => {
        c.moveTo(-18 + i * 6, -18);
        c.lineTo(-12 + i * 6, -18);
        c.lineTo(-10 + i * 6, -11);
        c.lineTo(-20 + i * 6, -11);
        c.closePath();
      });
    }
    rect(ctx, -13, -10, 10, 10, '#ffe9a8');
    rect(ctx, 4, -10, 9, 10, '#6b4632');
  },

  stall(ctx, p) {
    rect(ctx, -17, -13, 34, 13, '#8a5a34');
    line(ctx, -16, -13, -16, -30);
    line(ctx, 16, -13, 16, -30);
    for (let i = 0; i < 6; i += 1) {
      shape(ctx, i % 2 ? '#f6ead2' : p.c, (c) => {
        c.moveTo(-21 + i * 7, -30);
        c.lineTo(-14 + i * 7, -30);
        c.lineTo(0, -42);
        c.closePath();
      });
    }
    for (let i = 0; i < 5; i += 1) disc(ctx, -12 + i * 6, -16, 3, i % 2 ? p.c2 : '#e8b64c');
  },

  lighthouse(ctx, p) {
    shape(ctx, '#f4efe4', (c) => {
      c.moveTo(-9, 0);
      c.lineTo(-6, -52);
      c.lineTo(6, -52);
      c.lineTo(9, 0);
      c.closePath();
    });
    shape(ctx, p.c, (c) => {
      c.moveTo(-8, -14);
      c.lineTo(8, -14);
      c.lineTo(7.2, -26);
      c.lineTo(-7.2, -26);
      c.closePath();
    });
    shape(ctx, p.c, (c) => {
      c.moveTo(-6.6, -38);
      c.lineTo(6.6, -38);
      c.lineTo(6, -48);
      c.lineTo(-6, -48);
      c.closePath();
    });
    rect(ctx, -7, -60, 14, 9, '#ffe9a8');
    tri(ctx, -9, -60, 9, -60, 0, -70, p.c2);
    rect(ctx, -3, -10, 6, 10, '#3c4a57');
  },

  tent(ctx, p) {
    tri(ctx, -20, 0, 20, 0, 0, -28, p.c);
    tri(ctx, -7, 0, 7, 0, 0, -17, '#4a3220');
    line(ctx, 0, -28, 0, -36);
    tri(ctx, 0, -36, 11, -32.5, 0, -29, p.c2);
    line(ctx, -20, 0, -26, 2);
    line(ctx, 20, 0, 26, 2);
  },

  temple(ctx, p) {
    rect(ctx, -22, -12, 44, 12, p.c);
    rect(ctx, -17, -24, 34, 12, p.c);
    rect(ctx, -12, -36, 24, 12, p.c);
    rect(ctx, -6, -47, 12, 11, p.c2);
    rect(ctx, -4, -11, 8, 11, '#2e2418');
    for (const x of [-18, -9, 9, 18]) line(ctx, x, -12, x, 0, 'rgba(43,33,24,0.35)', 1.6);
    disc(ctx, 0, -52, 4, '#e8b64c');
  },

  module(ctx, p) {
    rect(ctx, -20, -26, 40, 18, p.c);
    rect(ctx, -20, -26, 40, 5, p.c2);
    disc(ctx, -10, -14, 4.5, '#bfe6f2');
    disc(ctx, 2, -14, 4.5, '#bfe6f2');
    rect(ctx, 11, -19, 7, 11, '#8fa3b0');
    rect(ctx, -34, -22, 12, 10, '#33548f');
    rect(ctx, 22, -22, 12, 10, '#33548f');
    line(ctx, -22, -17, -20, -17);
    line(ctx, 20, -17, 22, -17);
    line(ctx, 0, -26, 0, -36);
    disc(ctx, 0, -38, 3, '#e4572e');
  },

  pine(ctx, p) {
    rect(ctx, -2.5, -10, 5, 10, '#6b4632');
    tri(ctx, -15, -8, 15, -8, 0, -30, p.c);
    tri(ctx, -12, -20, 12, -20, 0, -40, p.c);
    tri(ctx, -8, -31, 8, -31, 0, -48, p.c);
    if (p.v % 2 === 0) tri(ctx, -4, -41, 4, -41, 0, -48, '#ffffff');
  },

  roundTree(ctx, p) {
    rect(ctx, -3, -16, 6, 16, '#6b4632');
    disc(ctx, 0, -30, 15, p.c);
    disc(ctx, -11, -21, 10, p.c);
    disc(ctx, 11, -21, 10, p.c2);
    for (let i = 0; i < 4; i += 1) disc(ctx, -9 + i * 6, -26 - (i % 2) * 7, 2.2, '#c93b2e');
  },

  palm(ctx, p) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(3, -18, 9, -30);
    ctx.strokeStyle = '#8a5a34';
    ctx.lineWidth = 5;
    ctx.stroke();
    for (let i = 0; i < 6; i += 1) {
      const a = Math.PI * (0.08 + i * 0.17);
      ctx.beginPath();
      ctx.moveTo(9, -30);
      ctx.quadraticCurveTo(9 + Math.cos(a) * 14, -30 - Math.sin(a) * 12, 9 + Math.cos(a) * 22, -24 - Math.sin(a) * 8);
      ctx.strokeStyle = p.c;
      ctx.lineWidth = 3.4;
      ctx.stroke();
    }
    disc(ctx, 6, -27, 3, '#6b4632');
    disc(ctx, 12, -27, 3, '#6b4632');
  },

  cactus(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.moveTo(-4, 0);
      c.lineTo(-4, -30);
      c.quadraticCurveTo(-4, -36, 0, -36);
      c.quadraticCurveTo(4, -36, 4, -30);
      c.lineTo(4, 0);
      c.closePath();
    });
    shape(ctx, p.c, (c) => {
      c.moveTo(-4, -18);
      c.lineTo(-12, -18);
      c.lineTo(-12, -27);
      c.quadraticCurveTo(-12, -30, -9.5, -30);
      c.quadraticCurveTo(-7, -30, -7, -27);
      c.lineTo(-7, -22);
      c.lineTo(-4, -22);
      c.closePath();
    });
    disc(ctx, 0, -38, 3.4, p.c2);
  },

  coral(ctx, p) {
    for (const [x, h, lean] of [[-10, 22, -6], [0, 32, 0], [10, 24, 7], [-4, 18, -3], [6, 16, 4]]) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.quadraticCurveTo(x + lean * 0.4, -h * 0.6, x + lean, -h);
      ctx.strokeStyle = p.c;
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.stroke();
      disc(ctx, x + lean, -h, 3.6, p.c2);
    }
  },

  seaweed(ctx, p) {
    for (const x of [-9, 0, 9]) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x - 7, -12, x + 7, -22, x - 2, -36);
      ctx.strokeStyle = p.c;
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  },

  boat(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.moveTo(-20, -8);
      c.lineTo(20, -8);
      c.lineTo(14, 2);
      c.lineTo(-13, 2);
      c.closePath();
    });
    line(ctx, 0, -8, 0, -38, INK, 2.6);
    tri(ctx, 2, -37, 2, -12, 17, -12, p.c2);
    tri(ctx, -2, -34, -2, -12, -14, -12, '#f6ead2');
    tri(ctx, 0, -38, 10, -35, 0, -32, '#c93b2e');
  },

  camel(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.ellipse(0, -20, 17, 8, 0, 0, Math.PI * 2);
    });
    disc(ctx, -5, -28, 6, p.c);
    disc(ctx, 6, -28, 6, p.c);
    rect(ctx, -8, -33, 15, 7, p.c2);
    ctx.beginPath();
    ctx.moveTo(15, -24);
    ctx.quadraticCurveTo(22, -30, 21, -38);
    ctx.strokeStyle = p.c;
    ctx.lineWidth = 6;
    ctx.stroke();
    disc(ctx, 23, -39, 4.4, p.c);
    for (const x of [-12, -6, 8, 14]) line(ctx, x, -14, x + (x < 0 ? -2 : 2), 0, p.c, 4);
    line(ctx, -17, -22, -21, -12, p.c, 3.4);
  },

  deer(ctx, p) {
    shape(ctx, p.c, (c) => c.ellipse(0, -19, 16, 8, 0, 0, Math.PI * 2));
    ctx.beginPath();
    ctx.moveTo(13, -23);
    ctx.quadraticCurveTo(19, -30, 19, -37);
    ctx.strokeStyle = p.c;
    ctx.lineWidth = 6;
    ctx.stroke();
    disc(ctx, 21, -38, 4.6, p.c);
    line(ctx, 19, -42, 14, -50, '#7a5230', 2.4);
    line(ctx, 16.5, -46, 12, -47, '#7a5230', 2);
    line(ctx, 20, -42, 23, -51, '#7a5230', 2.4);
    for (const x of [-11, -5, 8, 13]) line(ctx, x, -13, x, 0, p.c, 3.6);
    disc(ctx, -4, -21, 2.4, '#f6ead2');
    disc(ctx, 5, -17, 2.4, '#f6ead2');
  },

  cat(ctx, p) {
    shape(ctx, p.c, (c) => c.ellipse(0, -8, 11, 8, 0, 0, Math.PI * 2));
    disc(ctx, 10, -16, 6.5, p.c);
    tri(ctx, 5, -20, 8, -27, 10, -20, p.c);
    tri(ctx, 11, -21, 15, -27, 16, -19, p.c);
    ctx.beginPath();
    ctx.moveTo(-10, -10);
    ctx.quadraticCurveTo(-19, -16, -16, -26);
    ctx.strokeStyle = p.c;
    ctx.lineWidth = 4;
    ctx.stroke();
    disc(ctx, 12, -17, 1.4, INK);
  },

  bird(ctx, p) {
    shape(ctx, p.c, (c) => c.ellipse(0, -12, 11, 7.5, -0.25, 0, Math.PI * 2));
    disc(ctx, 10, -19, 5.5, p.c);
    tri(ctx, 15, -20, 22, -17.5, 15, -15, '#e8a33c');
    shape(ctx, p.c2, (c) => c.ellipse(-2, -13, 7, 4.4, -0.4, 0, Math.PI * 2));
    tri(ctx, -10, -14, -19, -19, -17, -9, p.c2);
    disc(ctx, 11.5, -20, 1.4, INK);
    line(ctx, -2, -5, -2, 0);
    line(ctx, 3, -5, 3, 0);
  },

  gull(ctx, p) {
    ctx.beginPath();
    ctx.moveTo(-19, -13);
    ctx.quadraticCurveTo(-9, -24, -1, -16);
    ctx.quadraticCurveTo(7, -24, 17, -14);
    ctx.strokeStyle = p.c;
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.stroke();
    shape(ctx, p.c, (c) => c.ellipse(1, -13, 8, 4.2, -0.12, 0, Math.PI * 2));
    disc(ctx, 8, -15.5, 3.4, p.c);
    tri(ctx, 11, -16, 17, -14.4, 11, -13, p.c2);
    disc(ctx, 8.8, -16.2, 1.1, INK);
  },

  fish(ctx, p) {
    shape(ctx, p.c, (c) => c.ellipse(0, -14, 15, 8, 0, 0, Math.PI * 2));
    tri(ctx, -13, -14, -23, -22, -23, -6, p.c2);
    tri(ctx, -2, -21, 4, -28, 8, -20, p.c2);
    line(ctx, 5, -20, 5, -8, 'rgba(43,33,24,0.4)', 2);
    disc(ctx, 9, -16, 1.8, INK);
    disc(ctx, 19, -24, 2.6, 'rgba(220,245,255,0.85)');
    disc(ctx, 23, -31, 1.8, 'rgba(220,245,255,0.85)');
  },

  turtle(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.moveTo(-17, -8);
      c.quadraticCurveTo(0, -26, 17, -8);
      c.closePath();
    });
    disc(ctx, 20, -10, 5, p.c2);
    shape(ctx, p.c2, (c) => c.ellipse(-11, -4, 6, 3.4, 0.5, 0, Math.PI * 2));
    shape(ctx, p.c2, (c) => c.ellipse(10, -4, 6, 3.4, -0.5, 0, Math.PI * 2));
    disc(ctx, 0, -15, 5, 'rgba(246,234,210,0.55)');
    disc(ctx, 21.5, -11, 1.3, INK);
  },

  starfish(ctx, p) {
    shape(ctx, p.c, (c) => {
      for (let i = 0; i < 10; i += 1) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? 13 : 5.5;
        const x = Math.cos(a) * r;
        const y = -11 + Math.sin(a) * r;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.closePath();
    });
    disc(ctx, 0, -11, 2.4, p.c2);
  },

  flower(ctx, p) {
    line(ctx, 0, 0, 0, -16, '#3e7d46', 3);
    shape(ctx, '#3e7d46', (c) => c.ellipse(-5, -7, 5, 2.6, -0.6, 0, Math.PI * 2));
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3;
      disc(ctx, Math.cos(a) * 6, -21 + Math.sin(a) * 6, 4.6, p.c);
    }
    disc(ctx, 0, -21, 4, p.c2);
  },

  mushroom(ctx, p) {
    rect(ctx, -4, -13, 8, 13, '#f0e2c8');
    shape(ctx, p.c, (c) => {
      c.moveTo(-14, -12);
      c.quadraticCurveTo(0, -30, 14, -12);
      c.closePath();
    });
    disc(ctx, -6, -18, 2.6, '#f6ead2');
    disc(ctx, 4, -21, 3.2, '#f6ead2');
    disc(ctx, 8, -15, 2, '#f6ead2');
  },

  lamp(ctx, p) {
    line(ctx, 0, 0, 0, -34, '#3c4a57', 3.6);
    disc(ctx, 0, -39, 7, p.c);
    disc(ctx, 0, -39, 3.4, '#fff3c4');
    tri(ctx, -8, -44, 8, -44, 0, -51, '#3c4a57');
    rect(ctx, -6, -2, 12, 2.6, '#3c4a57');
  },

  crate(ctx, p) {
    rect(ctx, -13, -22, 26, 22, p.c);
    line(ctx, -13, -22, 13, 0, 'rgba(43,33,24,0.45)', 2);
    line(ctx, 13, -22, -13, 0, 'rgba(43,33,24,0.45)', 2);
    rect(ctx, -13, -22, 26, 4, p.c2);
  },

  barrel(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.moveTo(-10, 0);
      c.quadraticCurveTo(-14, -13, -10, -26);
      c.lineTo(10, -26);
      c.quadraticCurveTo(14, -13, 10, 0);
      c.closePath();
    });
    line(ctx, -12.5, -8, 12.5, -8, p.c2, 3);
    line(ctx, -12.5, -19, 12.5, -19, p.c2, 3);
  },

  buoy(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.moveTo(-9, 0);
      c.lineTo(-5, -20);
      c.lineTo(5, -20);
      c.lineTo(9, 0);
      c.closePath();
    });
    rect(ctx, -7.4, -13, 14.8, 5, '#f6ead2');
    disc(ctx, 0, -25, 4, p.c2);
  },

  rock(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.moveTo(-17, 0);
      c.lineTo(-11, -13);
      c.lineTo(-2, -19);
      c.lineTo(9, -15);
      c.lineTo(17, 0);
      c.closePath();
    });
    line(ctx, -2, -19, 1, -6, 'rgba(43,33,24,0.4)', 2);
    line(ctx, 9, -15, 6, -5, 'rgba(43,33,24,0.4)', 2);
  },

  cloud(ctx, p) {
    disc(ctx, -11, -14, 9, p.c);
    disc(ctx, 1, -19, 12, p.c);
    disc(ctx, 13, -14, 9, p.c);
    rect(ctx, -18, -15, 38, 8, p.c);
  },

  star(ctx, p) {
    shape(ctx, p.c, (c) => {
      for (let i = 0; i < 10; i += 1) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? 11 : 4.6;
        const x = Math.cos(a) * r;
        const y = -14 + Math.sin(a) * r;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.closePath();
    });
  },

  planet(ctx, p) {
    disc(ctx, 0, -18, 14, p.c);
    shape(ctx, p.c2, (c) => c.ellipse(-4, -23, 6, 3.6, 0.4, 0, Math.PI * 2));
    shape(ctx, p.c2, (c) => c.ellipse(6, -12, 5, 3, -0.3, 0, Math.PI * 2));
    ctx.beginPath();
    ctx.ellipse(0, -16, 23, 6, -0.28, 0, Math.PI * 2);
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 3.4;
    ctx.stroke();
  },

  satellite(ctx, p) {
    rect(ctx, -8, -22, 16, 14, p.c);
    rect(ctx, -30, -20, 18, 10, '#33548f');
    rect(ctx, 12, -20, 18, 10, '#33548f');
    line(ctx, -24, -20, -24, -10, '#bfe6f2', 1.8);
    line(ctx, 18, -20, 18, -10, '#bfe6f2', 1.8);
    disc(ctx, 0, -15, 3.6, p.c2);
    line(ctx, 0, -22, 6, -32);
    disc(ctx, 7, -33, 2.6, '#e4572e');
  },

  astronaut(ctx, p) {
    rect(ctx, -9, -26, 18, 17, '#eef2f4');
    disc(ctx, 0, -33, 9, '#eef2f4');
    shape(ctx, '#274b73', (c) => c.ellipse(1, -33, 6, 5, 0, 0, Math.PI * 2));
    rect(ctx, -6, -23, 12, 8, p.c);
    line(ctx, -9, -22, -16, -13, '#eef2f4', 5.4);
    line(ctx, 9, -22, 16, -28, '#eef2f4', 5.4);
    line(ctx, -5, -9, -8, 0, '#eef2f4', 5.4);
    line(ctx, 5, -9, 9, -2, '#eef2f4', 5.4);
    disc(ctx, 3, -19, 1.8, p.c2);
  },

  bike(ctx, p) {
    disc(ctx, -13, -9, 9, 'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.arc(-13, -9, 9, 0, Math.PI * 2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(14, -9, 9, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, -13, -9, -2, -24, p.c, 3);
    line(ctx, -2, -24, 11, -24, p.c, 3);
    line(ctx, 11, -24, 14, -9, p.c, 3);
    line(ctx, -2, -24, 2, -9, p.c, 3);
    line(ctx, 2, -9, -13, -9, p.c, 3);
    line(ctx, -6, -27, 1, -27, INK, 3);
    rect(ctx, 8, -30, 11, 7, '#c9a15c');
  },

  snowman(ctx, p) {
    disc(ctx, 0, -11, 12, '#ffffff');
    disc(ctx, 0, -29, 8.5, '#ffffff');
    rect(ctx, -7, -40, 14, 3.4, p.c);
    rect(ctx, -4.6, -49, 9.2, 9, p.c);
    tri(ctx, 2, -29, 13, -27.4, 2, -26, '#e8842c');
    disc(ctx, -2.6, -31, 1.4, INK);
    disc(ctx, 0, -19, 1.7, INK);
    disc(ctx, 0, -13, 1.7, INK);
    line(ctx, -10, -24, -19, -32, '#7a5230', 2.8);
    line(ctx, 10, -24, 18, -30, '#7a5230', 2.8);
    rect(ctx, -8, -25, 16, 4.4, p.c2);
  },

  gift(ctx, p) {
    rect(ctx, -12, -20, 24, 20, p.c);
    rect(ctx, -14, -26, 28, 7, p.c2);
    rect(ctx, -2.4, -26, 4.8, 26, '#f6ead2');
    disc(ctx, -5, -30, 4.4, 'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.ellipse(-5, -30, 4.6, 3, -0.6, 0, Math.PI * 2);
    ctx.strokeStyle = p.c2;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(5, -30, 4.6, 3, 0.6, 0, Math.PI * 2);
    ctx.stroke();
  },

  sign(ctx, p) {
    line(ctx, 0, 0, 0, -30, '#6b4632', 4);
    shape(ctx, p.c, (c) => {
      c.moveTo(-16, -38);
      c.lineTo(10, -38);
      c.lineTo(18, -32);
      c.lineTo(10, -26);
      c.lineTo(-16, -26);
      c.closePath();
    });
    disc(ctx, -8, -32, 3, p.c2);
    line(ctx, -2, -32, 8, -32, p.c2, 2.6);
  },

  kite(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.moveTo(0, -42);
      c.lineTo(14, -26);
      c.lineTo(0, -8);
      c.lineTo(-14, -26);
      c.closePath();
    });
    line(ctx, 0, -42, 0, -8, 'rgba(43,33,24,0.5)', 1.8);
    line(ctx, -14, -26, 14, -26, 'rgba(43,33,24,0.5)', 1.8);
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.quadraticCurveTo(8, 2, 2, 8);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    tri(ctx, 4, 0, 10, 2, 4, 5, p.c2);
  },

  shell(ctx, p) {
    shape(ctx, p.c, (c) => {
      c.moveTo(-13, 0);
      c.quadraticCurveTo(-14, -16, 0, -18);
      c.quadraticCurveTo(14, -16, 13, 0);
      c.closePath();
    });
    for (const x of [-8, -3, 3, 8]) line(ctx, x, -1, x * 0.6, -15, 'rgba(43,33,24,0.4)', 1.8);
    rect(ctx, -13, -3.4, 26, 3.4, p.c2);
  },

  tuft(ctx, p) {
    for (const lean of [-9, -4, 0, 5, 10]) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(lean * 0.4, -9, lean, -16 - Math.abs(lean) * -0.2);
      ctx.strokeStyle = p.c;
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    if (p.v % 3 === 0) disc(ctx, 0, -18, 2.6, p.c2);
  },

  wave(ctx, p) {
    ctx.beginPath();
    ctx.moveTo(-18, -6);
    ctx.quadraticCurveTo(-9, -14, 0, -6);
    ctx.quadraticCurveTo(9, -14, 18, -6);
    ctx.strokeStyle = p.c;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, 1);
    ctx.quadraticCurveTo(-4, -5, 4, 1);
    ctx.strokeStyle = p.c2;
    ctx.lineWidth = 2.8;
    ctx.stroke();
  },
};

export const PROP_KINDS = Object.keys(PAINTERS);

/** Draw one prop at its panel position. `lift` raises it (hover feedback). */
export function drawProp(ctx, prop, lift = 0) {
  const painter = PAINTERS[prop.kind];
  if (!painter) return;
  ctx.save();
  ctx.translate(prop.x, prop.y - lift);
  ctx.scale((prop.flip ? -1 : 1) * prop.s, prop.s);
  painter(ctx, prop);
  ctx.restore();
}

/** Rough radius of a prop on the panel, for markers and click tests. */
export function propRadius(prop) {
  return Math.max(17, 24 * prop.s);
}

/** Centre of a prop's visible body (above its ground anchor). */
export function propCentre(prop) {
  return { x: prop.x, y: prop.y - 17 * prop.s };
}
