import useAuthToken from "../Token/useAuthToken";
import { toast } from "react-toastify";

const useDescargarFacturasVendedores = () => {
    const { token } = useAuthToken();

    const handleDownloadExcel = async (ciudad,filtro,anio,tipo="vendedores") => {
      const tipoString = typeof tipo === 'string' ? tipo : "vendedores";
      let url = "https://www.sigef.asesores360.com.co/soporte/descargar-excel";
      if (ciudad) {
        url += `?ciudad=${ciudad}`;
      }
      if (filtro) {
        url += ciudad ? `&filtro=${filtro}` : `?filtro=${filtro}`;
      }
      if (anio) {
        url += ciudad ? `&anio=${anio}` : `?anio=${anio}`;
      }
      if (tipoString) {
        url += ciudad ? `&tipo=${tipoString}` : `?tipo=${tipoString}`;
      }
        
    
        try {
          const response = await fetch(
            url,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          
          if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(
              errorMessage || "No se pudo descargar el archivo Excel."
            );
          }
    
          const blob = await response.blob();
          const contentDisposition = response.headers.get("Content-Disposition");
          const fileNameMatch = contentDisposition && contentDisposition.match(/filename="?([^"]+)"?/);
          const fileName = fileNameMatch ? fileNameMatch[1] : "datos_soportes_vendedores.xlsx";

    
          
          if (window.showSaveFilePicker) {
            const handle = await window.showSaveFilePicker({
              suggestedName: fileName,
              types: [
                {
                  description: 'Excel files',
                  accept: { 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'] },
                },
              ],
            });
            const writableStream = await handle.createWritable();
            await writableStream.write(blob);
            await writableStream.close();
            toast.success("El excel se ha descargado correctamente  .");
          } else {
            
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
            toast.success("El excel se ha descargado correctamente .");
          }
        } catch (error) {
          console.error("Error al descargar el archivo Excel:", error);
          toast.error("Hubo un problema al descargar el archivo Excel.");
        }
      };
  return { handleDownloadExcel };
}

export default useDescargarFacturasVendedores
