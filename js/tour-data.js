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
    2: null,
    3: null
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
    // {
    //   id: 'lt2-koridor-2',
    //   name: 'Koridor Lantai 2 (Titik 2)',
    //   description: 'Titik panorama Koridor Lantai 2 (Titik 2) (Lantai 2-2.jpg).',
    //   floor: 2,
    //   yawOffset: 0,
    //   mapX: 0.17,
    //   mapY: 0.436,
    //   imagePath: encodeURI('assets/360/Lantai 2-2.jpg'),
    //   theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
    //   hotspots: [
    //     { id: 'hs-2-k2-2-k1', type: 'nav', targetRoomId: 'lt2-koridor-1', label: 'Ke Koridor Lantai 2 (Titik 1 - Ujung Selatan)', yaw: 200, pitch: -30 },
    //     { id: 'hs-2-k2-2-k3-baru', type: 'nav', targetRoomId: 'lt2-koridor-3-baru', label: 'Ke Koridor Lantai 2 (Titik 3 Baru)', yaw: 15, pitch: -10 },
        
    //   ]
    // },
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
        { id: 'hs-2-k3-baru-k2', type: 'nav', targetRoomId: 'lt2-koridor-2', label: 'Ke Koridor Lantai 2 (Titik 2)', yaw: 180, pitch: -18 },
        { id: 'hs-2-k3-baru-k4', type: 'nav', targetRoomId: 'lt2-koridor-1', label: 'Ke Koridor Lantai 2 (Titik 1)', yaw: 197, pitch: -17 },
        { id: 'hs-2-k3-baru-k3-lama', type: 'nav', targetRoomId: 'lt2-koridor-3', label: 'Ke Koridor Lantai 2 (Titik 3 Lama)', yaw: 17, pitch: -19 },
        { id: 'hs-2-k3-baru-v', type: 'nav', targetRoomId: 'lt2-t', label: 'Ke Research Center', yaw: 283, pitch: -13 }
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
        { id: 'hs-2-k3-2-k4', type: 'nav', targetRoomId: 'lt2-koridor-4', label: 'Ke Koridor Lantai 2 (Titik 4)', yaw: 0, pitch: -18 }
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
        { id: 'hs-2-k2-2-t', type: 'nav', targetRoomId: 'lt2-v', label: 'Ke Lab. IT Terapan ', yaw: 250, pitch: -10 },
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
        { id: 'hs-2-k8-2-l3', type: 'nav', targetRoomId: 'lt3-koridor-1', label: 'Ke Lantai 3', yaw: 0, pitch: -18 },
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
        { id: 'hs-1-k2-1-k1', type: 'nav', targetRoomId: 'lt1-pintu-selatan', label: 'Ke Koridor Lantai 1 (Titik 1)', yaw: 0, pitch: -18 },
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
      id: 'lt3-koridor-1',
      name: 'Koridor Lantai 3 (Titik 1)',
      description: 'Titik panorama Koridor Lantai 3 (Lantai 3.jpg).',
      floor: 3,
      yawOffset: 0,
      mapX: 0.95,
      mapY: 0.436,
      imagePath: encodeURI('assets/360/Lantai 3.jpg'),
      theme: { sky: '#3b0764', wall: '#1e1b4b', accent: '#c084fc', floor: '#090d16' },
      hotspots: [
        { id: 'hs-3-k1-3-l2', type: 'nav', targetRoomId: 'lt2-koridor-8', label: 'Ke Lantai 2', yaw: 180, pitch: -18 }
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
  if (info.category === 'Koridor') return; // koridor tidak punya tombol info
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
    description: 'Ruangan ini menyimpan alat praktikum pendukung bagi mahasiswa jurusan teknik informatika.',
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
    description: 'Ruangan Maintenance (Ruang Teknisi / Pemeliharaan) Jurusan Teknik Informatika (JTI) berfungsi sebagai pusat kerja Pranata Laboratorium Pendidikan (PLP) atau teknisi IT untuk perawatan perangkat keras, instalasi perangkat lunak, penyimpanan inventaris alat, serta perbaikan komputer penunjang praktikum.',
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
  },
  {
    roomId: 'lt1-koridor-selatan',
    id: 'info-gsc',
    title: 'Gedung Student Center (GSC)',
    category: 'Fasilitas Kampus',
    description: 'Gedung Student Center (GSC) POLINDRA adalah gedung bertingkat di lingkungan kampus Politeknik Negeri Indramayu, Kecamatan Lohbener, Kabupaten Indramayu, yang digunakan untuk berbagai kegiatan akademik, kemahasiswaan, hingga pelaksanaan ujian nasional.',
    yaw: 20,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-selatan',
    id: 'info-direktorat',
    title: 'Gedung Direktorat Polindra',
    category: 'Fasilitas Kampus',
    description: 'Gedung Direktorat Polindra adalah gedung pusat administrasi dan kegiatan utama di lingkungan Politeknik Negeri Indramayu (Kampus 1). Fungsi & Penggunaan: Lantai 1: Ruang rapat, pertemuan resmi, penandatanganan kerja sama (MoU), dan kunjungan institusi. Lantai 2: Aula untuk seminar, workshop, dan acara kampus. Halaman gedung: Lokasi upacara dan acara besar kampus, seperti sidang terbuka senat, pembukaan PKKMB, dan perayaan Dies Natalis.',
    yaw: 70,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-selatan',
    id: 'info-tptu',
    title: 'Gedung Teknik Pendingin dan Tata Udara (TPTU)',
    category: 'Fasilitas Kampus',
    description: 'Gedung Teknik Pendingin dan Tata Udara (TPTU) berada di dalam kompleks kampus Politeknik Negeri Indramayu (Polindra) di kawasan Lohbener, Indramayu. Gedung ini merupakan pusat perkuliahan serta fasilitas praktik dan bengkel bagi mahasiswa Jurusan Teknik Pendingin dan Tata Udara.',
    yaw: 120,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-selatan',
    id: 'info-teknik-mesin',
    title: 'Gedung Teknik Mesin',
    category: 'Fasilitas Kampus',
    description: 'Gedung Teknik Mesin berada di dalam kompleks kampus Politeknik Negeri Indramayu (Polindra) di kawasan Lohbener, Indramayu. Gedung ini menjadi pusat kegiatan praktikum, bengkel, dan perkuliahan bagi mahasiswa Jurusan Teknik.',
    yaw: 230,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-selatan',
    id: 'info-kesehatan',
    title: 'Gedung Jurusan Kesehatan / Keperawatan',
    category: 'Fasilitas Kampus',
    description: 'Gedung Jurusan Kesehatan / Keperawatan berlokasi di dalam kompleks kampus utama Politeknik Negeri Indramayu (Polindra) di kawasan Lohbener, Indramayu. Gedung ini menjadi pusat perkuliahan dan simulasi klinis bagi mahasiswa jurusan kesehatan.',
    yaw: 280,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-selatan',
    id: 'info-jti',
    title: 'Gedung Jurusan Teknik Informatika (JTI)',
    category: 'Fasilitas Kampus',
    description: 'Gedung Jurusan Teknik Informatika (JTI) berada di dalam kompleks kampus Politeknik Negeri Indramayu (Polindra) di kawasan Lohbener, Indramayu. Gedung ini menjadi pusat perkuliahan dan praktikum komputer bagi mahasiswa Program Studi D3 Teknik Informatika, S1 Terapan Rekayasa Perangkat Lunak, S1 Terapan Sistem Informasi Kota Cerdas, serta S1 Terapan Teknologi Rekayasa Komputer.',
    yaw: 330,
    pitch: -8
  },
  {
    roomId: 'lt1-pintu-selatan',
    id: 'info-lt1-toilet-wanita-selatan-2',
    title: 'Toilet Wanita',
    category: 'Toilet',
    description: 'Fasilitas sanitasi wanita yang berada di ujung selatan lantai 1.',
    yaw: 275,
    pitch: -8
  },
  {
    roomId: 'lt1-pintu-belakang',
    id: 'info-kantin',
    title: 'Kantin',
    category: 'Fasilitas Kampus',
    description: 'Area kuliner yang menyediakan beragam menu makanan dan minuman.',
    yaw: 90,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-8',
    id: 'info-lt1-toilet-pria-utara-2',
    title: 'Toilet Pria',
    category: 'Toilet',
    description: 'Fasilitas sanitasi pria yang berada di ujung utara lantai 1.',
    yaw: 60,
    pitch: -8
  },
  {
    roomId: 'lt1-koridor-8',
    id: 'info-lt1-toilet-wanita-utara-2',
    title: 'Toilet Wanita',
    category: 'Toilet',
    description: 'Fasilitas sanitasi wanita yang berada di ujung utara lantai 1.',
    yaw: 100,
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

// Deskripsi tombol info ruangan (menimpa deskripsi otomatis dari getRoomInformation). Kunci = id hotspot.
const infoDescriptionOverrides = {
  'lt1-e-info':
    'Laboratorium Jaringan Komputer berfungsi sebagai fasilitas untuk pembelajaran praktis dan pengembangan keterampilan teknis mahasiswa dalam bidang jaringan. Lab ini mendukung kegiatan praktikum, penelitian, inovasi teknologi jaringan, serta membantu mahasiswa dalam proyek dan tugas akhir yang berkaitan dengan jaringan komputer.',
  'lt1-m-info':
    'RK. C Ruangan ini digunakan sebagai ruang perkuliahan teori bagi mahasiswa di lingkungan Jurusan Teknik Informatika.',
  'lt1-o-info':
    'Lab Basis Data membantu mahasiswa mempelajari konsep dan keterampilan praktis dalam sistem basis data, termasuk perancangan basis data, pemrograman SQL, dan manajemen basis data. Mahasiswa dapat menggunakan sistem manajemen basis data modern dan alat-alat yang umum digunakan di industri.',
  'lt1-n-info':
    'Lab Komputasi Dasar membantu mahasiswa mempelajari konsep-konsep fundamental dalam ilmu komputer, seperti pemrograman dasar, algoritma, dan struktur data. Mahasiswa dapat menggunakan lingkungan pemrograman interaktif dan alat pembelajaran yang dirancang untuk memperkuat pemahaman mereka tentang prinsip-prinsip komputasi.',
  'lt1-d-info':
    'Lab Sistem Operasi mengintegrasikan kegiatan praktikum sistem operasi (seperti manajemen proses, konfigurasi Linux/Windows Server, dan virtualisasi) ke dalam unit laboratorium utama jurusan.',
  'lt1-i-info':
    'Dengan menyediakan peralatan dan perangkat lunak terkini, Lab Pemrograman membantu mahasiswa mempelajari berbagai bahasa pemrograman, algoritma, dan teknik pengembangan perangkat lunak. Mahasiswa dapat menggunakan lingkungan pengembangan terintegrasi (IDE), alat debugging, dan platform kolaborasi kode yang umum digunakan di industri.',
  'lt1-j-info':
    'Lab Multimedia adalah fasilitas penting yang mendukung praktikum, penelitian, dan proyek mahasiswa di bidang teknologi multimedia. Dengan menyediakan peralatan dan software terkini, lab ini membantu mahasiswa mempelajari pengolahan citra, animasi, dan pemrograman multimedia, serta mempersiapkan mereka untuk bersaing di industri teknologi.',
  'lt1-c-info':
    'Dengan menyediakan peralatan dan perangkat lunak terkini, lab ini membantu mahasiswa mempelajari analisis sistem, perancangan basis data, dan pengembangan aplikasi bisnis secara mendalam. Mahasiswa dapat menggunakan software seperti sistem manajemen basis data modern, alat pemodelan proses bisnis, dan platform pengembangan aplikasi yang digunakan secara luas di industri.',
  'lt2-v-info':
    'Laboratorium yang mendukung kegiatan praktikum, riset, dan pengembangan teknologi informasi terapan bagi mahasiswa dan dosen.',
  'lt2-t-info':
    'Ruangan Research digunakan sebagai ruang diskusi, bimbingan, dan pengembangan perangkat lunak/keras bagi mahasiswa yang sedang menyusun tugas akhir, skripsi, atau proyek penelitian kolaborasi bersama dosen pembimbing.',
  'lt2-z-info':
    'Ruang Kelas A. Ruangan ini digunakan sebagai ruang perkuliahan teori bagi mahasiswa di lingkungan Jurusan Teknik Informatika.',
  'lt2-a1-info':
    'Ruang Kelas B. Ruangan ini digunakan sebagai ruang perkuliahan teori bagi mahasiswa di lingkungan Jurusan Teknik Informatika.',
  'lt2-x-info':
    'Laboratorium Elektronika Dasar (Lab Eldas) merupakan fasilitas praktikum perangkat keras (hardware) dan rangkaian elektronika dasar bagi mahasiswa di lingkungan JTI.',
};

Object.keys(infoDescriptionOverrides).forEach((id) => {
  const hs = window.TOUR_CONFIG.rooms.flatMap((r) => r.hotspots).find((h) => h.id === id);
  if (!hs) { console.warn(`Deskripsi info: hotspot ${id} tidak ditemukan.`); return; }
  hs.description = infoDescriptionOverrides[id];
});

// ---------------------------------------------------------------------------
// Posisi titik hasil penempatan manual (mode ?edit). Format: [id, yaw, pitch].
// Id yang sama dalam satu ruangan dipasangkan sesuai urutan kemunculannya.
// ---------------------------------------------------------------------------
const hotspotPositionOverrides = {
  'lt1-koridor-selatan': [
    ['hs-1-koridor-selatan-halaman', 180, -18],
    ['info-gsc', 310, 15],
    ['info-direktorat', 262, 4],
    ['info-tptu', 7, 2],
    ['info-teknik-mesin', 52, 2],
    ['info-kesehatan', 113, 3],
    ['info-jti', 156, 1],
  ],
  'lt1-pintu-halaman-selatan': [
    ['hs-1-pintu-halaman-selatan-1-pintu-selatan', 180, -18],
    ['hs-1-pintu-halaman-selatan-koridor-selatan', 0, -18],
    ['lt1-pintu-halaman-selatan-info', 85, -8],
  ],
  'lt1-pintu-selatan': [
    ['hs-1-k2-tangga', 315, -7],
    ['hs-1-k2-tangga', 39, -10],
    ['hs-1-pintu-selatan-1-k2', 180, -18],
    ['hs-1-pintu-selatan-1-pintu-halaman-selatan', 358, -17],
    ['lt1-pintu-selatan-info', 342, -4],
    ['info-lt1-toilet-pria-selatan', 241, -6],
    ['info-lt1-toilet-wanita-selatan', 302, -12],
    ['info-lt1-toilet-wanita-selatan-2', 57, -12],
  ],
  'lt1-koridor-2': [
    ['hs-1-k2-1-k1', 0, -18],
    ['hs-1-k2-1-k3', 180, -18],
    ['hs-1-k2-1-j', 254, -9],
    ['hs-1-k2-1-e', 105, -11],
  ],
  'lt1-e': [
    ['hs-1-e-k2', 220, -18],
    ['lt1-e-info', 188, -8],
  ],
  'lt1-j': [
    ['hs-1-j-1-k2', 132, -14],
    ['lt1-j-info', 168, -9],
  ],
  'lt1-koridor-3': [
    ['hs-1-k3-1-k2', 0, -18],
    ['hs-1-k3-1-k4', 180, -18],
    ['hs-1-k3-1-d', 94, -13],
    ['hs-1-k3-1-i', 267, -14],
  ],
  'lt1-d': [
    ['hs-1-d-1-k3', 220, -13],
    ['lt1-d-info', 182, -9],
  ],
  'lt1-i': [
    ['hs-1-i-1-k3', 137, -14],
    ['lt1-i-info', 172, -10],
  ],
  'lt1-koridor-rpl-maintenance': [
    ['hs-1-koridor-rpl-k3', 0, -18],
    ['hs-1-koridor-rpl-k5', 180, -18],
    ['hs-1-koridor-rpl-c', 89, -15],
    ['info-lt1-server', 215, -7],
    ['info-lt1-maintenance', 277, -4],
  ],
  'lt1-koridor-5': [
    ['hs-1-k5-1-rpl', 2, -17],
    ['hs-1-k5-1-k6', 185, -19],
    ['hs-1-k5-1-n', 272, -14],
    ['info-lt1-lab-cad-cam', 94, -15],
  ],
  'lt1-n': [
    ['hs-1-n-1-k5', 134, -15],
    ['lt1-n-info', 173, -9],
  ],
  'lt1-koridor-6': [
    ['hs-1-k6-1-k5', 5, -14],
    ['hs-1-k6-1-k7', 180, -18],
    ['hs-1-k6-1-o', 282, -15],
    ['info-lt1-lab-bahasa', 92, -7],
  ],
  'lt1-o': [
    ['hs-1-o-1-k6', 140, -17],
    ['lt1-o-info', 176, -9],
  ],
  'lt1-koridor-7': [
    ['hs-1-k7-1-k6', 354, -15],
    ['hs-1-k7-1-k8', 173, -21],
    ['hs-1-k7-1-m', 103, -12],
    ['info-lt1-lab-it-terapan-3', 243, -10],
  ],
  'lt1-m': [
    ['hs-1-m-1-k7', 42, -8],
    ['lt1-m-info', 176, -1],
  ],
  'lt1-koridor-8': [
    ['hs-1-k8-1-k7', 5, -18],
    ['hs-1-k8-pintu-belakang', 190, -17],
    ['hs-1-k8-1-l2', 235, -10],
    ['hs-1-k8-1-l2-2', 145, -10],
    ['info-lt1-toilet-pria-utara', 319, -2],
    ['info-lt1-toilet-wanita-utara', 268, -7],
    ['info-lt1-pintu-darurat-utara', 200, -6],
    ['info-lt1-toilet-pria-utara-2', 48, -5],
    ['info-lt1-toilet-wanita-utara-2', 100, -8],
  ],
  'lt1-pintu-belakang': [
    ['hs-1-pintu-belakang-k8', 180, -18],
    ['lt1-pintu-belakang-info', 166, -6],
    ['info-kantin', 263, -3],
  ],
  'lt2-koridor-8': [
    ['hs-2-k8-2-k7', 180, -18],
    ['hs-2-k8-2-l1', 270, -18],
    ['hs-2-k8-2-l1', 90, -18],
    ['info-lt2-toilet-pria-utara', 220, -3],
    ['info-lt2-toilet-wanita-utara', 142, -9],
    ['hs-2-k8-2-l3', 51, -14],
  ],
  'lt2-koridor-7': [
    ['hs-2-k7-2-k6', 180, -18],
    ['hs-2-k7-2-k8', 6, -16],
    ['hs-2-k7-2-c1', 274, -14],
    ['info-lt2-ruang-dosen-mesin', 93, -11],
  ],
  'lt2-koridor-6': [
    ['hs-2-k6-2-k5', 174, -16],
    ['hs-2-k6-2-k7', 0, -18],
    ['hs-2-k6-2-z', 263, -12],
    ['hs-2-k6-2-a1', 90, -10],
  ],
  'lt2-z': [
    ['hs-2-z-2-k6', 277, -7],
    ['lt2-z-info', 229, -1],
  ],
  'lt2-a1': [
    ['hs-2-a1-2-k6', 302, -6],
    ['lt2-a1-info', 354, -1],
  ],
  'lt2-koridor-5': [
    ['hs-2-k5-2-k4', 177, -16],
    ['hs-2-k5-2-k6', 0, -18],
    ['hs-2-k5-2-x', 268, -13],
  ],
  'lt2-x': [
    ['hs-2-x-2-k5', 16, -8],
    ['lt2-x-info', 170, -2],
  ],
  'lt2-koridor-4': [
    ['hs-2-k2-2-t', 240, -12],
    ['hs-2-k4-2-k3', 180, -18],
    ['hs-2-k4-2-k5', 0, -18],
  ],
  'lt2-v': [
    ['hs-2-v-2-k3', 212, -15],
    ['lt2-v-info', 170, -12],
  ],
  'lt2-koridor-3': [
    ['hs-2-k3-2-k3-baru', 180, -18],
    ['hs-2-k3-2-k4', 0, -18],
  ],
  'lt2-t': [
    ['hs-2-t-2-k2', 306, -10],
    ['lt2-t-info', 172, -8],
  ],
  'lt2-koridor-1': [
    ['hs-2-k1-2-k2', 0, -18],
    ['hs-2-k1-2-k3', 355, -13],
    ['hs-2-k1-tangga', 267, -25],
    ['hs-2-k1-tangga-2', 83, -23],
    ['info-lt2-toilet-pria-selatan', 317, -3],
    ['info-lt2-toilet-wanita-selatan', 30, -7],
  ],
  'lt1-c': [
    ['hs-1-c-koridor-rpl', 215, -10],
    ['lt1-c-info', 184, -7],
  ],
  'lt3-koridor-1': [
    ['hs-3-k1-3-l2', 11, -17],
  ],
};

Object.keys(hotspotPositionOverrides).forEach((roomId) => {
  const room = window.TOUR_CONFIG.rooms.find((entry) => entry.id === roomId);
  if (!room) { console.warn(`Posisi titik: ruangan ${roomId} tidak ditemukan.`); return; }
  const seen = {};
  hotspotPositionOverrides[roomId].forEach(([id, yaw, pitch]) => {
    const nth = seen[id] = (seen[id] || 0) + 1;
    const matches = room.hotspots.filter((hs) => hs.id === id);
    const target = matches[nth - 1];
    if (!target) { console.warn(`Posisi titik: ${id} tidak ada di ${roomId}.`); return; }
    target.yaw = yaw;
    target.pitch = pitch;
  });
});
