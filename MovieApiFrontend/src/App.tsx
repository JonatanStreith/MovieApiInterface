import {useState} from 'react'
import './App.css'
import MovieListing from './components/MovieListing'
import ActorListing from './components/ActorListing'
import PostMovie from './components/PostMovie'







function App() {
 const [listingUpdated, setListingUpdated] = useState(0)

 const update = (stamp) => {
setListingUpdated(stamp)
console.log("Updated: ", stamp)
 }

  return (
    <>


      <MovieListing updateTrigger={listingUpdated} />
      <PostMovie updateList={(timestamp) => update(timestamp)} />
   
    </>
  )
}

export default App
