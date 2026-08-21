import {useContext, useState} from 'react'
import ErrorMessage from './Error';
import globalValues from '../context/globalValues';
import LoginContext from '../context/LoginContext';


const Login = () => {
  const [username, setUsername] = useState<string>('admin'); // Förifyllt
  const [password, setPassword] = useState<string>('hemligt');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

const onLogin =useContext(LoginContext).handleLogin;


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${globalValues.URLstring}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (!response.ok) {
        throw new Error('Fel användarnamn eller lösenord');
      }

      const data = await response.json();
      onLogin(data.token);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ett oväntat fel inträffade vid inloggning.');
      }
    } finally {
      setIsLoading(false);
    }
  };

    return(<>
    
<div className="mx-auto flex flex-col w-full bg-gray rounded-xl border border-slate-400 shadow-sm h-auto p-6 m-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Logga in</h2>
      
    <ErrorMessage error={error} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Användarnamn</label>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Lösenord</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            required
          />
        </div>
        <button 
          type="submit" 
          disabled={isLoading}
          className={`w-full py-3 rounded-lg text-white font-bold transition-colors ${isLoading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
        >
          {isLoading ? 'Loggar in...' : 'Logga in'}
        </button>
      </form>
    </div>
    
    
    </>)
}

export default Login