import {useContext, useState} from 'react'
import Button from './Button'
import apiCall from '../functions/apiCall'
import ErrorMessage from './Error'
import LoginContext from '../context/LoginContext'

interface Props {
    movieId: number,
    updateReviews: (timestamp: number) => void

}

const PostReview = ({movieId, updateReviews}: Props) => {

    const [name, setName] = useState("")
    const [comment, setComment] = useState("")
    const [rating, setRating] = useState("")
const [error, setError] = useState<string>('');

const onLogout =useContext(LoginContext).handleLogout;
const token =useContext(LoginContext).token;

const postReview = async () => {
    try {
      await apiCall(onLogout, token, `/v1/movies/`,
         { method: 'POST',
          body: JSON.stringify({
            reviewerName: name,
            comment: comment,
            rating: rating,
            movieId: movieId
          })
          });
      updateReviews(Date.now());
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`${err.message}`);
      }
    }
  };


    return (<>
    
    

        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={"Namn"} />
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="text" value={comment} onChange={(e) => setComment(e.target.value)} placeholder={"Kommentar"} />
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="number" value={rating} onChange={(e) => setRating(e.target.value)} placeholder={"Betyg"} />

    
    <div className="flex gap-2 justify-between">
      <Button label="Lägg till recension" onClick={postReview} />

    <ErrorMessage error={error} />

    </div>
    
    
    
    
    
    </>)
}

export default PostReview