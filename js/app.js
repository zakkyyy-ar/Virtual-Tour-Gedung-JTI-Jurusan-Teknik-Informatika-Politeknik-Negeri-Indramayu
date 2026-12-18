/**
 * Pengendali Utama Aplikasi Virtual Tour Gedung 360° (Mode User VR)
 */
(function () {
  const config = window.TOUR_CONFIG;
  const tourState = {
    activeRoomId: config.initialRoomId || config.rooms[0].id,
    activeFloor: 1,
    rooms: config.rooms
  };

  // Referensi Elemen DOM
  const container = document.getElementById('viewer-container');
  const transitionOverlay = document.getElementById('transition-overlay');
  const toastBox = document.getElementById('toast-box');
  const toastMessage = document.getElementById('toast-message');
  const toastDot = document.getElementById('toast-dot');

  const headerRoomName = document.getElementById('header-room-name');
  const headerFloorLabel = document.getElementById('header-floor-label');
  const headerRoomDesc = document.getElementById('header-room-desc');
  const btnToggleGyro = document.getElementById('btn-toggle-gyro');
  const gyroBtnLabel = document.getElementById('gyro-btn-label');

  const minimapPanel = document.getElementById('minimap-panel');
  const minimapCanvasWrapper = document.getElementById('minimap-canvas-wrapper');
  const minimapCanvas = document.getElementById('minimap-canvas');
  const btnExpandMap = document.getElementById('btn-expand-map');
  const btnHideMap = document.getElementById('btn-hide-map');
  const btnShowMap = document.getElementById('btn-show-map');
  const floorTabBtns = document.querySelectorAll('.floor-tab-btn');

  const infoCardPopup = document.getElementById('info-card-popup');
  const infoCardCategory = document.getElementById('info-card-category');
  const infoCardTitle = document.getElementById('info-card-title');
  const infoCardDesc = document.getElementById('info-card-desc');
  const btnCloseInfoCard = document.getElementById('btn-close-info-card');

  const quickRoomPills = document.getElementById('quick-room-pills');
  const fovSlider = document.getElementById('fov-slider');
  const btnResetView = document.getElementById('btn-reset-view');

  const btnEnterVR = document.getElementById('btn-enter-vr');
  const btnEnterVRLabel = document.getElementById('btn-enter-vr-label');
  const vrStatusBadge = document.getElementById('vr-status-badge');
  const vrStatusDot = document.getElementById('vr-status-dot');
  const vrStatusText = document.getElementById('vr-status-text');

  const loadingScreen = document.getElementById('loading-screen');
  const loadingTitle = document.getElementById('loading-title');
  const hintCard = document.getElementById('hint-card');
  const btnCloseHint = document.getElementById('btn-close-hint');
  const HINT_KEY = 'tour-hint-seen';

  let isMapExpanded = false;
  let firstPanoramaReady = false;
  let toastTimeout = null;

  function hideHint() {
    hintCard.classList.add('hidden');
    try { localStorage.setItem(HINT_KEY, '1'); } catch (e) { /* abaikan jika penyimpanan diblokir */ }
  }

  function showHintOnce() {
    let seen = false;
    try { seen = localStorage.getItem(HINT_KEY) === '1'; } catch (e) { /* abaikan */ }
    if (seen) return;
    hintCard.classList.remove('hidden');
    setTimeout(hideHint, 12000);
  }

  function onPanoramaReady() {
    if (firstPanoramaReady) return;
    firstPanoramaReady = true;
    loadingScreen.classList.add('is-done');
    setTimeout(() => loadingScreen.classList.add('hidden'), 320);
    showHintOnce();
  }

  function showToast(msg, type = 'info') {
    toastMessage.textContent = msg;
    toastDot.className = 'status-dot' + (type === 'success' ? ' ok' : type === 'error' ? ' err' : '');
    if (type === 'info') toastDot.style.background = 'var(--accent)'; else toastDot.style.background = '';
    toastBox.classList.remove('opacity-0', '-translate-y-2');
    toastBox.classList.add('opacity-100', 'translate-y-0');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBox.classList.remove('opacity-100', 'translate-y-0');
      toastBox.classList.add('opacity-0', '-translate-y-2');
    }, 3500);
  }

  function getActiveRoom() {
    return tourState.rooms.find((r) => r.id === tourState.activeRoomId) || tourState.rooms[0];
  }

  function getRoomById(id) {
    return tourState.rooms.find((r) => r.id === id);
  }

  function showInfoCard(infoData) {
    if (!infoData) return;
    infoCardCategory.textContent = infoData.category || 'Informasi ruangan';
    infoCardTitle.textContent = infoData.title || 'Detail ruangan';
    infoCardDesc.textContent = infoData.description || '';
    infoCardPopup.classList.remove('hidden');

    window.XREngine.showVRInfoPanel(infoData);
  }

  function hideInfoCard() {
    infoCardPopup.classList.add('hidden');
    window.XREngine.hideVRInfoPanel();
  }

  function navigateToRoom(roomId, instant = false, startYaw) {
    const targetRoom = getRoomById(roomId);
    if (!targetRoom) return;
    hideInfoCard();

    const applyRoomSwitch = () => {
      tourState.activeRoomId = targetRoom.id;
      tourState.activeFloor = targetRoom.floor;

      window.XREngine.applyRoomPanorama(targetRoom, onPanoramaReady, startYaw);
      syncUI();

      if (!instant) {
        setTimeout(() => {
          transitionOverlay.classList.remove('opacity-100');
          transitionOverlay.classList.add('opacity-0');
        }, 80);
      }
    };

    if (instant || window.XREngine.isPresentingXR()) {
      applyRoomSwitch();
    } else {
      transitionOverlay.classList.remove('opacity-0');
      transitionOverlay.classList.add('opacity-100');
      setTimeout(applyRoomSwitch, 220);
    }
  }

  // ----- Mode penempatan titik: buka index.html?edit -----
  const isEditMode = new URLSearchParams(location.search).has('edit');
  let editPanel = null;
  let editSelectedId = null;

  function buildEditPanel() {
    editPanel = document.createElement('section');
    editPanel.className = 'fixed top-20 left-3 sm:left-4 z-30 w-[290px] max-w-[calc(100vw-24px)] panel overflow-hidden';
    editPanel.innerHTML = '<div class="panel-head px-4 h-11 flex items-center"><span class="text-sm font-semibold text-white">Penempatan titik</span></div>' +
      '<p class="px-4 pt-3 text-xs leading-relaxed" style="color:var(--text-2)">Pilih titik di daftar atau klik titiknya di panorama, lalu klik posisi barunya.</p>' +
      '<div id="edit-list" class="p-2 max-h-[40vh] overflow-y-auto"></div>' +
      '<div class="panel-foot p-3"><button id="edit-copy" type="button" class="btn btn-primary w-full justify-center">Salin posisi ruangan ini</button></div>';
    document.body.appendChild(editPanel);
    document.getElementById('edit-copy').addEventListener('click', copyEditData);
  }

  function renderEditList() {
    if (!editPanel) return;
    const room = getActiveRoom();
    const list = document.getElementById('edit-list');
    list.innerHTML = '';
    (room.hotspots || []).forEach((hs) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill w-full text-left flex items-center justify-between gap-3' + (hs.id === editSelectedId ? ' is-active' : '');
      const name = hs.type === 'info' ? (hs.title || 'Informasi') : (hs.label || hs.targetRoomId);
      btn.innerHTML = '<span class="truncate"></span><span class="meta shrink-0"></span>';
      btn.children[0].textContent = (hs.type === 'info' ? 'Info: ' : 'Pin: ') + name;
      btn.children[1].textContent = Math.round(hs.yaw) + '° / ' + Math.round(hs.pitch) + '°';
      btn.addEventListener('click', () => selectEditTarget(hs.id));
      list.appendChild(btn);
    });
  }

  function selectEditTarget(id) {
    editSelectedId = id;
    window.XREngine.setEditTarget(id);
    renderEditList();
  }

  function copyEditData() {
    const room = getActiveRoom();
    const lines = ['// ' + room.id].concat((room.hotspots || []).map((h) => h.id + ': yaw ' + Math.round(h.yaw) + ', pitch ' + Math.round(h.pitch)));
    const text = lines.join('\n');
    const done = () => showToast('Posisi disalin. Tempel ke chat atau tour-data.js', 'success');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => window.prompt('Salin teks ini:', text));
    else window.prompt('Salin teks ini:', text);
  }

  function syncUI() {
    if (isEditMode) { editSelectedId = null; setTimeout(() => { window.XREngine.setEditTarget(null); renderEditList(); }, 0); }
    const activeRoom = getActiveRoom();
    if (!activeRoom) return;

    headerRoomName.textContent = activeRoom.name;
    headerFloorLabel.textContent = `Lantai ${activeRoom.floor}`;
    headerRoomDesc.textContent = activeRoom.description || 'Area gedung terhubung virtual tour';

    floorTabBtns.forEach((btn) => {
      btn.classList.toggle('is-active', parseInt(btn.dataset.floor, 10) === tourState.activeFloor);
    });

    quickRoomPills.innerHTML = '';
    tourState.rooms.forEach((room) => {
      const isActive = room.id === activeRoom.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill' + (isActive ? ' is-active' : '');
      btn.textContent = room.name;
      btn.title = `${room.name}, Lantai ${room.floor}`;
      btn.addEventListener('click', () => navigateToRoom(room.id));
      quickRoomPills.appendChild(btn);
    });
  }

  async function checkWebXRSupport() {
    vrStatusBadge.classList.remove('hidden');
    vrStatusBadge.classList.add('inline-flex');

    if (!('xr' in navigator)) {
      vrStatusDot.className = 'status-dot err';
      vrStatusText.textContent = 'WebXR tidak tersedia';
      return;
    }
    try {
      const supported = await navigator.xr.isSessionSupported('immersive-vr');
      if (supported) {
        vrStatusDot.className = 'status-dot ok';
        vrStatusText.textContent = 'Oculus Rift S siap';
      } else {
        vrStatusDot.className = 'status-dot';
        vrStatusText.textContent = 'Headset VR belum terhubung';
      }
    } catch {
      vrStatusDot.className = 'status-dot';
      vrStatusText.textContent = 'Perlu HTTPS atau localhost';
    }
  }

  function bindEvents() {
    btnToggleGyro.addEventListener('click', async () => {
      const active = await window.XREngine.toggleGyro();
      gyroBtnLabel.textContent = active ? 'Sensor gerak aktif' : 'Sensor gerak mati';
      btnToggleGyro.classList.toggle('is-on', active);
    });

    btnCloseInfoCard.addEventListener('click', hideInfoCard);
    btnCloseHint.addEventListener('click', hideHint);
    container.addEventListener('pointerdown', () => { if (!hintCard.classList.contains('hidden')) hideHint(); });

    floorTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tourState.activeFloor = parseInt(btn.dataset.floor, 10);
        syncUI();
      });
    });

    btnExpandMap.addEventListener('click', () => {
      isMapExpanded = !isMapExpanded;
      minimapPanel.classList.toggle('w-[264px]', !isMapExpanded);
      minimapPanel.classList.toggle('sm:w-[316px]', !isMapExpanded);
      minimapPanel.classList.toggle('w-[340px]', isMapExpanded);
      minimapPanel.classList.toggle('sm:w-[450px]', isMapExpanded);
      minimapCanvasWrapper.classList.toggle('h-[215px]', !isMapExpanded);
      minimapCanvasWrapper.classList.toggle('h-[310px]', isMapExpanded);
    });

    btnHideMap.addEventListener('click', () => {
      minimapPanel.classList.add('hidden');
      btnShowMap.classList.remove('hidden');
    });

    btnShowMap.addEventListener('click', () => {
      minimapPanel.classList.remove('hidden');
      btnShowMap.classList.add('hidden');
    });

    minimapCanvas.addEventListener('pointerdown', (e) => {
      const rect = minimapCanvas.getBoundingClientRect();
      const clickedRoom = window.MinimapModule.findRoomAtPoint(
        minimapCanvas,
        tourState,
        e.clientX - rect.left,
        e.clientY - rect.top
      );
      if (clickedRoom) {
        navigateToRoom(clickedRoom.id);
      }
    });

    fovSlider.addEventListener('input', (e) => {
      window.XREngine.setFOV(parseInt(e.target.value, 10));
    });

    btnResetView.addEventListener('click', () => {
      window.XREngine.resetView();
    });

    btnEnterVR.addEventListener('click', () => {
      window.XREngine.toggleVRSession();
    });
  }

  window.addEventListener('load', () => {
    window.MinimapModule.preloadCustomFloorPlans();

    window.XREngine.init(container, {
      getState: () => tourState,
      getActiveRoom,
      getRoomById,
      onNavigateRoom: navigateToRoom,
      onSelectFloor: (fl) => {
        tourState.activeFloor = fl;
        syncUI();
      },
      onShowInfo: showInfoCard,
      onHideInfo: hideInfoCard,
      onRenderMinimap: (yawDeg, fov) => {
        window.MinimapModule.render2D(minimapCanvas, tourState, yawDeg, fov);
      },
      onToast: showToast,
      onEditSelect: selectEditTarget,
      onEditMoved: () => renderEditList(),
      onVRSessionChange: (isPresenting) => {
        btnEnterVRLabel.textContent = isPresenting ? 'Keluar VR' : 'Enter VR';
      }
    });

    loadingTitle.textContent = config.buildingName || 'Virtual Tour';
    setTimeout(onPanoramaReady, 15000);
    if (isEditMode) { buildEditPanel(); window.XREngine.setEditMode(true); }
    bindEvents();
    checkWebXRSupport();
    navigateToRoom(tourState.activeRoomId, true);
  });
})();