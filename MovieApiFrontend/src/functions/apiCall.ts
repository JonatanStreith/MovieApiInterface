  import globalValues from '../context/globalValues';
  import LoginContext from '../context/LoginContext'
  
  const apiCall = async <T,>(onLogout: () => void, token: string, endpoint: string, options: RequestInit = {}): Promise<T | null> => {
    
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json'
    };
    
    // Bifoga token om man är inloggad
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`${globalValues.URLstring}${endpoint}`, {
      ...options,
      headers: { ...headers, ...options.headers }
    });

    if (response.status === 401) {
      if(token) onLogout(); 
      throw new Error('(${response.status})');
    }

        if (response.status === 404) {
      throw new Error(`${await response.text()}`);
    }
    if (!response.ok && response.status !== 204) {
      throw new Error(`Ett API-fel uppstod (${response.status})`);
    }

    return response.status === 204 ? null : await response.json();
  };

  export default apiCall