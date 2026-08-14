import {useState, useEffect} from 'react'

export interface ActorDto {
    id: number,
    name: string,
    birthYear: number
}

const ActorListing = () => {
const [actors, setActors] = useState<ActorDto[]>([])



const fetchActors = async () => {
const response = await fetch("http://localhost:5287/api/actors")
const actors = await response.json()
setActors(actors)
}



useEffect(() =>{

fetchActors()
}, []);

    return (<>    
    <div className="w-auto bg-slate-200 flex flex-col items-center rounded-xl border border-slate-900 shadow-sm m-6 p-6">
        <table className="mx-auto table table-fixed table-hover">
            <thead>
                <tr>
                    <th className='w-1/4'>Name</th>
                    <th className='w-1/4'>Birth Year</th>
                </tr>
            </thead>

            <tbody>
                {actors.map(actor => (
                <tr className="hover:bg-slate-200" key={actor.id}>
                    <td className='w-1/4'>{actor.name}</td>
                    <td className='w-1/4'>{actor.birthYear}</td>
                </tr>
                ))}
            </tbody>
        </table>
    </div>
    </>)
}

export default ActorListing