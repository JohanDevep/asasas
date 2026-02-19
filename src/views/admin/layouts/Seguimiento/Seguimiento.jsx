import { RiAddFill } from "react-icons/ri";
import useListSeguimiento from "../../../hook/Seguimiento/useListSeguimiento";
import useAddSeguimiento from "../../../hook/Seguimiento/useAddSeguimiento";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Seguimiento = () => {
  const { consorcios, listConsorcios } = useListSeguimiento();

  const { addSeguimiento, loading, error } = useAddSeguimiento();

  const [listaContribuyentes, setListaContribuyentes] = useState([]);

  useEffect(() => {
    const fetchContribuyentes = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          "https://www.sigef.asesores360.com.co/contribuyente/lista-todos",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await res.json();
        setListaContribuyentes(data);
      } catch (error) {
        console.error("Error al obtener la lista de contribuyentes", error);
      }
    };

    fetchContribuyentes();
  }, []);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    contribuyente: "",
    nit: "",
    fecha: "",
    oficioPersuasivoParaDeclarar: null,
    emplazamientoParaDeclarar: null,
    resolucionSancionPorNoDeclarar: null,
    liquidacionDeAforo: null,
    medidasCautelares: null,
    recursoDeReconsideracionOCorreccion: null, // 👈 NUEVO
    pazYSalvo: "",
     tipoContri: "",
  });

  useEffect(() => {
    listConsorcios();
  }, [listConsorcios]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const {
      contribuyente,
      nit,
      fecha,
      oficioPersuasivoParaDeclarar,
      emplazamientoParaDeclarar,
      resolucionSancionPorNoDeclarar,
      liquidacionDeAforo,
      medidasCautelares,
      recursoDeReconsideracionOCorreccion, // 👈 NUEVO
      pazYSalvo,
      tipoContri,
    } = formData;
    const today = new Date().toISOString().split("T")[0];

    // ...
    if (
      !contribuyente.trim() ||
      !nit.trim() ||
      !fecha ||
      !oficioPersuasivoParaDeclarar ||
      !emplazamientoParaDeclarar ||
      !resolucionSancionPorNoDeclarar ||
      !liquidacionDeAforo ||
      !medidasCautelares ||
      !recursoDeReconsideracionOCorreccion || // 👈 NUEVO
        !tipoContri ||
      !pazYSalvo
    ) {
      toast.warning("Todos los campos son obligatorios");
      return;
    }

    // Fechas > hoy (si aplica a este campo también)
    if (
      oficioPersuasivoParaDeclarar <= today ||
      emplazamientoParaDeclarar <= today ||
      resolucionSancionPorNoDeclarar <= today ||
      liquidacionDeAforo <= today ||
      medidasCautelares <= today ||
      recursoDeReconsideracionOCorreccion <= today // 👈 NUEVO
    ) {
      toast.warning("Las fechas deben ser mayores a la fecha actual");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      if (editMode) {
        // EDITAR EXISTENTE
        await fetch(
          `https://www.sigef.asesores360.com.co/api/contribuyentes/editar/${editId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(formData),
          }
        );
        toast.success("Seguimiento actualizado correctamente");
      } else {
        // CREAR NUEVO
        await addSeguimiento(formData);
        toast.success("Seguimiento agregado correctamente");
      }

      setShowModal(false);
      setEditMode(false);
      setEditId(null);
      setFormData({
        contribuyente: "",
        nit: "",
        fecha: "",
        oficioPersuasivoParaDeclarar: null,
        emplazamientoParaDeclarar: null,
        resolucionSancionPorNoDeclarar: null,
        liquidacionDeAforo: null,
        medidasCautelares: null,
        recursoDeReconsideracionOCorreccion: null, // 👈 NUEVO
        pazYSalvo: "",
         tipoContri: "",
      });

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      toast.error("Error al guardar los datos");
    }
  };

  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleEdit = (consorcio) => {
    setFormData({ ...consorcio }); // Cargar datos en el formulario
    setEditId(consorcio.id);
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este registro?"))
      return;

    try {
      const token = localStorage.getItem("token"); // o usa tu hook de autenticación
      await fetch(
        `https://www.sigef.asesores360.com.co/api/contribuyentes/eliminar/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Registro eliminado");
      listConsorcios(); // Recargar datos
    } catch (error) {
      toast.error("Error al eliminar");
    }
  };

  const cancelModal = () => {
    setShowModal(false);
    setEditMode(false); // 🔁 IMPORTANTE para no quedar en modo edición
    setEditId(null);
    setFormData({
      contribuyente: "",
      nit: "",
      fecha: "",
      oficioPersuasivoParaDeclarar: null,
      emplazamientoParaDeclarar: null,
      resolucionSancionPorNoDeclarar: null,
      liquidacionDeAforo: null,
      medidasCautelares: null,
      recursoDeReconsideracionOCorreccion: null,
      pazYSalvo: "",
      tipoContri: "",
    });
  };

  useEffect(() => {
    listConsorcios();
  }, [listConsorcios]);
  const [filtros, setFiltros] = useState({
    contribuyente: "",
    nit: "",
    fecha: "",
    oficio: "",
    emplazamiento: "",
    resolucion: "",
    aforo: "",
    medidas: "",
    pazYSalvo: "", //tipoContri
    tipoContri: "",
  });
  const consorciosFiltrados = consorcios.filter((c) => {
    return (
      c.contribuyente
        .toLowerCase()
        .includes(filtros.contribuyente.toLowerCase()) &&
      c.nit.includes(filtros.nit) &&
      (filtros.fecha === "" || c.fecha.toString() === filtros.fecha) &&
      (filtros.pazYSalvo === "" || c.pazYSalvo === filtros.pazYSalvo) &&
      (filtros.tipoContri === "" || c.tipoContri === filtros.tipoContri)
    );
  });

  return (
    <div>
      <h1 className="font-bold text-3xl text-secundary">
        Control y Seguimiento Contribuyente
      </h1>
      <div className="xl:relative mr-4 p-4 grid justify-end">
        <button
          onClick={() => setShowModal(true)}
          className="flex justify-center items-center gap-2 xl:gap-2 px-4 py-3 cursor-pointer rounded-md shadow-2xl text-white font-semibold bg-gradient-to-r from-[#78fb71] via-[#55e11d] to-[#12be1b] hover:shadow-xl hover:shadow-green-500 hover:scale-105 duration-300 hover:from-[#12be1b] hover:to-[#78fb71]"
        >
          <span className="hidden md:inline">Agregar Seguimiento</span>
          <RiAddFill className="mr-0 xl:mr-2" />
        </button>
      </div>

      <>
        <div className="flex  justify-between"></div>

        <div className="overflow-x-auto">
          <table className="table-auto w-full mt-2">
            <thead>
              <tr>
                <th className="px-4 py-2 bg-secundary text-white">#</th>
                <th className="px-4 py-2 bg-secundary text-white">
                  Contribuyente
                  <select
                    className="mt-1 w-full bg-white text-black border border-gray-300 rounded px-2 py-1"
                    value={filtros.contribuyente}
                    onChange={(e) => {
                      const nombre = e.target.value;
                      const contribuyenteSeleccionado = consorcios.find(
                        (c) => c.contribuyente === nombre
                      );
                      setFiltros((prev) => ({
                        ...prev,
                        contribuyente: nombre,
                        nit: contribuyenteSeleccionado
                          ? contribuyenteSeleccionado.nit
                          : "",
                      }));
                    }}
                  >
                    <option value="">Todos los Contribuyentes</option>
                    {Array.from(
                      new Set(consorcios.map((c) => c.contribuyente))
                    ).map((nombre, i) => (
                      <option key={i} value={nombre}>
                        {nombre}
                      </option>
                    ))}
                  </select>
                </th>

                <th className="px-4 py-2 bg-secundary text-white">
                  NIT
                  <select
                    className="mt-1 w-full bg-white text-black border border-gray-300 rounded px-2 py-1"
                    value={filtros.nit}
                    onChange={(e) => {
                      const nit = e.target.value;
                      const contribuyente = consorcios.find(
                        (c) => c.nit === nit
                      )?.contribuyente;
                      setFiltros((prev) => ({
                        ...prev,
                        nit,
                        contribuyente: contribuyente || prev.contribuyente,
                      }));
                    }}
                  >
                    <option value="">Todos los NIT</option>
                    {Array.from(new Set(consorcios.map((c) => c.nit))).map(
                      (nit, i) => (
                        <option key={i} value={nit}>
                          {nit}
                        </option>
                      )
                    )}
                  </select>
                </th>

                <th className="px-4 py-2 bg-secundary text-white">
                  Año
                  <select
                    className="mt-1 w-full bg-white text-black border border-gray-300 rounded px-2 py-1"
                    value={filtros.fecha}
                    onChange={(e) =>
                      setFiltros({ ...filtros, fecha: e.target.value })
                    }
                  >
                    <option value="">Filtrar por Año</option>
                    {Array.from(new Set(consorcios.map((c) => c.fecha))).map(
                      (anio) => (
                        <option key={anio} value={anio}>
                          {anio}
                        </option>
                      )
                    )}
                  </select>
                </th>
                <th className="px-4 py-2 bg-secundary text-white">
                  Oficio persuasivo para declarar o correcion
                </th>
                <th className="px-4 py-2 bg-secundary text-white">
                  Emplazamiento para declarar o correcion
                </th>
                <th className="px-4 py-2 bg-secundary text-white">
                  Resolucion sancion por no declarar o correcion
                </th>
                <th className="px-4 py-2 bg-secundary text-white">
                  Liquidacion de aforo o correcion
                </th>
                <th className="px-4 py-2 bg-secundary text-white">
                  Recurso de Reconsideración o correcion
                </th>

                <th className="px-4 py-2 bg-secundary text-white">
                  Medidas Cautelares
                </th>
                <th className="px-4 py-2 bg-secundary text-white">
                  Paz y salvo
                  <select
                    className="mt-1 w-full bg-white text-black border border-gray-300 rounded px-2 py-1"
                    value={filtros.pazYSalvo}
                    onChange={(e) =>
                      setFiltros({ ...filtros, pazYSalvo: e.target.value })
                    }
                  >
                    <option value="">Paz y Salvo</option>
                    <option value="Sí">Sí</option>
                    <option value="No">No</option>
                  </select>
                </th>
                <th className="px-4 py-2 bg-secundary text-white">
                  Tipo Contribuyente
                  <select
                    className="mt-1 w-full bg-white text-black border border-gray-300 rounded px-2 py-1"
                    value={filtros.tipoContri}
                    onChange={(e) =>
                      setFiltros({ ...filtros, tipoContri: e.target.value })
                    }
                  >
                    <option value="">Tipo Contribuyente</option>
                    <option value="OMISO">OMISO</option>
                    <option value="INEXACTO">INEXACTO</option>
                  </select>
                </th>
                <th className="px-4 py-2 bg-secundary text-white">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {consorciosFiltrados.map((consorcio, index) => (
                <tr
                  key={consorcio.id}
                  className={
                    index % 2 === 0
                      ? "bg-gray-100 whitespace-nowrap"
                      : "bg-white whitespace-nowrap"
                  }
                >
                  <td className="px-4 py-2 border text-center">{index + 1}</td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.contribuyente}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.nit}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.fecha}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.oficioPersuasivoParaDeclarar || "-"}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.emplazamientoParaDeclarar || "-"}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.resolucionSancionPorNoDeclarar || "-"}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.liquidacionDeAforo || "-"}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.recursoDeReconsideracionOCorreccion || "-"}
                  </td>

                  <td className="px-4 py-2 border text-center">
                    {consorcio.medidasCautelares || "-"}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.pazYSalvo}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    {consorcio.tipoContri}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    <button
                      onClick={() => handleEdit(consorcio)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded mr-2"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(consorcio.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {showModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full h-[80vh] flex flex-col">
                <h2 className="text-xl font-bold mb-4 p-6 border-b">
                  Agregar Seguimiento
                </h2>
                <div className="p-6 overflow-y-auto flex-grow">
                  <form>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Contribuyente
                        </label>
                        <select
                          name="contribuyente"
                          value={formData.contribuyente}
                          onChange={(e) => {
                            const nombre = e.target.value;
                            const seleccionado = listaContribuyentes.find(
                              (c) => c.nombre === nombre
                            );
                            setFormData((prevData) => ({
                              ...prevData,
                              contribuyente: nombre,
                              nit: seleccionado ? seleccionado.nit : "",
                            }));
                          }}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                          required
                        >
                          <option value="">Seleccione un contribuyente</option>
                          {listaContribuyentes.map((c, i) => (
                            <option key={i} value={c.nombre}>
                              {c.nombre}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          NIT
                        </label>
                        <input
                          type="text"
                          name="nit"
                          value={formData.nit}
                          readOnly
                          className="bg-gray-100 border border-gray-300 rounded-md w-full px-4 py-2"
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Año
                        </label>
                        <select
                          name="fecha"
                          value={formData.fecha}
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                          required
                        >
                          <option value="">Selecciona un año</option>
                          {Array.from({ length: 101 }, (_, i) => {
                            const year = new Date().getFullYear() - i; // Genera los últimos 101 años
                            return (
                              <option key={year} value={year}>
                                {year}
                              </option>
                            );
                          })}
                        </select>
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Oficio Persuasivo para Declarar o correcion
                        </label>
                        <input
                          type="date"
                          name="oficioPersuasivoParaDeclarar"
                          value={formData.oficioPersuasivoParaDeclarar}
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                          min={new Date().toISOString().split("T")[0]} // 🔒 impide fechas pasadas
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Emplazamiento para Declarar o correcion
                        </label>
                        <input
                          type="date"
                          name="emplazamientoParaDeclarar"
                          value={formData.emplazamientoParaDeclarar}
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                          min={new Date().toISOString().split("T")[0]} // 🔒 impide fechas pasadas
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Resolución Sanción por No Declarar o correcion
                        </label>
                        <input
                          type="date"
                          name="resolucionSancionPorNoDeclarar"
                          value={formData.resolucionSancionPorNoDeclarar}
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                          min={new Date().toISOString().split("T")[0]} // 🔒 impide fechas pasadas
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Liquidación de Aforo o correcion
                        </label>
                        <input
                          type="date"
                          name="liquidacionDeAforo"
                          value={formData.liquidacionDeAforo}
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                          min={new Date().toISOString().split("T")[0]} // 🔒 impide fechas pasadas
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Recurso de Reconsideración o Corrección
                        </label>
                        <input
                          type="date"
                          name="recursoDeReconsideracionOCorreccion"
                          value={formData.recursoDeReconsideracionOCorreccion}
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                          min={new Date().toISOString().split("T")[0]} // 🔒 evita fechas pasadas (si aplica)
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Medidas Cautelares
                        </label>
                        <input
                          type="date"
                          name="medidasCautelares"
                          value={formData.medidasCautelares}
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                          min={new Date().toISOString().split("T")[0]} // 🔒 impide fechas pasadas
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Tipo COntribuyente
                        </label>
                        <select
                          name="tipoContri"
                          value={formData.tipoContri}
                          required
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                        >
                          <option value="">Seleccionar</option>
                          <option value="OMISO">OMISO</option>
                          <option value="INEXACTO">INEXACTO</option>
                        </select>
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">
                          Paz y Salvo
                        </label>
                        <select
                          name="pazYSalvo"
                          value={formData.pazYSalvo}
                          required
                          onChange={handleInputChange}
                          className="border border-gray-300 rounded-md w-full px-4 py-2"
                        >
                          <option value="">Seleccionar</option>
                          <option value="Sí">Sí</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    </div>
                  </form>
                </div>

                {error && <p className="text-red-500 mb-4 px-6">{error}</p>}

                <div className="flex justify-end p-6 border-t">
                  <button
                    onClick={cancelModal}
                    className="bg-gray-400 text-white px-4 py-2 rounded-md mr-2"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-green-500 text-white px-4 py-2 rounded-md"
                  >
                    {loading ? "Guardando..." : "Agregar"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    </div>
  );
};

export default Seguimiento;
