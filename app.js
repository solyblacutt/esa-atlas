// ESA Atlas Application

let map;
let markers = [];

// Initialize the application
function init() {
    initMap();
    populateTable();
    addMarkers();
}

// Initialize Leaflet map
function initMap() {
    map = L.map('map').setView([48.5, 10], 4);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
}

// Populate the agencies table
function populateTable() {
    const tbody = document.getElementById('agencies-tbody');

    esaAgencies.forEach((agency, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><span class="country-flag">${agency.flag}</span> ${agency.country}</td>
            <td class="agency-name">${agency.agency}</td>
            <td>${agency.city}</td>
            <td>${agency.lat.toFixed(4)}, ${agency.lng.toFixed(4)}</td>
        `;

        // Add click handler to highlight marker
        tr.addEventListener('click', () => {
            highlightMarker(index);
        });

        tbody.appendChild(tr);
    });
}

// Add all markers to the map
function addMarkers() {
    esaAgencies.forEach((agency, index) => {
        const marker = L.marker([agency.lat, agency.lng]).addTo(map);

        const popupContent = `
            <h3>${agency.flag} ${agency.country}</h3>
            <p><strong>${agency.agency}</strong></p>
            <p>📍 ${agency.city}</p>
            <p>${agency.address}</p>
            <p>📊 ${agency.lat.toFixed(4)}, ${agency.lng.toFixed(4)}</p>
        `;

        marker.bindPopup(popupContent);

        // Store reference for highlighting
        marker.agencyIndex = index;
        markers.push(marker);
    });
}

// Highlight a specific marker when table row is clicked
function highlightMarker(index) {
    const marker = markers[index];
    if (marker) {
        map.flyTo([marker.getLatLng().lat, marker.getLatLng().lng], 6, {
            duration: 1.5
        });
        marker.openPopup();
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
