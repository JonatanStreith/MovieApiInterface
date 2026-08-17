import {useState, useEffect} from 'react'
//import Actor from './Actor'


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


<table className="mx-auto table table-fixed table-hover">
            <thead>
                <tr>
                    <th className='w-3/4'>Namn</th>
                    <th className='w-1/4'>År</th>

                </tr>
            </thead>

            <tbody>
                {actors.map(actor => (
                
               
                <tr className="hover:bg-slate-200" key={actor.id}>
                     
                    <td className='w-3/4'>{actor.name}</td>
                    <td className='w-1/4'>{actor.birthYear} min.</td>
                </tr>
                
                ))}
            </tbody>
        </table>



</>)


}

export default Actors
