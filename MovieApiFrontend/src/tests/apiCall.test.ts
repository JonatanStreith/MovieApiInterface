import {describe, it, expect, vi} from 'vitest';
import apiCall from '../functions/apiCall.ts';

const fetchMock = vi.fn();        // typen är Mock → har alla mock-metoder
vi.stubGlobal('fetch', fetchMock); // runtime: globalThis.fetch === fetchMock

const token ="";
const onLogout = () => ({});

describe('Making an API call', async () => {

    //Arrange
    const value = { id: 10, name: 'David Tennant', birthYear: 1971 }
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => (value)
    });

    //Act
    const data = await apiCall(onLogout, token, '/v1/actors/10');
  
    it('Should return a response when calling an api', ()=> {
    
      //Assert
      expect(data).toBe(value)
    });

    it('Should fetch from the right API', () => {

      //Assert
      expect(fetch).toHaveBeenCalledWith('https://localhost:7027/api/v1/actors/10', 
     {headers: {
       "Content-Type": "application/json"}
     })

    })

});