import { useState, useEffect } from "react";
import Toolbar from "../components/Toolbar"; 

function Home() {
    const [nome, setNome] = useState("");

    useEffect(() => {   
        console.log("Pagina carregada");
    }, []);

    function handleClick() {
        console.log("Botão clicado");
    }

    return (
        <div>
            <Toolbar/>
            <h1>Home</h1>   

            <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Digite seu nome"   
            />

            <button onClick={handleClick}>Clique aqui</button>
        </div>
    );
}

export default Home;    