import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Language,
  TimeWindow,
  UpdateCadence,
  GeoEpidemiologyNode,
} from '../types';
import { translations } from '../utils/translations';
import { getGeoEpidemiologyData } from '../data/geoEpidemiologyData';
import {
  Globe,
  Radio,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Layers,
  MapPin,
  AlertTriangle,
  Flame,
  ShieldCheck,
  TrendingUp,
  Activity,
  Crosshair,
  Search,
  CheckCircle2,
  Building2,
  Navigation,
  Compass,
} from 'lucide-react';
import L from 'leaflet';

interface GeospatialMapTabProps {
  selectedTopic: string;
  selectedLocation: string;
  onSelectLocation: (loc: string) => void;
  timeWindow: TimeWindow;
  setTimeWindow: (tw: TimeWindow) => void;
  updateCadence: UpdateCadence;
  setUpdateCadence: (cad: UpdateCadence) => void;
  lang: Language;
}

// Preset regions for instant perfect localization
const PRESET_REGIONS = [
  { id: 'cameroon', label: 'Cameroun (Yaoundé / Douala / Nord)', center: [5.5, 12.0], zoom: 6.5 },
  { id: 'centralAfrica', label: 'Afrique Centrale (CEMAC / Grands Lacs)', center: [2.0, 18.0], zoom: 5 },
  { id: 'westAfrica', label: 'Afrique de l’Ouest & Golfe de Guinée', center: [9.0, 3.0], zoom: 5 },
  { id: 'eastAfrica', label: 'Afrique de l’Est (Kenya / Grands Lacs)', center: [0.0, 35.0], zoom: 5.5 },
  { id: 'southAfrica', label: 'Afrique Australe', center: [-26.0, 28.0], zoom: 5 },
  { id: 'globalSouth', label: 'Asie du Sud & Sud-Est (Global South)', center: [18.0, 85.0], zoom: 4 },
  { id: 'global', label: 'Planisphère Mondial (Global Overview)', center: [15.0, 10.0], zoom: 2.5 },
];

// Tile layer configurations
const MAP_STYLES = {
  dark: {
    name: 'Carto Dark Matter (Surveillance Nocturne)',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>, &copy; OpenStreetMap',
    subdomains: 'abcd',
  },
  positron: {
    name: 'Carto Positron (Clair Haute Précision)',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>, &copy; OpenStreetMap',
    subdomains: 'abcd',
  },
  osm: {
    name: 'OpenStreetMap (Topographie & Frontières)',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    subdomains: 'abc',
  },
  satellite: {
    name: 'Esri Satellite (Imagerie Haute Résolution)',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    subdomains: 'abc',
  },
};

