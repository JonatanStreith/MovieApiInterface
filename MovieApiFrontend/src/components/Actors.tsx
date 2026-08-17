import {useState, useEffect} from 'react'
import Actor from './Actor'


export interface Actor {
    id: number,
    name: string,
    birthYear: number
}

const Actors = ({movieId}) => {
const [actors, setActors] = useState<Actor[]>([])

const fetchActors = async () => {
    const response = await fetch(`http://localhost:5287/api/movies/${movieId}/actors`)
    const actors = await response.json()
    setActors(() => actors)
}

useEffect(() =>{
fetchActors()
}, []);



return (<>

<div className="bg-slate-200 rounded-xl border border-slate-900 flex flex-col w-auto gap-4 p-4 m-4">

{actors.map(actor => <Actor actor={actor} />)}

</div>
</>)


}

export default Actors
