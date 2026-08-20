
import { useState } from "react";
const [token, setToken] = useState<string>(localStorage.getItem('jwt_token') || '');


const globalValues = {
    URLstring: "https://localhost:7027/api",
    handleLogout() {    //Just call this when we want to log out
        localStorage.removeItem('jwt_token');
        setToken('');
    },
    handleLogin(newToken: string) {
    localStorage.setItem('jwt_token', newToken);
    setToken(newToken);
  },



    token
    
}

export default globalValues