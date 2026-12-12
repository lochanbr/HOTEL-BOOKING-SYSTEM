import { ArrowDownWideNarrow, LayoutGrid, List } from 'lucide-react'

const sortingOptions = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'reviews', label: 'Most Reviewed' },
]

function HotelSort({ sortBy, onSortChange, viewMode, onViewChange }) {
  return (
    <div className="discovery-toolbar">
      <label className="sort-control" htmlFor="hotel-sort">
        <ArrowDownWideNarrow size={15} />
        <span>Sort by</span>
        <select id="hotel-sort" value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
          {sortingOptions.map((option) => (
            <option value={option.value} key={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
      <div className="view-switch" role="group" aria-label="Hotel results layout">
        <button
          type="button"
          aria-label="Grid view"
          aria-pressed={viewMode === 'grid'}
          className={viewMode === 'grid' ? 'is-active' : ''}
          onClick={() => onViewChange('grid')}
        >
          <LayoutGrid size={17} />
        </button>
        <button
          type="button"
          aria-label="List view"
          aria-pressed={viewMode === 'list'}
          className={viewMode === 'list' ? 'is-active' : ''}
          onClick={() => onViewChange('list')}
        >
          <List size={18} />
        </button>
      </div>
    </div>
  )
}

export default HotelSort
