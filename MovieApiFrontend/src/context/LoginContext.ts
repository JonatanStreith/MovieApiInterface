import { createContext } from "react";
const LoginContext = createContext(undefined);


/*const [token, setToken] = useState(localStorage.getItem('jwt_token') || '');



  // Spara token
 export const handleLogin = (newToken: string) => {
    localStorage.setItem('jwt_token', newToken);
    setToken(newToken);
  };

  // Logga ut
 export const handleLogout = () => {    //Just call this when we want to log out
    localStorage.removeItem('jwt_token');
    setToken('');
  };
*/

export default LoginContext