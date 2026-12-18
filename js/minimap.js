/**
 * Modul Peta Denah Gedung (2D Minimap & VR HUD Minimap)
 * Mempertahankan denah vektor ruang, tangga, jalur evakuasi, koneksi antar-ruang, serta radar arah pandang.
 */
window.MinimapModule = (function () {
  const FLOOR_PLANS = {
    1: {
      x0: 290, y0: 228, x1: 632, y1: 1170,
      corridor: [445, 228, 92, 942],
      rooms: [
        ['ST', 362, 230, 90, 48, 's'], ['G', 362, 278, 40, 28, 't'], ['F', 362, 306, 88, 26, 't'],
        ['M', 348, 332, 100, 85], ['L', 348, 417, 100, 107], ['K', 348, 524, 100, 106],
        ['A', 352, 630, 93, 118, 'a'], ['C', 348, 748, 96, 110], ['D', 346, 858, 98, 117], ['E', 346, 975, 98, 100],
        ['F', 346, 1075, 92, 26, 't'], ['G', 346, 1101, 34, 34, 't'], ['ST', 346, 1135, 95, 33, 's'],
        ['ST', 537, 232, 92, 33, 's'], ['G', 590, 265, 38, 26, 't'], ['F', 540, 291, 88, 29, 't'],
        ['P', 540, 320, 90, 85], ['O', 540, 405, 90, 108], ['N', 540, 513, 90, 109], ['B', 540, 622, 90, 118],
        ['H', 540, 740, 92, 112], ['I', 540, 852, 92, 120], ['J', 540, 972, 92, 98],
        ['F', 540, 1070, 90, 28, 't'], ['G', 592, 1098, 36, 37, 't'], ['ST', 537, 1135, 92, 33, 's'],
        ['Q', 450, 232, 90, 22, 'e'], ['Q', 450, 1146, 90, 22, 'e'],
        ['', 292, 635, 48, 115, 'p']
      ],
      arrows: [[495, 300, 495, 552], [487, 1100, 487, 820], [492, 680, 447, 680]]
    },
    2: {
      x0: 777, y0: 190, x1: 1107, y1: 1170,
      corridor: [875, 190, 92, 980],
      rooms: [
        ['ST', 795, 212, 75, 57, 's'], ['S', 780, 269, 95, 47, 't'], ['C1', 780, 316, 95, 173], ['Z', 780, 489, 95, 88],
        ['X', 780, 577, 95, 170], ['V', 780, 747, 95, 152], ['T', 780, 899, 95, 144], ['S', 780, 1043, 95, 55, 't'],
        ['ST', 795, 1098, 75, 72, 's'],
        ['ST', 967, 192, 95, 58, 's'], ['R', 967, 250, 98, 50, 't'], ['B1', 967, 300, 98, 177], ['A1', 967, 477, 111, 88],
        ['U', 967, 565, 136, 475], ['R', 967, 1040, 136, 57, 't'],
        ['ST', 967, 1097, 136, 73, 's']
      ],
      arrows: [
        [925, 585, 925, 337], [935, 745, 935, 1010],
        [925, 262, 885, 262], [925, 262, 962, 262],
        [935, 1112, 885, 1112], [935, 1112, 962, 1112]
      ]
    }
  };

  // Kode huruf pada denah -> nama ruangan yang ditampilkan
  const ROOM_NAMES = {
    A: 'Pintu Samping', B: 'Ruang Server', C: 'Lab. Rekayasa Perangkat Lunak', D: 'Lab. Sistem Operasi',
    E: 'Lab. Jaringan Komputer', F: 'Toilet Pria', G: 'Toilet Wanita', H: 'Ruang Maintenance',
    I: 'Lab. Pemrograman', J: 'Lab. Multimedia', K: '', L: '', M: 'Ruang Kelas C',
    N: 'Lab. Komputasi Dasar', O: 'Lab. Basis Data', P: '', Q: 'Pintu Darurat',
    R: 'Toilet Wanita', S: 'Toilet Pria', T: 'Lab. IT Terapan 2', U: 'Ruang Dosen Jurusan Teknik Informatika',
    V: 'Research Center', W: '', X: 'Lab. Elektronika Dasar', Y: '',
    Z: 'Ruang Kuliah A', A1: 'Ruang Kuliah B', B1: 'R. Dosen Teknik Mesin', C1: 'Ruang Dosen Jurusan Teknik Informatika',
    ST: 'Tangga'
  };
  let hoveredRoomId = null;
  // Koreksi arah sorotan per lantai (derajat). Bisa ditimpa per titik dengan `headingOffset` di tour-config.js
  const HEADING_OFFSET = { 1: 180, 2: 0 };
  // Titik yang arah fotonya berbeda dari lantainya
  const ROOM_HEADING = { 'lt1-pintu-halaman-selatan': 180 };

  // Kalibrasi cepat: tekan tombol B untuk membalik sorotan di titik yang sedang dibuka (tersimpan di browser ini)
  let flipped = {};
  try { flipped = JSON.parse(localStorage.getItem('sorotanDibalik3')) || {}; } catch { flipped = {}; }
  let activeId = null;
  window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'b' || e.repeat || e.ctrlKey || e.metaKey || !activeId) return;
    flipped[activeId] = !flipped[activeId];
    try { localStorage.setItem('sorotanDibalik3', JSON.stringify(flipped)); } catch { /* abaikan */ }
    console.log('Titik dengan sorotan dibalik:', Object.keys(flipped).filter((id) => flipped[id]));
  });

  // Tulis nama di dalam kotak: dibungkus per kata, dikecilkan, atau diputar bila kotaknya sempit
  function fitLabel(ctx, text, x, y, w, h, maxSize) {
    const turn = h > w * 1.6;
    const bw = (turn ? h : w) - 2;
    const bh = (turn ? w : h) - 1;
    let size = maxSize;
    let lines;
    for (; size >= 4; size -= 0.5) {
      ctx.font = `600 ${size}px Instrument Sans, sans-serif`;
      lines = [];
      text.split(' ').forEach((word) => {
        const last = lines[lines.length - 1];
        if (last && ctx.measureText(`${last} ${word}`).width <= bw) lines[lines.length - 1] = `${last} ${word}`;
        else lines.push(word);
      });
      if (lines.length * size * 1.1 <= bh && lines.every((l) => ctx.measureText(l).width <= bw)) break;
    }
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    if (turn) ctx.rotate(-Math.PI / 2);
    lines.forEach((line, i) => ctx.fillText(line, 0, (i - (lines.length - 1) / 2) * size * 1.1));
    ctx.restore();
  }

  // Utara di atas. mapX (selatan->utara) dan mapY (barat->timur) di config tidak berubah, hanya diputar saat digambar
  function pinPos(pr, rect, room) {
    if (pr === rect) return [pr.x + room.mapX * pr.w, pr.y + room.mapY * pr.h]; // gambar denah kustom
    return [pr.x + room.mapY * pr.w, pr.y + (1 - room.mapX) * pr.h];
  }
  const floorPlanImgCache = { 1: null, 2: null, 3: null };

  // Muat gambar denah opsional jika dikonfigurasi di TOUR_CONFIG
  function preloadCustomFloorPlans() {
    const imgs = (window.TOUR_CONFIG && window.TOUR_CONFIG.floorPlanImages) || {};
    [1, 2, 3].forEach((fl) => {
      if (imgs[fl]) {
        const img = new Image();
        img.onload = () => { floorPlanImgCache[fl] = img; };
        img.src = imgs[fl];
      }
    });
  }

  function getPlanRect(outer, fl) {
    const p = FLOOR_PLANS[fl];
    if (!p || floorPlanImgCache[fl]) return outer;
    // Jarak denah dari tepi panel (atas/bawah lebih longgar)
    const padX = 10;
    const padTop = 22;
    const padBottom = fl === 1 ? Math.max(30, outer.h * 0.14) : 22; // ruang untuk titik di luar pintu selatan
    const rect = { x: outer.x + padX, y: outer.y + padTop, w: outer.w - padX * 2, h: outer.h - padTop - padBottom };
    const sy = rect.h / (p.y1 - p.y0);
    // Boleh dilebarkan sampai 1,8x agar nama ruangan lebih terbaca
    const sx = Math.min(rect.w / (p.x1 - p.x0), sy * 1.8);
    const h = (p.y1 - p.y0) * Math.min(sy, rect.w / (p.x1 - p.x0));
    const w = (p.x1 - p.x0) * Math.min(sx, h / (p.y1 - p.y0) * 1.8);
    return { x: rect.x + (rect.w - w) / 2, y: rect.y + (rect.h - h) / 2, w, h };
  }

  function drawVectorPlan(ctx, pr, plan, rect, isVR, pins) {
    const sx = pr.w / (plan.x1 - plan.x0);
    const sy = pr.h / (plan.y1 - plan.y0);
    const P = (x, y) => [pr.x + (x - plan.x0) * sx, pr.y + (y - plan.y0) * sy];
    const box = (x, y, w, h) => {
      const [ax, ay] = P(x, y);
      const [bx, by] = P(x + w, y + h);
      return [Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay)];
    };
    const fill = { s: '#26262b', t: '#2e2e33', a: '#14532d', p: '#16A34A', e: '#DC2626' };

    ctx.fillStyle = '#141416';
    ctx.fillRect(...box(...plan.corridor));

    ctx.font = `600 ${isVR ? 13 : 9}px Instrument Sans, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    plan.rooms.forEach(([label, x, y, w, h, kind]) => {
      const [bx, by, bw, bh] = box(x, y, w, h);
      ctx.fillStyle = fill[kind] || '#1d1d21';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = kind === 'a' ? '#16A34A' : '#475569';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
      if (kind === 's') {
        ctx.beginPath();
        for (let i = 3; i < bw; i += 3) {
          ctx.moveTo(bx + i, by);
          ctx.lineTo(bx + i, by + bh);
        }
        ctx.stroke();
      }
      if (label && ROOM_NAMES[label] !== '') {
        ctx.fillStyle = '#e2e8f0';
        // Sisakan ruang untuk titik navigasi di dekat pintu agar nama tidak tertutup
        let left = bx;
        let width = bw;
        pins.forEach(([px, py]) => {
          if (px < bx - 3 || px > bx + bw + 3 || py < by || py > by + bh) return;
          const gap = isVR ? 15 : 9;
          if (px > bx + bw / 2) width = Math.min(width, px - gap - left);
          else { const cut = px + gap - left; left += cut; width -= cut; }
        });
        fitLabel(ctx, ROOM_NAMES[label] || label, left, by, width, bh, isVR ? 13 : 10);
      }
    });

    ctx.strokeStyle = ctx.fillStyle = '#F2673C';
    ctx.lineWidth = isVR ? 4 : 2.5;
    const hl = isVR ? 11 : 7;
    plan.arrows.forEach(([x1, y1, x2, y2]) => {
      const [ax, ay] = P(x1, y1);
      const [bx, by] = P(x2, y2);
      const a = Math.atan2(by - ay, bx - ax);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx - hl * Math.cos(a - 0.45), by - hl * Math.sin(a - 0.45));
      ctx.lineTo(bx - hl * Math.cos(a + 0.45), by - hl * Math.sin(a + 0.45));
      ctx.closePath();
      ctx.fill();
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 ${isVR ? 14 : 9}px Instrument Sans, sans-serif`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('U ↑', rect.x + rect.w - 6, rect.y + 6);
  }

  function drawFloorPlan(ctx, rect, state, cameraYawDeg, cameraFov, isVR = false, vrButtonsOut = null, vrCanvasSize = null) {
    const floorNum = state.activeFloor;
    const floorImg = floorPlanImgCache[floorNum];
    const pr = getPlanRect(rect, floorNum);
    const northDeg = 0;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 14);
    ctx.clip();

    if (floorImg) {
      ctx.drawImage(floorImg, rect.x, rect.y, rect.w, rect.h);
      ctx.fillStyle = 'rgba(9, 9, 11, 0.28)';
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    } else if (FLOOR_PLANS[floorNum]) {
      ctx.fillStyle = '#0f0f11';
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
      const pins = state.rooms
        .filter((r) => r.floor === floorNum)
        .map((r) => pinPos(pr, rect, r));
      drawVectorPlan(ctx, pr, FLOOR_PLANS[floorNum], rect, isVR, pins);
    } else {
      ctx.fillStyle = '#0f0f11';
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

      ctx.strokeStyle = 'rgba(238, 122, 69, 0.08)';
      ctx.lineWidth = 1;
      const step = isVR ? 32 : 20;
      for (let gx = rect.x; gx < rect.x + rect.w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, rect.y);
        ctx.lineTo(gx, rect.y + rect.h);
        ctx.stroke();
      }
      for (let gy = rect.y; gy < rect.y + rect.h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(rect.x, gy);
        ctx.lineTo(rect.x + rect.w, gy);
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = isVR ? 3 : 2;
      const padX = rect.w * 0.12;
      const padY = rect.h * 0.15;
      ctx.strokeRect(rect.x + padX, rect.y + padY, rect.w - padX * 2, rect.h - padY * 2);
    }

    const floorRooms = state.rooms.filter((r) => r.floor === floorNum);

    // Garis koneksi antar-ruangan berdasarkan Hotspot Navigasi
    ctx.strokeStyle = 'rgba(238, 122, 69, 0.45)';
    ctx.lineWidth = isVR ? 3.5 : 2;
    ctx.setLineDash([5, 4]);
    floorRooms.forEach((room) => {
      const [x1, y1] = pinPos(pr, rect, room);
      (room.hotspots || []).forEach((hs) => {
        if ((hs.type || 'nav') !== 'nav') return;
        const target = state.rooms.find((r) => r.id === hs.targetRoomId);
        if (target && target.floor === floorNum) {
          const [x2, y2] = pinPos(pr, rect, target);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      });
    });
    ctx.setLineDash([]);

    // Pin Ruangan & Kerucut Radar Arah Pandang Kepala
    floorRooms.forEach((room) => {
      const [px, py] = pinPos(pr, rect, room);
      const isActive = room.id === state.activeRoomId;
      if (isActive) activeId = room.id;

      if (isActive) {
        const coneRadius = isVR ? 54 : 38;
        const fovRad = THREE.MathUtils.degToRad(cameraFov || 75);
        const angleRad = THREE.MathUtils.degToRad(cameraYawDeg - 90 + northDeg + (room.headingOffset ?? ROOM_HEADING[room.id] ?? HEADING_OFFSET[floorNum] ?? 0) + (flipped[room.id] ? 180 : 0));

        const radarGrad = ctx.createRadialGradient(px, py, 2, px, py, coneRadius);
        radarGrad.addColorStop(0, 'rgba(238, 122, 69, 0.65)');
        radarGrad.addColorStop(1, 'rgba(238, 122, 69, 0.0)');

        ctx.fillStyle = radarGrad;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.arc(px, py, coneRadius, angleRad - fovRad / 2, angleRad + fovRad / 2);
        ctx.closePath();
        ctx.fill();
      }

      const pinRadius = isVR ? 13 : 8;
      ctx.beginPath();
      ctx.arc(px, py, pinRadius, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#ee7a45' : '#18181b';
      ctx.fill();
      ctx.lineWidth = isVR ? 3 : 2.2;
      ctx.strokeStyle = isActive ? '#ffffff' : '#94a3b8';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, isVR ? 4 : 2.5, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#09090b' : '#ee7a45';
      ctx.fill();

      if (isVR && vrButtonsOut && vrCanvasSize) {
        const hitR = 19;
        vrButtonsOut.push({
          type: 'room',
          roomId: room.id,
          uMin: (px - hitR) / vrCanvasSize.w,
          uMax: (px + hitR) / vrCanvasSize.w,
          vMin: 1 - (py + hitR) / vrCanvasSize.h,
          vMax: 1 - (py - hitR) / vrCanvasSize.h
        });
      }
    });

    // Label titik navigasi: hanya saat disorot mouse (di VR: titik yang sedang aktif)
    const labelRoom = isVR ? null : floorRooms.find((r) => r.id === hoveredRoomId); // di VR nama ada di judul panel
    if (labelRoom) {
      ctx.font = isVR ? 'bold 15px Instrument Sans, sans-serif' : '600 10px Instrument Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const boxW = ctx.measureText(labelRoom.name).width + 10;
      const boxH = isVR ? 22 : 16;
      const [px, py] = pinPos(pr, rect, labelRoom);
      const cx = Math.max(rect.x + boxW / 2 + 2, Math.min(px, rect.x + rect.w - boxW / 2 - 2));
      const top = py - boxH - (isVR ? 18 : 12);
      ctx.fillStyle = 'rgba(9, 9, 11, 0.92)';
      ctx.fillRect(cx - boxW / 2, top, boxW, boxH);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(labelRoom.name, cx, top + boxH / 2);
    }

    ctx.restore();
  }

  function bindHover(canvas) {
    if (canvas.dataset.hoverBound) return;
    canvas.dataset.hoverBound = '1';
    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const room = findRoomAtPoint(canvas, canvas.tourState, e.clientX - rect.left, e.clientY - rect.top);
      hoveredRoomId = room ? room.id : null;
      canvas.style.cursor = room ? 'pointer' : 'default';
    });
    canvas.addEventListener('pointerleave', () => { hoveredRoomId = null; });
  }

  function render2D(canvas, state, cameraYawDeg, cameraFov) {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === 0 || h === 0) return;
    canvas.tourState = state;
    bindHover(canvas);

    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    drawFloorPlan(ctx, { x: 6, y: 6, w: w - 12, h: h - 12 }, state, cameraYawDeg, cameraFov, false);
    ctx.restore();
  }

  function findRoomAtPoint(canvas, state, mx, my) {
    const rect = canvas.getBoundingClientRect();
    const area = { x: 6, y: 6, w: rect.width - 12, h: rect.height - 12 };
    const pr = getPlanRect(area, state.activeFloor);
    const floorRooms = state.rooms.filter((r) => r.floor === state.activeFloor);

    let nearest = null;
    let best = 15;
    floorRooms.forEach((room) => {
      const [px, py] = pinPos(pr, area, room);
      const d = Math.hypot(mx - px, my - py);
      if (d <= best) { nearest = room; best = d; }
    });
    return nearest;
  }

  return {
    preloadCustomFloorPlans,
    drawFloorPlan,
    render2D,
    findRoomAtPoint
  };
})();