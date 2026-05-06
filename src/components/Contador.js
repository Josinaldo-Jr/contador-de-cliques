import React, { useState, useEffect } from "react";
import "./Contador.css";

const Contador = () => {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("count");
    return saved ? JSON.parse(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem("count", JSON.stringify(count));
  }, [count]);

  const incrementar = () => {
    setCount((prev) => prev + 1);
  };

  const resetar = () => {
    setCount(0);
  };

  return (
    <div className="contador-container">
      <h1 className="contador-title">Contador de Cliques</h1>

      <div className="contador-valor">{count}</div>

      <div className="contador-botoes">
        <button className="btn btn-primary" onClick={incrementar}>
          +1 Clique
        </button>

        <button className="btn btn-secondary" onClick={resetar}>
          Resetar
        </button>
      </div>
    </div>
  );
};

export default Contador;