import {useState, useEffect} from 'react'
import Button from './Button'

interface Props {
    movieId: number,
    updateReviews: (timestamp: number) => void
}

const PostReview = ({movieId, updateReviews}: Props) => {

    const [name, setName] = useState("")
    const [comment, setComment] = useState("")
    const [rating, setRating] = useState("")




const postReview = async () => {
await fetch(`http://localhost:5287/api/movies/${movieId}/reviews`, {
  method: 'POST',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    reviewerName: name,
    comment: comment,
    rating: rating,
    movieId: movieId
  })
})
updateReviews(Date.now())
}





    return (<>
    
    

        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={"Namn"} />
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="text" value={comment} onChange={(e) => setComment(e.target.value)} placeholder={"Kommentar"} />
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="number" value={rating} onChange={(e) => setRating(e.target.value)} placeholder={"Betyg"} />

    
    <div className="flex gap-2 justify-between">
      <Button label="Lägg till recension" onClick={postReview} />

    </div>
    
    
    
    
    
    </>)
}

export default PostReview