import {useState, useEffect, useContext} from 'react'
import AddActorBox from './AddActorBox'
import apiCall from '../functions/apiCall'
import ErrorMessage from './Error'
import LoadingScreen from './Loading'
import LoginContext from '../context/LoginContext'


export interface Actor {
    id: number,
    name: string,
    birthYear: number
}

const Actors = ({movieId}) => {
const [actors, setActors] = useState<Actor[]>([])
const [updateList, setUpdateList] = useState(0)
const [error, setError] = useState<string>('');
const [isLoading, setIsLoading] = useState<boolean>(true);

const onLogout =useContext(LoginContext).handleLogout;
const token =useContext(LoginContext).token;

useEffect(() => {
    let isMounted = true; 
const fetchActors = async () => {
    try {
        const data = await apiCall<Actor[]>(onLogout, token, `/movies/${movieId}/actors`);
        if (isMounted && data) {
          setActors(data);
        }
    }catch (err: unknown) {
        if (isMounted) {
          if (err instanceof Error) {
            setError(err.message);
          } else {
            setError('Ett okänt fel uppstod vid hämtning av skådespelare.');
          }
        }
    } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

fetchActors()
}, [updateList]);

return (<>

{isLoading? (<LoadingScreen/>) : (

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
            <td className='w-1/4'>{actor.birthYear}</td>
        </tr>
        ))}
    </tbody>
</table>)}

        <ErrorMessage error={error} />
<hr/>

<AddActorBox movieId={movieId} updateList={(time) => setUpdateList(time)} />


</>)


}

export default Actors
