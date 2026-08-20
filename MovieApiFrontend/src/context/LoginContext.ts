import { createContext, useState } from "react";


const LoginContext = createContext(undefined);

export function LoginProvider(){
    const token = localStorage.getItem('jwt_token') || '';



    return token;
}

export default LoginContext