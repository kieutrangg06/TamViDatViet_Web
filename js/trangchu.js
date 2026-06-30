/* Map */
var map = L.map('map', {
  center: [16.0, 107.5],
  zoom: 6,
  zoomControl: true
});

L.tileLayer('', { attribution: '' }).addTo(map);

const labelGroup = L.layerGroup().addTo(map);

fetch('../lib/vietnam-provinces.geojson')
  .then(res => res.json())
  .then(data => {
      const geojson = L.geoJson(data, {
          style: feature => ({
              color: "#C70E1C",
              weight: 1,
              fillColor: "#FCB92C",
              fillOpacity: 0.8
          }),
          onEachFeature: function (feature, layer) {
              const name = feature.properties.shapeName;
              const label = L.marker(layer.getBounds().getCenter(), {
                  icon: L.divIcon({
                      className: 'province-label',
                      html: `<div style="color: #0A4D3C; font-size: 12px;">${name}</div>`,
                      iconSize: [100, 20]
                  })
              });

              function updateLabelVisibility() {
                  const zoomLevel = map.getZoom();
                  if (zoomLevel >= 7) {
                      if (!labelGroup.hasLayer(label)) {
                          labelGroup.addLayer(label);
                      }
                  } else {
                      if (labelGroup.hasLayer(label)) {
                          labelGroup.removeLayer(label);
                      }
                  }
              }

              updateLabelVisibility();
              map.on('zoomend', updateLabelVisibility);

              const isDaNang = name === "Đà Nẵng";
              const popupContent = isDaNang ? `
                  <div id="popup-${name}" class="custom-popup" style="background: #FFFFFF; padding: 15px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.2); max-width: 250px; font-family: 'My Font', serif;">
                      <h5 style="margin: 0 0 10px 0; color: #C70E1C; font-size: 18px; font-weight: bold;">${name}</h5>
                      <p style="margin: 0 0 15px 0; font-size: 14px; color: #0A4D3C; line-height: 1.5;">
                          Đà Nẵng - thành phố biển năng động, nổi tiếng với 
                          <a href="../html/miquang.html" style="color: #FCB92C; text-decoration: none; font-weight: bold;" onmouseover="this.style.textDecoration='underline'" onmouseout="this.style.textDecoration='none'">mì Quảng</a> 
                          đậm đà, 
                          <a href="#" style="color: #FCB92C; text-decoration: none; font-weight: bold;" onmouseover="this.style.textDecoration='underline'" onmouseout="this.style.textDecoration='none'">bánh tráng cuốn thịt heo</a> 
                          thơm ngon và hải sản tươi sống. 
                          Khám phá ẩm thực nơi đây là hành trình trải nghiệm sự giao thoa giữa văn hóa miền Trung và nhịp sống hiện đại.
                      </p>
                      <a href="../html/danang.html" 
                         style="background: #C70E1C; border: none; padding: 8px 15px; color: white; border-radius: 5px; text-decoration: none; display: inline-block; font-size: 14px; transition: background-color 0.3s ease;"
                         onmouseover="this.style.backgroundColor='#FCB92C'" 
                         onmouseout="this.style.backgroundColor='#C70E1C'">
                          Khám Phá
                      </a>
                  </div>
              ` : `
                  <div id="popup-${name}" class="custom-popup" style="background: #FFFFFF; padding: 15px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.2); max-width: 250px; font-family: 'My Font', serif;">
                      <h5 style="margin: 0 0 10px 0; color: #C70E1C; font-size: 18px; font-weight: bold;">${name}</h5>
                      <p style="margin: 0 0 15px 0; font-size: 14px; color: #0A4D3C; line-height: 1.5;">
                          Thông tin về tỉnh ${name}. Bạn có thể tùy biến nội dung tại đây.
                      </p>
                      <button onclick="alert('Xem thêm về ${name}')" 
                              style="background: #C70E1C; border: none; padding: 8px 15px; color: white; border-radius: 5px; font-size: 14px; cursor: pointer; transition: background-color 0.3s ease;"
                              onmouseover="this.style.backgroundColor='#FCB92C'" 
                              onmouseout="this.style.backgroundColor='#C70E1C'">
                          Khám Phá
                      </button>
                  </div>
              `;

              layer.bindPopup(popupContent, { closeButton: false, autoClose: false });

              let isOverPopup = false;
              let isOverLayer = false;

              layer.on('mouseover', function (e) {
                  isOverLayer = true;
                  layer.openPopup();
                  layer.setStyle({
                      weight: 2,
                      color: '#333',
                      fillOpacity: 1
                  });

                  setTimeout(() => {
                      const popupEl = document.querySelector('.leaflet-popup');
                      if (popupEl) {
                          popupEl.addEventListener('mouseenter', () => isOverPopup = true);
                          popupEl.addEventListener('mouseleave', () => {
                              isOverPopup = false;
                              if (!isOverLayer) {
                                  map.closePopup();
                                  geojson.resetStyle(layer);
                              }
                          });
                      }
                  }, 10);
              });

              layer.on('mouseout', function (e) {
                  isOverLayer = false;
                  if (!isOverPopup) {
                      map.closePopup();
                      geojson.resetStyle(layer);
                  }
              });
          }
      }).addTo(map);
  });

/* Vietnam Info */
function animateCount(el, duration = 2000) {
  const target = +el.getAttribute('data-target');
  let count = 0;
  const increment = target / (duration / 16);

  function update() {
      count += increment;
      if (count >= target) {
          el.innerText = target.toLocaleString();
      } else {
          el.innerText = Math.floor(count).toLocaleString();
          requestAnimationFrame(update);
      }
  }
  update();
}

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
      if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
      }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.count').forEach(el => {
  observer.observe(el);
});