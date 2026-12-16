import { useEffect, useRef, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { branchSlug } from "./data";
import { TranslateTree, translate, useLanguage } from "../../i18n/LanguageContext";

// Area-centre coordinates only: the current branch directory contains demo addresses.
const areaCoordinates = {
  andheri: { lat: 19.1197, lng: 72.8695 },
  borivali: { lat: 19.2307, lng: 72.8567 },
  dahisar: { lat: 19.2545, lng: 72.8649 },
  malad: { lat: 19.186, lng: 72.848 },
  kandivali: { lat: 19.205, lng: 72.869 },
  thane: { lat: 19.197, lng: 72.972 },
  bhiwandi: { lat: 19.296, lng: 73.063 },
  vasai: { lat: 19.36, lng: 72.795 },
  "navi-mumbai": { lat: 19.077, lng: 72.998 },
  kurla: { lat: 19.0726, lng: 72.8845 },
  ghatkopar: { lat: 19.079, lng: 72.908 },
};

const mapKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

export default function GoogleBranchMap({ branches, active, onSelect }) {
  const { language } = useLanguage();
  const mapElement = useRef(null);
  const map = useRef(null);
  const markers = useRef(new Map());
  const infoWindow = useRef(null);
  const [mapState, setMapState] = useState(mapKey ? "loading" : "fallback");
  const activeSlug = active ? branchSlug(active) : "";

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
      branches.forEach((branch) => {
        const slug = branchSlug(branch);
        const position = areaCoordinates[slug];
        if (!position) return;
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
        markers.current.set(branch.code, marker);
      });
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
    const marker = markers.current.get(active.code);
    if (!marker || !map.current) return;
    map.current.panTo(marker.getPosition());
    map.current.setZoom(13);
    infoWindow.current?.setContent(`<div class="branch-map-info"><strong>${translate(active.name, language)}</strong><span>${translate(active.area, language)} · ${translate("Approximate area pin", language)}</span></div>`);
    infoWindow.current?.open({ map: map.current, anchor: marker });
  }, [active, language, mapState]);

  const query = encodeURIComponent(active?.map || "Mumbai Maharashtra");
  return <TranslateTree><div className="google-branch-map-wrap">
    {mapKey ? <>
      <div ref={mapElement} className="google-branch-map" role="application" aria-label="Interactive Google map showing branch locations" />
      {mapState === "loading" && <div className="google-map-status">Loading Google Maps…</div>}
      {mapState === "error" && <div className="google-map-status google-map-error">Google Maps could not load. Check the API key and Maps JavaScript API settings.</div>}
    </> : <>
      <iframe className="google-branch-map google-branch-map-fallback" title={`Google Maps preview for ${active?.name || "Mumbai branches"}`} src={`https://maps.google.com/maps?q=${query}&z=11&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <div className="google-map-status google-map-key-note"><MapPin size={14}/> Add a restricted Google Maps API key to display all 11 interactive pins.</div>
    </>}
    {active && <a className="google-map-directions" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${active.map}, Maharashtra`)}`} target="_blank" rel="noreferrer">Directions to {active.name} <ExternalLink size={14}/></a>}
  </div></TranslateTree>;
}
