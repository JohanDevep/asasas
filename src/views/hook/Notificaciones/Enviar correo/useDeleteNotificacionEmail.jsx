
import { useState } from "react";
const useDeleteNotificacionEmail = () => {
    
    const [notifications, setNotifications] = useState([]);

    const handleNotificationClickEmail = async (id) => {
        try {
          const token = localStorage.getItem("token");
          if (!token) {
            throw new Error("No hay token de autenticación.");
          }
    
          const response = await fetch(`https://www.sigef.asesores360.com.co/notificaciones-correos/${id}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
    
          if (response.ok) {
            const updatedNotifications = notifications.filter(
              (notification) => notification.id !== id
            );
            setNotifications(updatedNotifications);
             setTimeout(() => {
                  window.location.reload();
                }, 10);
            
            
          } else {
            console.error("Error al eliminar la notificación:", response.status);
          }
        } catch (error) {
          console.error("Error al eliminar la notificación:", error);
        }
      };
    
  return {handleNotificationClickEmail, notifications, setNotifications}
    
  
}

export default useDeleteNotificacionEmail
