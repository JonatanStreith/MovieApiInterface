import { useEffect, useState } from 'react'
import {useParams} from 'react-router'
import type MovieDto from '../components/MovieListing'
import Reviews from '../components/Reviews'
import Actors from '../components/Actors'
import PostReview from '../components/PostReview'

export interface DetailsDto {
    movieDetailsId: number,
    synopsis: string,
    language: string,
    budget: number,
    movieId: number,
    movieTitle: string,
    movie: typeof MovieDto
}

const defaultDetails: DetailsDto = {
    movieDetailsId : 0,
    synopsis: "",
    language: "",
    budget: 0,
    movieId: 0,
    movieTitle: "",
    movie: null
}

const DetailsPage = ({onLogout, token}) => {
const [details, setDetails] = useState<DetailsDto>(defaultDetails)

const [listingUpdated, setListingUpdated] = useState(0)

const {id} = useParams()

const fetchDetails = async () => {
    const response = await fetch(`https://localhost:7027/api/v2/movies/${id}/details`)
    const details = await response.json()
    setDetails(() => details)
}

useEffect(() =>{
fetchDetails()
}, []);

    if(details.movieDetailsId == 0) return (
<>
    <div className="w-auto bg-slate-200 flex flex-col items-center rounded-xl border border-slate-900 shadow-sm m-6 p-6">
        <span>Inga filmdetaljer finns tillgängliga.</span>
    </div>
</>)

else return (

<>
    <div className="w-auto bg-slate-200 flex flex-col items-center rounded-xl border border-slate-900 shadow-sm m-6 p-6">
        <span className="text-4xl">{details.movieTitle}</span>

        <div className="mx-auto w-1/2 flex flex-row gap-8 justify-center m6 p-6">
            <span>Språk: {details.language}</span>
            <span>Budget: ${details.budget} miljoner</span>
        </div>

        <div className="w-full bg-slate-100 items-center rounded-xl border border-slate-900 shadow-sm m-6 p-6" >
            <span>{details.synopsis}</span>
        </div>
    </div>

    <div className="flex flex-row">


        <div className="bg-slate-200 rounded-xl border border-slate-900 flex flex-col w-3/4 gap-6 p-6 m-6">
            <Reviews movieId={details.movieId} trigger={listingUpdated} onLogout={onLogout} token={token} />
            </div>
        <div className="bg-slate-200 rounded-xl border border-slate-900 flex flex-col w-1/4 gap-6 p-6 m-6">
            <Actors movieId= {details.movieId} onLogout={onLogout} token={token} />
            </div>
        
    </div>

    <div className="flex flex-col w-auto bg-gray rounded-xl border border-slate-400 shadow-sm h-auto p-6 m-6">
        <PostReview movieId={details.movieId} updateReviews={(timestamp) => setListingUpdated(timestamp)}  onLogout={onLogout} token={token}/>
    </div>
</>)



}

export default DetailsPage