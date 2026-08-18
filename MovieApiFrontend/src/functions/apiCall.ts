  const apiCall = async <T,>(onLogout: () => void, token: string, endpoint: string, options: RequestInit = {}): Promise<T | null> => {
    const headers: HeadersInit = {
      'Content-Type': 'application/json'
    };
    
    // Bifoga token om man är inloggad
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`http://localhost:5287/api${endpoint}`, {
      ...options,
      headers: { ...headers, ...options.headers }
    });

    if (response.status === 401) {
      if(token) //onLogout(); 
      throw new Error('Din session har gått ut. Vänligen logga in igen.');
    }

    if (!response.ok && response.status !== 204) {
      throw new Error(`Ett API-fel uppstod (${response.status})`);
    }

    return response.status === 204 ? null : await response.json();
  };

  export default apiCall