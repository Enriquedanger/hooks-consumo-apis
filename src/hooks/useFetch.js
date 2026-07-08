import { useState, useEffect } from "react";

// Custom Hook que encapsula fetch, estado de carga y errores
function useFetch(url) {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Se ejecuta al montar y cada vez que cambia la url
  useEffect(() => {
    let cancelado = false;
    setCargando(true);
    setError(null);

    fetch(url)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("Error HTTP: " + respuesta.status);
        }
        return respuesta.json();
      })
      .then((json) => {
        if (!cancelado) {
          setDatos(json);
          setCargando(false);
        }
      })
      .catch((err) => {
        if (!cancelado) {
          setError(err.message);
          setCargando(false);
        }
      });

    // Limpieza al desmontar el componente
    return () => {
      cancelado = true;
    };
  }, [url]);

  return { datos, cargando, error };
}

export default useFetch;
