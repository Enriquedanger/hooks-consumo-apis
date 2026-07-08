import { useState, useEffect } from "react";

// Custom Hook que espera a que el usuario deje de escribir antes de actualizar el valor
function useDebounce(valor, delay) {
  const [valorDebounced, setValorDebounced] = useState(valor);

  useEffect(() => {
    // Inicia un temporizador cada vez que "valor" cambia
    const temporizador = setTimeout(() => {
      setValorDebounced(valor);
    }, delay);

    // Si el usuario sigue escribiendo, cancela el temporizador anterior
    return () => {
      clearTimeout(temporizador);
    };
  }, [valor, delay]);

  return valorDebounced;
}

export default useDebounce;
