import {useState, useEffect} from 'react'
import Review from './Review'
import apiCall from '../functions/apiCall'
import ErrorMessage from './Error'
import LoadingScreen from './Loading'

export interface ReviewInterface {
    id: number,
    reviewerName: string,
    comment: string,
    rating: number,
    movieId: number
}



const Reviews = ({movieId, trigger, onLogout, token}) => {
const [reviews, setReviews] = useState<ReviewInterface[]>([])
const [error, setError] = useState<string>('');
const [isLoading, setIsLoading] = useState<boolean>(true);

/*const fetchReviews = async () => {
    const response = await fetch(`https://localhost:7027/api/movies/${movieId}/reviews`)
    const reviews = await response.json()
    setReviews(() => reviews)
}

useEffect(() =>{
fetchReviews()
}, [trigger]);*/





useEffect(() => {
    let isMounted = true; 
const fetchReviews = async () => {
    try {
        const data = await apiCall<ReviewInterface[]>(onLogout, token, `/movies/${movieId}/reviews`);
        if (isMounted && data) {
          setReviews(data);
          console.log(data)
        }
    }catch (err: unknown) {
        if (isMounted) {
          if (err instanceof Error) {
            setError(err.message);
          } else {
            setError('Ett okänt fel uppstod vid hämtning av recensioner.');
          }
        }
    } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

fetchReviews()
}, [trigger]);





return (<>


{isLoading?

(<LoadingScreen/>) :

        (<table className="mx-auto table table-fixed table-hover">
            <tbody>
                {reviews.map(review => (
                
               
                <tr className="hover:bg-slate-200" key={review.id}>
                    <td><Review review={review} /></td>
                </tr>
                
                ))}
            </tbody>
        </table>)}


    <ErrorMessage error={error} />

</>)


}

export default Reviews
