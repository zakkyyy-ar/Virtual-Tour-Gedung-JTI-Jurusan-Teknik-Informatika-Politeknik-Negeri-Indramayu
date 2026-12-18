/**
 * Konfigurasi Data Virtual Tour Gedung 360° — Gedung Teknik Informatika
 * Terhubung langsung ke file di folder `assets/360/`
 *
 * Arah denah : Lt.2: kanan = Utara, atas = Barat | Lt.1: kanan = Utara, atas = Barat
 * Acuan yaw  : 0 = Utara, 90 = Timur, 180 = Selatan, 270 = Barat
 */
window.TOUR_CONFIG = {
  buildingName: 'Gedung Teknik Informatika',
  initialRoomId: 'lt1-koridor-selatan',

  floorPlanImages: {
    1: null,
    2: null
  },

  rooms: [
    {
      id: 'lt2-koridor-1',
      name: 'Koridor Lantai 2 (Titik 1 - Ujung Selatan)',
      description: 'Titik panorama Koridor Lantai 2 (Titik 1 - Ujung Selatan) (Lantai 2-1.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.05,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 2-1.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-k1-2-k2', type: 'nav', targetRoomId: 'lt2-koridor-2', label: 'Ke Koridor Lantai 2 (Titik 2)', yaw: 0, pitch: -18 },
        { id: 'hs-2-k1-2-k3', type: 'nav', targetRoomId: 'lt2-koridor-3-baru', label: 'Ke Koridor Lantai 2 (Titik 2)', yaw: 0, pitch: -18 },
        { id: 'hs-2-k1-tangga', type: 'nav', targetRoomId: 'lt1-pintu-selatan', label: 'Ke Lantai 1', yaw: 270, pitch: -18 },
        { id: 'hs-2-k1-tangga-2', type: 'nav', targetRoomId: 'lt1-pintu-selatan', label: 'Ke Lantai 1', yaw: 90, pitch: -18 },
      ]
    },
    {
      id: 'lt2-koridor-3-baru',
      name: 'Koridor Lantai 2 (Titik 3 Baru)',
      description: 'Titik koridor baru yang berada di antara Titik 2 dan Titik 3 lama.',
      floor: 2,
      yawOffset: 0,
      mapX: 0.25,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 2-3.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        {
          id: 'hs-2-k2-2-u',
          type: 'info',
          category: 'Ruang Dosen',
          title: 'Ruang Dosen Jurusan Teknik Informatika',
          description: 'Area ruang dosen Jurusan Teknik Informatika yang mencakup ruang rapat dan Student Computer Center.',
          yaw: 90,
          pitch: -10
        },
        { id: 'hs-2-k3-baru-k2', type: 'nav', targetRoomId: 'lt2-koridor-2', label: 'Ke Koridor Lantai 2 (Titik 2)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k3-baru-k4', type: 'nav', targetRoomId: 'lt2-koridor-1', label: 'Ke Koridor Lantai 2 (Titik 1)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k3-baru-k3-lama', type: 'nav', targetRoomId: 'lt2-koridor-3', label: 'Ke Koridor Lantai 2 (Titik 3 Lama)', yaw: 0, pitch: -18 },
        { id: 'hs-2-k3-baru-v', type: 'nav', targetRoomId: 'lt2-t', label: 'Ke Research Center', yaw: 270, pitch: -10 }
      ]
    },
    {
      id: 'lt2-koridor-3',
      name: 'Koridor Lantai 2 (Titik 3)',
      description: 'Titik panorama Koridor Lantai 2 (Titik 3) (Lantai 2-4.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.33,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 2-4.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-k3-2-k3-baru', type: 'nav', targetRoomId: 'lt2-koridor-3-baru', label: 'Ke Koridor Lantai 2 (Titik 3 Baru)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k3-2-k4', type: 'nav', targetRoomId: 'lt2-koridor-4', label: 'Ke Koridor Lantai 2 (Titik 4)', yaw: 0, pitch: -18 },
        { id: 'hs-2-k3-2-v', type: 'nav', targetRoomId: 'lt2-v', label: 'Ke Research Center', yaw: 270, pitch: -10 }
      ]
    },
    {
      id: 'lt2-koridor-4',
      name: 'Koridor Lantai 2 (Titik 4)',
      description: 'Titik panorama Koridor Lantai 2 (Titik 4) (Lantai 2-5.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.42,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 2-5.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-k2-2-t', type: 'nav', targetRoomId: 'lt2-t', label: 'Ke Lab. IT Terapan 2', yaw: 250, pitch: -10 },
        { id: 'hs-2-k4-2-k3', type: 'nav', targetRoomId: 'lt2-koridor-3', label: 'Ke Koridor Lantai 2 (Titik 3)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k4-2-k5', type: 'nav', targetRoomId: 'lt2-koridor-5', label: 'Ke Koridor Lantai 2 (Titik 5)', yaw: 0, pitch: -18 }
      ]
    },
    {
      id: 'lt2-koridor-5',
      name: 'Koridor Lantai 2 (Titik 5)',
      description: 'Titik panorama Koridor Lantai 2 (Titik 5) (Lantai 2-6.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.50,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 2-6.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-k5-2-k4', type: 'nav', targetRoomId: 'lt2-koridor-4', label: 'Ke Koridor Lantai 2 (Titik 4)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k5-2-k6', type: 'nav', targetRoomId: 'lt2-koridor-6', label: 'Ke Koridor Lantai 2 (Titik 6)', yaw: 0, pitch: -18 },
        { id: 'hs-2-k5-2-x', type: 'nav', targetRoomId: 'lt2-x', label: 'Ke Lab. Elektronika Dasar', yaw: 270, pitch: -10 }
      ]
    },
    {
      id: 'lt2-koridor-6',
      name: 'Koridor Lantai 2 (Titik 6)',
      description: 'Titik panorama Koridor Lantai 2 (Titik 6) (Lantai 2-7.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.64,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 2-7.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-k6-2-k5', type: 'nav', targetRoomId: 'lt2-koridor-5', label: 'Ke Koridor Lantai 2 (Titik 5)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k6-2-k7', type: 'nav', targetRoomId: 'lt2-koridor-7', label: 'Ke Koridor Lantai 2 (Titik 7)', yaw: 0, pitch: -18 },
        { id: 'hs-2-k6-2-z', type: 'nav', targetRoomId: 'lt2-z', label: 'Ke Ruang Kuliah A', yaw: 270, pitch: -10 },
        { id: 'hs-2-k6-2-a1', type: 'nav', targetRoomId: 'lt2-a1', label: 'Ke Ruang Kuliah B', yaw: 90, pitch: -10 }
      ]
    },
    {
      id: 'lt2-koridor-7',
      name: 'Koridor Lantai 2 (Titik 7)',
      description: 'Titik panorama Koridor Lantai 2 (Titik 7) (Lantai 2-8.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.79,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 2-8.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-k7-2-k6', type: 'nav', targetRoomId: 'lt2-koridor-6', label: 'Ke Koridor Lantai 2 (Titik 6)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k7-2-k8', type: 'nav', targetRoomId: 'lt2-koridor-8', label: 'Ke Koridor Lantai 2 (Titik 8 - Ujung Utara)', yaw: 0, pitch: -18 },
        {
          id: 'hs-2-k7-2-c1',
          type: 'info',
          category: 'Ruang Dosen',
          title: 'Ruang Dosen Jurusan Teknik Informatika',
          description: 'Ruang yang sebelumnya dikenal sebagai RK Teknik Mesin dialihfungsikan menjadi Ruang Dosen Jurusan Teknik Informatika.',
          yaw: 270,
          pitch: -10
        },
      ]
    },
    {
      id: 'lt2-koridor-8',
      name: 'Koridor Lantai 2 (Titik 8 - Ujung Utara)',
      description: 'Titik panorama Koridor Lantai 2 (Titik 8 - Ujung Utara) (Lantai 2-10.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.95,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 2-10.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-k8-2-k7', type: 'nav', targetRoomId: 'lt2-koridor-7', label: 'Ke Koridor Lantai 2 (Titik 7)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k8-2-l1', type: 'nav', targetRoomId: 'lt1-koridor-8', label: 'Ke Koridor Lantai 1 (Titik 8)', yaw: 270, pitch: -18 },
        { id: 'hs-2-k8-2-l1', type: 'nav', targetRoomId: 'lt1-koridor-8', label: 'Ke Koridor Lantai 1 (Titik 8)', yaw: 90, pitch: -18 },
      ]
    },
    {
      id: 'lt2-t',
      name: 'Research Center',
      description: 'Titik panorama Lab. IT Terapan 2 (Lantai 2-T.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.17,
      mapY: 0.300,
      imagePath: encodeURI('assets/360/Research1.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-t-2-k2', type: 'nav', targetRoomId: 'lt2-koridor-3-baru', label: 'Ke Koridor Lantai 2 (Titik 2)', yaw: 245, pitch: -18 }
      ]
    },
    {
      id: 'lt2-v',
      name: 'IT Terapan',
      description: 'Titik panorama Research Center (sebelumnya Lab. IT Terapan 1).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.33,
      mapY: 0.300,
      imagePath: encodeURI('assets/360/it terapan 1.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-v-2-k3', type: 'nav', targetRoomId: 'lt2-koridor-3', label: 'Ke Koridor Lantai 2 (Titik 3)', yaw: 210, pitch: -18 }
      ]
    },
    {
      id: 'lt2-x',
      name: 'Lab. Elektronika Dasar',
      description: 'Titik panorama Lab. Elektronika Dasar (Lantai 2-X.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.50,
      mapY: 0.300,
      imagePath: encodeURI('assets/360/Eldas.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-x-2-k5', type: 'nav', targetRoomId: 'lt2-koridor-5', label: 'Ke Koridor Lantai 2 (Titik 5)', yaw: 60, pitch: -18 }
      ]
    },
    {
      id: 'lt2-z',
      name: 'Ruang Kuliah A',
      description: 'Titik panorama Ruang Kuliah A (Lantai 2-Z.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.64,
      mapY: 0.300,
      imagePath: encodeURI('assets/360/Rk A.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-z-2-k6', type: 'nav', targetRoomId: 'lt2-koridor-6', label: 'Ke Koridor Lantai 2 (Titik 6)', yaw: 280, pitch: -18 }
      ]
    },
    {
      id: 'lt2-a1',
      name: 'Ruang Kuliah B',
      description: 'Titik panorama Ruang Kuliah B (Lantai 2-A1.jpg).',
      floor: 2,
      yawOffset: 0,
      mapX: 0.64,
      mapY: 0.575,
      imagePath: encodeURI('assets/360/Rk B.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-2-a1-2-k6', type: 'nav', targetRoomId: 'lt2-koridor-6', label: 'Ke Koridor Lantai 2 (Titik 6)', yaw: 300, pitch: -18 }
      ]
    },
    {
      id: 'lt1-koridor-2',
      name: 'Koridor Lantai 1 (Titik 2)',
      description: 'Titik panorama Koridor Lantai 1 (Titik 2) (Lantai 1-2.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.18,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/Lantai 1-2.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-k2-1-k1', type: 'nav', targetRoomId: 'lt1-pintu-selatan', label: 'Ke Pintu Masuk Depan', yaw: 0, pitch: -18 },
        { id: 'hs-1-k2-1-k3', type: 'nav', targetRoomId: 'lt1-koridor-3', label: 'Ke Koridor Lantai 1 (Titik 3)', yaw: 180, pitch: -18 },
        { id: 'hs-1-k2-1-j', type: 'nav', targetRoomId: 'lt1-j', label: 'Ke Lab. Multimedia', yaw: 270, pitch: -10 },
        { id: 'hs-1-k2-1-e', type: 'nav', targetRoomId: 'lt1-e', label: 'Ke Lab. Jaringan Komputer', yaw: 90, pitch: -10 }
      ]
    },
    {
      id: 'lt1-koridor-3',
      name: 'Koridor Lantai 1 (Titik 3)',
      description: 'Titik panorama Koridor Lantai 1 (Titik 3) (Lantai 1-3.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.28,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/Lantai 1-3.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-k3-1-k2', type: 'nav', targetRoomId: 'lt1-koridor-2', label: 'Ke Koridor Lantai 1 (Titik 2)', yaw: 0, pitch: -18 },
        { id: 'hs-1-k3-1-k4', type: 'nav', targetRoomId: 'lt1-koridor-rpl-maintenance', label: 'Ke Koridor Lab RPL dan Maintenance', yaw: 180, pitch: -18 },
        { id: 'hs-1-k3-1-d', type: 'nav', targetRoomId: 'lt1-d', label: 'Ke Lab. Sistem Operasi', yaw: 90, pitch: -10 },
        { id: 'hs-1-k3-1-i', type: 'nav', targetRoomId: 'lt1-i', label: 'Ke Lab. Pemrograman', yaw: 270, pitch: -10 }
      ]
    },
    {
      id: 'lt1-koridor-rpl-maintenance',
      name: 'Koridor Lab RPL dan Maintenance',
      description: 'Titik panorama koridor di antara Lab. Rekayasa Perangkat Lunak dan Ruang Maintenance (Lab 1-4.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.39,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/Lab 1-4.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-koridor-rpl-k3', type: 'nav', targetRoomId: 'lt1-koridor-3', label: 'Ke Koridor Lantai 1 (Titik 3)', yaw: 0, pitch: -18 },
        { id: 'hs-1-koridor-rpl-k5', type: 'nav', targetRoomId: 'lt1-koridor-5', label: 'Ke Koridor Lantai 1 (Titik 5)', yaw: 180, pitch: -18 },
        { id: 'hs-1-koridor-rpl-c', type: 'nav', targetRoomId: 'lt1-c', label: 'Ke Lab. Rekayasa Perangkat Lunak', yaw: 85, pitch: -10 }
      ]
    },
    {
      id: 'lt1-koridor-5',
      name: 'Koridor Lantai 1 (Titik 5)',
      description: 'Titik panorama Koridor Lantai 1 (Titik 5) (Lantai 1-5.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.63,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/Lantai 1-5.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-k5-1-rpl', type: 'nav', targetRoomId: 'lt1-koridor-rpl-maintenance', label: 'Ke Koridor Lab RPL dan Maintenance', yaw: 0, pitch: -18 },
        { id: 'hs-1-k5-1-k6', type: 'nav', targetRoomId: 'lt1-koridor-6', label: 'Ke Koridor Lantai 1 (Titik 6)', yaw: 180, pitch: -18 },
        { id: 'hs-1-k5-1-n', type: 'nav', targetRoomId: 'lt1-n', label: 'Ke Lab. Komputasi Dasar', yaw: 270, pitch: -10 }
      ]
    },
    {
      id: 'lt1-koridor-6',
      name: 'Koridor Lantai 1 (Titik 6)',
      description: 'Titik panorama Koridor Lantai 1 (Titik 6) (Lantai 1-6.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.75,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/Lantai 1-6.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-k6-1-k5', type: 'nav', targetRoomId: 'lt1-koridor-5', label: 'Ke Koridor Lantai 1 (Titik 5)', yaw: 0, pitch: -18 },
        { id: 'hs-1-k6-1-k7', type: 'nav', targetRoomId: 'lt1-koridor-7', label: 'Ke Koridor Lantai 1 (Titik 7)', yaw: 180, pitch: -18 },
        { id: 'hs-1-k6-1-o', type: 'nav', targetRoomId: 'lt1-o', label: 'Ke Lab. Basis Data', yaw: 270, pitch: -10 }
      ]
    },
    {
      id: 'lt1-koridor-7',
      name: 'Koridor Lantai 1 (Titik 7)',
      description: 'Titik panorama Koridor Lantai 1 (Titik 7) (Lantai 1-7.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.84,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/Lantai 1-7.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-k7-1-k6', type: 'nav', targetRoomId: 'lt1-koridor-6', label: 'Ke Koridor Lantai 1 (Titik 6)', yaw: 0, pitch: -18 },
        { id: 'hs-1-k7-1-k8', type: 'nav', targetRoomId: 'lt1-koridor-8', label: 'Ke Koridor Lantai 1 (Titik 8 - Ujung Utara)', yaw: 175, pitch: -18 },
        { id: 'hs-1-k7-1-m', type: 'nav', targetRoomId: 'lt1-m', label: 'Ke Ruang Kelas C', yaw: 90, pitch: -10 }
      ]
    },
    {
      id: 'lt1-koridor-8',
      name: 'Koridor Lantai 1 (Titik 8 - Ujung Utara)',
      description: 'Titik panorama Koridor Lantai 1 (Titik 8 - Ujung Utara) (Lantai 1-8 (pintu belakang).jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.95,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/Lantai 1-8 (pintu belakang).jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-k8-1-k7', type: 'nav', targetRoomId: 'lt1-koridor-7', label: 'Ke Koridor Lantai 1 (Titik 7)', yaw: 360, pitch: -18 },
        { id: 'hs-1-k8-pintu-belakang', type: 'nav', targetRoomId: 'lt1-pintu-belakang', label: 'Ke Pintu Belakang', yaw: 180, pitch: -18 },
        { id: 'hs-1-k8-1-l2', type: 'nav', targetRoomId: 'lt2-koridor-8', label: 'Ke Lantai 2', yaw: 235, pitch: -10 },
        { id: 'hs-1-k8-1-l2-2', type: 'nav', targetRoomId: 'lt2-koridor-8', label: 'Ke Lantai 2', yaw: 145, pitch: -10 }
      ]
    },
    {
      id: 'lt1-pintu-belakang',
      name: 'Pintu Belakang Gedung',
      description: 'Titik panorama di sebelah utara koridor lantai 1, pada area pintu belakang gedung.',
      floor: 1,
      yawOffset: 0,
      mapX: 0.99,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/belakang jti.jpeg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-pintu-belakang-k8', type: 'nav', targetRoomId: 'lt1-koridor-8', label: 'Ke Koridor Lantai 1 (Titik 8)', yaw: 180, pitch: -18 }
      ]
    },
    {
      id: 'lt1-d',
      name: 'Lab. Sistem Operasi',
      description: 'Titik panorama Lab. Sistem Operasi.',
      floor: 1,
      yawOffset: 0,
      mapX: 0.28,
      mapY: 0.460,
      imagePath: encodeURI('assets/360/Lab SO.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-d-1-k3', type: 'nav', targetRoomId: 'lt1-koridor-3', label: 'Ke Koridor Lantai 1 (Titik 3)', yaw: 220, pitch: -18 }
      ]
    },
    {
      id: 'lt1-m',
      name: 'Ruang Kelas C',
      description: 'Titik panorama Ruang Kelas C.',
      floor: 1,
      yawOffset: 0,
      mapX: 0.84,
      mapY: 0.460,
      imagePath: encodeURI('assets/360/Rk C.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-m-1-k7', type: 'nav', targetRoomId: 'lt1-koridor-7', label: 'Ke Koridor Lantai 1 (Titik 7)', yaw: 45, pitch: -18 }
      ]
    },
    {
      id: 'lt1-i',
      name: 'Lab. Pemrograman',
      description: 'Titik panorama Lab. Pemrograman (Lantai 1-I.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.28,
      mapY: 0.730,
      imagePath: encodeURI('assets/360/Lab pemrograman.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-i-1-k3', type: 'nav', targetRoomId: 'lt1-koridor-3', label: 'Ke Koridor Lantai 1 (Titik 3)', yaw: 135, pitch: -18 }
      ]
    },
    {
      id: 'lt1-j',
      name: 'Lab. Multimedia',
      description: 'Titik panorama Lab. Multimedia (Lantai 1-J.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: 0.18,
      mapY: 0.730,
      imagePath: encodeURI('assets/360/Lab multimedia.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-j-1-k2', type: 'nav', targetRoomId: 'lt1-koridor-2', label: 'Ke Koridor Lantai 1 (Titik 2)', yaw: 130, pitch: -15 }
      ]
    },
    {
      id: 'lt1-n',
      name: 'Lab. Komputasi Dasar',
      description: 'Titik panorama Lab. Komputasi Dasar.',
      floor: 1,
      yawOffset: 0,
      mapX: 0.63,
      mapY: 0.730,
      imagePath: encodeURI('assets/360/Lab komputasi dasar.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-n-1-k5', type: 'nav', targetRoomId: 'lt1-koridor-5', label: 'Ke Koridor Lantai 1 (Titik 5)', yaw: 130, pitch: -18 }
      ]
    },
    {
      id: 'lt1-o',
      name: 'Lab. Basis Data',
      description: 'Titik panorama Lab. Basis Data.',
      floor: 1,
      yawOffset: 0,
      mapX: 0.75,
      mapY: 0.730,
      imagePath: encodeURI('assets/360/Lab basis data.jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-o-1-k6', type: 'nav', targetRoomId: 'lt1-koridor-6', label: 'Ke Koridor Lantai 1 (Titik 6)', yaw: 135, pitch: -18 }
      ]
    },
    {
      id: 'lt1-pintu-selatan',
      name: 'Pintu Masuk Depan',
      description: 'Titik panorama Pintu Samping di sisi selatan gedung.',
      floor: 1,
      yawOffset: 0,
      mapX: -0.03,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/Lantai 1-1(pintu depan).jpg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-k2-tangga', type: 'nav', targetRoomId: 'lt2-koridor-1', label: 'Ke Lantai 2', yaw: 325, pitch: -10},
        { id: 'hs-1-k2-tangga', type: 'nav', targetRoomId: 'lt2-koridor-1', label: 'Ke Lantai 2', yaw: 39, pitch: -10},
        { id: 'hs-1-pintu-selatan-1-k2', type: 'nav', targetRoomId: 'lt1-koridor-2', label: 'Ke Koridor Lantai 1 (Titik 2)', yaw: 180, pitch: -18 },
        { id: 'hs-1-pintu-selatan-1-pintu-halaman-selatan', type: 'nav', targetRoomId: 'lt1-pintu-halaman-selatan', label: 'Ke Halaman Pintu Selatan', yaw: 0, pitch: -18 }
      ]
    },
    {
      id: 'lt1-e',
      name: 'Lab. Jaringan Komputer',
      description: 'Titik panorama Lab. Jaringan Komputer.',
      floor: 1,
      yawOffset: 0,
      mapX: 0.15,
      mapY: 0.32,
      imagePath: encodeURI('assets/360/lab jarkom.jpeg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-e-k2', type: 'nav', targetRoomId: 'lt1-koridor-2', label: 'Ke Koridor Lantai 1 (Titik 2)', yaw: 220, pitch: -18 }
      ]
    },
    {
      id: 'lt1-c',
      name: 'Lab. Rekayasa Perangkat Lunak',
      description: 'Titik navigasi Lab. Rekayasa Perangkat Lunak.',
      floor: 1,
      yawOffset: 0,
      mapX: 0.39,
      mapY: 0.32,
      imagePath: encodeURI('assets/360/rpl.jpeg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-c-koridor-rpl', type: 'nav', targetRoomId: 'lt1-koridor-rpl-maintenance', label: 'Ke Koridor Lab RPL dan Maintenance', yaw: 215, pitch: -10 }
      ]
    },
    {
      id: 'lt1-koridor-selatan',
      name: 'Koridor Lantai 1 (Titik Paling Selatan)',
      description: 'Titik navigasi tambahan di ujung paling selatan gedung.',
      floor: 1,
      yawOffset: 180,
      mapX: -0.17,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/jalan depan gedung jti.jpeg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-koridor-selatan-halaman', type: 'nav', targetRoomId: 'lt1-pintu-halaman-selatan', label: 'Ke Halaman Pintu Selatan', yaw: 180, pitch: -18 }
      ]
    },
    {
      id: 'lt1-pintu-halaman-selatan',
      name: 'Halaman Pintu Selatan',
      description: 'Titik panorama Halaman Pintu Selatan (Lantai 1-Halaman Selatan.jpg).',
      floor: 1,
      yawOffset: 0,
      mapX: -0.11,
      mapY: 0.588,
      imagePath: encodeURI('assets/360/bagian depan jti.jpeg'), // TODO: sesuaikan dengan nama file foto asli
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-1-pintu-halaman-selatan-1-pintu-selatan', type: 'nav', targetRoomId: 'lt1-pintu-selatan', label: 'Ke Pintu Samping', yaw: 180, pitch: -18 },
        { id: 'hs-1-pintu-halaman-selatan-koridor-selatan', type: 'nav', targetRoomId: 'lt1-koridor-selatan', label: 'Ke Titik Paling Selatan', yaw: 0, pitch: -18 }
      ]
    },
  ]
};

