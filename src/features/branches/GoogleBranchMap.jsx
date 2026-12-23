import { useEffect, useRef, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { branchSlug } from "./data";
import { TranslateTree, translate, useLanguage } from "../../i18n/LanguageContext";

// Approximate area-centre coordinates; use branch addresses for exact directions.
const areaCoordinates = {
  vikhroli: { lat: 19.1111, lng: 72.9275 },
  shedgewadi: { lat: 17.13, lng: 74.08 },
  "ghatkopar-east": { lat: 19.0865, lng: 72.9094 },
  "masjid-bunder": { lat: 18.9546, lng: 72.8388 },
  malkapur: { lat: 16.99, lng: 73.94 },
  vashi: { lat: 19.077, lng: 72.998 },
  bambavade: { lat: 16.93, lng: 73.99 },
  "kalwa-east": { lat: 19.194, lng: 72.999 },
  kasegaon: { lat: 17.092, lng: 74.339 },
  "32-shirala": { lat: 16.983, lng: 74.126 },
  sagaon: { lat: 17.02, lng: 74.1 },
};

const mapKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

export default function GoogleBranchMap({ branches, active, onSelect }) {
  const { language } = useLanguage();
  const mapElement = useRef(null);
  const map = useRef(null);
  const markers = useRef(new Map());
  const infoWindow = useRef(null);
  const [mapState, setMapState] = useState(mapKey ? "loading" : "fallback");

  useEffect(() => {
    if (!mapKey || !mapElement.current) return undefined;
    let cancelled = false;
    const existing = document.querySelector("script[data-google-maps-api]");
    const script = existing || document.createElement("script");
    if (!existing) {
      script.dataset.googleMapsApi = "true";
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(mapKey)}&v=weekly`;
      script.async = true;
      script.defer = true;
    }
    const initialize = () => {
      if (cancelled || !mapElement.current || !window.google?.maps) return;
      const google = window.google;
      map.current = new google.maps.Map(mapElement.current, {
        center: { lat: 19.18, lng: 72.91 },
        zoom: 10,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
        clickableIcons: false,
        gestureHandling: "cooperative",
        styles: [
          { featureType: "poi", stylers: [{ visibility: "off" }] },
          { featureType: "transit", stylers: [{ visibility: "simplified" }] },
        ],
      });
      infoWindow.current = new google.maps.InfoWindow();
      const bounds = new google.maps.LatLngBounds();
      branches.forEach((branch) => {
        const slug = branchSlug(branch);
        const position = areaCoordinates[slug];
        if (!position) return;
        bounds.extend(position);
        const marker = new google.maps.Marker({
          map: map.current,
          position,
          title: branch.name,
          label: { text: "•", color: "#ffffff", fontSize: "19px", fontWeight: "700" },
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            fillColor: "#d35400",
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 3,
            scale: 13,
          },
        });
        marker.addListener("click", () => onSelect(branch));
        markers.current.set(branch.slug, marker);
      });
      map.current.fitBounds(bounds);
      setMapState("ready");
    };
    const fail = () => { if (!cancelled) setMapState("error"); };
    if (window.google?.maps) initialize();
    else {
      script.addEventListener("load", initialize, { once: true });
      script.addEventListener("error", fail, { once: true });
      if (!existing) document.head.appendChild(script);
    }
    return () => {
      cancelled = true;
      markers.current.forEach((marker) => marker.setMap(null));
      markers.current.clear();
      map.current = null;
      infoWindow.current = null;
    };
  }, [branches, onSelect]);

  useEffect(() => {
    if (mapState !== "ready" || !active) return;
    const marker = markers.current.get(active.slug);
    if (!marker || !map.current) return;
    map.current.panTo(marker.getPosition());
    map.current.setZoom(13);
    const activeName = language === "mr" ? active.nameMr : active.name;
    const activeArea = language === "mr" ? active.areaMr : active.area;
    infoWindow.current?.setContent(`<div class="branch-map-info"><strong>${activeName}</strong><span>${activeArea} · ${translate("Approximate area pin", language)}</span></div>`);
    infoWindow.current?.open({ map: map.current, anchor: marker });
  }, [active, language, mapState]);

  const query = encodeURIComponent(active?.map || "Mumbai Maharashtra");
  return <TranslateTree><div className="google-branch-map-wrap">
    {mapKey ? <>
      <div ref={mapElement} className="google-branch-map" role="application" aria-label="Interactive Google map showing branch locations" />
      {mapState === "loading" && <div className="google-map-status">Loading Google Maps…</div>}
      {mapState === "error" && <div className="google-map-status google-map-error">Google Maps could not load. Check the API key and Maps JavaScript API settings.</div>}
    </> : <>
      <iframe className="google-branch-map google-branch-map-fallback" title={`Google Maps preview for ${active?.name || "branch locations"}`} src={`https://maps.google.com/maps?q=${query}&z=11&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <div className="google-map-status google-map-key-note"><MapPin size={14}/> Add a restricted Google Maps API key to display all 11 interactive pins.</div>
    </>}
    {active && <a className="google-map-directions" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(active.map)}`} target="_blank" rel="noreferrer">Directions to {language === "mr" ? active.nameMr : active.name} <ExternalLink size={14}/></a>}
  </div></TranslateTree>;
}
