'use client'

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

mapboxgl.accessToken = 'pk.eyJ1IjoiaW5kaWdvYW5kbGF2ZW5kZXIiLCJhIjoiY21kN3B0OTZvMGllNjJpcXY0MnZlZHVlciJ9.1-jV-Pze3d7HZseOAhmkCg'

const stadiums = [
  {
    city: 'Casablanca',
    stadium: 'Grand Stade Hassan II',
    capacity: '115,000',
    status: 'New build — completion 2028',
    description: 'Morocco\'s crown jewel. The largest football stadium in the world, rising between the Atlantic and the Atlas Mountains.',
    lat: 33.5731,
    lng: -7.5898,
    color: '#C4A77D',
    whileYoureHere: 'The medina of Casablanca, Hassan II Mosque, Art Deco downtown',
    gettingThere: 'Mohammed V International Airport (CMN), TGV from Tangier/Rabat',
  },
  {
    city: 'Rabat',
    stadium: 'Stade Prince Moulay Abdellah',
    capacity: '68,700',
    status: 'Rebuilt — opened September 2025',
    description: 'The capital\'s modern masterpiece. Roof shaped like palm leaves, built in just 24 months.',
    lat: 34.0209,
    lng: -6.8416,
    color: '#8B7355',
    whileYoureHere: 'Kasbah of the Udayas, Chellah necropolis, Mohammed VI Museum of Modern Art',
    gettingThere: 'Rabat-Salé Airport (RBA), TGV from Casablanca/Tangier',
  },
  {
    city: 'Tangier',
    stadium: 'Stade Ibn Batouta',
    capacity: '77,000',
    status: 'Expansion',
    description: 'Named after the legendary 14th-century Moroccan explorer. Gateway between Africa and Europe.',
    lat: 35.7595,
    lng: -5.8340,
    color: '#6B8E8E',
    whileYoureHere: 'The Kasbah, Cap Spartel, Hercules Cave, the new marina',
    gettingThere: 'Tangier Ibn Battouta Airport (TNG), ferry from Spain, TGV from Casablanca',
  },
  {
    city: 'Marrakech',
    stadium: 'Grand Stade de Marrakech',
    capacity: '45,000',
    status: 'Renovation',
    description: 'The Red City\'s arena. Where the energy of the medina meets world football.',
    lat: 31.6295,
    lng: -7.9811,
    color: '#B85C38',
    whileYoureHere: 'Jemaa el-Fnaa, Majorelle Garden, the souks, the riads',
    gettingThere: 'Marrakech Menara Airport (RAK), TGV from Casablanca (2029)',
  },
  {
    city: 'Agadir',
    stadium: 'Stade Adrar',
    capacity: '70,000',
    status: 'Expansion',
    description: 'Sun, surf, and football. Morocco\'s beach capital on the Atlantic coast.',
    lat: 30.4278,
    lng: -9.5981,
    color: '#E8B86D',
    whileYoureHere: 'Taghazout surfing, Paradise Valley, the souk, beach promenade',
    gettingThere: 'Agadir–Al Massira Airport (AGA)',
  },
  {
    city: 'Fes',
    stadium: 'Stade de Fès',
    capacity: '55,800',
    status: 'Expansion',
    description: 'The spiritual capital. Ancient medina meets modern sport.',
    lat: 34.0333,
    lng: -5.0003,
    color: '#4A6741',
    whileYoureHere: 'Fes el-Bali medina (UNESCO), tanneries, Al-Qarawiyyin University',
    gettingThere: 'Fès–Saïs Airport (FEZ), train from Casablanca/Rabat',
  },
]

