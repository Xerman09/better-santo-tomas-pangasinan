/**
 * Transparency Dashboard Interactive Module
 * Powers the DPWH Pangasinan 3rd District Engineering Office interactive Leaflet map
 * with status-coded teardrop pins, status badges, and floating Status Legend across
 * all 10 barangays of Santo Tomas, Pangasinan.
 */
(function () {
  'use strict';

  const STATUS_META = {
    'Completed': { color: '#16a34a', bg: '#dcfce7', text: '#166534' },
    'Ongoing': { color: '#eab308', bg: '#fef9c3', text: '#854d0e' },
    'Not Yet Started': { color: '#ef4444', bg: '#fee2e2', text: '#991b1b' },
    'Verify on DPWH': { color: '#64748b', bg: '#f1f5f9', text: '#334155' }
  };

  function makeTeardropIcon(status) {
    const meta = STATUS_META[status] || STATUS_META['Verify on DPWH'];
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36">' +
      '<path d="M14 1C6.8 1 1 6.8 1 14c0 9.6 13 21 13 21s13-11.4 13-21C27 6.8 21.2 1 14 1z" fill="' + meta.color + '" stroke="#ffffff" stroke-width="2"/>' +
      '<circle cx="14" cy="14" r="5" fill="#ffffff"/>' +
      '</svg>';
    return L.divIcon({
      className: 'dpwh-teardrop-pin',
      html: svg,
      iconSize: [28, 36],
      iconAnchor: [14, 35],
      popupAnchor: [0, -32]
    });
  }

  function initDpwhMap() {
    const mapEl = document.getElementById('dpwh-project-map');
    const listEl = document.getElementById('dpwh-project-list');
    if (!mapEl) return;

    const areas = [
          {
                "id": "dpwh-24ai0066",
                "name": "Construction of Roads in Barangay San Antonio (DPWH Contract 24AI0066)",
                "category": "Roadways",
                "status": "Completed",
                "location": "Brgy. San Antonio, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8616,
                      120.5641
                ],
                "source": "dpwh.gov.ph (Contract 24AI0066)",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/24AI0066"
          },
          {
                "id": "dpwh-23ai0199",
                "name": "Multi-Purpose Building / Evacuation Center, Villa Sto. Tomas (Contract 23AI0199)",
                "category": "Buildings",
                "status": "Completed",
                "location": "Brgy. Poblacion West, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8736,
                      120.5751
                ],
                "source": "dpwh.gov.ph (Contract 23AI0199)",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/23AI0199"
          },
          {
                "id": "dpwh-bridge-connector",
                "name": "Inter-Town Bridge & Arterial Road Connector (PIA / DPWH Fast-Track)",
                "category": "Roadways",
                "status": "Ongoing",
                "location": "Northern Santo Tomas Crossing · DPWH Regional / 3rd DEO",
                "coords": [
                      15.8814,
                      120.592
                ],
                "source": "pia.gov.ph / dpwh.gov.ph",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/Santo%20Tomas%20Pangasinan%20Bridge"
          },
          {
                "id": "road-poblacion-east",
                "name": "Poblacion East Municipal Road Concreting & Upgrading Corridor",
                "category": "Roadways",
                "status": "Verify on DPWH",
                "location": "Brgy. Poblacion East, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8785,
                      120.5831
                ],
                "source": "dpwh.gov.ph",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/Santo%20Tomas%20Pangasinan%20Poblacion%20East%20Road"
          },
          {
                "id": "bldg-san-agustin",
                "name": "San Agustin Barangay Multi-Purpose Building & School Support",
                "category": "Buildings",
                "status": "Verify on DPWH",
                "location": "Brgy. San Agustin, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8791,
                      120.5873
                ],
                "source": "dpwh.gov.ph",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/Santo%20Tomas%20Pangasinan%20San%20Agustin%20Multi-Purpose"
          },
          {
                "id": "flood-san-jose",
                "name": "San Jose Drainage & Monsoon Flood Mitigation Works",
                "category": "Flood Control",
                "status": "Verify on DPWH",
                "location": "Brgy. San Jose, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8703,
                      120.569
                ],
                "source": "dpwh.gov.ph",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/Santo%20Tomas%20Pangasinan%20San%20Jose%20Drainage"
          },
          {
                "id": "road-san-marcos",
                "name": "San Marcos Inter-Barangay Road Concreting Corridor",
                "category": "Roadways",
                "status": "Verify on DPWH",
                "location": "Brgy. San Marcos, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8759,
                      120.5805
                ],
                "source": "dpwh.gov.ph",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/Santo%20Tomas%20Pangasinan%20San%20Marcos%20Road"
          },
          {
                "id": "flood-la-luna",
                "name": "La Luna Agricultural Drainage & Canal Protection",
                "category": "Flood Control",
                "status": "Verify on DPWH",
                "location": "Brgy. La Luna, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8743,
                      120.578
                ],
                "source": "dpwh.gov.ph",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/Santo%20Tomas%20Pangasinan%20La%20Luna"
          },
          {
                "id": "bldg-santo-domingo",
                "name": "Santo Domingo Multi-Purpose Hall & Community Facilities",
                "category": "Buildings",
                "status": "Verify on DPWH",
                "location": "Brgy. Santo Domingo, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8721,
                      120.5724
                ],
                "source": "dpwh.gov.ph",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/Santo%20Tomas%20Pangasinan%20Santo%20Domingo"
          },
          {
                "id": "flood-santo-nino",
                "name": "Santo Niño Slope Protection & Stormwater Drainage",
                "category": "Flood Control",
                "status": "Verify on DPWH",
                "location": "Brgy. Santo Niño, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8682,
                      120.5697
                ],
                "source": "dpwh.gov.ph",
                "url": "https://www.dpwh.gov.ph/dpwh/search/node/Santo%20Tomas%20Pangasinan%20Santo%20Nino"
          }
    ];

    let map = null;
    let layerGroup = null;
    const markersById = {};
    let activeId = areas[0].id;

    if (typeof L !== 'undefined') {
      mapEl.innerHTML = '';
      map = L.map(mapEl, {
        center: [15.8745, 120.5780],
        zoom: 14,
        scrollWheelZoom: false
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18
      }).addTo(map);

      layerGroup = L.layerGroup().addTo(map);

      // Floating Status Legend control (bottom-right)
      const legend = L.control({ position: 'bottomright' });
      legend.onAdd = function () {
        const div = L.DomUtil.create('div', 'dpwh-status-legend');
        div.innerHTML =
          '<div class="dpwh-legend-title">Status</div>' +
          '<div class="dpwh-legend-row"><span class="dpwh-legend-dot" style="background:#16a34a;"></span>Completed</div>' +
          '<div class="dpwh-legend-row"><span class="dpwh-legend-dot" style="background:#eab308;"></span>Ongoing</div>' +
          '<div class="dpwh-legend-row"><span class="dpwh-legend-dot" style="background:#ef4444;"></span>Not Yet Started</div>' +
          '<div class="dpwh-legend-row"><span class="dpwh-legend-dot" style="background:#64748b;"></span>Verify on DPWH</div>';
        return div;
      };
      legend.addTo(map);
    }

    function selectArea(areaId, panToMap) {
      activeId = areaId;
      if (listEl) {
        listEl.querySelectorAll('.dpwh-project-card').forEach((card) => {
          card.classList.toggle('is-selected', card.dataset.projectId === areaId);
        });
      }
      const marker = markersById[areaId];
      if (panToMap && map && marker) {
        map.setView(marker.getLatLng(), 15, { animate: true });
        marker.openPopup();
      }
    }

    function renderAreas(categoryFilter) {
      const filtered =
        categoryFilter === 'all'
          ? areas
          : areas.filter((a) => a.category === categoryFilter);

      if (filtered.length && !filtered.some((a) => a.id === activeId)) {
        activeId = filtered[0].id;
      }

      if (listEl) {
        listEl.innerHTML = filtered
          .map((a) => {
            const selectedCls = a.id === activeId ? ' is-selected' : '';
            const sm = STATUS_META[a.status] || STATUS_META['Verify on DPWH'];
            return `
              <button type="button" class="dpwh-project-card${selectedCls}" data-project-id="${a.id}" role="listitem">
                <div class="dpwh-proj-top">
                  <span class="dpwh-proj-cat">${a.category}</span>
                  <span class="dpwh-status-badge" style="background:${sm.bg};color:${sm.text};">
                    <span class="dpwh-status-dot" style="background:${sm.color};"></span>${a.status}
                  </span>
                </div>
                <div class="dpwh-proj-name">${a.name}</div>
                <div class="dpwh-proj-bottom">
                  <span class="dpwh-proj-loc"><i class="bi bi-geo-alt" aria-hidden="true"></i>${a.location}</span>
                </div>
              </button>
            `;
          })
          .join('');

        listEl.querySelectorAll('.dpwh-project-card').forEach((card) => {
          card.addEventListener('click', () => {
            selectArea(card.dataset.projectId, true);
          });
        });
      }

      if (map && layerGroup) {
        layerGroup.clearLayers();
        Object.keys(markersById).forEach((k) => delete markersById[k]);

        filtered.forEach((a) => {
          const sm = STATUS_META[a.status] || STATUS_META['Verify on DPWH'];
          const marker = L.marker(a.coords, { icon: makeTeardropIcon(a.status) }).addTo(layerGroup);

          marker.bindPopup(
            `<div style="min-width:210px;font-family:inherit;">
              <div style="margin-bottom:6px;">
                <span style="display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${sm.bg};color:${sm.text};">
                  <span style="width:7px;height:7px;border-radius:50%;background:${sm.color};display:inline-block;"></span>${a.status}
                </span>
              </div>
              <strong style="display:block;margin-bottom:4px;color:#0f172a;">${a.name}</strong>
              <div style="font-size:12px;color:#475569;margin-bottom:6px;">${a.category} · ${a.location}</div>
              <a href="${a.url}" target="_blank" rel="noopener noreferrer" style="font-size:11.5px;font-weight:700;color:#157347;text-decoration:none;">Open Project on DPWH &rarr;</a>
            </div>`
          );

          marker.on('click', () => selectArea(a.id, false));
          markersById[a.id] = marker;
        });

        if (filtered.length > 1) {
          const bounds = L.latLngBounds(filtered.map((a) => a.coords));
          map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
        } else if (filtered.length === 1) {
          map.setView(filtered[0].coords, 15);
        }
      }
    }

    renderAreas('all');

    document.querySelectorAll('[data-dpwh-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.dpwhFilter;
        document.querySelectorAll('[data-dpwh-filter]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderAreas(cat);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDpwhMap();
  });
})();
