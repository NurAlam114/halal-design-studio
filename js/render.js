/* Halal Design Studio (হালাল ডিজাইন স্টুডিও) — Canvas template-rendering engine.
   Renders a 1080x1080 design: exact Bangla text, product photo untouched
   (cover-cropped into the template's photo area, never redrawn by AI). */
(function (global) {
  'use strict';

  var SANS = '"Hind Siliguri","Noto Sans Bengali",sans-serif';
  var SERIF = '"Noto Serif Bengali","Hind Siliguri",serif';

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var lines = [], line = words[0];
    for (var i = 1; i < words.length; i++) {
      var test = line + ' ' + words[i];
      if (ctx.measureText(test).width <= maxWidth) line = test;
      else { lines.push(line); line = words[i]; }
    }
    lines.push(line);
    return lines;
  }

  /* Shrink font until text fits maxLines; returns {size, lines}. */
  function fitText(ctx, text, maxWidth, startSize, maxLines, weight, family) {
    var size = startSize, lines = [];
    while (size > 20) {
      ctx.font = weight + ' ' + size + 'px ' + family;
      lines = wrapText(ctx, text, maxWidth);
      if (lines.length <= maxLines) break;
      size -= 4;
    }
    if (lines.length > maxLines) lines = lines.slice(0, maxLines);
    return { size: size, lines: lines };
  }

  function drawPattern(ctx, W, H, pattern, color) {
    ctx.save();
    ctx.globalAlpha = 0.10;
    ctx.fillStyle = color; ctx.strokeStyle = color;
    var i, x, y;
    if (pattern === 'circles') {
      for (i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.arc((i * 197) % W, (i * 311) % H, 60 + (i % 3) * 55, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'dots') {
      for (x = 40; x < W; x += 72) for (y = 40; y < H; y += 72) {
        ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (pattern === 'grid') {
      ctx.lineWidth = 2;
      for (x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    } else if (pattern === 'waves') {
      ctx.lineWidth = 26;
      for (i = 0; i < 6; i++) {
        ctx.beginPath();
        for (x = 0; x <= W; x += 16) {
          y = 90 + i * 185 + Math.sin(x / 130 + i) * 34;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (pattern === 'rays') {
      ctx.translate(W, 0);
      for (i = 0; i < 12; i++) {
        ctx.save(); ctx.rotate((i / 12) * Math.PI * 0.62 + 0.5);
        ctx.fillRect(0, -14, W * 1.5, 28); ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawImageCover(ctx, img, x, y, w, h, radius) {
    ctx.save();
    rr(ctx, x, y, w, h, radius); ctx.clip();
    var scale = Math.max(w / img.width, h / img.height);
    var dw = img.width * scale, dh = img.height * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
  }

  /* Abstract product placeholder (no figures) when no photo is uploaded. */
  function drawPlaceholder(ctx, x, y, w, h, radius, pal) {
    ctx.save();
    rr(ctx, x, y, w, h, radius); ctx.clip();
    var g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, pal.accent); g.addColorStop(1, pal.bg2);
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.globalAlpha = 0.22; ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x + w * 0.78, y + h * 0.22, w * 0.30, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + w * 0.14, y + h * 0.88, w * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    // package silhouette
    var pw = Math.min(w * 0.34, 300), ph = Math.min(h * 0.62, 430);
    var px = x + (w - pw) / 2, py = y + (h - ph) / 2 + 18;
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(x + w / 2, py + ph + 16, pw * 0.62, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    rr(ctx, px, py, pw, ph, 30); ctx.fill();
    ctx.fillStyle = pal.accent;
    rr(ctx, px + pw * 0.30, py - 34, pw * 0.40, 44, 12); ctx.fill();
    rr(ctx, px + 26, py + ph * 0.30, pw - 52, ph * 0.34, 16); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    rr(ctx, px + 48, py + ph * 0.40, pw - 96, 20, 10); ctx.fill();
    rr(ctx, px + 70, py + ph * 0.40 + 38, pw - 140, 16, 8); ctx.fill();
    ctx.restore();
  }

  function drawPhoto(ctx, img, x, y, w, h, radius, pal) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 14;
    rr(ctx, x, y, w, h, radius);
    ctx.fillStyle = pal.card; ctx.fill();
    ctx.restore();
    if (img && img.width) drawImageCover(ctx, img, x, y, w, h, radius);
    else drawPlaceholder(ctx, x, y, w, h, radius, pal);
  }

  function drawPrice(ctx, data, x, y, align, pal) {
    if (!data.price) return y;
    ctx.font = '700 46px ' + SANS;
    var pw = ctx.measureText(data.price).width + 64;
    var px = align === 'center' ? x - pw / 2 : x;
    ctx.fillStyle = pal.accent;
    rr(ctx, px, y, pw, 76, 38); ctx.fill();
    ctx.fillStyle = luminance(pal.accent) > 0.62 ? '#26200a' : '#ffffff';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(data.price, px + pw / 2, y + 41);
    if (data.oldPrice) {
      ctx.font = '600 38px ' + SANS;
      ctx.fillStyle = pal.sub;
      var ow = ctx.measureText(data.oldPrice).width;
      var ox = px + pw + 26;
      ctx.textAlign = 'left';
      ctx.fillText(data.oldPrice, ox, y + 41);
      ctx.strokeStyle = pal.sub; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ox - 4, y + 40); ctx.lineTo(ox + ow + 4, y + 40); ctx.stroke();
    }
    ctx.textBaseline = 'alphabetic';
    return y + 76;
  }

  function luminance(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return 0;
    var n = parseInt(m[1], 16);
    return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
  }

  /* Estimate block height so long Bangla copy auto-scales instead of
     overflowing into the footer / photo area. */
  function estimateBlockHeight(ctx, data, w, serif) {
    var h = 0;
    if (data.product) h += 58;
    if (data.headline) {
      var f = fitText(ctx, data.headline, w, 72, 3, '700', serif ? SERIF : SANS);
      h += f.lines.length * f.size * 1.16 + 22;
    }
    if (data.sub) {
      var f2 = fitText(ctx, data.sub, w, 38, 2, '500', SANS);
      h += f2.lines.length * f2.size * 1.3 + 26;
    }
    var pts = (data.points || []).filter(Boolean).slice(0, 3);
    if (pts.length) h += pts.length * 52 + 16;
    if (data.price) h += 76;
    return h;
  }

  function drawTextBlock(ctx, data, x, y, w, align, pal, serif, maxY) {
    if (maxY) {
      var est = estimateBlockHeight(ctx, data, w, serif);
      var avail = maxY - y;
      if (est > avail && avail > 80) {
        var s = avail / est;
        ctx.save();
        ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
        var endY = drawTextBlockInner(ctx, data, x, y, w, align, pal, serif);
        ctx.restore();
        return y + (endY - y) * s;
      }
    }
    return drawTextBlockInner(ctx, data, x, y, w, align, pal, serif);
  }

  /* Main text block. Returns the y just below the block. */
  function drawTextBlockInner(ctx, data, x, y, w, align, pal, serif) {
    var cx = align === 'center' ? x + w / 2 : x;
    ctx.textAlign = align === 'center' ? 'center' : 'left';

    if (data.product) {
      ctx.font = '700 34px ' + SANS;
      ctx.fillStyle = pal.accent;
      var label = data.product.toUpperCase();
      var lines = wrapText(ctx, label, w).slice(0, 1);
      ctx.fillText(lines[0], cx, y);
      // accent rule
      var lw = Math.min(ctx.measureText(lines[0]).width, w);
      ctx.fillRect(align === 'center' ? cx - lw / 2 : x, y + 16, Math.min(lw, 150), 6);
      y += 58;
    }
    if (data.headline) {
      var fit = fitText(ctx, data.headline, w, 72, 3, '700', serif ? SERIF : SANS);
      ctx.font = '700 ' + fit.size + 'px ' + (serif ? SERIF : SANS);
      ctx.fillStyle = pal.ink;
      fit.lines.forEach(function (ln) { y += fit.size * 1.16; ctx.fillText(ln, cx, y); });
      y += 22;
    }
    if (data.sub) {
      var fit2 = fitText(ctx, data.sub, w, 38, 2, '500', SANS);
      ctx.font = '500 ' + fit2.size + 'px ' + SANS;
      ctx.fillStyle = pal.sub;
      fit2.lines.forEach(function (ln) { y += fit2.size * 1.3; ctx.fillText(ln, cx, y); });
      y += 26;
    }
    var points = (data.points || []).filter(Boolean).slice(0, 3);
    if (points.length) {
      ctx.font = '600 34px ' + SANS;
      points.forEach(function (p) {
        var txt = '✓  ' + p;
        var pl = wrapText(ctx, txt, w).slice(0, 1);
        ctx.fillStyle = pal.ink;
        ctx.fillText(pl[0], cx, y + 34);
        y += 52;
      });
      y += 16;
    }
    y = drawPrice(ctx, data, align === 'center' ? cx : x, y, align, pal);
    return y;
  }

  function drawFooter(ctx, W, H, brand, logoImg, pal, dark) {
    var y = H - 96;
    ctx.save();
    ctx.fillStyle = dark ? 'rgba(0,0,0,0.30)' : 'rgba(255,255,255,0.55)';
    ctx.fillRect(0, y, W, 96);
    var x = 56;
    if (logoImg && logoImg.width) {
      ctx.save();
      ctx.beginPath(); ctx.arc(x + 32, y + 48, 32, 0, Math.PI * 2); ctx.clip();
      var s = Math.max(64 / logoImg.width, 64 / logoImg.height);
      ctx.drawImage(logoImg, x + 32 - logoImg.width * s / 2, y + 48 - logoImg.height * s / 2,
        logoImg.width * s, logoImg.height * s);
      ctx.restore();
      x += 82;
    } else if (brand && brand.name) {
      ctx.fillStyle = pal.accent;
      ctx.beginPath(); ctx.arc(x + 32, y + 48, 32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = luminance(pal.accent) > 0.62 ? '#26200a' : '#ffffff';
      ctx.font = '700 36px ' + SANS; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(brand.name.trim().charAt(0), x + 32, y + 52);
      ctx.textBaseline = 'alphabetic';
      x += 82;
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = pal.ink;
    ctx.font = '700 36px ' + SANS;
    ctx.fillText((brand && brand.name) || '', x, y + 44);
    if (brand && brand.tagline) {
      ctx.font = '500 27px ' + SANS; ctx.fillStyle = pal.sub;
      ctx.fillText(brand.tagline, x, y + 78);
    }
    var contact = [brand && brand.phone, brand && brand.web].filter(Boolean).join('   •   ');
    if (contact) {
      ctx.textAlign = 'right';
      ctx.font = '700 33px ' + SANS; ctx.fillStyle = pal.ink;
      ctx.fillText(contact, W - 56, y + 60);
    }
    ctx.restore();
  }

  /**
   * drawDesign(canvas, template, data, brand, options)
   * data: {product, headline, sub, price, oldPrice, points[]}
   * options: {productImg, logoImg, useBrandColors}
   */
  function drawDesign(canvas, template, data, brand, options) {
    options = options || {};
    var W = canvas.width, H = canvas.height;
    var ctx = canvas.getContext('2d');
    var pal = Object.assign({}, template.palette);
    if (options.useBrandColors && brand && brand.color1) {
      pal.accent = brand.color2 || brand.color1;
    }
    var dark = luminance(pal.bg) < 0.45;

    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.bg); g.addColorStop(1, pal.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    drawPattern(ctx, W, H, template.pattern, dark ? '#ffffff' : pal.accent);

    var img = options.productImg || null;
    var layout = template.layout;

    if (layout === 'bottom') {
      drawPhoto(ctx, img, 80, 64, W - 160, 520, 36, pal);
      drawTextBlock(ctx, data, 80, 664, W - 160, 'left', pal, false, H - 116);
    } else if (layout === 'top') {
      drawTextBlock(ctx, data, 80, 110, W - 160, 'center', pal, true, 545);
      drawPhoto(ctx, img, 150, 560, W - 300, 400, 36, pal);
    } else if (layout === 'side') {
      drawPhoto(ctx, img, W * 0.52, 0, W * 0.48, H - 96, 0, pal);
      drawTextBlock(ctx, data, 64, 150, W * 0.52 - 110, 'left', pal, false, H - 116);
    } else if (layout === 'arch') {
      // headline area on top, arched photo centre, price/points below
      var topData = { product: data.product, headline: data.headline, sub: '', points: [], price: '' };
      drawTextBlock(ctx, topData, 80, 104, W - 160, 'center', pal, true, 322);
      ctx.save();
      var ax = W / 2 - 265, ay = 330, aw = 530, ah = 470;
      ctx.beginPath();
      ctx.moveTo(ax, ay + ah);
      ctx.lineTo(ax, ay + aw / 2);
      ctx.arc(W / 2, ay + aw / 2, aw / 2, Math.PI, 0);
      ctx.lineTo(ax + aw, ay + ah);
      ctx.closePath(); ctx.clip();
      if (img && img.width) {
        var sc = Math.max(aw / img.width, ah / img.height);
        ctx.drawImage(img, W / 2 - img.width * sc / 2, ay + ah / 2 - img.height * sc / 2,
          img.width * sc, img.height * sc);
      } else {
        ctx.restore();
        drawPlaceholder(ctx, ax, ay, aw, ah, 40, pal);
        ctx.save();
      }
      ctx.restore();
      ctx.strokeStyle = pal.accent; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(ax, ay + ah); ctx.lineTo(ax, ay + aw / 2);
      ctx.arc(W / 2, ay + aw / 2, aw / 2, Math.PI, 0);
      ctx.lineTo(ax + aw, ay + ah); ctx.stroke();
      var bottomData = { product: '', headline: '', sub: data.sub, points: data.points, price: data.price, oldPrice: data.oldPrice };
      drawTextBlock(ctx, bottomData, 80, 838, W - 160, 'center', pal, false, H - 112);
    } else if (layout === 'split') {
      ctx.save();
      ctx.fillStyle = pal.accent; ctx.globalAlpha = 0.92;
      ctx.beginPath();
      ctx.moveTo(W * 0.58, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H - 96); ctx.lineTo(W * 0.44, H - 96);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      drawPhoto(ctx, img, W * 0.55, 170, W * 0.38, 560, 32, pal);
      drawTextBlock(ctx, data, 64, 170, W * 0.50, 'left', pal, false, H - 116);
    } else { // minimal
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.14)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
      rr(ctx, 52, 52, W - 104, H - 200, 40);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.restore();
      var mpal = Object.assign({}, pal, { ink: '#26221a', sub: '#6f6a5c' });
      drawPhoto(ctx, img, 112, 112, W - 224, 470, 28, mpal);
      drawTextBlock(ctx, data, 112, 660, W - 224, 'center', mpal, true, H - 164);
      drawFooter(ctx, W, H, brand, options.logoImg, mpal, false);
      return canvas;
    }

    drawFooter(ctx, W, H, brand, options.logoImg, pal, dark);
    return canvas;
  }

  var api = { drawDesign: drawDesign, wrapText: wrapText, fitText: fitText, luminance: luminance };
  global.DSRender = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
