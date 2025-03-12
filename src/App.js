import React, { useState } from "react";
import './App.css';

function App() {
  const [numeroAleatorio, setNumeroAleatorio] = useState(Math.floor(Math.random() * 100) + 1);
  const [chute, setChute] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [tentativas, setTentativas] = useState(0);

  const verificarChute = () => {
    const numeroChute = parseInt(chute);

    if (isNaN(numeroChute)) {
      setMensagem('Por favor, insira um número válido');
      return;
    }

    setTentativas(tentativas + 1);

    if (numeroChute < numeroAleatorio) {
      setMensagem('O número é maior!');
    } else if (numeroChute > numeroAleatorio) {
      setMensagem('O número é menor!');
    } else {
      setMensagem(`Parabéns! Você acertou em ${tentativas + 1} tentativas!`);
      setTimeout(resetarJogo, 1000);
    }

    
    setChute('');
  };
  
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      verificarChute();
    }
  };
  

  const resetarJogo = () => {
    setNumeroAleatorio(Math.floor(Math.random() *100) +1);
    setTentativas(0);
    setChute('');
    setMensagem('');

  };

  return (
    <div className='App'>
      <h1>Jogo da Adivinhação</h1>
      <p>Adivinhe o número entre 1 e 100!</p>

      <input
        type="number"
        value={chute}
        onChange={(e) => setChute(e.target.value)}
        onKeyDown={handleKeyDown} 
        placeholder="Digite seu chute"
      />
      <button onClick={verificarChute}>Verificar</button>  

      <p className={mensagem.includes("Parabéns") ? "sucesso" : "mensagem"}>{mensagem}</p>
      <p className="tentativas">Você já tentou {tentativas} {tentativas === 1 ? 'vez' : 'vezes'}.</p>  
    </div>
  );
}

export default App; 