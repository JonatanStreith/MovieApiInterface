import {useState, useEffect} from 'react'
import Review from './Review'

export interface ReviewInterface {
    id: number,
    reviewerName: string,
    comment: string,
    rating: number,
    movieId: number
}



const Reviews = ({movieId, trigger}) => {
const [reviews, setReviews] = useState<ReviewInterface[]>([])

const fetchReviews = async () => {
    const response = await fetch(`http://localhost:5287/api/movies/${movieId}/reviews`)
    const reviews = await response.json()
    setReviews(() => reviews)
}

useEffect(() =>{
fetchReviews()
}, [trigger]);



return (<>





        <table className="mx-auto table table-fixed table-hover">
            <tbody>
                {reviews.map(review => (
                
               
                <tr className="hover:bg-slate-200" key={review.id}>
                    <td><Review review={review} /></td>
                </tr>
                
                ))}
            </tbody>
        </table>




</>)


}

export default Reviews
