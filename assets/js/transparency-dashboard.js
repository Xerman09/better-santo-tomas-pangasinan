/**
 * Transparency Dashboard Interactive Module
 * Powers the DPWH Pangasinan 3rd District Engineering Office interactive Leaflet map
 * across all 10 barangays of the Municipality of Santo Tomas (5th Congressional District).
 */
(function () {
  'use strict';

  function initDpwhMap() {
    const mapEl = document.getElementById('dpwh-project-map');
    const listEl = document.getElementById('dpwh-project-list');
    if (!mapEl) return;

    const areas = [
          {
                "id": "road-poblacion-east",
                "name": "Poblacion East Municipal Road Concreting & Upgrading",
                "category": "Roadways",
                "location": "Brgy. Poblacion East, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8785,
                      120.5831
                ]
          },
          {
                "id": "bldg-poblacion-west",
                "name": "Poblacion West Civic & Multi-Purpose Facilities",
                "category": "Buildings",
                "location": "Brgy. Poblacion West, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8736,
                      120.5751
                ]
          },
          {
                "id": "road-salvacion",
                "name": "Salvacion Access Road & Barangay Road Rehabilitation",
                "category": "Roadways",
                "location": "Brgy. Salvacion, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8814,
                      120.592
                ]
          },
          {
                "id": "bldg-san-agustin",
                "name": "San Agustin Barangay Multi-Purpose Building & School Support",
                "category": "Buildings",
                "location": "Brgy. San Agustin, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8791,
                      120.5873
                ]
          },
          {
                "id": "road-san-antonio",
                "name": "San Antonio Farm-to-Market & Agricultural Corn Plains Road",
                "category": "Roadways",
                "location": "Brgy. San Antonio, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8616,
                      120.5641
                ]
          },
          {
                "id": "flood-san-jose",
                "name": "San Jose Drainage & Monsoon Flood Mitigation Works",
                "category": "Flood Control",
                "location": "Brgy. San Jose, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8703,
                      120.569
                ]
          },
          {
                "id": "road-san-marcos",
                "name": "San Marcos Inter-Barangay Road Concreting Corridor",
                "category": "Roadways",
                "location": "Brgy. San Marcos, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8759,
                      120.5805
                ]
          },
          {
                "id": "flood-la-luna",
                "name": "La Luna Agricultural Drainage & Canal Protection",
                "category": "Flood Control",
                "location": "Brgy. La Luna, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8743,
                      120.578
                ]
          },
          {
                "id": "bldg-santo-domingo",
                "name": "Santo Domingo Multi-Purpose Hall & Community Facilities",
                "category": "Buildings",
                "location": "Brgy. Santo Domingo, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8721,
                      120.5724
                ]
          },
          {
                "id": "flood-santo-nino",
                "name": "Santo Niño Slope Protection & Stormwater Drainage",
                "category": "Flood Control",
                "location": "Brgy. Santo Niño, Santo Tomas · DPWH Pangasinan 3rd DEO",
                "coords": [
                      15.8682,
                      120.5697
                ]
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
            return `
              <button type="button" class="dpwh-project-card${selectedCls}" data-project-id="${a.id}" role="listitem">
                <div class="dpwh-proj-top">
                  <span class="dpwh-proj-cat">${a.category}</span>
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
          const marker = L.circleMarker(a.coords, {
            radius: 8,
            fillColor: '#157347',
            color: '#ffffff',
            weight: 2.5,
            opacity: 1,
            fillOpacity: 0.95
          }).addTo(layerGroup);

          marker.bindPopup(
            `<div style="min-width:195px;font-family:inherit;">
              <strong style="display:block;margin-bottom:4px;color:#0f172a;">${a.name}</strong>
              <div style="font-size:12px;color:#475569;">${a.category} · ${a.location}</div>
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
