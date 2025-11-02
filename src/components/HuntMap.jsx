import { useState } from 'react'
import { MapContainer, ImageOverlay, Marker, Polygon, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import spawnsData from '../data/spawns.json'
import compoundsData from '../data/compounds.json'
import icon from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'
import MapZoomTracker from './MapZoomTracker'
import SpawnDetailModal from './SpawnDetailModal'

// Arreglar iconos de marcadores en producción
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

L.Marker.prototype.options.icon = DefaultIcon

function HuntMap() {
  const [selectedSpawn, setSelectedSpawn] = useState(null)
  const [currentZoom, setCurrentZoom] = useState(0)

  return (
    <>
      <MapContainer
        crs={L.CRS.Simple}
        center={[0, 0]}
        zoom={0}
        minZoom={-5}
        maxZoom={10}
        style={{ height: '100vh', width: '100vw' }}
      >
        <MapZoomTracker setCurrentZoom={setCurrentZoom} />
        
        <ImageOverlay
          url="/images/maps/stillwater_bayou.png"
          bounds={[[0, 0], [1000, 1000]]}
        />
        
        {/* Renderizar polígonos de compounds */}
        {compoundsData.map((compound) => (
          <CompoundPolygon 
            key={compound.id}
            compound={compound}
          />
        ))}
        
        {/* Renderizar marcadores solo si el zoom es lo suficientemente alto */}
        {currentZoom > 15 && spawnsData.map((spawn) => (
          <Marker 
            key={spawn.id} 
            position={spawn.map_coords}
            eventHandlers={{
              click: () => setSelectedSpawn(spawn)
            }}
          />
        ))}
      </MapContainer>
      
      {/* Modal de detalles del spawn */}
      {selectedSpawn && (
        <SpawnDetailModal 
          spawn={selectedSpawn} 
          onClose={() => setSelectedSpawn(null)} 
        />
      )}
    </>
  )
}

// Componente helper para manejar el click en los polígonos
function CompoundPolygon({ compound }) {
  const map = useMap()
  
  const handleClick = () => {
    map.flyTo(compound.center_coords, compound.default_zoom, {
      duration: 1
    })
  }

  return (
    <Polygon
      positions={compound.polygon_coords}
      pathOptions={{ 
        color: '#ff6b35', 
        fillColor: '#ff6b35', 
        fillOpacity: 0.3,
        weight: 2
      }}
      eventHandlers={{
        click: handleClick
      }}
    />
  )
}

export default HuntMap