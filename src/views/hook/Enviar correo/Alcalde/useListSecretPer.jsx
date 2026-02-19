import useAuthToken from "../../Token/useAuthToken";
import { useState, useCallback } from "react";
const useListSecretPer = () => {
    const { token } = useAuthToken();
    const [users, setUsers] = useState([]);
  
    const fetchUsers = useCallback(async () => {
        try {
          let url =`https://www.sigef.asesores360.com.co/correo/usuarios-alcalde`;
          
    
          const response = await fetch(url, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          });
    
          if (!response.ok) {
            throw new Error("Error al obtener las facturas");
          }
    
          const data = await response.json();
          setUsers(data);
        } catch (error) {
          console.error(error);
          setUsers([]); 
        }
      }, [token]);
    return { users, fetchUsers };
  }

export default useListSecretPer
