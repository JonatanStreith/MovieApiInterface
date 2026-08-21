import {useState, useEffect, useContext} from 'react'
import type {Actor} from './Actors.tsx'
import Button from './Button.tsx'
import apiCall from '../functions/apiCall'
import ErrorMessage from './Error.tsx'
import LoginContext from '../context/LoginContext.ts'

interface Props {
movieId: number,
updateList: (timestamp: number) => void

}

const AddActorBox = ({movieId, updateList}: Props) => {

    const [actors, setActors] = useState<Actor[]>([])
    const [selectedActor, setSelectedActor] = useState("")
    const [error, setError] = useState<string>('');
const onLogout =useContext(LoginContext).handleLogout;
const token =useContext(LoginContext).token;

useEffect(() => {
    let isMounted = true; 
    const fetchAllActors = async () => {
    try {
        const data = await apiCall<Actor[]>(onLogout, token, `/v1/actors`);
        if (isMounted && data) {
          setActors(data);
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
      isMounted = false;
    }
    }

fetchAllActors()
}, []);

const addActor = () => {
if(selectedActor!="") {
    addAct()
}
}

const addAct = async () => {
    try {
      await apiCall(onLogout, token, `/movies/${movieId}/actors/${selectedActor}`,
         { method: 'POST' });
      updateList(Date.now());
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`${err.message}`);
      }
    }
  };


return (<>

    <div className="bg-slate-200 rounded-xl border border-slate-900 flex flex-col w-3/4 gap-6 p-6 m-6">
    <select name="Actors" id="Actors" onChange={(e) => setSelectedActor(e.target.value)}>
        <option value="">...</option>
        {actors.map(actor => (

        <option key={actor.id} value={actor.id}>{actor.name}</option>

        ))}

    </select>

    <Button label="Lägg till" onClick={addActor} />

    <ErrorMessage error={error} />


    </div>


</>)

}

export default AddActorBox