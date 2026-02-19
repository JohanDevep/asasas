import { useState, useEffect } from "react";
import axios from "axios";
import useAuthToken from "../../../../Token/useAuthToken";
const useListSelectsVendedor = () => {
  const [emisores, setEmisores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token } = useAuthToken();
  const [nitEmisores,setNitEmisores] = useState([]);

  useEffect(() => {
    const fetchEmisores = async () => {
      setLoading(true);
     
      
      try {
        const response = await axios.get(`https://www.sigef.asesores360.com.co/factura/nombre-comercial-emisor-todo`, {
          headers: {
            Authorization: `Bearer ${token}`, 
          }
        });
        setEmisores(response.data);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchEmisores();
  }, [ token]);

  useEffect(() => {
    const fetchNitEmisores = async () => {
      setLoading(true);
     
      
      try {
        const response = await axios.get(`https://www.sigef.asesores360.com.co/factura/nit-emisor-todo`, {
          headers: {
            Authorization: `Bearer ${token}`, 
          }
        });
        setNitEmisores(response.data);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchNitEmisores();
  }, [ token]);

  return { emisores,nitEmisores, loading, error };
};

export default useListSelectsVendedor;
