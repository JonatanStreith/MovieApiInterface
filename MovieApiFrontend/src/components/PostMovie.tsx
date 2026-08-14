import {useState} from 'react'

import Button from './Button.tsx'


interface Props {
    updateList: (timestamp: number) => void;
}

const PostMovie = ({updateList}: Props) => {
const [title, setTitle] = useState("")
const [year, setYear] = useState("")
const [duration, setDuration] = useState("")



const postMovie = async () => {
const response = await fetch("http://localhost:5287/api/v1/movies/", {
  method: 'POST',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: title,
    year: year,
    duration: duration
  })
})
await response.json().then(json => console.log(json))

updateList(Date.now())

}


    return (<>
    
    <div className="mx-auto w-2/3 bg-gray rounded-xl border border-slate-400 shadow-sm h-auto p-6 m-6">
        <input className="w-full bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={"Title"} />
        <input className="w-full bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder={"Year"}/>
        <input className="w-full bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="number" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder={"Duration"}/>
    <Button label="Lägg till film" onClick={postMovie} />

    
    </div>
    
    
    </>)
}

export default PostMovie