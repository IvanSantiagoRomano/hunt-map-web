import { useMapEvents } from 'react-leaflet'

function MapZoomTracker({ setCurrentZoom }) {
  const map = useMapEvents({
    zoomend: () => {
      setCurrentZoom(map.getZoom())
    }
  })

  return null
}

export default MapZoomTracker