function getRoomInformation(room) {
  const name = room.name;

  if (/^Lab\./.test(name) || name === 'Research Center') {
    if (/Jaringan/i.test(name)) {
      return {
        category: 'Laboratorium',
        description: 'Laboratorium ini digunakan untuk praktikum jaringan komputer, pengenalan perangkat jaringan, dan pembelajaran konektivitas.'
      };
    }
    if (/Rekayasa Perangkat Lunak/i.test(name)) {
      return {
        category: 'Laboratorium',
        description: 'Laboratorium ini mendukung praktikum perancangan, pengembangan, dan pengujian perangkat lunak.'
      };
    }
    if (name === 'Research Center') {
      return {
        category: 'Pusat Riset',
        description: 'Ruang untuk kegiatan riset, eksplorasi, dan pengembangan di bidang teknologi informasi.'
      };
    }
    return {
      category: 'Laboratorium',
      description: `${name} digunakan untuk kegiatan praktikum dan pembelajaran sesuai bidang laboratorium.`
    };
  }

  if (/Ruang Kuliah|Ruang Kelas/.test(name)) {
    return {
      category: 'Ruang Kelas',
      description: `${name} digunakan untuk kegiatan perkuliahan, pembelajaran teori, dan diskusi kelas.`
    };
  }

  if (/Dosen/.test(name)) {
    return {
      category: 'Ruang Dosen',
      description: 'Area kerja dosen Jurusan Teknik Informatika. Area gabungan ini mencakup ruang rapat dan Student Computer Center sesuai denah.'
    };
  }

  if (/Tangga/.test(name)) {
    return {
      category: 'Tangga',
      description: 'Tangga menghubungkan akses antarlantai gedung. Gunakan jalur ini untuk berpindah antara lantai 1 dan lantai 2.'
    };
  }

  if (/Toilet/i.test(name)) {
    return {
      category: 'Toilet',
      description: `${name} merupakan fasilitas sanitasi yang tersedia di gedung.`
    };
  }

  if (/Pintu Samping/.test(name)) {
    return {
      category: 'Akses Gedung',
      description: 'Pintu samping merupakan salah satu akses keluar-masuk gedung di sisi selatan.'
    };
  }

  if (/Koridor/.test(name)) {
    return {
      category: 'Koridor',
      description: `${name} merupakan jalur sirkulasi untuk menghubungkan ruang-ruang di gedung.`
    };
  }

  if (/Halaman/.test(name)) {
    return {
      category: 'Area Luar',
      description: 'Area luar di sisi selatan gedung yang terhubung dengan akses Pintu Samping.'
    };
  }

  return {
    category: 'Informasi Ruangan',
    description: `${name} merupakan salah satu fasilitas di Gedung Teknik Informatika.`
  };
}

