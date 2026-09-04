import { useState, useEffect } from "react";

function MenuButton() {
    function handleClick() {
        console.log("Botão clicado");
    }

    return (
        <button class='bg-transparent border-transparent text-white' onClick={handleClick}><img src="../images/Menu.png" alt="Menu"></img></button>
    );
}

export default MenuButton;    