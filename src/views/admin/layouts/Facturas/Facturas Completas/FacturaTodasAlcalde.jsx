import { useState, useEffect } from "react";
import HighlightedText from "../../../../../utils/HighlightedText";
import {
  RiDownloadLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiSearchLine,
} from "react-icons/ri";
import useListTodasAlcalde from "../../../../hook/Facturas/Factura Completa/alcalde/useListTodasAlcalde";
import useDescargarTodasAlcalde from "../../../../hook/Facturas/Factura Completa/alcalde/useDescargarTodasAlcalde";
import { toast } from "react-toastify";
import useAgregarConsorcios from "../../../../hook/Consorcios/useAgregarConsorcios";
import useAgregarOtroTipo from "../../../../hook/Consorcios/useAgregarOtroTipo";

const FacturaTodasAlcalde = () => {
  const {
    facturas,
    fetchFacturas,
    totalFacturas,
    fetchFacturasPorNit,
    totalSuma,
  } = useListTodasAlcalde();
  const { handleDownloadExcel } = useDescargarTodasAlcalde();

  const [anioSeleccionado, setAnioSeleccionado] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 100;
  const totalPages = Math.ceil(totalFacturas / itemsPerPage);
  const [nitFiltro, setNitFiltro] = useState("");
  const [isSearchingByNit, setIsSearchingByNit] = useState(false);

  const { agregarConsorcio, isLoading } = useAgregarConsorcios();
  const { agregarOtroTipo, isCargando } = useAgregarOtroTipo();

  useEffect(() => {
    if (!isSearchingByNit) {
      fetchFacturas(currentPage, itemsPerPage, anioSeleccionado);
    }
  }, [anioSeleccionado, currentPage, isSearchingByNit]);

  const handleSearch = () => {
    if (nitFiltro) {
      fetchFacturasPorNit(nitFiltro);
      setIsSearchingByNit(true);
    } else {
      fetchFacturas(currentPage, itemsPerPage, anioSeleccionado);
      setIsSearchingByNit(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePageInput = (e) => {
    e.preventDefault();
    const inputPage = parseInt(e.target.pageInput.value);
    if (!isNaN(inputPage) && inputPage > 0 && inputPage <= totalPages) {
      setCurrentPage(inputPage);
    }
    e.target.reset();
  };
  const handleCambioAnio = (e) => {
    setAnioSeleccionado(e.target.value);
    setCurrentPage(1);
    setIsSearchingByNit(false);
  };

  return (
    <div>
      <div className="xl:flex justify-between">
        <h1 className="font-bold text-3xl text-secundary">
          Todas las facturas
        </h1>

    
      </div>

      {/* <div className="mt-4 flex items-center gap-4">
        <input
          type="number"
          value={nitFiltro}
          onChange={(e) => setNitFiltro(e.target.value)}
          placeholder="Buscar por NIT"
          onKeyDown={handleKeyDown}
          className="rounded shadow px-3 py-1 border border-gray-300"
        />
      
        <button
          onClick={() => {
            if (!nitFiltro.trim()) {
              toast.info(
                "Por favor, ingrese un NIT antes de agregar un consorcio."
              );
              return;
            }
            agregarConsorcio(nitFiltro);
          }}
          className="px-4 py-2 rounded bg-green-600 text-white font-semibold"
        >
          {isLoading ? "Agregando..." : "Agregar Consorcio"}
        </button>
        <button
          onClick={() => {
            if (!nitFiltro.trim()) {
              toast.info(
                "Por favor, ingrese un NIT antes de agregar otro tipo."
              );
              return;
            }
            agregarOtroTipo(nitFiltro);
          }}
          className="px-4 py-2 rounded bg-yellow-500 text-white font-semibold"
        >
          {isCargando ? "Agregando..." : "Agregar Otro Tipo"}
        </button>
      </div> */}

      <div className="mt-4 flex justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="p-2 px-4 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 disabled:opacity-50"
          >
            <RiArrowLeftSLine /> Anterior
          </button>

          <span className="text-sm font-semibold text-gray-600">
            Página {currentPage} de {totalPages}
          </span>

          <button
            onClick={handleNextPage}
            disabled={currentPage >= totalPages}
            className="p-2 px-4 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 disabled:opacity-50"
          >
            Siguiente <RiArrowRightSLine />
          </button>

          <form onSubmit={handlePageInput} className="flex items-center gap-2">
            <label htmlFor="pageInput" className="text-sm font-medium">
              Ir a página:
            </label>
            <input
              type="number"
              name="pageInput"
              id="pageInput"
              min="1"
              max={totalPages}
              className="w-20 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ej: 3"
            />
            <button
              type="submit"
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Ir
            </button>
          </form>
        </div>

        <div className="font-bold text-right">
          Total facturas: $
          {Number(String(totalSuma).replace(/\./g, "")).toLocaleString("es-CO")}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <label htmlFor="anio" className="text-sm font-semibold">
          Filtrar por año:
        </label>
        <select
          id="anio"
          name="anio"
          className="border border-gray-300 rounded px-2 py-1 text-sm"
          value={anioSeleccionado}
          onChange={handleCambioAnio}
        >
          <option value="">Todos</option>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
        </select>
      </div>
      <table className="table-auto w-full mt-6">
        <thead>
          <tr>
            <th className="px-4 py-2 bg-secundary text-white">#</th>
            <th className="px-4 py-2 bg-secundary text-white">Fecha</th>
            <th className="px-4 py-2 bg-secundary text-white">Factura</th>
            <th className="px-4 py-2 bg-secundary text-white">CUFE</th>
            <th className="px-4 py-2 bg-secundary text-white">
              Nombre Comercial
            </th>
            <th className="px-4 py-2 bg-secundary text-white">NIT</th>
            <th className="px-4 py-2 bg-secundary text-white">
              Departamento vendedor
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Municipio vendedor
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Dirección vendedor
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Correo vendedor
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Teléfono vendedor
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Comprador
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              # Documento comprador
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Departamento comprador
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Municipio comprador
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Dirección comprador
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Correo comprador
            </th>
            <th className="px-4 py-2 bg-secundary text-white">
              Teléfono comprador
            </th>
            <th className="px-4 py-2 bg-secundary text-white">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {facturas.length === 0 ? (
            <tr>
              <td colSpan="19" className="px-4 py-2 text-center text-red-500">
                No hay facturas disponibles
              </td>
            </tr>
          ) : (
            facturas.map((factura, index) => (
              <tr
                key={factura.id}
                className={index % 2 === 0 ? "bg-gray-100" : "bg-white"}
              >
                <td className="border px-4 py-2 text-center">
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.fechaEmision}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.nombreFactura}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.codigoUnico}
                </td>
                <td className="border px-4 py-2">
                  <HighlightedText
                    text={factura.nombreComercialEmisor}
                    highlight={""}
                  />
                </td>
                <td className="border px-4 py-2 text-center">
                  <HighlightedText text={factura.nitEmisor} highlight={""} />
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.departamentoEmisor}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.municipioEmisor}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.direccionEmisor}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.correoEmisor}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.telefonoEmisor}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.nombreAdquiriente}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.numeroDocumentoAdquiriente}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.departamentoAdquiriente}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.municipioAdquiriente}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.direccionAdquiriente}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.correoAdquiriente}
                </td>
                <td className="border px-4 py-2 text-center">
                  {factura.telefonoAdquiriente}
                </td>
                <td className="border px-4 py-2 text-center">
                  ${Number(factura.subtotal).toLocaleString("es-CO")}
                </td>
              </tr>
            ))
          )}
        </tbody>
        <tfoot>
          <tr>
            <th
              colSpan="18"
              className="text-right px-4 py-2 bg-secundary text-white"
            >
              Total:
            </th>
            <th className="border px-4 py-2">
              $
              {Number(String(totalSuma).replace(/\./g, "")).toLocaleString(
                "es-CO"
              )}
            </th>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default FacturaTodasAlcalde;