window.TOUR_CONFIG.rooms.forEach((room) => {
  const info = getRoomInformation(room);
  room.description = info.description;
  room.hotspots = room.hotspots || [];
  room.hotspots.push({
    id: `${room.id}-info`,
    type: 'info',
    category: info.category,
    title: room.name,
    description: info.description,
    yaw: 60,
    pitch: -14
  });
});

const informationOnlyHotspots = [
  {
    roomId: 'lt1-pintu-selatan',
    id: 'info-lt1-toilet-pria-selatan',
    title: 'Toilet Pria',
    category: 'Toilet',
    description: 'Fasilitas sanitasi pria yang berada di ujung selatan lantai 1.',
    yaw: -55,
    pitch: -8
  },
  {
    roomId: 'lt1-pintu-selatan',
    id: 'info-lt1-toilet-wanita-selatan',
    title: 'Toilet Wanita',
    category: 'Toilet',
    description: 'Fasilitas sanitasi wanita yang berada di ujung selatan lantai 1.',
    yaw: -35,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-rpl-maintenance',
    id: 'info-lt1-server',
    title: 'Ruang Server',
    category: 'Ruang Pendukung',
    description: 'Ruang untuk perangkat dan layanan server yang mendukung sistem teknologi informasi gedung.',
    yaw: 70,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-6',
    id: 'info-lt1-lab-bahasa',
    title: 'Lab. Bahasa',
    category: 'Laboratorium',
    description: 'Laboratorium untuk mendukung kegiatan pembelajaran dan praktik bahasa.',
    yaw: 55,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-5',
    id: 'info-lt1-lab-cad-cam',
    title: 'Lab. CAD/CAM',
    category: 'Laboratorium',
    description: 'Laboratorium untuk pembelajaran dan praktik perancangan berbantuan komputer.',
    yaw: -35,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-rpl-maintenance',
    id: 'info-lt1-maintenance',
    title: 'Ruang Maintenance',
    category: 'Ruang Pendukung',
    description: 'Ruang pendukung untuk kegiatan pemeliharaan fasilitas gedung.',
    yaw: 65,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-7',
    id: 'info-lt1-lab-it-terapan-3',
    title: 'Lab. IT Terapan 3',
    category: 'Laboratorium',
    description: 'Laboratorium untuk kegiatan praktikum dan pembelajaran teknologi informasi.',
    yaw: -50,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-8',
    id: 'info-lt1-toilet-pria-utara',
    title: 'Toilet Pria',
    category: 'Toilet',
    description: 'Fasilitas sanitasi pria yang berada di ujung utara lantai 1.',
    yaw: -55,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-8',
    id: 'info-lt1-toilet-wanita-utara',
    title: 'Toilet Wanita',
    category: 'Toilet',
    description: 'Fasilitas sanitasi wanita yang berada di ujung utara lantai 1.',
    yaw: -35,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-8',
    id: 'info-lt1-pintu-darurat-utara',
    title: 'Pintu Darurat',
    category: 'Keselamatan',
    description: 'Pintu darurat merupakan akses evakuasi. Ikuti petunjuk keselamatan dan gunakan saat diperlukan.',
    yaw: 70,
    pitch: -8
  },
  {
    roomId: 'lt2-koridor-1',
    id: 'info-lt2-toilet-pria-selatan',
    title: 'Toilet Pria',
    category: 'Toilet',
    description: 'Fasilitas sanitasi pria yang berada di ujung selatan lantai 2.',
    yaw: -55,
    pitch: -8
  },
  {
    roomId: 'lt2-koridor-1',
    id: 'info-lt2-toilet-wanita-selatan',
    title: 'Toilet Wanita',
    category: 'Toilet',
    description: 'Fasilitas sanitasi wanita yang berada di ujung selatan lantai 2.',
    yaw: -35,
    pitch: -8
  },
  {
    roomId: 'lt2-koridor-7',
    id: 'info-lt2-ruang-dosen-mesin',
    title: 'Ruang Dosen Teknik Mesin',
    category: 'Ruang Dosen',
    description: 'Ruang dosen yang tercantum pada denah lantai 2.',
    yaw: 70,
    pitch: -8
  },
  {
    roomId: 'lt2-koridor-8',
    id: 'info-lt2-toilet-pria-utara',
    title: 'Toilet Pria',
    category: 'Toilet',
    description: 'Fasilitas sanitasi pria yang berada di ujung utara lantai 2.',
    yaw: -55,
    pitch: -8
  },
  {
    roomId: 'lt2-koridor-8',
    id: 'info-lt2-toilet-wanita-utara',
    title: 'Toilet Wanita',
    category: 'Toilet',
    description: 'Fasilitas sanitasi wanita yang berada di ujung utara lantai 2.',
    yaw: -35,
    pitch: -8
  }
];

informationOnlyHotspots.forEach((info) => {
  const room = window.TOUR_CONFIG.rooms.find((entry) => entry.id === info.roomId);
  if (!room) throw new Error(`Titik informasi ${info.id} tidak memiliki panorama ${info.roomId}.`);
  room.hotspots.push({
    id: info.id,
    type: 'info',
    category: info.category,
    title: info.title,
    description: info.description,
    yaw: info.yaw,
    pitch: info.pitch
  });
});