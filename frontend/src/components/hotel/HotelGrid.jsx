import HotelCard from './HotelCard.jsx'

function HotelGrid({ hotels, viewMode }) {
  return (
    <div className={`discovery-hotel-results discovery-hotel-results--${viewMode}`}>
      {hotels.map((hotel, index) => (
        <HotelCard key={hotel.id} hotel={hotel} viewMode={viewMode} index={index} />
      ))}
    </div>
  )
}

export default HotelGrid
