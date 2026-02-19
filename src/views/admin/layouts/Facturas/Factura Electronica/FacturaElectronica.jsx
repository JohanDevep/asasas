import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { RiFileExcel2Line } from "react-icons/ri";
import "react-toastify/dist/ReactToastify.css";
import useAuthToken from "../../../../hook/Token/useAuthToken";

const ImportarFacturasCSV = () => {
  const { token } = useAuthToken();
  const [csvFile, setCsvFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file || !file.name.endsWith(".csv")) {
      toast.error("Por favor, selecciona un archivo CSV válido.");
      return;
    }
    setCsvFile(file);
  };

  const handleUpload = async () => {
    if (!csvFile) {
      toast.error("Por favor, selecciona un archivo CSV primero.");
      return;
    }

    if (!token) {
      toast.error(
        "No se encontró el token de autorización en el localStorage."
      );
      return;
    }

    const formData = new FormData();
    formData.append("archivoExcel", csvFile);

    try {
      const response = await fetch(
        "https://www.sigef.asesores360.com.co/pdf/extraer-excel",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const resultText = await response.text();

      if (!response.ok) {
        throw new Error(resultText || "Error al subir el archivo CSV.");
      }

      toast.success(resultText);
      setCsvFile(null);
    } catch (error) {
      console.error("Error:", error);
      toast.error(error.message);
    }
  };

  return (
    <div className="p-8">
      <h1 className="font-bold text-3xl text-secundary mb-6">
        Importar Facturas desde CSV
      </h1>

      <div className="bg-tertiary-100 p-6 rounded-xl shadow-xl w-full max-w-xl mx-auto">
        <p className="text-center font-semibold mb-4">
          Selecciona el archivo CSV de facturas para subirlo al sistema
        </p>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="mb-4"
        />

        {csvFile && (
          <p className="text-center text-sm text-gray-600 mb-4">
            Archivo seleccionado: <strong>{csvFile.name}</strong>
          </p>
        )}

        <div className="flex justify-center">
          <button
            onClick={handleUpload}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded shadow-md transition-all duration-300"
          >
            Subir CSV <RiFileExcel2Line />
          </button>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default ImportarFacturasCSV;
