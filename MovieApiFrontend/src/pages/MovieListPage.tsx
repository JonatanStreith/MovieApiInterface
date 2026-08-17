import {useState} from 'react'

import MovieListing from '../components/MovieListing'
import EditMovie from '../components/EditMovie'
import FilterBox from '../components/Filterbox'

const MovieListPage = () => {
 const [listingUpdated, setListingUpdated] = useState(0)
 const [filter, setFilter] = useState("Any")

 const update = (stamp) => {
setListingUpdated(stamp)
 }

    return (<>

<div className="flex flex-row gap-4">

    <div className="flex justify-center h-full w-1/2">
      <MovieListing updateTrigger={listingUpdated} filter={filter} />
    </div>
    
    <div className="flex flex-col mx-auto p-4 h-auto w-1/2">
        <EditMovie updateList={(timestamp) => update(timestamp)} />

            <FilterBox filter={(filter) => setFilter(filter)} />
    </div>
</div>
    </>)
}

export default MovieListPage