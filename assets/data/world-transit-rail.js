/* ============================================================================
 * FuturisticSoftwares — Complete Philippines Mass Transit Rail System
 * (LRT-1, LRT-2, MRT-3, MRT-7, Metro Manila Subway, PNR Metro Commuter,
 * NSCR Clark–Calamba, PNR Bicol & EDSA Carousel BRT) + Worldwide UrbanRail.net
 * Metro, Subway & Light Rail Networks Dataset
 * ============================================================================ */

(function initWorldTransitRail(global) {
  'use strict';

  const PH_METRO_MANILA_LINES = [
    {
      id: 'PH-LRT-1',
      code: 'LRT-1',
      name: 'Manila LRT Line 1 (Green Line • FPJ Roosevelt – Dr. Santos)',
      country: 'Philippines',
      city: 'Metro Manila',
      mode: 'light_rail',
      operator: 'LRMC / LRTA',
      status: 'OPERATIONAL (25 STATIONS)',
      color: '#10b981',
      speedKmh: 52,
      dashed: false,
      stations: [
        { code: 'L1-01', name: 'Fernando Poe Jr. (Roosevelt)', lon: 121.0211, lat: 14.6576, hub: 'EDSA Carousel' },
        { code: 'L1-02', name: 'Balintawak', lon: 121.0039, lat: 14.6574, hub: 'EDSA Carousel' },
        { code: 'L1-03', name: 'Monumento', lon: 120.9838, lat: 14.6543, hub: 'EDSA Carousel / Caloocan' },
        { code: 'L1-04', name: '5th Avenue (LRT-1)', lon: 120.9836, lat: 14.6444 },
        { code: 'L1-05', name: 'R. Papa', lon: 120.9823, lat: 14.6361 },
        { code: 'L1-06', name: 'Abad Santos', lon: 120.9814, lat: 14.6305 },
        { code: 'L1-07', name: 'Blumentritt (LRT-1)', lon: 120.9829, lat: 14.6227, hub: 'PNR Blumentritt Transfer' },
        { code: 'L1-08', name: 'Tayuman', lon: 120.9828, lat: 14.6167 },
        { code: 'L1-09', name: 'Bambang', lon: 120.9824, lat: 14.6111 },
        { code: 'L1-10', name: 'Doroteo Jose', lon: 120.9821, lat: 14.6054, hub: 'LRT-2 Recto Transfer' },
        { code: 'L1-11', name: 'Carriedo', lon: 120.9814, lat: 14.5992 },
        { code: 'L1-12', name: 'Central Terminal', lon: 120.9816, lat: 14.5928, hub: 'Pasig River Ferry Lawton' },
        { code: 'L1-13', name: 'United Nations', lon: 120.9846, lat: 14.5825 },
        { code: 'L1-14', name: 'Pedro Gil', lon: 120.9881, lat: 14.5766 },
        { code: 'L1-15', name: 'Quirino', lon: 120.9916, lat: 14.5703 },
        { code: 'L1-16', name: 'Vito Cruz (LRT-1)', lon: 120.9947, lat: 14.5633 },
        { code: 'L1-17', name: 'Gil Puyat', lon: 120.9972, lat: 14.5542, hub: 'Buendia Provincial Bus Hub' },
        { code: 'L1-18', name: 'Libertad', lon: 120.9986, lat: 14.5477 },
        { code: 'L1-19', name: 'EDSA (LRT-1)', lon: 121.0006, lat: 14.5388, hub: 'MRT-3 Taft Ave Transfer' },
        { code: 'L1-20', name: 'Baclaran', lon: 120.9983, lat: 14.5343 },
        { code: 'L1-21', name: 'Redemptorist–Aseana', lon: 120.9930, lat: 14.5303 },
        { code: 'L1-22', name: 'MIA Road', lon: 120.9930, lat: 14.5186 },
        { code: 'L1-23', name: 'PITX (Asia World)', lon: 120.9912, lat: 14.5101, hub: 'Parañaque Integrated Terminal Exchange' },
        { code: 'L1-24', name: 'Ninoy Aquino Avenue', lon: 120.9911, lat: 14.4991 },
        { code: 'L1-25', name: 'Dr. Santos (Sucat)', lon: 120.9896, lat: 14.4853 }
      ]
    },
    {
      id: 'PH-LRT-1-EXT',
      code: 'LRT-1 EXT',
      name: 'LRT-1 Cavite Extension Phase 2 (Dr. Santos – Niog)',
      country: 'Philippines',
      city: 'Metro Manila / Cavite',
      mode: 'light_rail',
      operator: 'LRMC / DOTr',
      status: 'UNDER CONSTRUCTION (CAVITE EXT)',
      color: '#34d399',
      speedKmh: 52,
      dashed: true,
      stations: [
        { code: 'L1E-01', name: 'Dr. Santos (Sucat)', lon: 120.9896, lat: 14.4853 },
        { code: 'L1E-02', name: 'Las Piñas (LRT-1 Ext)', lon: 120.9828, lat: 14.4728 },
        { code: 'L1E-03', name: 'Zapote (LRT-1 Ext)', lon: 120.9718, lat: 14.4608 },
        { code: 'L1E-04', name: 'Niog Bacoor (LRT-1 Ext)', lon: 120.9570, lat: 14.4426 }
      ]
    },
    {
      id: 'PH-LRT-2',
      code: 'LRT-2',
      name: 'Manila LRT Line 2 (Purple Line • Recto – Antipolo)',
      country: 'Philippines',
      city: 'Metro Manila / Rizal',
      mode: 'subway',
      operator: 'LRTA',
      status: 'OPERATIONAL (13 STATIONS)',
      color: '#a855f7',
      speedKmh: 62,
      dashed: false,
      stations: [
        { code: 'L2-01', name: 'Recto', lon: 120.9834, lat: 14.6035, hub: 'LRT-1 Doroteo Jose Transfer' },
        { code: 'L2-02', name: 'Legarda', lon: 120.9926, lat: 14.6009 },
        { code: 'L2-03', name: 'Pureza', lon: 121.0052, lat: 14.6017, hub: 'PNR Santa Mesa Nearby' },
        { code: 'L2-04', name: 'V. Mapa', lon: 121.0172, lat: 14.6041 },
        { code: 'L2-05', name: 'J. Ruiz', lon: 121.0262, lat: 14.6105 },
        { code: 'L2-06', name: 'Gilmore', lon: 121.0342, lat: 14.6135 },
        { code: 'L2-07', name: 'Betty Go-Belmonte', lon: 121.0428, lat: 14.6185 },
        { code: 'L2-08', name: 'Araneta Center–Cubao (LRT-2)', lon: 121.0535, lat: 14.6228, hub: 'MRT-3 Cubao Transfer / Bus Terminal' },
        { code: 'L2-09', name: 'Anonas', lon: 121.0647, lat: 14.6280, hub: 'Metro Manila Subway Transfer' },
        { code: 'L2-10', name: 'Katipunan', lon: 121.0727, lat: 14.6309 },
        { code: 'L2-11', name: 'Santolan (LRT-2)', lon: 121.0860, lat: 14.6222 },
        { code: 'L2-12', name: 'Marikina–Pasig', lon: 121.1003, lat: 14.6204 },
        { code: 'L2-13', name: 'Antipolo (Masinag)', lon: 121.1213, lat: 14.6248 }
      ]
    },
    {
      id: 'PH-MRT-3',
      code: 'MRT-3',
      name: 'Manila MRT Line 3 (Blue Line • EDSA North Ave – Taft Ave)',
      country: 'Philippines',
      city: 'Metro Manila',
      mode: 'light_rail',
      operator: 'DOTr MRT-3',
      status: 'OPERATIONAL (13 STATIONS)',
      color: '#38bdf8',
      speedKmh: 60,
      dashed: false,
      stations: [
        { code: 'M3-01', name: 'North Avenue (Grand Central)', lon: 121.0322, lat: 14.6522, hub: 'LRT-1 / MRT-7 / Subway / EDSA Carousel' },
        { code: 'M3-02', name: 'Quezon Avenue (MRT-3)', lon: 121.0385, lat: 14.6428, hub: 'EDSA Carousel' },
        { code: 'M3-03', name: 'GMA–Kamuning', lon: 121.0434, lat: 14.6352 },
        { code: 'M3-04', name: 'Araneta Center–Cubao (MRT-3)', lon: 121.0511, lat: 14.6195, hub: 'LRT-2 Cubao Transfer' },
        { code: 'M3-05', name: 'Santolan–Annapolis', lon: 121.0564, lat: 14.6079, hub: 'EDSA Carousel' },
        { code: 'M3-06', name: 'Ortigas', lon: 121.0567, lat: 14.5878, hub: 'EDSA Carousel' },
        { code: 'M3-07', name: 'Shaw Boulevard', lon: 121.0536, lat: 14.5812 },
        { code: 'M3-08', name: 'Boni', lon: 121.0482, lat: 14.5738 },
        { code: 'M3-09', name: 'Guadalupe', lon: 121.0454, lat: 14.5673, hub: 'Pasig River Ferry / EDSA Carousel' },
        { code: 'M3-10', name: 'Buendia (MRT-3)', lon: 121.0342, lat: 14.5543, hub: 'EDSA Carousel' },
        { code: 'M3-11', name: 'Ayala', lon: 121.0281, lat: 14.5491, hub: 'One Ayala / BGC Bus / EDSA Carousel' },
        { code: 'M3-12', name: 'Magallanes', lon: 121.0195, lat: 14.5420, hub: 'PNR EDSA Transfer' },
        { code: 'M3-13', name: 'Taft Avenue', lon: 121.0002, lat: 14.5378, hub: 'LRT-1 EDSA Transfer / EDSA Carousel' }
      ]
    },
    {
      id: 'PH-PNR-METRO',
      code: 'PNR',
      name: 'PNR Metro Commuter Rail (Governor Pascual / Tutuban – Calamba)',
      country: 'Philippines',
      city: 'Metro Manila / Laguna',
      mode: 'train',
      operator: 'Philippine National Railways (PNR / NSCR)',
      status: 'PNR OFFICIAL ROUTE / NSCR UPGRADE',
      color: '#f59e0b',
      speedKmh: 72,
      dashed: false,
      stations: [
        { code: 'PNR-01', name: 'Governor Pascual (PNR)', lon: 120.9646, lat: 14.6615 },
        { code: 'PNR-02', name: 'Acacia (PNR)', lon: 120.9685, lat: 14.6520 },
        { code: 'PNR-03', name: 'Sangandaan (PNR)', lon: 120.9718, lat: 14.6438 },
        { code: 'PNR-04', name: '5th Avenue C-3 (PNR)', lon: 120.9742, lat: 14.6378 },
        { code: 'PNR-05', name: 'Solis (PNR)', lon: 120.9739, lat: 14.6263 },
        { code: 'PNR-06', name: 'Tutuban Central Station (PNR)', lon: 120.9730, lat: 14.6100, hub: 'PNR Main Terminal / NSCR Hub' },
        { code: 'PNR-07', name: 'Blumentritt (PNR)', lon: 120.9810, lat: 14.6220, hub: 'LRT-1 Blumentritt Transfer' },
        { code: 'PNR-08', name: 'Laon Laan (PNR)', lon: 120.9869, lat: 14.6152 },
        { code: 'PNR-09', name: 'España (PNR)', lon: 120.9965, lat: 14.6074 },
        { code: 'PNR-10', name: 'Santa Mesa (PNR)', lon: 121.0102, lat: 14.6012, hub: 'LRT-2 Pureza Nearby' },
        { code: 'PNR-11', name: 'Pandacan (PNR)', lon: 121.0072, lat: 14.5880 },
        { code: 'PNR-12', name: 'Paco (PNR)', lon: 120.9998, lat: 14.5784 },
        { code: 'PNR-13', name: 'San Andres (PNR)', lon: 121.0017, lat: 14.5720 },
        { code: 'PNR-14', name: 'Vito Cruz (PNR)', lon: 121.0036, lat: 14.5656 },
        { code: 'PNR-15', name: 'Dela Rosa (PNR)', lon: 121.0091, lat: 14.5576 },
        { code: 'PNR-16', name: 'Pasay Road (PNR)', lon: 121.0138, lat: 14.5504 },
        { code: 'PNR-17', name: 'EDSA (PNR)', lon: 121.0177, lat: 14.5416, hub: 'MRT-3 Magallanes Transfer' },
        { code: 'PNR-18', name: 'Nichols (PNR)', lon: 121.0294, lat: 14.5249 },
        { code: 'PNR-19', name: 'FTI (PNR / NSCR)', lon: 121.0398, lat: 14.5048, hub: 'Metro Manila Subway Transfer' },
        { code: 'PNR-20', name: 'Bicutan (PNR)', lon: 121.0454, lat: 14.4879 },
        { code: 'PNR-21', name: 'Sucat (PNR)', lon: 121.0504, lat: 14.4535 },
        { code: 'PNR-22', name: 'Alabang (PNR)', lon: 121.0470, lat: 14.4167, hub: 'South Integrated Transport Hub' },
        { code: 'PNR-23', name: 'Muntinlupa (PNR)', lon: 121.0462, lat: 14.3941 },
        { code: 'PNR-24', name: 'San Pedro (PNR)', lon: 121.0537, lat: 14.3646 },
        { code: 'PNR-25', name: 'Pacita MG (PNR)', lon: 121.0574, lat: 14.3514 },
        { code: 'PNR-26', name: 'Golden City 1 (PNR)', lon: 121.0725, lat: 14.3372 },
        { code: 'PNR-27', name: 'Biñan (PNR)', lon: 121.0807, lat: 14.3340 },
        { code: 'PNR-28', name: 'Santa Rosa (PNR)', lon: 121.1112, lat: 14.3121 },
        { code: 'PNR-29', name: 'Cabuyao (PNR)', lon: 121.1243, lat: 14.2775 },
        { code: 'PNR-30', name: 'Mamatid (PNR)', lon: 121.1502, lat: 14.2371 },
        { code: 'PNR-31', name: 'Calamba (PNR)', lon: 121.1653, lat: 14.2117 }
      ]
    },
    {
      id: 'PH-NSCR-NORTH',
      code: 'NSCR-N',
      name: 'PNR North-South Commuter Railway (Tutuban – Malolos – Clark Airport)',
      country: 'Philippines',
      city: 'Metro Manila / Bulacan / Pampanga',
      mode: 'train',
      operator: 'DOTr / PNR NSCR',
      status: 'UNDER CONSTRUCTION (160 KM/H EXPRESS)',
      color: '#fbbf24',
      speedKmh: 120,
      dashed: true,
      stations: [
        { code: 'NN-01', name: 'Tutuban (NSCR)', lon: 120.9730, lat: 14.6100 },
        { code: 'NN-02', name: 'Caloocan (NSCR)', lon: 120.9735, lat: 14.6512 },
        { code: 'NN-03', name: 'Valenzuela (NSCR)', lon: 120.9678, lat: 14.6922 },
        { code: 'NN-04', name: 'Meycauayan (NSCR)', lon: 120.9585, lat: 14.7365 },
        { code: 'NN-05', name: 'Marilao (NSCR)', lon: 120.9498, lat: 14.7582 },
        { code: 'NN-06', name: 'Bocaue (NSCR)', lon: 120.9278, lat: 14.7995 },
        { code: 'NN-07', name: 'Balagtas (NSCR)', lon: 120.9082, lat: 14.8152 },
        { code: 'NN-08', name: 'Guiguinto (NSCR)', lon: 120.8758, lat: 14.8325 },
        { code: 'NN-09', name: 'Malolos (NSCR)', lon: 120.8114, lat: 14.8433 },
        { code: 'NN-10', name: 'Calumpit (NSCR)', lon: 120.7680, lat: 14.9154 },
        { code: 'NN-11', name: 'Apalit (NSCR)', lon: 120.7582, lat: 14.9502 },
        { code: 'NN-12', name: 'San Fernando Pampanga (NSCR)', lon: 120.6897, lat: 15.0286 },
        { code: 'NN-13', name: 'Angeles (NSCR)', lon: 120.5924, lat: 15.1342 },
        { code: 'NN-14', name: 'Clark (NSCR)', lon: 120.5795, lat: 15.1718 },
        { code: 'NN-15', name: 'Clark International Airport (CRK)', lon: 120.5469, lat: 15.1862, hub: 'Clark Int’l Airport Terminal' }
      ]
    },
    {
      id: 'PH-PNR-BICOL',
      code: 'PNR-BICOL',
      name: 'PNR Bicol Commuter Rail (Sipocot – Naga – Legazpi)',
      country: 'Philippines',
      city: 'Bicol Region',
      mode: 'train',
      operator: 'Philippine National Railways (PNR)',
      status: 'OPERATIONAL REGIONAL COMMUTER',
      color: '#fb923c',
      speedKmh: 65,
      dashed: false,
      stations: [
        { code: 'PB-01', name: 'Sipocot (PNR Bicol)', lon: 122.9767, lat: 13.7689 },
        { code: 'PB-02', name: 'Libmanan (PNR Bicol)', lon: 123.0604, lat: 13.6968 },
        { code: 'PB-03', name: 'Pamplona (PNR Bicol)', lon: 123.0882, lat: 13.5912 },
        { code: 'PB-04', name: 'Naga Central Station (PNR)', lon: 123.1844, lat: 13.6228, hub: 'Bicol Rail Hub' },
        { code: 'PB-05', name: 'Pili (PNR Bicol)', lon: 123.2742, lat: 13.5558 },
        { code: 'PB-06', name: 'Iriga (PNR Bicol)', lon: 123.4126, lat: 13.4216 },
        { code: 'PB-07', name: 'Polangui (PNR Bicol)', lon: 123.4856, lat: 13.2932 },
        { code: 'PB-08', name: 'Ligao (PNR Bicol)', lon: 123.5382, lat: 13.2414 },
        { code: 'PB-09', name: 'Legazpi Station (PNR Bicol)', lon: 123.7491, lat: 13.1445 }
      ]
    },
    {
      id: 'PH-MRT-7',
      code: 'MRT-7',
      name: 'Manila MRT Line 7 (Red Line • North Ave – San Jose del Monte)',
      country: 'Philippines',
      city: 'Metro Manila / Bulacan',
      mode: 'subway',
      operator: 'SMC / DOTr MRT-7',
      status: 'TESTING / UNDER CONSTRUCTION (14 STATIONS)',
      color: '#ef4444',
      speedKmh: 75,
      dashed: true,
      stations: [
        { code: 'M7-01', name: 'North Avenue Grand Central (MRT-7)', lon: 121.0322, lat: 14.6522, hub: 'Unified Grand Central' },
        { code: 'M7-02', name: 'Quezon Memorial Circle', lon: 121.0493, lat: 14.6515 },
        { code: 'M7-03', name: 'University Avenue (UP Diliman)', lon: 121.0578, lat: 14.6552 },
        { code: 'M7-04', name: 'Tandang Sora (Commonwealth)', lon: 121.0695, lat: 14.6648 },
        { code: 'M7-05', name: 'Don Antonio', lon: 121.0785, lat: 14.6762 },
        { code: 'M7-06', name: 'Batasan', lon: 121.0846, lat: 14.6853 },
        { code: 'M7-07', name: 'Manggahan (Commonwealth)', lon: 121.0806, lat: 14.6967 },
        { code: 'M7-08', name: 'Doña Carmen', lon: 121.0752, lat: 14.7072 },
        { code: 'M7-09', name: 'Regalado (Fairview)', lon: 121.0697, lat: 14.7195 },
        { code: 'M7-10', name: 'Mindanao Avenue (Fairview)', lon: 121.0616, lat: 14.7324 },
        { code: 'M7-11', name: 'Quirino (MRT-7)', lon: 121.0680, lat: 14.7392 },
        { code: 'M7-12', name: 'Sacred Heart', lon: 121.0748, lat: 14.7568 },
        { code: 'M7-13', name: 'Tala (Caloocan)', lon: 121.0760, lat: 14.7732 },
        { code: 'M7-14', name: 'San Jose del Monte (Bulacan)', lon: 121.0734, lat: 14.7876 }
      ]
    },
    {
      id: 'PH-MMSP-9',
      code: 'SUBWAY',
      name: 'Metro Manila Subway Line 9 (Valenzuela – BGC – NAIA T3 – Bicutan)',
      country: 'Philippines',
      city: 'Metro Manila',
      mode: 'subway',
      operator: 'DOTr MMSP',
      status: 'UNDER CONSTRUCTION (17 UNDERGROUND STATIONS)',
      color: '#eab308',
      speedKmh: 80,
      dashed: true,
      stations: [
        { code: 'SW-01', name: 'East Valenzuela (Subway)', lon: 121.0056, lat: 14.7034 },
        { code: 'SW-02', name: 'Quirino Highway (Subway)', lon: 121.0188, lat: 14.6872 },
        { code: 'SW-03', name: 'Tandang Sora (Subway)', lon: 121.0282, lat: 14.6754 },
        { code: 'SW-04', name: 'North Avenue (Subway)', lon: 121.0322, lat: 14.6522, hub: 'Unified Grand Central' },
        { code: 'SW-05', name: 'Quezon Avenue (Subway)', lon: 121.0389, lat: 14.6421 },
        { code: 'SW-06', name: 'East Avenue (Subway)', lon: 121.0488, lat: 14.6365 },
        { code: 'SW-07', name: 'Anonas (Subway)', lon: 121.0642, lat: 14.6275, hub: 'LRT-2 Anonas Transfer' },
        { code: 'SW-08', name: 'Camp Aguinaldo (Subway)', lon: 121.0630, lat: 14.6095 },
        { code: 'SW-09', name: 'Ortigas (Subway)', lon: 121.0628, lat: 14.5858 },
        { code: 'SW-10', name: 'Shaw (Subway)', lon: 121.0620, lat: 14.5742 },
        { code: 'SW-11', name: 'Kalayaan Avenue (Subway)', lon: 121.0558, lat: 14.5608 },
        { code: 'SW-12', name: 'Bonifacio Global City / BGC (Subway)', lon: 121.0504, lat: 14.5502 },
        { code: 'SW-13', name: 'Lawton (Subway)', lon: 121.0454, lat: 14.5345 },
        { code: 'SW-14', name: 'Senate–DepEd (Subway)', lon: 121.0434, lat: 14.5208 },
        { code: 'SW-15', name: 'FTI (Subway)', lon: 121.0398, lat: 14.5048, hub: 'PNR / NSCR FTI Transfer' },
        { code: 'SW-16', name: 'NAIA Terminal 3 (Subway)', lon: 121.0194, lat: 14.5204, hub: 'NAIA Int’l Airport T3' },
        { code: 'SW-17', name: 'Bicutan (Subway)', lon: 121.0454, lat: 14.4879, hub: 'NSCR Bicutan Transfer' }
      ]
    },
    {
      id: 'PH-EDSA-BRT',
      code: 'EDSA-BRT',
      name: 'EDSA Carousel Busway BRT (Monumento – MOA – PITX 24/7 Dedicated Lane)',
      country: 'Philippines',
      city: 'Metro Manila',
      mode: 'bus',
      operator: 'DOTr / MMDA EDSA Busway',
      status: 'OPERATIONAL 24/7 BRT',
      color: '#2ef2a4',
      speedKmh: 42,
      dashed: false,
      stations: [
        { code: 'BRT-01', name: 'Monumento Busway', lon: 120.9841, lat: 14.6546 },
        { code: 'BRT-02', name: 'Balintawak Busway', lon: 121.0042, lat: 14.6572 },
        { code: 'BRT-03', name: 'Roosevelt / FPJ Busway', lon: 121.0211, lat: 14.6573 },
        { code: 'BRT-04', name: 'North Avenue Busway', lon: 121.0320, lat: 14.6518 },
        { code: 'BRT-05', name: 'Quezon Avenue Busway', lon: 121.0384, lat: 14.6426 },
        { code: 'BRT-06', name: 'Nepa Q-Mart Busway', lon: 121.0468, lat: 14.6288 },
        { code: 'BRT-07', name: 'Main Avenue Cubao Busway', lon: 121.0531, lat: 14.6148 },
        { code: 'BRT-08', name: 'Ortigas Busway', lon: 121.0566, lat: 14.5876 },
        { code: 'BRT-09', name: 'Guadalupe Busway', lon: 121.0452, lat: 14.5671 },
        { code: 'BRT-10', name: 'Ayala / One Ayala Busway', lon: 121.0282, lat: 14.5490 },
        { code: 'BRT-11', name: 'Taft Avenue Busway', lon: 121.0004, lat: 14.5376 },
        { code: 'BRT-12', name: 'SM Mall of Asia (MOA) Busway', lon: 120.9822, lat: 14.5352 },
        { code: 'BRT-13', name: 'PITX Intermodal Terminal', lon: 120.9912, lat: 14.5101 }
      ]
    }
  ];

  // Global UrbanRail.net Metro, Subway & Light Rail Systems across Asia, Europe, Americas, Middle East, Africa & Oceania
  const GLOBAL_URBANRAIL_NETWORKS = [
    {
      id: 'UR-JP-TYO', code: 'TYO-M', name: 'Tokyo Metro & JR Yamanote Loop (urbanrail.net)', city: 'Tokyo', country: 'Japan', mode: 'subway', color: '#22c55e', speedKmh: 72, status: 'OPERATIONAL • 13 LINES / 286 STNS',
      stations: [
        { name: 'Tokyo Station', lon: 139.7671, lat: 35.6812 }, { name: 'Ueno', lon: 139.7774, lat: 35.7138 },
        { name: 'Ikebukuro', lon: 139.7109, lat: 35.7295 }, { name: 'Shinjuku', lon: 139.7006, lat: 35.6896 },
        { name: 'Shibuya', lon: 139.7016, lat: 35.6580 }, { name: 'Shinagawa', lon: 139.7387, lat: 35.6284 },
        { name: 'Tokyo Station', lon: 139.7671, lat: 35.6812 }
      ]
    },
    {
      id: 'UR-JP-OSA', code: 'OSA-M', name: 'Osaka Metro Midosuji & Loop Line (urbanrail.net)', city: 'Osaka', country: 'Japan', mode: 'subway', color: '#ef4444', speedKmh: 68, status: 'OPERATIONAL • 9 LINES / 133 STNS',
      stations: [
        { name: 'Shin-Osaka', lon: 135.5001, lat: 34.7335 }, { name: 'Umeda (Osaka)', lon: 135.4983, lat: 34.7025 },
        { name: 'Namba', lon: 135.5006, lat: 34.6669 }, { name: 'Tennoji', lon: 135.5136, lat: 34.6474 }
      ]
    },
    {
      id: 'UR-KR-SEL', code: 'SEL-M', name: 'Seoul Metropolitan Subway Line 2 Circle (urbanrail.net)', city: 'Seoul', country: 'South Korea', mode: 'subway', color: '#10b981', speedKmh: 76, status: 'OPERATIONAL • 23 LINES / 768 STNS',
      stations: [
        { name: 'Seoul Station', lon: 126.9707, lat: 37.5547 }, { name: 'City Hall', lon: 126.9771, lat: 37.5657 },
        { name: 'Hongik Univ.', lon: 126.9245, lat: 37.5572 }, { name: 'Gangnam', lon: 127.0276, lat: 37.4979 },
        { name: 'Jamsil', lon: 127.1002, lat: 37.5133 }, { name: 'Dongdaemun', lon: 127.0079, lat: 37.5651 },
        { name: 'City Hall', lon: 126.9771, lat: 37.5657 }
      ]
    },
    {
      id: 'UR-SG-MRT', code: 'SG-MRT', name: 'Singapore MRT North-South / East-West / Circle (urbanrail.net)', city: 'Singapore', country: 'Singapore', mode: 'subway', color: '#22c55e', speedKmh: 80, status: 'OPERATIONAL • 6 LINES / 142 STNS',
      stations: [
        { name: 'Changi Airport MRT', lon: 103.9886, lat: 1.3574 }, { name: 'Paya Lebar', lon: 103.8926, lat: 1.3181 },
        { name: 'Bugis', lon: 103.8560, lat: 1.3005 }, { name: 'Raffles Place', lon: 103.8515, lat: 1.2839 },
        { name: 'Orchard', lon: 103.8322, lat: 1.3041 }, { name: 'Jurong East', lon: 103.7422, lat: 1.3331 },
        { name: 'Woodlands', lon: 103.7865, lat: 1.4369 }
      ]
    },
    {
      id: 'UR-HK-MTR', code: 'HK-MTR', name: 'Hong Kong MTR Island / Tsuen Wan / Airport Express', city: 'Hong Kong', country: 'Hong Kong', mode: 'subway', color: '#e11d48', speedKmh: 85, status: 'OPERATIONAL • 10 LINES / 98 STNS',
      stations: [
        { name: 'HK Int’l Airport', lon: 113.9369, lat: 22.3159 }, { name: 'Tsing Yi', lon: 114.1071, lat: 22.3585 },
        { name: 'West Kowloon / Austin', lon: 114.1647, lat: 22.3036 }, { name: 'Central', lon: 114.1577, lat: 22.2819 },
        { name: 'Causeway Bay', lon: 114.1849, lat: 22.2801 }, { name: 'Tsim Sha Tsui', lon: 114.1722, lat: 22.2974 }
      ]
    },
    {
      id: 'UR-TW-TPE', code: 'TPE-MRT', name: 'Taipei Metro MRT Red & Blue Lines (urbanrail.net)', city: 'Taipei', country: 'Taiwan', mode: 'subway', color: '#0284c7', speedKmh: 75, status: 'OPERATIONAL • 6 LINES / 131 STNS',
      stations: [
        { name: 'Tamsui', lon: 121.4456, lat: 25.1678 }, { name: 'Taipei Main Station', lon: 121.5170, lat: 25.0478 },
        { name: 'Ximen', lon: 121.5082, lat: 25.0421 }, { name: 'Taipei 101 / World Trade', lon: 121.5637, lat: 25.0331 },
        { name: 'Nangang Exhibition', lon: 121.6175, lat: 25.0553 }
      ]
    },
    {
      id: 'UR-TH-BKK', code: 'BKK-BTS', name: 'Bangkok BTS Skytrain & MRT Blue Line (urbanrail.net)', city: 'Bangkok', country: 'Thailand', mode: 'light_rail', color: '#84cc16', speedKmh: 70, status: 'OPERATIONAL • 8 LINES / 200+ STNS',
      stations: [
        { name: 'Krung Thep Aphiwat / Bang Sue', lon: 100.5409, lat: 13.8040 }, { name: 'Mo Chit / Chatuchak', lon: 100.5538, lat: 13.8024 },
        { name: 'Siam Interchange', lon: 100.5341, lat: 13.7456 }, { name: 'Asok / Sukhumvit', lon: 100.5603, lat: 13.7370 },
        { name: 'Suvarnabhumi Airport Rail', lon: 100.7520, lat: 13.6976 }
      ]
    },
    {
      id: 'UR-MY-KUL', code: 'KL-MRT', name: 'Kuala Lumpur RapidKL LRT / MRT / KLIA Ekspres', city: 'Kuala Lumpur', country: 'Malaysia', mode: 'subway', color: '#0ea5e9', speedKmh: 80, status: 'OPERATIONAL • 7 LINES / 150+ STNS',
      stations: [
        { name: 'KL Sentral', lon: 101.6860, lat: 3.1342 }, { name: 'KLCC Petronas', lon: 101.7136, lat: 3.1588 },
        { name: 'Bukit Bintang', lon: 101.7112, lat: 3.1466 }, { name: 'Putrajaya Sentral', lon: 101.6710, lat: 2.9315 },
        { name: 'KLIA Terminal', lon: 101.7037, lat: 2.7544 }
      ]
    },
    {
      id: 'UR-ID-JKT', code: 'JKT-MRT', name: 'Jakarta MRT North-South, Jabodebek LRT & Whoosh HSR', city: 'Jakarta', country: 'Indonesia', mode: 'subway', color: '#14b8a6', speedKmh: 80, status: 'OPERATIONAL • MRT + LRT + KRL',
      stations: [
        { name: 'Bundaran HI', lon: 106.8230, lat: -6.1919 }, { name: 'Dukuh Atas BNI Hub', lon: 106.8228, lat: -6.2008 },
        { name: 'Blok M BCA', lon: 106.7981, lat: -6.2444 }, { name: 'Lebak Bulus Grab', lon: 106.7749, lat: -6.2894 },
        { name: 'Halim HSR Station', lon: 106.8858, lat: -6.2458 }
      ]
    },
    {
      id: 'UR-CN-BJS', code: 'BJS-SUB', name: 'Beijing Subway Core Lines 1, 2 & 10 (urbanrail.net)', city: 'Beijing', country: 'China', mode: 'subway', color: '#dc2626', speedKmh: 80, status: 'OPERATIONAL • 27 LINES / 490 STNS',
      stations: [
        { name: 'Beijing West', lon: 116.3220, lat: 39.8949 }, { name: 'Tiananmen West', lon: 116.3912, lat: 39.9074 },
        { name: 'Guomao CBD', lon: 116.4618, lat: 39.9091 }, { name: 'Beijing South HSR', lon: 116.3789, lat: 39.8651 }
      ]
    },
    {
      id: 'UR-CN-SHA', code: 'SHA-M', name: 'Shanghai Metro Lines 2, 10 & Maglev (urbanrail.net)', city: 'Shanghai', country: 'China', mode: 'subway', color: '#16a34a', speedKmh: 85, status: 'OPERATIONAL • 20 LINES / 508 STNS',
      stations: [
        { name: 'Hongqiao Railway Hub', lon: 121.3204, lat: 31.1941 }, { name: 'People’s Square', lon: 121.4748, lat: 31.2328 },
        { name: 'Lujiazui Pudong', lon: 121.5023, lat: 31.2382 }, { name: 'Pudong Airport Maglev', lon: 121.8058, lat: 31.1506 }
      ]
    },
    {
      id: 'UR-IN-DEL', code: 'DEL-M', name: 'Delhi Metro Yellow / Blue / Airport Express', city: 'New Delhi', country: 'India', mode: 'subway', color: '#facc15', speedKmh: 80, status: 'OPERATIONAL • 10 LINES / 288 STNS',
      stations: [
        { name: 'New Delhi Metro Hub', lon: 77.2207, lat: 28.6429 }, { name: 'Rajiv Chowk', lon: 77.2195, lat: 28.6328 },
        { name: 'Hauz Khas', lon: 77.2067, lat: 28.5433 }, { name: 'IGI Airport T3 Express', lon: 77.0869, lat: 28.5562 }
      ]
    },
    {
      id: 'UR-AE-DXB', code: 'DXB-M', name: 'Dubai Metro Red & Green Lines (urbanrail.net)', city: 'Dubai', country: 'UAE', mode: 'subway', color: '#ef4444', speedKmh: 85, status: 'OPERATIONAL • DRIVERLESS METRO',
      stations: [
        { name: 'DXB Airport T3', lon: 55.3573, lat: 25.2491 }, { name: 'Union Interchange', lon: 55.3138, lat: 25.2666 },
        { name: 'Burj Khalifa / Dubai Mall', lon: 55.2695, lat: 25.2012 }, { name: 'DMCC / Dubai Marina', lon: 55.1388, lat: 25.0706 },
        { name: 'Expo 2020', lon: 55.1456, lat: 24.9613 }
      ]
    },
    {
      id: 'UR-UK-LON', code: 'LON-U', name: 'London Underground & Elizabeth Line (urbanrail.net)', city: 'London', country: 'United Kingdom', mode: 'subway', color: '#9333ea', speedKmh: 75, status: 'OPERATIONAL • 11+ LINES / 272 STNS',
      stations: [
        { name: 'Heathrow T2/3', lon: -0.4543, lat: 51.4714 }, { name: 'Paddington', lon: -0.1759, lat: 51.5154 },
        { name: 'King’s Cross St Pancras', lon: -0.1238, lat: 51.5308 }, { name: 'Liverpool Street', lon: -0.0823, lat: 51.5178 },
        { name: 'Canary Wharf', lon: -0.0195, lat: 51.5036 }, { name: 'Waterloo', lon: -0.1132, lat: 51.5031 }
      ]
    },
    {
      id: 'UR-FR-PAR', code: 'PAR-M', name: 'Paris Métro & RER A/B/E Network (urbanrail.net)', city: 'Paris', country: 'France', mode: 'subway', color: '#f59e0b', speedKmh: 70, status: 'OPERATIONAL • 16 LINES / 320 STNS',
      stations: [
        { name: 'La Défense', lon: 2.2385, lat: 48.8919 }, { name: 'Charles de Gaulle–Étoile', lon: 2.2950, lat: 48.8738 },
        { name: 'Châtelet–Les Halles', lon: 2.3470, lat: 48.8617 }, { name: 'Gare du Nord', lon: 2.3553, lat: 48.8809 },
        { name: 'Gare de Lyon', lon: 2.3744, lat: 48.8443 }
      ]
    },
    {
      id: 'UR-DE-BER', code: 'BER-U', name: 'Berlin U-Bahn & S-Bahn Ring (urbanrail.net)', city: 'Berlin', country: 'Germany', mode: 'subway', color: '#eab308', speedKmh: 65, status: 'OPERATIONAL • U-BAHN + S-BAHN',
      stations: [
        { name: 'Berlin Hauptbahnhof', lon: 13.3695, lat: 52.5251 }, { name: 'Alexanderplatz', lon: 13.4132, lat: 52.5219 },
        { name: 'Potsdamer Platz', lon: 13.3761, lat: 52.5096 }, { name: 'Zoologischer Garten', lon: 13.3326, lat: 52.5069 },
        { name: 'Ostkreuz', lon: 13.4691, lat: 52.5030 }
      ]
    },
    {
      id: 'UR-ES-MAD', code: 'MAD-M', name: 'Madrid Metro & Cercanías (urbanrail.net)', city: 'Madrid', country: 'Spain', mode: 'subway', color: '#2563eb', speedKmh: 70, status: 'OPERATIONAL • 13 LINES / 302 STNS',
      stations: [
        { name: 'Chamartín', lon: -3.6824, lat: 40.4721 }, { name: 'Nuevos Ministerios', lon: -3.6921, lat: 40.4462 },
        { name: 'Sol', lon: -3.7038, lat: 40.4169 }, { name: 'Atocha', lon: -3.6906, lat: 40.4065 },
        { name: 'Aeropuerto T4', lon: -3.5933, lat: 40.4918 }
      ]
    },
    {
      id: 'UR-US-NYC', code: 'NYC-M', name: 'New York City Subway & LIRR Core (urbanrail.net)', city: 'New York', country: 'United States', mode: 'subway', color: '#3b82f6', speedKmh: 65, status: 'OPERATIONAL • 24/7 • 472 STNS',
      stations: [
        { name: 'Times Sq–42 St', lon: -73.9875, lat: 40.7557 }, { name: 'Penn Station (34 St)', lon: -73.9935, lat: 40.7505 },
        { name: 'Grand Central–42 St', lon: -73.9772, lat: 40.7527 }, { name: 'Fulton St / WTC Hub', lon: -74.0094, lat: 40.7104 },
        { name: 'Atlantic Ave–Barclays', lon: -73.9775, lat: 40.6844 }, { name: 'Jamaica AirTrain JFK', lon: -73.8085, lat: 40.7005 }
      ]
    },
    {
      id: 'UR-US-CHI', code: 'CHI-L', name: 'Chicago “L” Elevated Loop & O’Hare Blue Line', city: 'Chicago', country: 'United States', mode: 'light_rail', color: '#0ea5e9', speedKmh: 65, status: 'OPERATIONAL • 8 LINES / 145 STNS',
      stations: [
        { name: 'O’Hare CTA', lon: -87.9047, lat: 41.9776 }, { name: 'Clark/Lake Loop', lon: -87.6309, lat: 41.8857 },
        { name: 'Chicago Union Station', lon: -87.6403, lat: 41.8787 }, { name: 'Midway Orange Line', lon: -87.7418, lat: 41.7866 }
      ]
    },
    {
      id: 'UR-CA-TOR', code: 'TOR-TTC', name: 'Toronto TTC Subway Line 1 & UP Express', city: 'Toronto', country: 'Canada', mode: 'subway', color: '#facc15', speedKmh: 70, status: 'OPERATIONAL • 4 LINES + GO RAIL',
      stations: [
        { name: 'Pearson Airport UP', lon: -79.6130, lat: 43.6817 }, { name: 'Toronto Union Station', lon: -79.3806, lat: 43.6452 },
        { name: 'Bloor–Yonge', lon: -79.3860, lat: 43.6709 }, { name: 'Finch', lon: -79.4149, lat: 43.7805 }
      ]
    },
    {
      id: 'UR-MX-CDMX', code: 'CDMX-M', name: 'Mexico City Metro & Tren Suburbano (urbanrail.net)', city: 'Mexico City', country: 'Mexico', mode: 'subway', color: '#ec4899', speedKmh: 65, status: 'OPERATIONAL • 12 LINES / 195 STNS',
      stations: [
        { name: 'Buenavista', lon: -99.1528, lat: 19.4465 }, { name: 'Zócalo / Pino Suárez', lon: -99.1332, lat: 19.4326 },
        { name: 'Pantitlán Hub', lon: -99.0721, lat: 19.4153 }, { name: 'Observatorio', lon: -99.2004, lat: 19.3982 }
      ]
    },
    {
      id: 'UR-BR-SAO', code: 'SAO-M', name: 'São Paulo Metrô & CPTM Network (urbanrail.net)', city: 'São Paulo', country: 'Brazil', mode: 'subway', color: '#2563eb', speedKmh: 75, status: 'OPERATIONAL • 13 LINES',
      stations: [
        { name: 'Estação da Luz', lon: -46.6350, lat: -23.5350 }, { name: 'Sé Central', lon: -46.6333, lat: -23.5503 },
        { name: 'Consolação / Paulista', lon: -46.6607, lat: -23.5558 }, { name: 'Pinheiros', lon: -46.7016, lat: -23.5672 }
      ]
    },
    {
      id: 'UR-AU-SYD', code: 'SYD-M', name: 'Sydney Metro & Sydney Trains Core (urbanrail.net)', city: 'Sydney', country: 'Australia', mode: 'subway', color: '#14b8a6', speedKmh: 85, status: 'OPERATIONAL • DRIVERLESS METRO',
      stations: [
        { name: 'Chatswood', lon: 151.1810, lat: -33.7969 }, { name: 'Martin Place / Barangaroo', lon: 151.2108, lat: -33.8678 },
        { name: 'Sydney Central', lon: 151.2063, lat: -33.8832 }, { name: 'Sydenham', lon: 151.1662, lat: -33.9148 }
      ]
    },
    {
      id: 'UR-EG-CAI', code: 'CAI-M', name: 'Cairo Metro Lines 1, 2 & 3 (urbanrail.net)', city: 'Cairo', country: 'Egypt', mode: 'subway', color: '#10b981', speedKmh: 70, status: 'OPERATIONAL • AFRICA #1 METRO',
      stations: [
        { name: 'Al-Shohadaa / Ramses', lon: 31.2461, lat: 30.0619 }, { name: 'Sadat (Tahrir Sq)', lon: 31.2357, lat: 30.0444 },
        { name: 'Attaba', lon: 31.2468, lat: 30.0525 }, { name: 'Adly Mansour LRT Hub', lon: 31.4212, lat: 30.1469 }
      ]
    }
  ];

  // Flatten all stations with line metadata for instant search, routing & map rendering
  const ALL_TRANSIT_LINES = [...PH_METRO_MANILA_LINES, ...GLOBAL_URBANRAIL_NETWORKS];
  const ALL_TRANSIT_STATIONS = [];
  ALL_TRANSIT_LINES.forEach((line) => {
    (line.stations || []).forEach((st, idx) => {
      ALL_TRANSIT_STATIONS.push({
        id: `${line.id}-S${idx + 1}`,
        code: st.code || `${line.code}-${idx + 1}`,
        name: st.name,
        lineId: line.id,
        lineCode: line.code,
        lineName: line.name,
        city: line.city,
        country: line.country,
        mode: line.mode,
        operator: line.operator || line.name,
        status: line.status,
        color: line.color,
        hub: st.hub || '',
        lon: st.lon,
        lat: st.lat,
        stopIndex: idx
      });
    });
  });

  global.FS_WORLD_TRANSIT_RAIL = Object.freeze({
    PH_METRO_MANILA_LINES,
    GLOBAL_URBANRAIL_NETWORKS,
    ALL_TRANSIT_LINES,
    ALL_TRANSIT_STATIONS
  });
})(window);
