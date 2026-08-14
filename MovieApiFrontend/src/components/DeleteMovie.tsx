import {useState} from 'react'

import Button from './Button.tsx'


interface Props {
    updateList: (timestamp: number) => void;
}

const DeleteMovie = ({updateList}: Props) => {
const [id, setId] = useState("")


const deleteMovie = async () => {
await fetch("http://localhost:5287/api/v1/movies/"+ id, {
  method: 'DELETE',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }
})

updateList(Date.now())

}


    return (<>
    
    <div className="flex gap-2 mx-auto w-2/3 bg-gray rounded-xl border border-slate-400 shadow-sm h-auto p-6 m-6">
        <input className="w-full bg-slate-100 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 m-1" type="number" value={id} onChange={(e) => setId(e.target.value)} placeholder={"Id"}/>
    <Button label="ta bort film" onClick={deleteMovie} />

    
    </div>
    
    
    </>)
}

export default DeleteMovie