import { useState, useEffect } from "react";
import axios from "axios";
import {toast} from "react-toastify";

const useProfile = () => {
  const [profile, setProfile] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (storedToken) {
      setToken(storedToken);

      const headers = {
        Authorization: `Bearer ${storedToken}`,
      };

      axios
        .get("https://www.sigef.asesores360.com.co/api/V1/usuario/perfil", { headers })
        .then((response) => {
          setProfile(response.data);
        })
        .catch(() => {
          setProfile(null);
        });
    }
  }, []);

  const updateProfile = async (editedProfile) => {
    try {
      const response = await axios.put(
        "https://www.sigef.asesores360.com.co/api/V1/usuario/perfil",
        editedProfile,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      

      if (response.data && response.data.error) {
        throw new Error(response.data.error);
      }

      setProfile(response.data);
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  return { profile, updateProfile };
};

export default useProfile;
