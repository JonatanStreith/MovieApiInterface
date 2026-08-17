import {useState, useEffect} from 'react'
import Review from './Review'

export interface Review {
    reviewerName: string,
    comment: string,
    rating: number,
    movieId: number
}

const Reviews = ({movieId}) => {
const [reviews, setReviews] = useState<Review[]>([])

const fetchReviews = async () => {
    const response = await fetch(`http://localhost:5287/api/movies/${movieId}/reviews`)
    const reviews = await response.json()
    setReviews(() => reviews)
}

useEffect(() =>{
fetchReviews()
}, []);



return (<>

<div className="bg-slate-200 rounded-xl border border-slate-900 flex flex-col w-auto gap-4 p-4 m-4">

{reviews.map(review => <Review review={review} />)}

</div>
</>)


}

export default Reviews
