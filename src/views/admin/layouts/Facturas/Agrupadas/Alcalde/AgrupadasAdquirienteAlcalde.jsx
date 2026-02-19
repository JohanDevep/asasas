import useListFacturasAdquiriente from "../../../../../hook/Facturas/Adquiriente y emisor/adquiriente/Agrupadas/Alcalde/useListFacturasAdquiriente";
import { useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";
import { MdOutlineGroup } from "react-icons/md";
import HighlightedText from "../../../../../../utils/HighlightedText";
import {
  RiSearchLine,
  RiDownloadLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
} from "react-icons/ri";
import useListSelectsEmisor from "../../../../../hook/Facturas/Adquiriente y emisor/adquiriente/Agrupadas/useListSelectsEmisor";
import useDescargarFacturas from "../../../../../hook/Facturas/Adquiriente y emisor/adquiriente/Agrupadas/Alcalde/useDescargarFacturas";
import useAuthToken from "../../../../../hook/Token/useAuthToken";
import Select from "react-select";

const AgrupadasAdquirienteAlcalde = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 100;
  const { facturas, totalSuma, fetchFacturas } = useListFacturasAdquiriente();
  const [selectedAnio, setSelectedAnio] = useState("");
  const [setFacturasDisponibles] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { token } = useAuthToken();
  const [resetAnio, setResetAnio] = useState(false);
  const { handleDownloadExcel } = useDescargarFacturas();
  const { emisores, nitEmisores } = useListSelectsEmisor();

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = facturas.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    fetchFacturas({ anio: selectedAnio });
  }, [fetchFacturas, selectedAnio]);

  const handleDownload = () => {
    handleDownloadExcel("", searchQuery, selectedAnio);
  };

  const handleDownloadFacturasIndividuales = async (factura) => {
    try {
      if (!factura?.nitEmisor || !factura?.fechaEmision) {
        toast.error("Faltan datos para descargar las facturas.");
        return;
      }

      const url = new URL(
        "https://www.sigef.asesores360.com.co/factura/descargar-excel-facturas-individuales"
      );
      const params = new URLSearchParams();
      params.append("filtros", factura.nitEmisor);
      params.append("anios", factura.fechaEmision); // o factura.fechaEmision si se llama así
      url.search = params.toString();

      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "No se pudo descargar el Excel.");
      }

      let fileName = `facturas_individuales_${factura.nitEmisor}_${factura.fechaEmision}.xlsx`;
      const contentDisposition = response.headers.get("Content-Disposition");
      if (contentDisposition) {
        const matches = /filename="?([^"]+)"?/.exec(contentDisposition);
        if (matches && matches[1]) {
          fileName = matches[1];
        }
      }

      const blob = await response.blob();
      const urlBlob = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = urlBlob;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(urlBlob);

      toast.success("Facturas individuales descargadas correctamente.");
    } catch (error) {
      console.error("Error al descargar facturas individuales:", error);
      toast.error("Error al descargar las facturas.");
    }
  };

  const handleDownloadExcelComprador = async (factura) => {
    try {
      const url = new URL(
        "https://www.sigef.asesores360.com.co/factura/descargar-excel-compradores-por-emisor"
      );
      const params = new URLSearchParams();

      // Validar campos necesarios
      if (!factura?.nitEmisor || !factura?.fechaEmision) {
        toast.error("Faltan datos para descargar esta factura.");
        return;
      }

      // Enviar solo el NIT y el año de la fila
      params.append("filtros", factura.nitEmisor);
      params.append("anios", factura.fechaEmision);

      url.search = params.toString();

      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "No se pudo descargar el Excel.");
      }

      // Establecer nombre dinámico si el servidor no lo envía
      let fileName = `compradores_${factura.nitEmisor}_${factura.fechaEmision}.xlsx`;

      // Si el servidor lo envía en el header, lo respetamos
      const contentDisposition = response.headers.get("Content-Disposition");
      if (contentDisposition) {
        const matches = /filename="?([^"]+)"?/.exec(contentDisposition);
        if (matches && matches[1]) {
          fileName = matches[1];
        }
      }

      const blob = await response.blob();
      const urlBlob = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = urlBlob;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(urlBlob);

      toast.success("El Excel se ha descargado correctamente.");
    } catch (error) {
      console.error("Error al descargar Excel:", error);
      toast.error("Error al descargar el Excel.");
    }
  };

  return (
    <div>
      <div className="xl:flex justify-around">
        <h1 className="font-bold text-3xl text-secundary">
          Comprador Ubicado en el Municipio
        </h1>
      
      </div>

      {facturas.length === 0 && (
        <p className="text-red-500">
          No hay facturas disponibles para la ciudad seleccionada.
        </p>
      )}

      {facturas.length > 0 && (
        <>
          <div className="flex  justify-between">
            <div className="flex">
              <div className="flex justify-center mt-4">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 cursor-pointer rounded-md shadow-2xl text-white font-semibold bg-gradient-to-r from-secundary via-[#457ded] to-[#123abb] hover:shadow-xl hover:shadow-secundary hover:scale-105 duration-300 hover:from-secundary hover:to-[#042cb3] disabled:opacity-50"
                >
                  <RiArrowLeftSLine />
                </button>
                <span className="mt-2 text-sm">{`Página ${currentPage} de ${Math.ceil(
                  facturas.length / itemsPerPage
                )}`}</span>
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={
                    currentPage === Math.ceil(facturas.length / itemsPerPage)
                  }
                  className="p-2 cursor-pointer rounded-md shadow-2xl text-white font-semibold bg-gradient-to-r from-secundary via-[#457ded] to-[#123abb] hover:shadow-xl hover:shadow-secundary hover:scale-105 duration-300 hover:from-secundary hover:to-[#042cb3] disabled:opacity-50"
                >
                  <RiArrowRightSLine />
                </button>
              </div>
            </div>
            <div className="items-center  mt-2  flex justify-end font-bold">
              <p>Total facturas: ${totalSuma}</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="table-auto w-full mt-2">
              <thead>
                <tr>
                  <th className="px-4 py-2 bg-secundary text-white">#</th>
                  <th className="px-4 py-2 bg-secundary text-white">
                    Fecha <br />
                    <select
                      value={selectedAnio}
                      onChange={(e) => setSelectedAnio(e.target.value)}
                      className="bg-white text-black border border-gray-400 rounded-md px-2 py-1"
                    >
                      <option value="">Todos los años</option>
                      <option value="2022">2022</option>
                      <option value="2023">2023</option>
                      <option value="2024">2024</option>
                    </select>
                  </th>
                  <th className="px-4 py-2 bg-secundary text-white">
                    Nombre o Razón Social del Vendedor
                  </th>
                  <th className="px-4 py-2 bg-secundary text-white">
                    Nit del Vendedor
                  </th>

                  <th className="px-4 py-2 bg-secundary text-white">
                    Total Vendedor
                  </th>
                  <th className="px-4 py-2 bg-secundary text-white">
                    Discriminado por Comprador
                  </th>
                  <th className="px-4 py-2 bg-secundary text-white">
                    Discriminado factura por Comprador
                  </th>
                </tr>
              </thead>
              <tbody>
                {facturas.length > 0 ? (
                  currentItems.map((factura, index) => {
                    return (
                      <tr key={index} className="bg-gray-100 whitespace-nowrap">
                        <td className="border px-4 py-2 text-center">
                          {indexOfFirstItem + index + 1}
                        </td>
                        <td className="border px-4 text-center">
                          {factura.fechaEmision}
                        </td>{" "}
                        <td className="border px-4 text-center">
                          <HighlightedText
                            text={factura.nombreComercialEmisor}
                            highlight={searchQuery}
                          />
                        </td>
                        <td className="border px-4 text-center">
                          {factura.nitEmisor}
                        </td>
                        <td className="border px-4 py-2 text-center">
                          ${factura.subtotal}
                        </td>
                        <td className="border px-4 py-2 text-center">
                          <div className="grid justify-center">
                            <div>
                              <button
                                onClick={() =>
                                  handleDownloadExcelComprador(factura)
                                }
                                className="flex justify-center items-center gap-2 w-8 h-8 cursor-pointer rounded-md shadow-2xl text-white font-semibold bg-gradient-to-r from-[#61e44a] via-[#04f518] to-[#0be816] hover:shadow-xl hover:shadow-red-500 hover:scale-105 duration-300 hover:from-[#be123c] hover:to-[#fb7185]"
                              >
                                <RiDownloadLine className="h-6 w-6" />
                              </button>
                            </div>
                          </div>
                        </td>
                        <td className="border px-4 py-2 text-center">
                          <div className="grid justify-center">
                            <div>
                              <button
                                onClick={() =>
                                  handleDownloadFacturasIndividuales(factura)
                                }
                                className="flex justify-center items-center gap-2 w-8 h-8 cursor-pointer rounded-md shadow-2xl text-white font-semibold bg-gradient-to-r from-[#fb7185] via-[#e11d48] to-[#be123c] hover:shadow-xl hover:shadow-red-500 hover:scale-105 duration-300 hover:from-[#be123c] hover:to-[#fb7185]"
                              >
                                <MdOutlineGroup className="h-6 w-6" />
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-4 text-red-500">
                      {selectedAnio
                        ? "No hay facturas para el año seleccionado."
                        : "Esta ciudad no tiene facturas."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default AgrupadasAdquirienteAlcalde;
