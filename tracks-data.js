(() => {
  'use strict';
  const lighting = {
    day: { skyTop: '#5b9bd5', skyBot: '#e3f2fd', tint: 'rgba(224,242,254,0.06)', glow: 'rgba(254,240,138,0.55)', ambient: 0.0 },
    sunset: { skyTop: '#4a3568', skyBot: '#f3a683', tint: 'rgba(244,114,182,0.18)', glow: 'rgba(253,224,71,0.85)', ambient: 0.22 },
    night: { skyTop: '#081326', skyBot: '#172c4d', tint: 'rgba(8,22,48,0.50)', glow: 'rgba(254,240,138,0.95)', ambient: 0.56 }
  };
  window.TURBO_TRACKS_PACK = {
    order: ['winter', 'highway', 'canyon', 'coast', 'neocity'],
    tracks: {
      winter: { id: 'winter', name: 'Зимний экспресс', desc: 'Снежные обочины, гирлянды и морозный асфальт.', price: 0, scenery: 'winter', grassA: '#d8e8f2', grassB: '#c2d9e8', roadTop: '#2c384a', roadBot: '#192230', curbA: '#94a3b8', curbB: '#f1f5f9', line: 'rgba(241,245,249,0.48)', edge: 'rgba(226,232,240,0.65)', lighting },
      highway: { id: 'highway', name: 'Солнечное шоссе', desc: 'Зелёные откосы, тёплый свет и быстрый поток.', price: 600, scenery: 'highway', grassA: '#4d7c0f', grassB: '#3f6212', roadTop: '#334155', roadBot: '#1e293b', curbA: '#ef4444', curbB: '#f8fafc', line: 'rgba(248,250,252,0.65)', edge: 'rgba(248,250,252,0.82)', lighting },
      canyon: { id: 'canyon', name: 'Красный каньон', desc: 'Скалы, кактусы и закатные блики.', price: 1400, scenery: 'canyon', grassA: '#c2410c', grassB: '#9a3412', roadTop: '#3b2f2f', roadBot: '#241b1b', curbA: '#f59e0b', curbB: '#fef3c7', line: 'rgba(254,243,199,0.58)', edge: 'rgba(253,230,138,0.75)', lighting },
      coast: { id: 'coast', name: 'Прибрежный бриз', desc: 'Пальмы, набережная и волны у дороги.', price: 2800, scenery: 'coast', grassA: '#0284c7', grassB: '#0369a1', roadTop: '#2c384a', roadBot: '#17202e', curbA: '#38bdf8', curbB: '#f8fafc', line: 'rgba(224,242,254,0.65)', edge: 'rgba(240,249,255,0.82)', lighting },
      neocity: { id: 'neocity', name: 'Неоновый город', desc: 'Световые разметки и ночной ритм мегаполиса.', price: 5000, scenery: 'neocity', grassA: '#0f172a', grassB: '#090d1a', roadTop: '#1e1b4b', roadBot: '#0f172a', curbA: '#22d3ee', curbB: '#f472b6', line: 'rgba(34,211,238,0.55)', edge: 'rgba(244,114,182,0.78)', lighting }
    }
  };
})();
