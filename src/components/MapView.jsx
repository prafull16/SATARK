import React, { useEffect, useRef, useState, useMemo } from 'react';
import L from 'leaflet';
import { Zap, Waves, Layers, MapPin, Navigation } from 'lucide-react';
import SectionHeader from './SectionHeader';
import SeverityBadge from './SeverityBadge';
import { SEVERITY_META, calculateDistanceKm, formatDistance } from '../utils/formatters';

/**
 * Interactive Leaflet Risk Map centered on Bhopal / Madhya Pradesh.
 * Renders pulsing GPS user marker, lightning Circle overlays, flood Polygon overlays,
 * layer toggles, severity legend, and hover-synced side panel cards.
 */
export default function MapView({
  t,
  lang,
  theme,
  alerts,
  userLocation,
  onSelectAlert,
  hideSectionHeader = false,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const overlaysLayerRef = useRef(null);
  const markerMapRef = useRef(new Map());

  const [layerMode, setLayerMode] = useState('both'); // 'both' | 'lightning' | 'flood'
  const [hoveredId, setHoveredId] = useState(null);

  const visibleAlerts = useMemo(() => {
    return alerts.filter((a) => layerMode === 'both' || a.alertType === layerMode);
  }, [alerts, layerMode]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [userLocation.latitude, userLocation.longitude],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const overlayGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    overlaysLayerRef.current = overlayGroup;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      overlaysLayerRef.current = null;
      markerMapRef.current.clear();
    };
  }, []);

  // Update tile layer when dark/light theme changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileUrl =
      theme === 'dark'
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

    const tileLayer = L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    });

    tileLayer.addTo(map);
    tileLayerRef.current = tileLayer;
  }, [theme]);

  // Render user marker + alert circles, polygons, and markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = overlaysLayerRef.current;
    if (!map || !group) return;

    group.clearLayers();
    markerMapRef.current.clear();

    // Pulsing User Location Marker
    const userIcon = L.divIcon({
      className: 'satark-user-marker',
      html: `
        <div style="position:relative;width:24px;height:24px;display:flex;align-items:center;justify-content:center;">
          <span class="gps-pulse-ring" style="position:absolute;width:24px;height:24px;border-radius:9999px;background:rgba(56,189,248,0.45);"></span>
          <span style="width:12px;height:12px;border-radius:9999px;background:#38BDF8;border:2.5px solid #ffffff;box-shadow:0 0 12px #38BDF8;"></span>
        </div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    L.marker([userLocation.latitude, userLocation.longitude], { icon: userIcon })
      .bindPopup(`<strong>${t.map.youAreHere}</strong><br/>${userLocation.city[lang]}`)
      .addTo(group);

    // Alert Overlays & Markers
    visibleAlerts.forEach((alert) => {
      const sevColor = SEVERITY_META[alert.severity]?.color || '#EAB308';
      const distKm = calculateDistanceKm(
        userLocation.latitude,
        userLocation.longitude,
        alert.latitude,
        alert.longitude
      );
      const distText = formatDistance(distKm, lang);
      const isLightning = alert.alertType === 'lightning';

      let shapeLayer;
      if (isLightning) {
        shapeLayer = L.circle([alert.latitude, alert.longitude], {
          radius: alert.radius,
          color: sevColor,
          fillColor: sevColor,
          fillOpacity: 0.16,
          weight: 2,
          dashArray: '6 4',
        }).addTo(group);
      } else if (alert.polygon) {
        shapeLayer = L.polygon(alert.polygon, {
          color: sevColor,
          fillColor: '#06B6D4',
          fillOpacity: 0.22,
          weight: 2.2,
        }).addTo(group);
      }

      const pinSvg = isLightning
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>';

      const markerIcon = L.divIcon({
        className: 'satark-alert-pin',
        html: `
          <div style="width:30px;height:30px;border-radius:9999px;background:${sevColor};border:2.5px solid #0A0F1C;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 0 16px ${sevColor};">
            ${pinSvg}
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([alert.latitude, alert.longitude], { icon: markerIcon }).addTo(group);

      const popupHtml = `
        <div style="min-width:210px;line-height:1.45;">
          <div style="font-size:11px;font-weight:700;color:${sevColor};text-transform:uppercase;">
            ${alert.severity} ALERT · ${distText}
          </div>
          <div style="font-size:13px;font-weight:700;margin-top:4px;">
            ${alert.title[lang]}
          </div>
          <div style="font-size:11px;color:#cbd5e1;margin-top:4px;">
            ${alert.affectedArea[lang]}
          </div>
          <div style="font-size:11px;color:#38bdf8;margin-top:6px;">
            <strong>${t.map.popupAction}:</strong> ${alert.action[lang]}
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);
      markerMapRef.current.set(alert.id, { marker, shapeLayer, alert });
    });
  }, [visibleAlerts, userLocation, lang, t]);

  // Sync hover from side panel to map marker & highlight
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    markerMapRef.current.forEach(({ marker, shapeLayer }, id) => {
      const isActive = id === hoveredId;
      if (shapeLayer) {
        shapeLayer.setStyle({
          weight: isActive ? 3.5 : 2,
          fillOpacity: isActive ? 0.34 : 0.18,
        });
      }
      if (isActive) {
        marker.openPopup();
      }
    });
  }, [hoveredId]);

  const handleFocusOnMap = (alert) => {
    setHoveredId(alert.id);
    mapInstanceRef.current?.flyTo([alert.latitude, alert.longitude], 13, { duration: 0.6 });
  };

  return (
    <section id="map" className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          {!hideSectionHeader && (
            <SectionHeader
              eyebrow={t.map.eyebrow}
              title={t.map.title}
              subtitle={t.map.subtitle}
            />
          )}

          {/* Layer Toggles */}
          <div className={`glass-card ${hideSectionHeader ? 'mb-6' : 'mb-10'} inline-flex flex-wrap items-center gap-1.5 p-1.5`}>
            {[
              { id: 'both', label: t.map.layers.both, icon: Layers },
              { id: 'lightning', label: t.map.layers.lightning, icon: Zap },
              { id: 'flood', label: t.map.layers.flood, icon: Waves },
            ].map((item) => {
              const Icon = item.icon;
              const active = layerMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLayerMode(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-sub hover:text-main hover:bg-sky-500/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Map Container + Legend */}
          <div className="space-y-4 lg:col-span-8">
            <div className="glass-card overflow-hidden p-2">
              <div
                ref={mapContainerRef}
                className="h-[420px] w-full rounded-2xl sm:h-[500px]"
                aria-label="Interactive risk map around Bhopal, Madhya Pradesh"
              />
            </div>

            {/* Severity & Geometry Legend */}
            <div className="glass-card p-4">
              <h3 className="font-mono-tech text-dim mb-3 text-xs font-semibold tracking-wider uppercase">
                {t.map.legendTitle}
              </h3>
              <div className="grid gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex items-center gap-2 text-sub">
                  <span className="h-3 w-3 rounded-full bg-red-500" aria-hidden="true" />
                  <span>{t.map.legendItems.red}</span>
                </div>
                <div className="flex items-center gap-2 text-sub">
                  <span className="h-3 w-3 rounded-full bg-orange-500" aria-hidden="true" />
                  <span>{t.map.legendItems.orange}</span>
                </div>
                <div className="flex items-center gap-2 text-sub">
                  <span className="h-3 w-3 rounded-full bg-yellow-400" aria-hidden="true" />
                  <span>{t.map.legendItems.yellow}</span>
                </div>
                <div className="flex items-center gap-2 text-sub">
                  <span className="h-3 w-3 rounded-full bg-sky-400 ring-4 ring-sky-400/25" aria-hidden="true" />
                  <span>{t.map.legendItems.user}</span>
                </div>
                <div className="flex items-center gap-2 text-sub">
                  <span className="h-3 w-3 rounded-full border-2 border-dashed border-indigo-400" aria-hidden="true" />
                  <span>{t.map.legendItems.lightningCircle}</span>
                </div>
                <div className="flex items-center gap-2 text-sub">
                  <span className="h-3 w-3 rounded-sm border border-cyan-400 bg-cyan-500/30" aria-hidden="true" />
                  <span>{t.map.legendItems.floodPolygon}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Synced Side Panel */}
          <aside className="glass-card flex flex-col p-4 lg:col-span-4">
            <div className="flex items-center justify-between gap-2 border-b border-soft pb-3">
              <div>
                <h3 className="text-main text-sm font-bold">{t.map.sidePanelTitle}</h3>
                <p className="text-dim mt-0.5 text-[11px]">{t.map.sidePanelHint}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  mapInstanceRef.current?.flyTo([userLocation.latitude, userLocation.longitude], 12, {
                    duration: 0.5,
                  })
                }
                title="Recenter map"
                className="surface-elevated text-sky-400 rounded-xl p-2 hover:border-sky-400/50 cursor-pointer"
              >
                <Navigation className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex-1 space-y-2.5 overflow-y-auto pr-1 max-h-[470px]">
              {visibleAlerts.map((alert) => {
                const distKm = calculateDistanceKm(
                  userLocation.latitude,
                  userLocation.longitude,
                  alert.latitude,
                  alert.longitude
                );
                const isHovered = hoveredId === alert.id;

                return (
                  <div
                    key={alert.id}
                    onMouseEnter={() => handleFocusOnMap(alert)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`surface-elevated rounded-2xl p-3.5 transition ${
                      isHovered ? 'border-sky-400/60 bg-sky-500/10' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <SeverityBadge severity={alert.severity} lang={lang} compact />
                      <span className="font-mono-tech text-dim text-[11px]">
                        {formatDistance(distKm, lang)}
                      </span>
                    </div>
                    <h4 className="text-main mt-2 text-xs font-bold leading-snug">
                      {alert.title[lang]}
                    </h4>
                    <p className="text-dim mt-1 flex items-center gap-1 text-[11px]">
                      <MapPin className="h-3 w-3 shrink-0 text-sky-400" aria-hidden="true" />
                      <span className="truncate">{alert.affectedArea[lang]}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectAlert(alert)}
                      className="mt-2.5 text-xs font-semibold text-sky-400 hover:underline cursor-pointer"
                    >
                      {t.map.inspectBtn} →
                    </button>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
