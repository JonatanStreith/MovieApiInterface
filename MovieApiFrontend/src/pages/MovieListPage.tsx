import {useContext, useState} from 'react'

import MovieListing from '../components/MovieListing'
import EditMovie from '../components/EditMovie'
import FilterBox from '../components/Filterbox'
import Login from '../components/Login';
import LoginContext, { LoginProvider } from '../context/LoginContext';


interface LoginProps {
  onLogin: (token: string) => void;  
  onLogout: (token: string) => void;
} 


const MovieListPage = ({ onLogin, onLogout }: LoginProps) => {
 const [listingUpdated, setListingUpdated] = useState(0)
 const [filter, setFilter] = useState("Any")

 const update = (stamp) => {
setListingUpdated(stamp)
 }
const token = LoginProvider();

    return (<>

<div className="flex flex-row gap-4">

    <div className="flex flex-col justify-center h-full w-1/2">
      <MovieListing updateTrigger={listingUpdated} filter={filter} onLogout={onLogout} />
      <FilterBox filter={(filter) => setFilter(filter)} />
    </div>
    
    <div className="flex flex-col mx-auto p-4 h-auto w-1/2">
        {token ? (<EditMovie updateList={(timestamp) => update(timestamp)} onLogout={onLogout} />)
            :
            (<Login onLogin={onLogin} />)}
        

            
    </div>
</div>
    </>)
}

export default MovieListPage