import { useState, useEffect, useMemo, useCallback } from "react";
import useFetch from "./hooks/useFetch";
import useDebounce from "./hooks/useDebounce";
import TarjetaPais from "./components/TarjetaPais";
import "./App.css";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [region, setRegion] = useState("todas");
  const [orden, setOrden] = useState("nombre");
  const [paisSeleccionado, setPaisSeleccionado] = useState(null);

  // Al cambiar la region, cambia la URL y useFetch vuelve a pedir datos
  const url =
    region === "todas"
      ? "https://countries.dev/countries"
      : "https://countries.dev/region/" + region;

  // useEffect con [] al montar y con [url] al filtrar, dentro de useFetch
  const { datos: paises, cargando, error } = useFetch(url);

  // useDebounce - espera 400ms despues de la ultima tecla
  const busquedaDebounced = useDebounce(busqueda, 400);

  // useEffect con dependencia [busquedaDebounced] - actualiza el titulo
  useEffect(() => {
    if (busquedaDebounced) {
      document.title = "Buscando: " + busquedaDebounced;
    } else {
      document.title = "App de Paises";
    }
  }, [busquedaDebounced]);

  // useMemo - filtra y ordena solo cuando cambian los datos, busqueda u orden
  const paisesFiltrados = useMemo(() => {
    if (!paises) return [];

    let resultado = paises.filter((pais) =>
      pais.name.toLowerCase().includes(busquedaDebounced.toLowerCase())
    );

    if (orden === "nombre") {
      resultado = [...resultado].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    } else if (orden === "poblacion") {
      resultado = [...resultado].sort((a, b) => b.population - a.population);
    }

    return resultado;
  }, [paises, busquedaDebounced, orden]);

  // useCallback - memoriza la funcion para que React.memo funcione
  const manejarSeleccion = useCallback((pais) => {
    setPaisSeleccionado(pais);
  }, []);

  // Previene el envio del formulario
  const manejarSubmit = (e) => {
    e.preventDefault();
  };

  // Construye la URL de la bandera a partir del codigo alpha2
  const banderaUrl = (pais) =>
    "https://flagcdn.com/w320/" + pais.alpha2Code.toLowerCase() + ".png";

  return (
    <div className="app">
      <h1>App de Paises</h1>

      <form className="controles" onSubmit={manejarSubmit}>
        <input
          type="text"
          placeholder="Buscar pais..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="todas">Todas las regiones</option>
          <option value="africa">Africa</option>
          <option value="americas">America</option>
          <option value="asia">Asia</option>
          <option value="europe">Europa</option>
          <option value="oceania">Oceania</option>
        </select>

        <select value={orden} onChange={(e) => setOrden(e.target.value)}>
          <option value="nombre">Ordenar por nombre</option>
          <option value="poblacion">Ordenar por poblacion</option>
        </select>
      </form>

      {/* Estado: cargando */}
      {cargando && (
        <div className="estado">
          <div className="spinner"></div>
          <p>Cargando paises...</p>
        </div>
      )}

      {/* Estado: error */}
      {error && (
        <div className="estado error">
          <p>Ocurrio un error al cargar los datos: {error}</p>
          <p>Verifica tu conexion e intenta de nuevo.</p>
        </div>
      )}

      {/* Estado: datos listos */}
      {!cargando && !error && (
        <>
          <p className="contador">
            {paisesFiltrados.length} paises encontrados
          </p>
          <div className="grilla">
            {paisesFiltrados.map((pais) => (
              <TarjetaPais
                key={pais.alpha2Code}
                pais={pais}
                banderaUrl={banderaUrl(pais)}
                onSeleccionar={manejarSeleccion}
              />
            ))}
          </div>
        </>
      )}

      {/* Modal de detalle */}
      {paisSeleccionado && (
        <div className="modal-fondo" onClick={() => setPaisSeleccionado(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <img
              src={banderaUrl(paisSeleccionado)}
              alt={"Bandera de " + paisSeleccionado.name}
            />
            <h2>{paisSeleccionado.name}</h2>
            <p><strong>Capital:</strong> {paisSeleccionado.capital || "N/A"}</p>
            <p><strong>Region:</strong> {paisSeleccionado.region}</p>
            <p><strong>Poblacion:</strong> {paisSeleccionado.population.toLocaleString()}</p>
            <p>
              <strong>Idiomas:</strong>{" "}
              {paisSeleccionado.languages
                ? paisSeleccionado.languages.map((l) => l.name).join(", ")
                : "N/A"}
            </p>
            <button onClick={() => setPaisSeleccionado(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
