// Shared data + helpers. Demo mode: requests are stored in this browser (localStorage).
// Phase 2 replaces load()/save() with calls to a real backend.
const PT = {
  PRIORITY: { 'Crew Change': 1, 'Missed Crew Change': 2, 'Regular': 3 },
  CUTOFF_HOUR: 14, SLOT_MINUTES: 120,
  vehicles: Array.from({ length: 16 }, (_, i) => ({ id: 'V' + (i + 1), type: ['MPV', 'SUV', 'AUV (Innova)'][i % 3], plate: 'PLT-' + (1001 + i), base: i < 5 ? 'Batangas' : 'Alabang' })),
  drivers: Array.from({ length: 32 }, (_, i) => ({ id: 'D' + (i + 1), name: 'Driver ' + String(i + 1).padStart(2, '0') })),
  load() { try { return JSON.parse(localStorage.getItem('pt_requests')) || []; } catch (e) { return []; } },
  save(r) { try { localStorage.setItem('pt_requests', JSON.stringify(r)); } catch (e) { /* storage unavailable */ } },
  esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
  mins(t) { const [h, m] = t.split(':').map(Number); return h * 60 + m; },
  // Change deadline (proposed): 2:00 PM the day before the trip.
  deadline(r) { const d = new Date(r.date + 'T' + String(PT.CUTOFF_HOUR).padStart(2, '0') + ':00:00'); d.setDate(d.getDate() - 1); return d; },
  pastDeadline(r) { return new Date() > PT.deadline(r); },
  conflict(reqs, r, vid, did) {
    return reqs.find(o => o.id !== r.id && o.status === 'Assigned' && o.date === r.date &&
      Math.abs(PT.mins(o.time) - PT.mins(r.time)) < PT.SLOT_MINUTES && (o.vehicleId === vid || o.driverId === did));
  },
  nav(active) {
    return `<header><h1><b>PRIME ENERGY</b>Transport Reservation Tool</h1><nav>
      <a href="index.html" ${active === 'form' ? 'aria-current="page"' : ''}>Request a trip</a>
      <a href="admin.html" ${active === 'admin' ? 'aria-current="page"' : ''}>Scheduler</a></nav></header>`;
  }
};
