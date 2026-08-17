import {useState, useEffect} from 'react'
import type {Actor} from './Actors.tsx'
import Button from './Button.tsx'


interface Props {
movieId: number,
updateList: (timestamp: number) => void

}

const AddActorBox = ({movieId, updateList}: Props) => {

    const [actors, setActors] = useState<Actor[]>([])
    const [selectedActor, setSelectedActor] = useState("")

const fetchAllActors = async () => {
    const response = await fetch(`http://localhost:5287/api/actors`)
    const actors = await response.json()
    setActors(() => actors)
}

useEffect(() =>{
fetchAllActors()
}, []);

const addActor = () => {
if(selectedActor!="") {
    addAct()
}
}

const addAct = async () => {
await fetch(`http://localhost:5287/api/movies/${movieId}/actors/${selectedActor}`, {
  method: 'POST',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }
})
updateList(Date.now())
}


return (<>

    <div className="bg-slate-200 rounded-xl border border-slate-900 flex flex-col w-3/4 gap-6 p-6 m-6">
    <select name="Actors" id="Actors" onChange={(e) => setSelectedActor(e.target.value)}>
        <option value="">...</option>
        {actors.map(actor => (

        <option value={actor.id}>{actor.name}</option>

        ))}

</select>

<Button label="Lägg till" onClick={addActor} />
    </div>


</>)

}

export default AddActorBox