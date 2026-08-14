import {useState} from 'react'
import './App.css'
import MovieListing from './components/MovieListing'
import ActorListing from './components/ActorListing'
import PostMovie from './components/PostMovie'
import DeleteMovie from './components/DeleteMovie'
import EditMovie from './components/EditMovie'







function App() {
 const [listingUpdated, setListingUpdated] = useState(0)

 const update = (stamp) => {
setListingUpdated(stamp)
console.log("Updated: ", stamp)
 }

  return (
    <>

<div className="flex justify-center">
      <MovieListing updateTrigger={listingUpdated} />
</div>

<div className="flex p-4 gap-4 h-auto">


        <div className="flex flex-col">
      <EditMovie updateList={(timestamp) => update(timestamp)} />
        
      </div>
   </div>
    </>
  )
}

export default App
