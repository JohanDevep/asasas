import { useState, useEffect } from "react";
import useAuthToken from "../Token/useAuthToken";

const useListNotificacion = () => {
    const { token } = useAuthToken();
    const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [imagen, setImagen] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [reminderNotifications, setReminderNotifications] = useState([]);
  const [profileNotifications, setProfileNotifications] = useState([]);
  const [emailNotifications, setEmailNotifications] = useState([]);
  

    useEffect(() => {
        const fetchUserData = async () => {
          try {
            if (!token) {
              throw new Error("No hay token de autenticación.");
            }
    
            const response = await fetch(
              "https://www.sigef.asesores360.com.co/api/V1/usuario/perfil",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );
            if (response.ok) {
              const userData = await response.json();
              const { nombre, apellido, email, imagen } = userData || {};
              setUserName(`${nombre} ${apellido}`);
              setEmail(email);
              setImagen(imagen);
            } else {
              console.error("Error al obtener los datos:", response.status);
            }
          } catch (error) {
            console.error("Error al obtener los datos del usuario:", error);
          }
        };
    
        const fetchNotifications = async () => {
          try {
            if (!token) {
              throw new Error("No hay token de autenticación.");
            }
    
            const response = await fetch(
              "https://www.sigef.asesores360.com.co/notificaciones-inquietudes",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );
            if (response.ok) {
              const data = await response.json();
              setNotifications(data);
            } else {
              console.error(
                "Error al obtener las notificaciones:",
                response.status
              );
            }
          } catch (error) {
            console.error("Error al obtener las notificaciones:", error);
          }
        };

        const fetchReminderNotifications = async () => {
            try {
              if (!token) {
                throw new Error("No hay token de autenticación.");
              }
      
              const response = await fetch("https://www.sigef.asesores360.com.co/notificaciones-recordatorios", {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              });
              if (response.ok) {
                const data = await response.json();
                setReminderNotifications(data);
                
              } else {
                console.error("Error al obtener las notificaciones de recordatorio:", response.status);
              }
            } catch (error) {
              console.error("Error al obtener las notificaciones de recordatorio:", error);
            }
          };

          const fetchProfileNotifications = async () => {
            try {
              if (!token) {
                throw new Error("No hay token de autenticación.");
              }
      
              const response = await fetch("https://www.sigef.asesores360.com.co/notificaciones-perfil", {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              });
              if (response.ok) {
                const data = await response.json();
                setProfileNotifications(data);
                
              } else {
                console.error("Error al obtener las notificaciones de recordatorio:", response.status);
              }
            } catch (error) {
              console.error("Error al obtener las notificaciones de recordatorio:", error);
            }
          };
          const fetchEmailNotifications = async () => {
            try {
              if (!token) {
                throw new Error("No hay token de autenticación.");
              }
      
              const response = await fetch(
                "https://www.sigef.asesores360.com.co/notificaciones-correos",
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              );
              if (response.ok) {
                const data = await response.json();
                setEmailNotifications(data);
              } else {
                console.error(
                  "Error al obtener las notificaciones:",
                  response.status
                );
              }
            } catch (error) {
              console.error("Error al obtener las notificaciones:", error);
            }
          };

    
        fetchUserData();
        fetchNotifications();
        fetchReminderNotifications();
        fetchProfileNotifications();
        fetchEmailNotifications();
      }, [token, setNotifications]);

      

  return { userName, email, imagen, notifications, reminderNotifications, profileNotifications, emailNotifications };
}

export default useListNotificacion
