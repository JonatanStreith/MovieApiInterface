import {useContext, useState} from 'react'

import Button from './Button.tsx'
import apiCall from '../functions/apiCall.ts';
import ErrorMessage from './Error.tsx';
import LoginContext from '../context/LoginContext.ts';


interface Props {
    updateList: (timestamp: number) => void;
}

const EditMovie = ({updateList}: Props) => {
const [id, setId] = useState("")
const [title, setTitle] = useState("")
const [genre, setGenre] = useState("")
const [year, setYear] = useState("")
const [duration, setDuration] = useState("")
const [error, setError] = useState("")

const onLogout =useContext(LoginContext).handleLogout;
const token =useContext(LoginContext).token;

const postMovie = async () => {
    try {
      await apiCall(onLogout, token, `/v1/movies/`,
         { method: 'POST',
          body: JSON.stringify({
            title: title,
            genre: genre,
            year: year,
            duration: duration
          })
          });
      updateList(Date.now());
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`${err.message}`);
      }
    }
  };

const putMovie = async () => {
    try {
      const response = await apiCall(onLogout, token, `/v1/movies/${id}`,
         { method: 'PUT',
          body: JSON.stringify({
            title: title,
            genre: genre,
            year: year,
            duration: duration
          })
          });
          console.log(response)
      updateList(Date.now());
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`Kunde inte ändra: ${err.message}`);
      }
    }
  };

const deleteMovie = async () => {
    try {
      await apiCall(onLogout, token, `/v1/movies/${id}`, { method: 'DELETE' });
      updateList(Date.now());
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`Kunde inte radera: ${err.message}`);
      }
    }
  };

    return (<>
    
    <div className="mx-auto flex flex-col w-full bg-gray rounded-xl border border-slate-400 shadow-sm h-auto p-6 m-6">
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="number" value={id} onChange={(e) => setId(e.target.value)} placeholder={"Id"} />
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={"Title"} />
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="text" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder={"Genre"} />
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder={"Year"}/>
        <input className="w-auto bg-slate-100 border border-slate-700 rounded-lg p-2 focus:outline-none focus:border-emerald-500 m-1" type="number" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder={"Duration"}/>
    
    <div className="flex gap-2 justify-between">
      <Button label="Lägg till film" onClick={postMovie} />
      <Button label="Ta bort film" onClick={deleteMovie} />
      <Button label="Ändra film" onClick={putMovie} />
    </div>
    
    <ErrorMessage error={error} />

    </div>
    
    
    </>)
}

export default EditMovie