import React, { useEffect, useState } from "react";
import useListSeguimiento from "../../../hook/Seguimiento/useListSeguimiento";

const Tabla = () => {
  const { consorcios, listConsorcios } = useListSeguimiento(); 
  const [modalVisible, setModalVisible] = useState(false); 
  const [filteredData, setFilteredData] = useState([]); 
  const [modalTitle, setModalTitle] = useState(""); 

  useEffect(() => {
    listConsorcios();
  }, [listConsorcios]);

  const handleCantidadClick = (tipo) => {
    let filtered = [];

    switch (tipo) {
      case "Oficio persuasivo":
        filtered = consorcios.filter(
          (item) => item.oficioPersuasivoParaDeclarar
        );
        setModalTitle("Oficio persuasivo pendientes por enviar");
        break;
      case "Emplazamiento para declarar":
        filtered = consorcios.filter((item) => item.emplazamientoParaDeclarar);
        setModalTitle("Emplazamiento para declarar pendientes por enviar");
        break;
      case "Resolución sanción":
        filtered = consorcios.filter(
          (item) => item.resolucionSancionPorNoDeclarar
        );
        setModalTitle(
          "Resolución sanción por no declarar pendientes por enviar"
        );
        break;
      case "Liquidación de aforo":
        filtered = consorcios.filter((item) => item.liquidacionDeAforo);
        setModalTitle("Liquidación de aforo pendientes por enviar");
        break;
      case "Medidas cautelares":
        filtered = consorcios.filter((item) => item.medidasCautelares);
        setModalTitle("Medidas cautelares y cobranzas pendientes por enviar");
        break;
      default:
        filtered = [];
    }

    setFilteredData(filtered); 
    setModalVisible(true); 
  };

  return (
    <div className="bg-gray-100 mt-6 p-4 rounded-lg shadow-md">
      <h2 className="font-bold text-lg text-center mb-4">
        PENDIENTE POR EJECUTAR
      </h2>
      <table className="table-auto w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 uppercase text-sm">
            <th className="border-b-2 border-gray-300 px-6 py-3 text-left font-semibold">
              Descripción
            </th>
            <th className="border-b-2 border-gray-300 px-6 py-3 text-center font-semibold">
              Cantidad
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white hover:bg-gray-100 transition-colors duration-200">
            <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
              Oficio persuasivo pendientes por enviar
            </td>
            <td
              className="px-6 py-3 border-b border-gray-300 flex justify-center items-center cursor-pointer"
              onClick={() => handleCantidadClick("Oficio persuasivo")}
            >
              <span className="w-8 h-8 bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-full flex items-center justify-center font-bold hover:shadow-lg hover:scale-110 transition-all duration-300">
                {consorcios.filter((item) => item.oficioPersuasivoParaDeclarar)
                  .length || 0}
              </span>
            </td>
          </tr>
          <tr className="bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
            <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
              Emplazamiento para declarar pendientes por enviar
            </td>
            <td
              className="px-6 py-3 border-b border-gray-300 flex justify-center items-center cursor-pointer"
              onClick={() => handleCantidadClick("Emplazamiento para declarar")}
            >
              <span className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-full flex items-center justify-center font-bold hover:shadow-lg hover:scale-110 transition-all duration-300">
                {consorcios.filter((item) => item.emplazamientoParaDeclarar)
                  .length || 0}
              </span>
            </td>
          </tr>
          <tr className="bg-white hover:bg-gray-100 transition-colors duration-200">
            <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
              Resolución sanción por no declarar pendientes por enviar
            </td>
            <td
              className="px-6 py-3 border-b border-gray-300 flex justify-center items-center cursor-pointer"
              onClick={() => handleCantidadClick("Resolución sanción")}
            >
              <span className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-full flex items-center justify-center font-bold hover:shadow-lg hover:scale-110 transition-all duration-300">
                {consorcios.filter(
                  (item) => item.resolucionSancionPorNoDeclarar
                ).length || 0}
              </span>
            </td>
          </tr>
          <tr className="bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
            <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
              Liquidación de aforo pendientes por enviar
            </td>
            <td
              className="px-6 py-3 border-b border-gray-300 flex justify-center items-center cursor-pointer"
              onClick={() => handleCantidadClick("Liquidación de aforo")}
            >
              <span className="w-8 h-8 bg-gradient-to-r from-red-400 to-red-600 text-white rounded-full flex items-center justify-center font-bold hover:shadow-lg hover:scale-110 transition-all duration-300">
                {consorcios.filter((item) => item.liquidacionDeAforo).length ||
                  0}
              </span>
            </td>
          </tr>
          <tr className="bg-white hover:bg-gray-100 transition-colors duration-200">
            <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
              Medidas cautelares y cobranzas pendientes por enviar
            </td>
            <td
              className="px-6 py-3 border-b border-gray-300 flex justify-center items-center cursor-pointer"
              onClick={() => handleCantidadClick("Medidas cautelares")}
            >
              <span className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-600 text-white rounded-full flex items-center justify-center font-bold hover:shadow-lg hover:scale-110 transition-all duration-300">
                {consorcios.filter((item) => item.medidasCautelares).length ||
                  0}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      {modalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-3/4">
            <div className="bg-gradient-to-r bg-primary text-white rounded-t-xl p-4">
              <h3 className="text-2xl font-semibold">{modalTitle}</h3>
            </div>
            <div className="p-6">
              <table className="table-auto w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-100 text-gray-600">
                    <th className="border-b-2 border-gray-300 px-6 py-3 text-left font-semibold">
                      Contribuyente
                    </th>
                    <th className="border-b-2 border-gray-300 px-6 py-3 text-left font-semibold">
                      NIT
                    </th>
                    <th className="border-b-2 border-gray-300 px-6 py-3 text-left font-semibold">
                      Año
                    </th>
                    <th className="border-b-2 border-gray-300 px-6 py-3 text-left font-semibold">
                      Fecha
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr
                      key={index}
                      className={
                        index % 2 === 0
                          ? "bg-gray-50 hover:bg-gray-100"
                          : "bg-white hover:bg-gray-100"
                      }
                    >
                      <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
                        {item.contribuyente}
                      </td>
                      <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
                        {item.nit}
                      </td>
                      <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
                        {item.fecha}
                      </td>
                      <td className="px-6 py-3 text-gray-800 border-b border-gray-300">
                        {item.oficioPersuasivoParaDeclarar ||
                          item.emplazamientoParaDeclarar ||
                          item.resolucionSancionPorNoDeclarar ||
                          item.liquidacionDeAforo ||
                          item.medidasCautelares ||
                          "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gray-100 rounded-b-xl p-4 flex justify-end">
              <button
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary transition-all duration-300"
                onClick={() => setModalVisible(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tabla;
