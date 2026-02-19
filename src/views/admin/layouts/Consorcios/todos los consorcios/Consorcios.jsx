import { useState, useEffect } from "react";
import useListConsorcios from "../../../../hook/Consorcios/useListConsorcios";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import HighlightedText from "../../../../../utils/HighlightedText";

const Consorcios = () => {

  const { facturas, totalSuma, totalFacturas, listarFacturasExcluyendoCiudad } = useListConsorcios();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery] = useState("");
  const [anioSeleccionado, setAnioSeleccionado] = useState("");
  const itemsPerPage = 100;

  const totalPages = Math.ceil(totalFacturas / itemsPerPage);

 useEffect(() => {
  listarFacturasExcluyendoCiudad({
    page: currentPage - 1,
    size: itemsPerPage,
    anio: anioSeleccionado
  });
}, [currentPage, listarFacturasExcluyendoCiudad, anioSeleccionado]);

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
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-bold text-3xl text-blue-800">📄 Todas las facturas No vinculadas al municipio</h1>
        <div className="font-bold text-lg text-gray-700">💰 Total: ${totalSuma}</div>
      </div>

      <div className="flex flex-wrap justify-between mb-4 items-center gap-4">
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

        <div className="flex items-center gap-2">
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
      </div>

      <div className="overflow-x-auto rounded-xl shadow-lg">
        <table className="min-w-full table-auto border-collapse bg-white text-sm">
          <thead>
            <tr className="bg-blue-700 text-white">
              <th className="px-4 py-2">#</th>
              <th className="px-4 py-2">Fecha</th>
              <th className="px-4 py-2">CUFE</th>
              <th className="px-4 py-2">Nombre Comercial vendedor</th>
              <th className="px-4 py-2">NIT vendedor</th>
              <th className="px-4 py-2">Departamento vendedor</th>
              <th className="px-4 py-2">Municipio vendedor</th>
              <th className="px-4 py-2">Dirección vendedor</th>
              <th className="px-4 py-2">Correo vendedor</th>
              <th className="px-4 py-2">Teléfono vendedor</th>
              <th className="px-4 py-2">Comprador</th>
              <th className="px-4 py-2">Documento comprador</th>
              <th className="px-4 py-2">Departamento comprador</th>
              <th className="px-4 py-2">Municipio comprador</th>
              <th className="px-4 py-2">Dirección comprador</th>
              <th className="px-4 py-2">Correo comprador</th>
              <th className="px-4 py-2">Teléfono comprador</th>
              <th className="px-4 py-2">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {facturas.length === 0 ? (
              <tr>
                <td colSpan="18" className="text-center text-red-500 py-6">
                  No hay facturas disponibles en esta página.
                </td>
              </tr>
            ) : (
              facturas.map((factura, index) => (
                <tr
                  key={factura.id}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="border px-4 py-2 text-center">
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </td>
                  <td className="border px-4 py-2 text-center">{factura.fechaEmision}</td>
                  <td className="border px-4 py-2 text-center">{factura.codigoUnico}</td>
                  <td className="border px-4 py-2">
                    <HighlightedText text={factura.nombreComercialEmisor} highlight={searchQuery} />
                  </td>
                  <td className="border px-4 py-2 text-center">
                    <HighlightedText text={factura.nitEmisor} highlight={searchQuery} />
                  </td>
                  <td className="border px-4 py-2 text-center">{factura.departamentoEmisor}</td>
                  <td className="border px-4 py-2 text-center">{factura.municipioEmisor}</td>
                  <td className="border px-4 py-2 text-center">{factura.direccionEmisor}</td>
                  <td className="border px-4 py-2 text-center">{factura.correoEmisor}</td>
                  <td className="border px-4 py-2 text-center">{factura.telefonoEmisor}</td>
                  <td className="border px-4 py-2 text-center">{factura.nombreAdquiriente}</td>
                  <td className="border px-4 py-2 text-center">{factura.numeroDocumentoAdquiriente}</td>
                  <td className="border px-4 py-2 text-center">{factura.departamentoAdquiriente}</td>
                  <td className="border px-4 py-2 text-center">{factura.municipioAdquiriente}</td>
                  <td className="border px-4 py-2 text-center">{factura.direccionAdquiriente}</td>
                  <td className="border px-4 py-2 text-center">{factura.correoAdquiriente}</td>
                  <td className="border px-4 py-2 text-center">{factura.telefonoAdquiriente}</td>
                  <td className="border px-4 py-2 text-center">${factura.subtotal}</td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr className="bg-blue-100 font-bold">
              <td colSpan="17" className="text-right px-4 py-3">Total</td>
              <td className="px-4 py-3 text-center">${totalSuma}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default Consorcios;
