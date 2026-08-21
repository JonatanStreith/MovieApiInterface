import {useState, useEffect, useContext} from 'react'
import  { Link } from 'react-router'
import apiCall from '../functions/apiCall'
import ErrorMessage from './Error'
import LoadingScreen from './Loading'
import LoginContext from '../context/LoginContext'


export interface MovieDto {
    id: number,
    title: string,
    year: number,
    genre: string,
    duration: number
}

interface Props {
updateTrigger,
filter
}

const MovieListing = ({updateTrigger, filter}: Props) => {
const [movies, setMovies] = useState<MovieDto[]>([])
const [error, setError] = useState<string>('');
const [isLoading, setIsLoading] = useState<boolean>(true);

const onLogout =useContext(LoginContext).handleLogout;
const token =useContext(LoginContext).token;

useEffect(() => {
    let isMounted = true; 
const fetchMoviesFiltered = async (filter) => {
    try {
        const data = await apiCall<MovieDto[]>(onLogout, token, `/v1/movies/?genre=${filter}`);
        if (isMounted && data) {
          setMovies(data);
        }
    }catch (err: unknown) {
        if (isMounted) {
          if (err instanceof Error) {
            setError(err.message);
          } else {
            setError('Ett okänt fel uppstod vid hämtning av filmer.');
          }
        }
    } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

fetchMoviesFiltered(filter)
}, [filter, updateTrigger]);


    return (<>    

    <div className="w-full bg-slate-200 flex flex-col items-center rounded-xl border border-slate-900 shadow-sm m-6 p-6">
        {isLoading? (<LoadingScreen />) :
               
        (<table className="mx-auto table table-fixed table-hover">
            <thead>
                <tr>
                    <th className='w-1/8'>Id</th>
                    <th className='w-1/4'>Title</th>
                    <th className='w-1/4'>Genre</th>
                    <th className='w-1/8'>Year</th>
                    <th className='w-1/8'>Duration</th>
                </tr>
            </thead>

            <tbody>
                {movies.map(movie => (
                
               
                <tr className="hover:bg-slate-200" key={movie.id}>
                     <td className='w-1/8'>{movie.id}</td>
                    <td className='w-1/4'><Link to={`Details/${movie.id}`}>{movie.title}</Link></td>
                    <td className='w-1/4'>{movie.genre}</td>
                    <td className='w-1/8'>{movie.year}</td>
                    <td className='w-1/8'>{movie.duration} min.</td>
                </tr>
                
                ))}
            </tbody>
        </table>)}


        <ErrorMessage error={error} />

    </div>



    </>)
}

export default MovieListing