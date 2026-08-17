import {useState} from 'react'

import MovieListing from '../components/MovieListing'
import EditMovie from '../components/EditMovie'

const MovieListPage = () => {
 const [listingUpdated, setListingUpdated] = useState(0)

 const update = (stamp) => {
setListingUpdated(stamp)
console.log("Updated: ", stamp)
 }

    return (<>

<div className="flex flex-row gap-4">

    <div className="flex justify-center h-full w-1/2">
      <MovieListing updateTrigger={listingUpdated} />
    </div>
    
    <div className="flex flex-col mx-auto p-4 h-auto w-1/2">
        <EditMovie updateList={(timestamp) => update(timestamp)} />
    </div>
</div>
    </>)
}

export default MovieListPage