export const GeospatialMapTab: React.FC<GeospatialMapTabProps> = ({
  selectedTopic,
  selectedLocation,
  onSelectLocation,
  timeWindow,
  setTimeWindow,
  updateCadence,
  setUpdateCadence,
  lang,
}) => {
  const t = translations[lang];

  // Map DOM & Instance Refs
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  // States
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('GEO-CMR-YAO');
  const [mapStyleKey, setMapStyleKey] = useState<keyof typeof MAP_STYLES>('dark');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterAlert, setFilterAlert] = useState<'all' | 'critical' | 'high' | 'moderate' | 'stable'>('all');
  const [showRings, setShowRings] = useState<boolean>(true);
  const [showFocalCenters, setShowFocalCenters] = useState<boolean>(true);

  // Get data for selected topic and year
  const geoData = useMemo(() => {
    return getGeoEpidemiologyData(selectedTopic, currentYear);
  }, [selectedTopic, currentYear]);

  const selectedNode = useMemo(() => {
    return geoData.nodes.find((n) => n.id === selectedNodeId) || geoData.nodes[0];
  }, [geoData.nodes, selectedNodeId]);

  // Filtered nodes by search and alert
  const filteredNodes = useMemo(() => {
    return geoData.nodes.filter((node) => {
      const matchesSearch =
        searchQuery === '' ||
        node.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (node.city && node.city.toLowerCase().includes(searchQuery.toLowerCase())) ||
        node.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.dominantTarget.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.dominantGene.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesAlert = filterAlert === 'all' || node.alertLevel === filterAlert;
      return matchesSearch && matchesAlert;
    });
  }, [geoData.nodes, searchQuery, filterAlert]);

  // 1. Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    // Default view centered on Cameroon & Central Africa
    const map = L.map(mapContainerRef.current, {
      center: [4.5, 12.0],
      zoom: 5.5,
      zoomControl: true,
      attributionControl: true,
      minZoom: 2,
      maxZoom: 18,
      worldCopyJump: true,
    });

    const currentStyle = MAP_STYLES[mapStyleKey];
    const tileLayer = L.tileLayer(currentStyle.url, {
      attribution: currentStyle.attribution,
      subdomains: currentStyle.subdomains,
      maxZoom: 18,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);

    tileLayerRef.current = tileLayer;
    layerGroupRef.current = layerGroup;
    mapInstanceRef.current = map;

    // Invalidate size on container ready
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // 2. Switch Tile Layer on mapStyleKey change
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    const currentStyle = MAP_STYLES[mapStyleKey];
    tileLayerRef.current.setUrl(currentStyle.url);
  }, [mapStyleKey]);

  // 3. Render Leaflet Markers, Hotspot Pulses & Popups
  useEffect(() => {
    if (!mapInstanceRef.current || !layerGroupRef.current) return;
    const layerGroup = layerGroupRef.current;
    layerGroup.clearLayers();

    filteredNodes.forEach((node) => {
      const isSelected = node.id === selectedNodeId;
      const ratePercent = (node.pooledRate * 100).toFixed(1);

      // Color mapping
      let color = '#3b82f6'; // stable blue
      let badgeBg = 'bg-blue-500';
      if (node.alertLevel === 'critical') {
        color = '#ef4444'; // critical red
        badgeBg = 'bg-red-500';
      } else if (node.alertLevel === 'high') {
        color = '#f97316'; // high orange
        badgeBg = 'bg-orange-500';
      } else if (node.alertLevel === 'moderate') {
        color = '#eab308'; // moderate yellow
        badgeBg = 'bg-amber-500';
      }

      // Radius scale based on sample size
      const radius = Math.max(12, Math.min(32, Math.sqrt(node.totalN) / 2.2));

      // 1. Proportional circle layer
      const circleMarker = L.circleMarker([node.lat, node.lng], {
        radius: isSelected ? radius + 5 : radius,
        fillColor: color,
        color: isSelected ? '#ffffff' : color,
        weight: isSelected ? 3 : 1.5,
        opacity: 0.9,
        fillOpacity: isSelected ? 0.6 : 0.35,
      });

      // 2. Custom HTML Icon for Label & Radar Ping
      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div style="position: relative; display: flex; align-items: center; justify-content: center; cursor: pointer;">
            ${
              node.activeHotspot && showRings
                ? `<div style="position: absolute; width: ${radius * 2.8}px; height: ${radius * 2.8}px; border-radius: 50%; background-color: ${color}; opacity: 0.35; animation: radar-ping 1.8s infinite;" class="custom-radar-pulse"></div>`
                : ''
            }
            <div style="
              background-color: ${isSelected ? '#ffffff' : '#0f172a'};
              color: ${isSelected ? '#0f172a' : '#ffffff'};
              border: 2px solid ${color};
              font-weight: 800;
              font-size: 11px;
              padding: 2px 7px;
              border-radius: 9999px;
              box-shadow: 0 4px 10px rgba(0,0,0,0.5);
              white-space: nowrap;
              display: flex;
              align-items: center;
              gap: 4px;
              transform: translateY(-50%);
            ">
              <span style="display: inline-block; width: 6px; height: 6px; border-radius: 50%; background-color: ${color};"></span>
              <span>${ratePercent}%</span>
            </div>
          </div>
        `,
        iconSize: [40, 20],
        iconAnchor: [20, 10],
      });

      const marker = L.marker([node.lat, node.lng], { icon: customIcon });

      // Build Rich Interactive Popup HTML
      const popupHtml = `
        <div style="padding: 12px 14px; font-family: system-ui, -apple-system, sans-serif; font-size: 12px; color: #f8fafc; min-width: 240px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; border-bottom: 1px solid #334155; padding-bottom: 6px;">
            <div style="font-weight: 800; font-size: 13px; color: #ffffff;">
              ${node.city || node.country}
            </div>
            <span style="font-size: 10px; font-weight: 700; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; background-color: ${color}; color: #ffffff;">
              ${node.alertLevel}
            </span>
          </div>

          <div style="margin-bottom: 4px; font-size: 11px; color: #94a3b8;">
            📍 <strong>GPS :</strong> ${node.lat.toFixed(3)}°N, ${node.lng.toFixed(3)}°E
          </div>

          <div style="margin-bottom: 4px; font-size: 11px; color: #cbd5e1;">
            🦠 <strong>Cible :</strong> <em>${node.dominantTarget}</em>
          </div>

          <div style="margin-bottom: 6px; font-size: 11px; color: #38bdf8;">
            🧬 <strong>Gène :</strong> <code style="background: #1e293b; padding: 1px 4px; border-radius: 3px;">${node.dominantGene}</code>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: #1e293b; padding: 6px 8px; border-radius: 6px; margin-bottom: 8px;">
            <div>
              <div style="font-size: 10px; color: #94a3b8;">Taux Poolé</div>
              <div style="font-size: 13px; font-weight: 800; color: ${color};">${ratePercent}%</div>
            </div>
            <div>
              <div style="font-size: 10px; color: #94a3b8;">Cohorte N</div>
              <div style="font-size: 13px; font-weight: 800; color: #ffffff;">${node.totalN.toLocaleString()}</div>
            </div>
          </div>

          ${
            showFocalCenters && node.focalCenters && node.focalCenters.length > 0
              ? `
            <div style="font-size: 10px; color: #94a3b8; margin-top: 4px;">
              🏥 <strong>Centres Focaux Sentinelles :</strong>
              <ul style="margin: 2px 0 0 12px; padding: 0; color: #e2e8f0; font-size: 10px;">
                ${node.focalCenters.map((fc) => `<li style="margin-bottom: 1px;">${fc}</li>`).join('')}
              </ul>
            </div>
          `
              : ''
          }
        </div>
      `;

      circleMarker.bindPopup(popupHtml, { maxWidth: 320 });
      marker.bindPopup(popupHtml, { maxWidth: 320 });

      // Click event handler
      const handleSelect = () => {
        setSelectedNodeId(node.id);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo([node.lat, node.lng], Math.max(7, mapInstanceRef.current.getZoom()), {
            duration: 1.2,
          });
        }
      };

      circleMarker.on('click', handleSelect);
      marker.on('click', handleSelect);

      layerGroup.addLayer(circleMarker);
      layerGroup.addLayer(marker);
    });
  }, [filteredNodes, selectedNodeId, showRings, showFocalCenters]);

  // Timeline auto-play
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentYear((prev) => (prev >= 2026 ? 2021 : prev + 1));
      }, 1600);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  // Handler for Region Presets (Fly to region)
  const handleFlyToPreset = (center: number[], zoom: number) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(center as L.LatLngExpression, zoom, {
        duration: 1.5,
      });
    }
  };

  // Fly to selected node when clicked in sidebar list
  const handleFlyToNode = (node: GeoEpidemiologyNode) => {
    setSelectedNodeId(node.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([node.lat, node.lng], 8, {
        duration: 1.2,
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* HEADER: GLOBAL SURVEILLANCE BAR */}
      <div className="bg-slate-900 text-white p-3.5 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/20 border border-indigo-500/40 rounded-lg text-indigo-400">
            <Globe className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold tracking-tight text-white">
                {lang === 'fr' ? 'Observatoire Cartographique & Foyers Vivants' : 'Global Living Geospatial Observatory'}
              </h2>
              <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold">
                <Radio className="w-2.5 h-2.5 animate-pulse text-emerald-400" />
                <span>TEMPS RÉEL 2026</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === 'fr'
                ? 'Localisation satellitaire haute précision des clusters épidémiologiques et profils de résistance génomique'
                : 'High-precision satellite localization of epidemiological clusters and genomic resistance profiles'}
            </p>
          </div>
        </div>

        {/* Global Key Stats Badges */}
        <div className="flex items-center gap-2">
          <div className="bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-lg text-right">
            <div className="text-[10px] text-slate-400 font-mono">Foyers Actifs</div>
            <div className="text-xs font-bold text-red-400 flex items-center gap-1 justify-end">
              <Flame className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>{geoData.summary.emergingHotspotsCount} Épicentres</span>
            </div>
          </div>

          <div className="bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-lg text-right">
            <div className="text-[10px] text-slate-400 font-mono">Prévalence Moyenne</div>
            <div className="text-xs font-bold text-amber-300 font-mono">
              {(geoData.summary.globalAverageRate * 100).toFixed(1)}%
            </div>
          </div>

          <div className="bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-lg text-right">
            <div className="text-[10px] text-slate-400 font-mono">Sites Sentinelles</div>
            <div className="text-xs font-bold text-indigo-300 font-mono">
              {geoData.summary.totalCountriesMonitored} Nodes
            </div>
          </div>
        </div>
      </div>

      {/* QUICK REGION NAVIGATION BAR */}
      <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs flex items-center gap-2 overflow-x-auto">
        <div className="flex items-center gap-1 text-[11px] font-bold text-slate-700 shrink-0 px-2">
          <Navigation className="w-3.5 h-3.5 text-indigo-600" />
          <span>{lang === 'fr' ? 'Localisation Rapide :' : 'Quick Localization:'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {PRESET_REGIONS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleFlyToPreset(preset.center, preset.zoom)}
              className="text-xs px-2.5 py-1 rounded-lg border font-semibold transition-all whitespace-nowrap bg-slate-50 hover:bg-indigo-50 border-slate-200 hover:border-indigo-300 text-slate-700 hover:text-indigo-700 active:scale-95"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN WORKSPACE: MAP CANVAS + REAL-TIME ANALYTICS SIDEBAR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* MAP CONTAINER (8 COLS) */}
        <div className="lg:col-span-8 flex flex-col gap-2">
          <div className="relative bg-slate-950 rounded-xl border border-slate-800 overflow-hidden shadow-lg h-[560px]">
            {/* REAL LEAFLET MAP ELEMENT */}
            <div ref={mapContainerRef} className="w-full h-full" />

            {/* TOP FLOATING OVERLAY: MAP STYLE SWITCHER & CONTROLS */}
            <div className="absolute top-3 left-3 z-[400] flex flex-wrap items-center gap-2 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-700 shadow-md">
              <div className="flex items-center gap-1 px-1.5 text-slate-400 text-xs font-semibold">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span>Fond :</span>
              </div>
              {(Object.keys(MAP_STYLES) as Array<keyof typeof MAP_STYLES>).map((key) => (
                <button
                  key={key}
                  onClick={() => setMapStyleKey(key)}
                  className={`text-[11px] font-semibold px-2 py-1 rounded-md transition-all ${
                    mapStyleKey === key
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {key === 'dark' ? 'Nocturne' : key === 'positron' ? 'Clair' : key === 'satellite' ? 'Satellite' : 'OSM'}
                </button>
              ))}

              <div className="h-4 w-px bg-slate-700 mx-0.5" />

              <button
                onClick={() => setShowRings(!showRings)}
                className={`text-[11px] font-semibold px-2 py-1 rounded-md transition-all flex items-center gap-1 ${
                  showRings ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'text-slate-400 hover:bg-slate-800'
                }`}
                title="Afficher/masquer les ondes radar sur les foyers"
              >
                <Flame className="w-3 h-3" />
                <span>Radar</span>
              </button>

              <button
                onClick={() => setShowFocalCenters(!showFocalCenters)}
                className={`text-[11px] font-semibold px-2 py-1 rounded-md transition-all flex items-center gap-1 ${
                  showFocalCenters ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40' : 'text-slate-400 hover:bg-slate-800'
                }`}
                title="Afficher les hôpitaux sentinelles"
              >
                <Building2 className="w-3 h-3" />
                <span>Hôpitaux</span>
              </button>
            </div>

            {/* BOTTOM FLOATING TIMELINE PLAYER (2021 - 2026) */}
            <div className="absolute bottom-3 left-3 right-3 z-[400] bg-slate-900/95 backdrop-blur-md p-3 rounded-xl border border-slate-700 shadow-xl flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all shadow-xs flex items-center gap-1.5 text-xs font-bold"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isPlaying ? 'Pause' : 'Lecture'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentYear(2026);
                  }}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs transition-colors"
                  title="Réinitialiser à 2026"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1 text-xs font-mono font-bold text-white bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-700">
                  <span>Année :</span>
                  <span className="text-indigo-400 text-sm">{currentYear}</span>
                </div>
              </div>

              {/* Slider */}
              <div className="flex-1 max-w-md mx-2 flex items-center gap-2">
                <span className="text-[10px] font-mono text-slate-400">2021</span>
                <input
                  type="range"
                  min="2021"
                  max="2026"
                  step="1"
                  value={currentYear}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setCurrentYear(parseInt(e.target.value, 10));
                  }}
                  className="w-full accent-indigo-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
                />
                <span className="text-[10px] font-mono text-slate-400 font-bold text-indigo-400">2026</span>
              </div>

              {/* Legend Badges */}
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-300">
                <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-500/20 text-red-300">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  &ge;65% Critique
                </span>
                <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-300">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  45-65%
                </span>
                <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  20-45%
                </span>
                <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  &lt;20%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* DETAILED INSPECTOR & SENTINEL SITES LIST (4 COLS) */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {/* SEARCH & FILTER BAR */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder={lang === 'fr' ? 'Rechercher ville, hôpital, gène...' : 'Search city, hospital, gene...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
              <span>Alerte :</span>
              <div className="flex gap-1">
                {(['all', 'critical', 'high', 'moderate', 'stable'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setFilterAlert(lvl)}
                    className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold transition-all ${
                      filterAlert === lvl
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {lvl === 'all' ? 'Tous' : lvl === 'critical' ? 'Crit.' : lvl === 'high' ? 'Élev.' : lvl === 'moderate' ? 'Mod.' : 'Stab.'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ACTIVE NODE CLINICAL DOSSIER */}
          {selectedNode && (
            <div className="bg-white p-3.5 rounded-xl border-2 border-indigo-500/40 shadow-sm space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {selectedNode.countryCode}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{selectedNode.city || selectedNode.country}</h3>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                    <Compass className="w-3 h-3 text-indigo-600" />
                    <span>{selectedNode.region}</span>
                    <span className="font-mono text-[10px] text-slate-400">
                      ({selectedNode.lat.toFixed(3)}°N, {selectedNode.lng.toFixed(3)}°E)
                    </span>
                  </p>
                </div>

                <span
                  className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                    selectedNode.alertLevel === 'critical'
                      ? 'bg-red-100 text-red-800 border border-red-300'
                      : selectedNode.alertLevel === 'high'
                      ? 'bg-orange-100 text-orange-800 border border-orange-300'
                      : selectedNode.alertLevel === 'moderate'
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : 'bg-blue-100 text-blue-800 border border-blue-300'
                  }`}
                >
                  {selectedNode.alertLevel}
                </span>
              </div>

              {/* Quantitative Metrics */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <div>
                  <div className="text-[10px] text-slate-500 font-medium">Prévalence Estimée</div>
                  <div className="text-base font-bold text-indigo-700 font-mono">
                    {(selectedNode.pooledRate * 100).toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-medium">Effectif Total (N)</div>
                  <div className="text-base font-bold text-slate-800 font-mono">
                    {selectedNode.totalN.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Pathogen & Gene */}
              <div className="space-y-1 text-xs">
                <div className="flex justify-between items-center text-slate-700">
                  <span className="text-slate-500">Pathogène dominant :</span>
                  <span className="font-semibold italic text-slate-900">{selectedNode.dominantTarget}</span>
                </div>
                <div className="flex justify-between items-center text-slate-700">
                  <span className="text-slate-500">Profil génomique :</span>
                  <code className="text-[11px] font-mono font-bold text-indigo-600 bg-indigo-50 px-1 rounded">
                    {selectedNode.dominantGene}
                  </code>
                </div>
              </div>

              {/* Sentinel Hospitals List */}
              {selectedNode.focalCenters && selectedNode.focalCenters.length > 0 && (
                <div className="border-t border-slate-100 pt-2">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-slate-700 mb-1">
                    <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Centres Hospitaliers Sentinelles :</span>
                  </div>
                  <ul className="space-y-1">
                    {selectedNode.focalCenters.map((center, idx) => (
                      <li key={idx} className="text-[11px] text-slate-600 flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{center}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Historical Trend Sparkline */}
              <div className="border-t border-slate-100 pt-2">
                <div className="text-[10px] font-semibold text-slate-500 mb-1 flex items-center justify-between">
                  <span>Trajectoire Évolutive (2021-2026) :</span>
                  <span className="text-indigo-600 font-mono">
                    {((selectedNode.evolution[5].rate - selectedNode.evolution[0].rate) * 100).toFixed(1)}% pts
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1 text-center">
                  {selectedNode.evolution.map((ev) => (
                    <div
                      key={ev.year}
                      className={`p-1 rounded text-[10px] font-mono ${
                        ev.year === currentYear ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <div>{ev.year}</div>
                      <div>{(ev.rate * 100).toFixed(0)}%</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button: Target in Meta-Analysis */}
              <button
                onClick={() => onSelectLocation(selectedNode.countryCode.toLowerCase())}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <Crosshair className="w-3.5 h-3.5 text-indigo-400" />
                <span>{lang === 'fr' ? 'Déployer la Méta-Analyse sur cette Région' : 'Deploy Meta-Analysis on this Region'}</span>
              </button>
            </div>
          )}

          {/* ALL SENTINEL SITES LIST (SCROLLABLE) */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs flex-1 flex flex-col max-h-56 overflow-hidden">
            <div className="text-xs font-bold text-slate-800 mb-2 flex items-center justify-between">
              <span>{lang === 'fr' ? 'Sites de Surveillance (' : 'Surveillance Sites ('}{filteredNodes.length})</span>
              <span className="text-[10px] text-slate-500 font-mono">Cliquer pour localiser</span>
            </div>

            <div className="space-y-1.5 overflow-y-auto pr-1">
              {filteredNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => handleFlyToNode(node)}
                  className={`w-full text-left p-2 rounded-lg border text-xs flex items-center justify-between transition-all ${
                    selectedNodeId === node.id
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900 shadow-xs font-semibold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="truncate mr-2">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-indigo-600 shrink-0" />
                      <span className="truncate">{node.city || node.country}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 truncate ml-4">
                      {node.dominantTarget} ({node.dominantGene})
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`text-[11px] font-bold font-mono px-1.5 py-0.5 rounded ${
                        node.alertLevel === 'critical'
                          ? 'bg-red-100 text-red-700'
                          : node.alertLevel === 'high'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {(node.pooledRate * 100).toFixed(1)}%
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
