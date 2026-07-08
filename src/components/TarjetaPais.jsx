import React from "react";

// Componente memorizado para evitar re-renders innecesarios con muchas tarjetas
const TarjetaPais = React.memo(function TarjetaPais({ pais, banderaUrl, onSeleccionar }) {
  return (
    <div className="tarjeta" onClick={() => onSeleccionar(pais)}>
      <img src={banderaUrl} alt={"Bandera de " + pais.name} />
      <h3>{pais.name}</h3>
      <p><strong>Region:</strong> {pais.region}</p>
      <p><strong>Poblacion:</strong> {pais.population.toLocaleString()}</p>
    </div>
  );
});

export default TarjetaPais;