export default function WorldCupMap() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const [selectedStadium, setSelectedStadium] = useState<typeof stadiums[0] | null>(null)
  const [hoveredCity, setHoveredCity] = useState<string | null>(null)

  useEffect(() => {
    if (!mapContainer.current || map.current) return

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/outdoors-v12',
      center: [-6.5, 32.5],
      zoom: 5.2,
      pitch: 0,
    })

    map.current.addControl(new mapboxgl.NavigationControl(), 'bottom-right')

    // Add markers once map loads
    map.current.on('load', () => {
      stadiums.forEach(stadium => {
        // Create custom marker
        const el = document.createElement('div')
        el.className = 'stadium-marker'
        el.innerHTML = `
          <div style="
            width: 24px;
            height: 24px;
            background: ${stadium.color};
            border: 3px solid #FAF7F2;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 2px 12px rgba(44, 36, 22, 0.25);
            transition: all 0.3s ease;
          "></div>
        `
        
        el.onmouseenter = () => {
          setHoveredCity(stadium.city)
          el.querySelector('div')!.style.transform = 'scale(1.3)'
        }
        el.onmouseleave = () => {
          setHoveredCity(null)
          el.querySelector('div')!.style.transform = 'scale(1)'
        }
        el.onclick = () => {
          setSelectedStadium(stadium)
          map.current?.flyTo({
            center: [stadium.lng, stadium.lat],
            zoom: 10,
            duration: 1500,
          })
        }

        new mapboxgl.Marker(el)
          .setLngLat([stadium.lng, stadium.lat])
          .addTo(map.current!)
      })
    })

    return () => {
      map.current?.remove()
    }
  }, [])

  const closePanel = () => {
    setSelectedStadium(null)
    map.current?.flyTo({
      center: [-6.5, 32.5],
      zoom: 5.2,
      duration: 1500,
    })
  }

  return (
    <main style={{ minHeight: '100vh', background: '#FAF7F2' }}>
      
      {/* Header */}
      <header style={{ 
        padding: '40px 60px',
        borderBottom: '1px solid rgba(44, 36, 22, 0.1)',
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
        }}>
          <div>
            <p style={{ 
              fontSize: 11, 
              letterSpacing: '0.2em', 
              textTransform: 'uppercase',
              color: '#8B7355',
              marginBottom: 8,
            }}>
              Slow Morocco
            </p>
            <h1 style={{ 
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(28px, 4vw, 42px)', 
              fontWeight: 500,
              color: '#2C2416',
              letterSpacing: '-0.02em',
            }}>
              World Cup 2030
            </h1>
          </div>
          <p style={{
            fontSize: 13,
            color: '#8B7355',
            maxWidth: 300,
            textAlign: 'right',
            lineHeight: 1.6,
          }}>
            Six cities. Six stadiums.<br />
            Your guide to Morocco's moment.
          </p>
        </div>
      </header>

      {/* Map + Panel Layout */}
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: selectedStadium ? '1fr 420px' : '1fr',
        transition: 'grid-template-columns 0.4s ease',
        height: 'calc(100vh - 140px)',
      }}>
        
        {/* Map */}
        <div style={{ position: 'relative' }}>
          <div 
            ref={mapContainer} 
            style={{ 
              width: '100%', 
              height: '100%',
            }} 
          />

          {/* Hover tooltip */}
          {hoveredCity && !selectedStadium && (
            <div style={{
              position: 'absolute',
              top: 24,
              left: 24,
              background: '#FAF7F2',
              padding: '16px 24px',
              boxShadow: '0 4px 20px rgba(44, 36, 22, 0.12)',
              borderRadius: 2,
            }}>
              <p style={{ 
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 24,
                fontWeight: 500,
              }}>
                {hoveredCity}
              </p>
              <p style={{ fontSize: 12, color: '#8B7355', marginTop: 4 }}>
                Click to explore
              </p>
            </div>
          )}

          {/* City list (visible when no selection) */}
          {!selectedStadium && (
            <div style={{
              position: 'absolute',
              bottom: 24,
              left: 24,
              right: 24,
              display: 'flex',
              gap: 12,
              flexWrap: 'wrap',
            }}>
              {stadiums.map(s => (
                <button
                  key={s.city}
                  onClick={() => {
                    setSelectedStadium(s)
                    map.current?.flyTo({
                      center: [s.lng, s.lat],
                      zoom: 10,
                      duration: 1500,
                    })
                  }}
                  style={{
                    background: hoveredCity === s.city ? s.color : '#FAF7F2',
                    color: hoveredCity === s.city ? 'white' : '#2C2416',
                    border: 'none',
                    padding: '12px 20px',
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer',
                    boxShadow: '0 2px 12px rgba(44, 36, 22, 0.1)',
                    transition: 'all 0.3s ease',
                    borderRadius: 2,
                  }}
                >
                  {s.city}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Detail Panel */}
        {selectedStadium && (
          <div style={{
            background: '#FAF7F2',
            borderLeft: '1px solid rgba(44, 36, 22, 0.1)',
            padding: '48px 40px',
            overflowY: 'auto',
          }}>
            {/* Close button */}
            <button
              onClick={closePanel}
              style={{
                position: 'absolute',
                top: 24,
                right: 24,
                background: 'none',
                border: 'none',
                fontSize: 24,
                cursor: 'pointer',
                color: '#8B7355',
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ×
            </button>

            {/* City color bar */}
            <div style={{
              width: 48,
              height: 4,
              background: selectedStadium.color,
              marginBottom: 32,
            }} />

            {/* City name */}
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 48,
              fontWeight: 500,
              color: '#2C2416',
              letterSpacing: '-0.03em',
              lineHeight: 1,
              marginBottom: 16,
            }}>
              {selectedStadium.city}
            </h2>

            {/* Stadium name */}
            <p style={{
              fontSize: 14,
              color: '#8B7355',
              marginBottom: 32,
            }}>
              {selectedStadium.stadium}
            </p>

            {/* Description */}
            <p style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 20,
              lineHeight: 1.6,
              color: '#2C2416',
              fontStyle: 'italic',
              marginBottom: 40,
            }}>
              {selectedStadium.description}
            </p>

            {/* Stats */}
            <div style={{
              borderTop: '1px solid rgba(44, 36, 22, 0.1)',
              borderBottom: '1px solid rgba(44, 36, 22, 0.1)',
              padding: '24px 0',
              marginBottom: 40,
            }}>
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8B7355', marginBottom: 8 }}>
                  Capacity
                </p>
                <p style={{ fontSize: 32, fontWeight: 600, color: '#2C2416' }}>
                  {selectedStadium.capacity}
                </p>
              </div>
              <div>
                <p style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8B7355', marginBottom: 8 }}>
                  Status
                </p>
                <p style={{ fontSize: 14, color: '#2C2416' }}>
                  {selectedStadium.status}
                </p>
              </div>
            </div>

            {/* While you're here */}
            <div style={{ marginBottom: 32 }}>
              <p style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8B7355', marginBottom: 12 }}>
                While you're here
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: '#2C2416' }}>
                {selectedStadium.whileYoureHere}
              </p>
            </div>

            {/* Getting there */}
            <div style={{ marginBottom: 48 }}>
              <p style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8B7355', marginBottom: 12 }}>
                Getting there
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: '#2C2416' }}>
                {selectedStadium.gettingThere}
              </p>
            </div>

            {/* CTA */}
            <button
              style={{
                width: '100%',
                background: selectedStadium.color,
                color: 'white',
                border: 'none',
                padding: '18px 32px',
                fontSize: 12,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Explore {selectedStadium.city}
            </button>

          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        padding: '24px 60px',
        borderTop: '1px solid rgba(44, 36, 22, 0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: '#8B7355' }}>
          © 2026 Slow Morocco
        </p>
        <p style={{ fontSize: 11, letterSpacing: '0.1em', color: '#8B7355' }}>
          Morocco · Spain · Portugal — July 2030
        </p>
      </footer>

    </main>
  )
}
