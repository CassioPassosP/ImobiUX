import { useState, useEffect } from "react";
import MenuButton from "./MenuButton";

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
            <img src="../images/ImobiUxLogo.png" alt="Logo" class='h-6 ml-2 text-white'></img>
            <h1 class='text-white'>ImobiUx</h1>
            <MenuButton/>
        </div>
    );
}

export default Toolbar;    