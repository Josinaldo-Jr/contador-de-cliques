import React, { useState, useEffect } from "react";

function Contador() {
  // 🔹 Lazy initialization (melhor prática)
  const [count, setCount] = useState(() => {
    const valorSalvo = localStorage.getItem("count");
    return valorSalvo ? JSON.parse(valorSalvo) : 0;
  });

  function incrementar() {
    setCount((prev) => prev + 1);
  }

  // 🔹 Persistência
  useEffect(() => {
    localStorage.setItem("count", JSON.stringify(count));
  }, [count]);

  return (
    <div>
      <h1>Contador: {count}</h1>
      <button onClick={incrementar}>Clique aqui</button>
    </div>
  );
}

export default Contador;