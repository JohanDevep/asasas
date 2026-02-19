import { useState, useCallback, useEffect } from "react";
import useAuthToken from "../Token/useAuthToken";

const useListOtrosTipos = () => {
  const { token } = useAuthToken();
  const [consorcios, setConsorcios] = useState([]);

  const [nombresComerciales, setNombresComerciales] = useState([]);
  const [telefonosAdquirientes, setTelefonosAdquirientes] = useState([]);
  const [correosAdquirientes, setCorreosAdquirientes] = useState([]);
  const [direccionesAdquirientes, setDireccionesAdquirientes] = useState([]);
  const [municipiosAdquirientes, setMunicipiosAdquirientes] = useState([]);
  const [departamentosAdquirientes, setDepartamentosAdquirientes] = useState([]);
  const [numerosDocumentoAdquirientes, setNumerosDocumentoAdquirientes] = useState([]);
  const [nombresAdquirientes, setNombresAdquirientes] = useState([]);
  const [nitsEmisores, setNitsEmisores] = useState([]);
  const [telefonosEmisores, setTelefonosEmisores] = useState([]);
  const [correosEmisores, setCorreosEmisores] = useState([]);
  const [direccionesEmisores, setDireccionesEmisores] = useState([]);
  const [municipiosEmisores, setMunicipiosEmisores] = useState([]);
  const [departamentosEmisores, setDepartamentosEmisores] = useState([]);
    
  const fetchData = async (url, setter) => {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Error al obtener los datos");
      }

      const data = await response.json();
      setter(data);
    } catch (error) {
      console.error(`Error en fetchData desde ${url}:`, error);
    }
  };

  const listConsorcios = useCallback(async (params) => {
    try {
      const url = new URL("https://www.sigef.asesores360.com.co/otrotipo/listarnuevoaver");
      const queryParams = new URLSearchParams(params);
      url.search = queryParams.toString();

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }
      const data = await response.json();
      setConsorcios(data.facturas || data);
    } catch (error) {
      console.error("Error en listConsorcios:", error);
      setConsorcios([]);
    }
  }, [token]);

  
  useEffect(() => {
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/nombreComercialEmisor", setNombresComerciales);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/telefonoAdquiriente", setTelefonosAdquirientes);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/correoAdquiriente", setCorreosAdquirientes);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/direccionAdquiriente", setDireccionesAdquirientes);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/municipioAdquiriente", setMunicipiosAdquirientes);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/departamentoAdquiriente", setDepartamentosAdquirientes);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/numeroDocumentoAdquiriente", setNumerosDocumentoAdquirientes);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/nombreAdquiriente", setNombresAdquirientes);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/nitEmisor", setNitsEmisores);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/telefonoEmisor", setTelefonosEmisores);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/correoEmisor", setCorreosEmisores);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/direccionEmisor", setDireccionesEmisores);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/municipioEmisor", setMunicipiosEmisores);
    fetchData("https://www.sigef.asesores360.com.co/otrotipo/listar/departamentoEmisor", setDepartamentosEmisores);
  }, [token]);

  return {
    consorcios,
    listConsorcios,
    nombresComerciales,
    telefonosAdquirientes,
    correosAdquirientes,
    direccionesAdquirientes,
    municipiosAdquirientes,
    departamentosAdquirientes,
    numerosDocumentoAdquirientes,
    nombresAdquirientes,
    nitsEmisores,
    telefonosEmisores,
    correosEmisores,
    direccionesEmisores,
    municipiosEmisores,
    departamentosEmisores,
  };
};

export default useListOtrosTipos;
