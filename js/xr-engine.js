/**
 * Modul Mesin 3D Panorama 360°, WebXR (Oculus Rift S), dan Sensor Gerak (Gyroscope)
 */
window.XREngine = (function () {
  let scene, camera, renderer, sphereMesh, sphereMaterial;
  let hotspotGroup;
  let vrHudGroup, vrMinimapMesh, vrMinimapTexture;
  let vrMinimapButtons = [];
  let vrInfoPanelMesh, vrInfoPanelTexture;

  const textureCache = new Map();
  let maxCachedRoomTextures = 1;
  const mouseRaycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const tempMatrix = new THREE.Matrix4();

  let hoveredHotspotObj = null;
  let vrControllers = [];
  let currentXRSession = null;
  let panoramaRequestId = 0;
  const VR_MINIMAP_UPDATE_INTERVAL = 50;

  // Orientasi kamera & interaksi pointer
  let isUserInteracting = false;
  let pointerDownX = 0;
  let pointerDownY = 0;
  let pointerDownTime = 0;
  let editMode = false;
  let editTargetId = null;
  let lon = 0;
  let pointerDownLon = 0;
  let lat = 0;
  let pointerDownLat = 0;

  // Pelacakan gerakan perangkat / kepala (Gyroscope)
  let isGyroEnabled = false;
  let gyroInitialAlpha = null;
  let targetGyroLon = 0;
  let targetGyroLat = 0;

  // Callback terhubung ke app.js
  let callbacks = {
    getState: () => null,
    getActiveRoom: () => null,
    getRoomById: () => null,
    onNavigateRoom: () => {},
    onSelectFloor: () => {},
    onShowInfo: () => {},
    onHideInfo: () => {},
    onRenderMinimap: () => {},
    onToast: () => {},
    onEditSelect: () => {},
    onEditMoved: () => {},
    onVRSessionChange: () => {}
  };

  function yawPitchToVector3(yawDeg, pitchDeg, radius = 380) {
    const phi = THREE.MathUtils.degToRad(90 - pitchDeg);
    const theta = THREE.MathUtils.degToRad(yawDeg);
    return new THREE.Vector3(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  }

  /**
   * Panorama arsitektural cadangan apabila file di folder `assets/360/` belum diisi
   */
  function generateFallback360Texture(room) {
    const w = 2048;
    const h = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const theme = room.theme || { sky: '#0c4a6e', wall: '#26262b', accent: '#ee7a45', floor: '#0f172a' };

    const ceilingGrad = ctx.createLinearGradient(0, 0, 0, h * 0.5);
    ceilingGrad.addColorStop(0, '#090d16');
    ceilingGrad.addColorStop(0.45, theme.sky);
    ceilingGrad.addColorStop(1, theme.wall);
    ctx.fillStyle = ceilingGrad;
    ctx.fillRect(0, 0, w, h * 0.5);

    const floorGrad = ctx.createLinearGradient(0, h * 0.5, 0, h);
    floorGrad.addColorStop(0, theme.wall);
    floorGrad.addColorStop(0.15, theme.floor);
    floorGrad.addColorStop(1, '#030712');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, h * 0.5, w, h * 0.5);

    const horizonY = h * 0.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;

    for (let deg = 0; deg < 360; deg += 15) {
      const x = (deg / 360) * w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();

      if (deg % 90 === 45) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
        ctx.fillRect(x - 22, horizonY - 210, 44, 420);
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 22, horizonY - 210, 44, 420);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      }
    }

    const directions = [
      { deg: 0, dir: 'UTARA (0°)' },
      { deg: 90, dir: 'TIMUR (90°)' },
      { deg: 180, dir: 'SELATAN (180°)' },
      { deg: 270, dir: 'BARAT (270°)' }
    ];

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    directions.forEach((d) => {
      const norm = ((d.deg + 180) % 360) / 360;
      const cx = norm * w;
      const cy = horizonY - 55;

      ctx.fillStyle = 'rgba(9, 9, 11, 0.8)';
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(cx - 210, cy - 58, 420, 116, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = theme.accent;
      ctx.font = 'bold 16px Instrument Sans, sans-serif';
      ctx.fillText(`LANTAI ${room.floor} • ${d.dir}`, cx, cy - 28);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px Instrument Sans, sans-serif';
      ctx.fillText(room.name.toUpperCase(), cx, cy + 4);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '14px Instrument Sans, sans-serif';
      ctx.fillText(`File: ${room.imagePath}`, cx, cy + 34);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }

  /**
   * Memuat foto 360° langsung dari folder khusus (`assets/360/...`)
   */
  function loadRoomTexture(room, onLoaded) {
    const cacheKey = `${room.id}_${room.imagePath}`;
    if (textureCache.has(cacheKey)) {
      const cachedTexture = textureCache.get(cacheKey);
      textureCache.delete(cacheKey);
      textureCache.set(cacheKey, cachedTexture);
      onLoaded(cachedTexture);
      return;
    }

    if (room.imagePath) {
      const loader = new THREE.TextureLoader();
      loader.load(
        room.imagePath,
        (tex) => {
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          onLoaded(tex);
          cacheRoomTexture(cacheKey, tex);
        },
        undefined,
        () => {
          // Gunakan panorama cadangan jika file di assets/360/ belum tersedia
          const fallback = generateFallback360Texture(room);
          onLoaded(fallback);
          cacheRoomTexture(cacheKey, fallback);
        }
      );
    } else {
      const fallback = generateFallback360Texture(room);
      onLoaded(fallback);
      cacheRoomTexture(cacheKey, fallback);
    }
  }

  function cacheRoomTexture(cacheKey, texture) {
    const previousTexture = textureCache.get(cacheKey);
    if (previousTexture && previousTexture !== texture) {
      textureCache.delete(cacheKey);
      if (previousTexture !== sphereMaterial.map) previousTexture.dispose();
    }

    textureCache.set(cacheKey, texture);
    while (textureCache.size > maxCachedRoomTextures) {
      let oldestUnusedEntry = null;
      for (const entry of textureCache) {
        if (entry[1] !== sphereMaterial.map) {
          oldestUnusedEntry = entry;
          break;
        }
      }
      if (!oldestUnusedEntry) break;
      textureCache.delete(oldestUnusedEntry[0]);
      oldestUnusedEntry[1].dispose();
    }
  }

  // Arah pandang di ruangan tujuan: pakai arrivalYaw milik hotspot jika ada,
  // kalau tidak lanjutkan arah hotspot yang diklik (jalan lurus).
  function arrivalYawOf(hs) {
    if (typeof hs.arrivalYaw === 'number') return hs.arrivalYaw;
    return hs.yaw;
  }

  function applyRoomPanorama(room, onReady, startYaw) {
    // startYaw: arah pandang awal (derajat). Jika kosong, pakai yawOffset ruangan.
    lon = (typeof startYaw === 'number') ? startYaw : (room.yawOffset || 0);
    lat = 0;
    gyroInitialAlpha = null;

    const requestId = ++panoramaRequestId;
    loadRoomTexture(room, (tex) => {
      if (requestId !== panoramaRequestId) return;
      sphereMaterial.map = tex;
      sphereMaterial.needsUpdate = true;
      if (typeof onReady === 'function') onReady();
    });

    rebuildSceneHotspots(room);
  }

  function createHotspotBadgeTexture(labelText, hotspotType = 'nav', isHovered = false) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isInfo = hotspotType === 'info';
    const primaryColor = isInfo ? '#e7e5e0' : '#ee7a45';

    const cx = 256;
    const cy = 54;
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, Math.PI * 2);
    ctx.fillStyle = isHovered ? primaryColor : 'rgba(9, 9, 11, 0.9)';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = isHovered ? '#ffffff' : primaryColor;
    ctx.stroke();

    if (isInfo) {
      ctx.fillStyle = isHovered ? '#09090b' : '#e7e5e0';
      ctx.font = 'bold 44px Instrument Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('i', cx, cy + 2);
    } else {
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy + 7);
      ctx.lineTo(cx, cy - 11);
      ctx.lineTo(cx + 16, cy + 7);
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = isHovered ? '#09090b' : '#ee7a45';
      ctx.stroke();
    }

    const text = labelText || (isInfo ? 'Info Ruangan' : 'Pindah Ruangan');
    ctx.font = 'bold 23px Instrument Sans, sans-serif';
    const metrics = ctx.measureText(text);
    const pillW = Math.min(484, Math.max(190, metrics.width + 48));
    const pillH = 50;
    const pillX = cx - pillW / 2;
    const pillY = 112;

    ctx.fillStyle = isHovered ? primaryColor : 'rgba(9, 9, 11, 0.9)';
    ctx.strokeStyle = isHovered ? '#ffffff' : primaryColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 25);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isHovered ? '#09090b' : '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, pillY + pillH / 2 + 1, pillW - 28);

    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }

  function rebuildSceneHotspots(room) {
    while (hotspotGroup.children.length > 0) {
      const child = hotspotGroup.children[0];
      if (child.userData.normalTex) child.userData.normalTex.dispose();
      if (child.userData.hoverTex) child.userData.hoverTex.dispose();
      if (child.material) child.material.dispose();
      if (child.geometry) child.geometry.dispose();
      hotspotGroup.remove(child);
    }
    hoveredHotspotObj = null;

    if (!room || !room.hotspots) return;

    room.hotspots.forEach((hs) => {
      const hsType = hs.type || 'nav';
      let displayLabel = '';

      if (hsType === 'info') {
        displayLabel = hs.title || 'Informasi Ruangan';
      } else {
        const targetRoom = callbacks.getRoomById(hs.targetRoomId);
        if (!targetRoom) return;
        displayLabel = hs.label && hs.label.trim() ? hs.label : `Ke ${targetRoom.name}`;
      }

      const normalTex = createHotspotBadgeTexture(displayLabel, hsType, false);
      const hoverTex = createHotspotBadgeTexture(displayLabel, hsType, true);

      const geo = new THREE.PlaneGeometry(76, 28.5);
      const mat = new THREE.MeshBasicMaterial({
        map: normalTex,
        transparent: true,
        depthTest: false,
        side: THREE.DoubleSide
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(yawPitchToVector3(hs.yaw, hs.pitch, 380));
      mesh.lookAt(0, 0, 0);

      mesh.userData = {
        isHotspot: true,
        hotspotType: hsType,
        hotspotData: hs,
        baseY: mesh.position.y,
        normalTex: normalTex,
        hoverTex: hoverTex
      };

      hotspotGroup.add(mesh);
    });
  }

  // ===========================================================================
  // PANEL 3D MENGAMBANG DI DALAM VR (PETA DENAH HUD & KARTU INFORMASI)
  // ===========================================================================
  function initVRPanels() {
    vrHudGroup = new THREE.Group();
    // Peta kecil di kanan bawah pandangan, menempel pada kamera (ikut gerakan kepala)
    vrHudGroup.position.set(0.38, -0.27, -1.2);
    vrHudGroup.rotation.set(-0.18, -0.28, 0); // sedikit menghadap ke mata
    vrHudGroup.visible = false;

    const hudCanvas = document.createElement('canvas');
    hudCanvas.width = 420;
    hudCanvas.height = 560;
    vrMinimapTexture = new THREE.CanvasTexture(hudCanvas);
    vrMinimapTexture.minFilter = THREE.LinearFilter;

    vrMinimapMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.24, 0.32), // ubah di sini untuk memperbesar/memperkecil peta VR
      new THREE.MeshBasicMaterial({ map: vrMinimapTexture, transparent: true, side: THREE.DoubleSide, depthTest: false })
    );
    vrMinimapMesh.renderOrder = 10;
    vrMinimapMesh.userData = { isVRMinimap: true, canvas: hudCanvas };
    vrHudGroup.add(vrMinimapMesh);

    const infoCanvas = document.createElement('canvas');
    infoCanvas.width = 640;
    infoCanvas.height = 360;
    vrInfoPanelTexture = new THREE.CanvasTexture(infoCanvas);
    vrInfoPanelTexture.minFilter = THREE.LinearFilter;

    vrInfoPanelMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.05, 0.59),
      new THREE.MeshBasicMaterial({ map: vrInfoPanelTexture, transparent: true, side: THREE.DoubleSide })
    );
    // Kartu info tetap diam di ruangan, pada posisi semula
    vrInfoPanelMesh.position.set(0, -0.12, -1.81);
    vrInfoPanelMesh.rotation.x = -0.1;
    vrInfoPanelMesh.visible = false;
    vrInfoPanelMesh.userData = { isVRInfoPanel: true, canvas: infoCanvas };
    scene.add(vrInfoPanelMesh);

    camera.add(vrHudGroup);
    scene.add(camera); // kamera harus ada di scene agar peta yang menempel ikut digambar
  }

  function showVRInfoPanel(infoData) {
    if (!vrInfoPanelMesh || !renderer || !renderer.xr.isPresenting) return;
    const canvas = vrInfoPanelMesh.userData.canvas;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(9, 9, 11, 0.95)';
    ctx.strokeStyle = '#e7e5e0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(6, 6, w - 12, h - 12, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(231, 229, 224, 0.25)';
    ctx.beginPath();
    ctx.roundRect(28, 24, 240, 32, 12);
    ctx.fill();
    ctx.fillStyle = '#e7e5e0';
    ctx.font = 'bold 16px Instrument Sans, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText((infoData.category || 'INFORMASI').toUpperCase(), 42, 46);

    ctx.fillStyle = '#27272a';
    ctx.beginPath();
    ctx.roundRect(w - 115, 22, 86, 36, 12);
    ctx.fill();
    ctx.fillStyle = '#f4f4f5';
    ctx.font = 'bold 16px Instrument Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Tutup ✕', w - 72, 45);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px Instrument Sans, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(infoData.title || 'Informasi Ruangan', 28, 94, w - 56);

    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(28, 114);
    ctx.lineTo(w - 28, 114);
    ctx.stroke();

    ctx.fillStyle = '#d4d4d8';
    ctx.font = '20px Instrument Sans, sans-serif';
    const words = (infoData.description || '').split(' ');
    let line = '';
    let y = 148;
    const maxW = w - 56;
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' ';
      if (ctx.measureText(testLine).width > maxW && i > 0) {
        ctx.fillText(line, 28, y);
        line = words[i] + ' ';
        y += 30;
        if (y > h - 28) break;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 28, y);

    vrInfoPanelTexture.needsUpdate = true;
    vrInfoPanelMesh.visible = true;
  }

  function hideVRInfoPanel() {
    if (vrInfoPanelMesh) vrInfoPanelMesh.visible = false;
  }

  function updateVRMinimapTexture(currentYawDeg) {
    if (!vrMinimapMesh || !vrHudGroup.visible) return;
    const state = callbacks.getState();
    if (!state) return;

    const canvas = vrMinimapMesh.userData.canvas;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(9, 9, 11, 0.92)';
    ctx.strokeStyle = 'rgba(238, 122, 69, 0.75)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(4, 4, w - 8, h - 8, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ee7a45';
    ctx.font = 'bold 22px Instrument Sans, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`LANTAI ${state.activeFloor}`, 22, 41);

    // Nama posisi saat ini di bawah judul, agar tidak menutupi denah
    const current = callbacks.getActiveRoom();
    if (current) {
      ctx.fillStyle = '#e4e4e7';
      ctx.font = '600 17px Instrument Sans, sans-serif';
      ctx.fillText(current.name, 22, 70, w - 44);
    }

    vrMinimapButtons = [];
    [1, 2].forEach((fl, idx) => {
      const bx = w - 144 + idx * 64;
      const by = 16;
      const bw = 56;
      const bh = 34;
      const active = state.activeFloor === fl;

      ctx.fillStyle = active ? '#ee7a45' : '#27272a';
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 10);
      ctx.fill();

      ctx.fillStyle = active ? '#09090b' : '#e4e4e7';
      ctx.font = 'bold 15px Instrument Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Lt.${fl}`, bx + bw / 2, by + 23);

      vrMinimapButtons.push({
        type: 'floor',
        floor: fl,
        uMin: bx / w,
        uMax: (bx + bw) / w,
        vMin: 1 - (by + bh) / h,
        vMax: 1 - by / h
      });
    });

    window.MinimapModule.drawFloorPlan(
      ctx,
      { x: 12, y: 82, w: w - 24, h: h - 94 },
      state,
      currentYawDeg,
      camera ? camera.fov : 75,
      true,
      vrMinimapButtons,
      { w, h }
    );
    vrMinimapTexture.needsUpdate = true;
  }

  // ===========================================================================
  // CONTROLLERS OCULUS RIFT S & INTERAKSI POINTER
  // ===========================================================================
  function setupVRControllers() {
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -5)
    ]);
    const lineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });

    for (let i = 0; i < 2; i++) {
      const controller = renderer.xr.getController(i);
      const laser = new THREE.Line(lineGeo, lineMat);
      laser.scale.z = 80;
      controller.add(laser);

      controller.addEventListener('selectstart', () => handleVRControllerSelect(controller));
      scene.add(controller);
      vrControllers.push(controller);
    }
  }

  function getVRControllerRaycaster(controller) {
    tempMatrix.identity().extractRotation(controller.matrixWorld);
    const raycaster = new THREE.Raycaster();
    raycaster.ray.origin.setFromMatrixPosition(controller.matrixWorld);
    raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);
    return raycaster;
  }

  function handleVRControllerSelect(controller) {
    const raycaster = getVRControllerRaycaster(controller);

    if (vrInfoPanelMesh && vrInfoPanelMesh.visible) {
      const infoPanelHits = raycaster.intersectObject(vrInfoPanelMesh);
      if (infoPanelHits.length > 0) {
        callbacks.onHideInfo();
        return;
      }
    }

    if (vrHudGroup && vrHudGroup.visible && vrMinimapMesh) {
      const mapHits = raycaster.intersectObject(vrMinimapMesh);
      if (mapHits.length > 0 && mapHits[0].uv) {
        const uv = mapHits[0].uv;
        for (const btn of vrMinimapButtons) {
          if (uv.x >= btn.uMin && uv.x <= btn.uMax && uv.y >= btn.vMin && uv.y <= btn.vMax) {
            if (btn.type === 'floor') {
              callbacks.onSelectFloor(btn.floor);
            } else if (btn.type === 'room') {
              callbacks.onNavigateRoom(btn.roomId, true);
            }
            return;
          }
        }
        return;
      }
    }

    const hotspotHits = raycaster.intersectObjects(hotspotGroup.children);
    if (hotspotHits.length > 0) {
      const userData = hotspotHits[0].object.userData;
      if (userData.hotspotType === 'info') {
        callbacks.onShowInfo(userData.hotspotData);
      } else if (userData.hotspotData && userData.hotspotData.targetRoomId) {
        callbacks.onNavigateRoom(userData.hotspotData.targetRoomId, true, arrivalYawOf(userData.hotspotData));
      }
    }
  }

  function updateVRControllerHover() {
    let vrHoveredMesh = null;
    for (const controller of vrControllers) {
      const raycaster = getVRControllerRaycaster(controller);
      const hits = raycaster.intersectObjects(hotspotGroup.children);
      if (hits.length > 0) {
        vrHoveredMesh = hits[0].object;
        break;
      }
    }
    hotspotGroup.children.forEach((mesh) => {
      const isHover = mesh === vrHoveredMesh;
      mesh.material.map = isHover ? mesh.userData.hoverTex : mesh.userData.normalTex;
      mesh.scale.setScalar(isHover ? 1.14 : 1.0);
    });
  }

  // ----- Mode penempatan titik (dipakai lewat ?edit di URL) -----
  function findHotspotMesh(id) {
    return hotspotGroup.children.find((m) => m.userData.hotspotData && m.userData.hotspotData.id === id);
  }

  function setEditMode(on) { editMode = !!on; }

  function setEditTarget(id) {
    editTargetId = id;
    hotspotGroup.children.forEach((m) => {
      m.userData.baseScale = (m.userData.hotspotData && m.userData.hotspotData.id === id) ? 1.18 : 1;
      m.scale.setScalar(m.userData.baseScale);
    });
  }

  function moveHotspot(id, yaw, pitch) {
    const mesh = findHotspotMesh(id);
    if (!mesh) return;
    mesh.userData.hotspotData.yaw = yaw;
    mesh.userData.hotspotData.pitch = pitch;
    mesh.position.copy(yawPitchToVector3(yaw, pitch, 380));
    mesh.lookAt(0, 0, 0);
  }

  function rayToYawPitch(dir) {
    const d = dir.clone().normalize();
    let yaw = THREE.MathUtils.radToDeg(Math.atan2(d.z, d.x));
    if (yaw < 0) yaw += 360;
    const pitch = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(d.y, -1, 1)));
    return { yaw: Math.round(yaw), pitch: Math.round(pitch) };
  }

  function bindPointerEvents(container) {
    container.addEventListener('pointerdown', (e) => {
      if (e.isPrimary === false) return;
      isUserInteracting = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      pointerDownTime = performance.now();
      pointerDownLon = lon;
      pointerDownLat = lat;
    });

    window.addEventListener('pointermove', (e) => {
      if (e.isPrimary === false) return;

      if (!renderer.xr.isPresenting) {
        pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
        mouseRaycaster.setFromCamera(pointerNDC, camera);

        const hits = mouseRaycaster.intersectObjects(hotspotGroup.children);
        const hitObj = hits.length > 0 ? hits[0].object : null;

        if (hoveredHotspotObj !== hitObj) {
          if (hoveredHotspotObj) {
            hoveredHotspotObj.material.map = hoveredHotspotObj.userData.normalTex;
            hoveredHotspotObj.scale.setScalar(hoveredHotspotObj.userData.baseScale || 1.0);
          }
          hoveredHotspotObj = hitObj;
          if (hoveredHotspotObj) {
            hoveredHotspotObj.material.map = hoveredHotspotObj.userData.hoverTex;
            hoveredHotspotObj.scale.setScalar(1.12);
            container.style.cursor = 'pointer';
          } else {
            container.style.cursor = 'grab';
          }
        }
      }

      if (!isUserInteracting) return;
      const sensitivity = 0.14 * (camera.fov / 75);
      lon = (pointerDownX - e.clientX) * sensitivity + pointerDownLon;
      lat = (e.clientY - pointerDownY) * sensitivity + pointerDownLat;
    });

    window.addEventListener('pointerup', (e) => {
      if (e.isPrimary === false || !isUserInteracting) return;
      isUserInteracting = false;

      const moveDist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      const elapsed = performance.now() - pointerDownTime;

      if (moveDist < 6 && elapsed < 350) {
        pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
        mouseRaycaster.setFromCamera(pointerNDC, camera);

        const hsHits = mouseRaycaster.intersectObjects(hotspotGroup.children);

        if (editMode) {
          if (hsHits.length > 0) {
            const hd = hsHits[0].object.userData.hotspotData;
            if (hd) callbacks.onEditSelect(hd.id);
          } else if (editTargetId) {
            const pos = rayToYawPitch(mouseRaycaster.ray.direction);
            moveHotspot(editTargetId, pos.yaw, pos.pitch);
            callbacks.onEditMoved(editTargetId, pos.yaw, pos.pitch);
          }
          return;
        }

        if (hsHits.length > 0) {
          const userData = hsHits[0].object.userData;
          if (userData.hotspotType === 'info') {
            callbacks.onShowInfo(userData.hotspotData);
          } else if (userData.hotspotData && userData.hotspotData.targetRoomId) {
            callbacks.onNavigateRoom(userData.hotspotData.targetRoomId, false, arrivalYawOf(userData.hotspotData));
          }
        }
      }
    });

    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      const nextFov = THREE.MathUtils.clamp(camera.fov + e.deltaY * 0.04, 45, 110);
      setFOV(Math.round(nextFov));
    }, { passive: false });
  }

  // ===========================================================================
  // PELACAKAN SENSOR GERAK (GYROSCOPE) & SESI WEBXR OCULUS RIFT S
  // ===========================================================================
  function handleDeviceOrientation(event) {
    if (!isGyroEnabled || (renderer && renderer.xr.isPresenting)) return;
    if (event.alpha === null || event.beta === null) return;

    if (gyroInitialAlpha === null) {
      gyroInitialAlpha = event.alpha;
    }

    const activeRoom = callbacks.getActiveRoom();
    const roomOffset = activeRoom ? (activeRoom.yawOffset || 0) : 0;
    const deltaAlpha = event.alpha - gyroInitialAlpha;
    targetGyroLon = roomOffset - deltaAlpha;

    const rawPitch = event.beta - 90;
    targetGyroLat = THREE.MathUtils.clamp(rawPitch, -80, 80);
  }

  async function toggleGyro() {
    if (isGyroEnabled) {
      isGyroEnabled = false;
      gyroInitialAlpha = null;
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      callbacks.onToast('Pelacakan sensor gerak (Gyroscope) dimatikan.', 'info');
      return false;
    }

    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const response = await DeviceOrientationEvent.requestPermission();
        if (response !== 'granted') {
          callbacks.onToast('Izin sensor gerak ditolak oleh perangkat.', 'error');
          return false;
        }
      } catch {
        callbacks.onToast('Gagal meminta izin sensor gerak.', 'error');
        return false;
      }
    }

    isGyroEnabled = true;
    gyroInitialAlpha = null;
    window.addEventListener('deviceorientation', handleDeviceOrientation);
    callbacks.onToast('Sensor gerak aktif! Gambar 360° mengikuti gerakan perangkat/kepala.', 'success');
    return true;
  }

  async function toggleVRSession() {
    if (currentXRSession) {
      await currentXRSession.end();
      return;
    }
    if (!('xr' in navigator)) {
      callbacks.onToast('Gunakan browser Chrome atau Edge desktop untuk Oculus Rift S.', 'error');
      return;
    }
    try {
      const supported = await navigator.xr.isSessionSupported('immersive-vr');
      if (!supported) {
        callbacks.onToast('Headset Oculus Rift S tidak terdeteksi. Pastikan Oculus PC App aktif.', 'warning');
        return;
      }

      const session = await navigator.xr.requestSession('immersive-vr', {
        optionalFeatures: ['local-floor']
      });
      currentXRSession = session;
      callbacks.onVRSessionChange(true);
      if (vrHudGroup) vrHudGroup.visible = true;

      session.addEventListener('end', () => {
        currentXRSession = null;
        callbacks.onVRSessionChange(false);
        if (vrHudGroup) vrHudGroup.visible = false;
        if (vrInfoPanelMesh) vrInfoPanelMesh.visible = false;
        callbacks.onToast('Sesi VR Oculus Rift S selesai.', 'info');
      });

      await renderer.xr.setSession(session);
    } catch (err) {
      callbacks.onToast('Gagal memulai WebXR: ' + (err.message || 'Periksa koneksi Rift S'), 'error');
    }
  }

  function setFOV(fov) {
    if (!camera) return;
    camera.fov = fov;
    camera.updateProjectionMatrix();
    const fovSlider = document.getElementById('fov-slider');
    const fovValue = document.getElementById('fov-value');
    if (fovSlider) fovSlider.value = fov;
    if (fovValue) fovValue.textContent = fov + '°';
  }

  function resetView() {
    const room = callbacks.getActiveRoom();
    lon = room ? (room.yawOffset || 0) : 0;
    lat = 0;
    gyroInitialAlpha = null;
    setFOV(75);
  }

  function isPresentingXR() {
    return !!(renderer && renderer.xr.isPresenting);
  }

  function init(container, userCallbacks) {
    callbacks = Object.assign(callbacks, userCallbacks);
    const isLowPowerDevice = window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches;
    maxCachedRoomTextures = isLowPowerDevice ? 1 : 2;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);

    renderer = new THREE.WebGLRenderer({
      antialias: !isLowPowerDevice,
      powerPreference: isLowPowerDevice ? 'low-power' : 'high-performance'
    });
    renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      currentXRSession = null;
      if (vrHudGroup) vrHudGroup.visible = false;
      if (vrInfoPanelMesh) vrInfoPanelMesh.visible = false;
      callbacks.onVRSessionChange(false);
      callbacks.onToast('GPU terputus sementara (Context Lost), sedang memulihkan...', 'error');
    }, false);

    renderer.domElement.addEventListener('webglcontextrestored', () => {
      const activeRoom = callbacks.getActiveRoom();
      if (sphereMaterial && sphereMaterial.map) sphereMaterial.map.needsUpdate = true;
      if (vrMinimapTexture) vrMinimapTexture.needsUpdate = true;
      if (vrInfoPanelTexture) vrInfoPanelTexture.needsUpdate = true;
      if (activeRoom) rebuildSceneHotspots(activeRoom);
      callbacks.onToast('Tampilan grafis berhasil dipulihkan.', 'success');
    }, false);

    const maxPixelRatio = isLowPowerDevice ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.xr.enabled = true;
    renderer.xr.setReferenceSpaceType('local');
    container.appendChild(renderer.domElement);

    const sphereGeo = new THREE.SphereGeometry(500, 72, 48);
    sphereGeo.scale(-1, 1, 1);
    sphereMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    sphereMesh = new THREE.Mesh(sphereGeo, sphereMaterial);
    scene.add(sphereMesh);

    hotspotGroup = new THREE.Group();
    scene.add(hotspotGroup);

    initVRPanels();
    setupVRControllers();
    bindPointerEvents(container);

    window.addEventListener('resize', () => {
      if (!renderer.xr.isPresenting) {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
      }
    });

    let lastVRMinimapUpdate = -VR_MINIMAP_UPDATE_INTERVAL;
    let lastMinimapUpdate = -VR_MINIMAP_UPDATE_INTERVAL;
    let lastFrameTime = 0;
    const targetFrameInterval = isLowPowerDevice ? 1000 / 30 : 1000 / 60;
    renderer.setAnimationLoop((time) => {
      const isXRPresenting = renderer.xr.isPresenting;
      if (!isXRPresenting) {
        if (time - lastFrameTime < targetFrameInterval) return;
        lastFrameTime = time;
      }

      hotspotGroup.children.forEach((mesh, i) => {
        mesh.position.y = mesh.userData.baseY + Math.sin(time * 0.004 + i) * 0.06;
      });

      let activeYawDeg = lon;

      if (isXRPresenting) {
        const xrCam = renderer.xr.getCamera(camera);
        const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(xrCam.quaternion);
        activeYawDeg = THREE.MathUtils.radToDeg(Math.atan2(forward.z, forward.x));

        updateVRControllerHover();
        if (time - lastVRMinimapUpdate >= VR_MINIMAP_UPDATE_INTERVAL) {
          updateVRMinimapTexture(activeYawDeg);
          lastVRMinimapUpdate = time;
        }
      } else {
        if (isGyroEnabled && gyroInitialAlpha !== null && !isUserInteracting) {
          lon += (targetGyroLon - lon) * 0.14;
          lat += (targetGyroLat - lat) * 0.14;
        }

        lat = Math.max(-85, Math.min(85, lat));
        const phi = THREE.MathUtils.degToRad(90 - lat);
        const theta = THREE.MathUtils.degToRad(lon);

        camera.lookAt(
          500 * Math.sin(phi) * Math.cos(theta),
          500 * Math.cos(phi),
          500 * Math.sin(phi) * Math.sin(theta)
        );
      }

      if (!isXRPresenting && time - lastMinimapUpdate >= VR_MINIMAP_UPDATE_INTERVAL) {
        callbacks.onRenderMinimap(activeYawDeg, camera.fov);
        lastMinimapUpdate = time;
      }
      renderer.render(scene, camera);
    });
  }

  return {
    init,
    applyRoomPanorama,
    showVRInfoPanel,
    hideVRInfoPanel,
    toggleGyro,
    toggleVRSession,
    setFOV,
    resetView,
    setEditMode,
    setEditTarget,
    isPresentingXR
  };
})();