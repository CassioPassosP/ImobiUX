import { useState, useEffect } from "react";

function Toolbar() {
    // const [nome, setNome] = useState("");

    useEffect(() => {   
        console.log("Pagina carregada");
    }, []);

    // function handleClick() {
    //     console.log("Botão clicado");
    // }

    return (
        <div class='bg-[#F5814F] fixed top-0 left-0 h-10 flex items-center w-full text-left'>
            <h1 class='text-white'>Toolbar</h1>
        </div>
    );
}

export default Toolbar;    