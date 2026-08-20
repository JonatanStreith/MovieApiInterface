import {useState, useEffect, useContext} from 'react'
import Review from './Review'
import apiCall from '../functions/apiCall'
import ErrorMessage from './Error'
import LoadingScreen from './Loading'
import LoginContext, { LoginProvider } from '../context/LoginContext'

export interface ReviewInterface {
    id: number,
    reviewerName: string,
    comment: string,
    rating: number,
    movieId: number
}

const token = LoginProvider();

const Reviews = ({movieId, trigger, onLogout}) => {
const [reviews, setReviews] = useState<ReviewInterface[]>([])
const [error, setError] = useState<string>('');
const [isLoading, setIsLoading] = useState<boolean>(true);



useEffect(() => {
    let isMounted = true; 
const fetchReviews = async () => {
    try {
        const data = await apiCall<ReviewInterface[]>(onLogout, token, `/movies/${movieId}/reviews`);
        if (isMounted && data) {
          setReviews(data);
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
