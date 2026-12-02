'use client';

import { useEffect, useRef, useState } from 'react';
import type { Map as MapboxMap } from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const TOKEN = 'pk.eyJ1IjoiamFuc2thY2VsIiwiYSI6ImNtbXVlaTV5djF4cDkzMXNkZHlvZmJiaGQifQ.lHBxLmr5NR_QFhXjEXPkbQ';
const STYLE = 'mapbox://styles/janskacel/cmmutgfuo00ac01s9cznqfnaa';
const PROJECT: [number, number] = [17.0935, 48.1201];

// The three places the design marks on the map (the walking-time card lists the rest).
const PINS: { name: string; coords: [number, number]; icon: string }[] = [
  { name: 'Kúpalisko Matadorka', coords: [17.0933, 48.1228], icon: '/site/pin-pool.svg' },
  { name: 'Vienna Gate', coords: [17.0977, 48.1214], icon: '/site/pin-bus.svg' },
  { name: 'ŽST Bratislava-Petržalka', coords: [17.0989, 48.1217], icon: '/site/pin-train.svg' },
];

// Figma homepage map: the street map in one beige tone, square pins, the orange Ziegermill pin.
// Mapbox loads only when the visitor scrolls near it.
export default function LocationMap({ className = '' }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MapboxMap | null>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near || !box.current || map.current) return;
    let cancelled = false;
    import('mapbox-gl').then(({ default: mapboxgl }) => {
      if (cancelled || !box.current) return;
      const desktop = window.matchMedia('(min-width: 1024px)').matches;
      mapboxgl.accessToken = TOKEN;
      const m = new mapboxgl.Map({
        container: box.current,
        style: STYLE,
        // desktop: the walking-time card covers the left third, so the project sits right of the middle
        center: desktop ? [17.0915, 48.1213] : [17.0957, 48.1211],
        // on screens wider than the design the page is scaled up (--zm-zoom); the map is not, so it zooms in by the same factor
        zoom: desktop ? 15.6 + Math.log2(Number(getComputedStyle(document.documentElement).getPropertyValue('--zm-zoom')) || 1) : 15.1,
        pitch: 0,
        bearing: 0,
        scrollZoom: false,
        cooperativeGestures: true,
        attributionControl: false,
      });
      map.current = m;
      m.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');
      m.addControl(new mapboxgl.AttributionControl({ compact: true }), 'bottom-right');

      // the beige tone goes between the map and the pins, so the pins keep their colours
      const tint = document.createElement('div');
      tint.className = 'zm-map-tint';
      m.getCanvasContainer().appendChild(tint);

      const pin = document.createElement('div');
      pin.className = 'zm-map-project';
      pin.setAttribute('role', 'img');
      pin.setAttribute('aria-label', 'Ziegermill');
      new mapboxgl.Marker({ element: pin, anchor: 'center' }).setLngLat(PROJECT).addTo(m);

      PINS.forEach((p) => {
        const el = document.createElement('div');
        el.className = 'zm-map-pin';
        el.title = p.name;
        el.setAttribute('role', 'img');
        el.setAttribute('aria-label', p.name);
        const img = document.createElement('img');
        img.src = p.icon;
        img.alt = '';
        el.appendChild(img);
        new mapboxgl.Marker({ element: el, anchor: 'center' }).setLngLat(p.coords).addTo(m);
      });
    });
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
  }, [near]);

  // Mapbox measures its box in screen pixels, so the box steps out of the page's wide-screen scale (.zm-unzoom)
  return (
    <div className={`relative overflow-hidden bg-[#e9ebe0] ${className}`}>
      <div ref={box} className="zm-map zm-unzoom absolute left-0 top-0" />
    </div>
  );
}
