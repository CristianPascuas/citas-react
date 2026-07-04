//TODOS LOS COMPONENTES DEBEN TENER LA PRIMERA LETRA DE SU NOMBRE EN MAYUSCULA

import React from 'react'
const Header = () => {
  return (
         /* className se usa para aplicar estilos de Tailwind CSS */
        <h1 className="font-black text-5xl text-center md:w w-1/2 mx-auto">
            Seguimientos Pacientes {" "} <br />
            <span className="text-indigo-600">Veterinaria</span>
        </h1>
  )
}

export default Header
