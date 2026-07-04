import { useState, useEffect } from 'react'
import Formulario from './components/Formulario.jsx'
import Header from './components/header.jsx'
import ListadoPacientes from './components/ListadoPacientes.jsx'
import Paciente from './components/Paciente.jsx'

//props (propiedades) son como los atributos en html, sirven para pasar informacion de un componente padre a un hijo
// Ejemplo > <header nombreProp={datos o funciones} />

//parece html pero es jsx, es una extension de la sintaxis de js
function App() {

  const [pacientes, setPacientes] = useState([]);
  const [paciente, setPaciente] = useState({});

  //cargar pacientes desde localStorage
  /*useEffect(() => {
    const obtenerLS = () => {
      const pacientesLS = JSON.parse( localStorage.getItem('pacientes') ) ?? [];
      setPacientes(pacientesLS);
    }
    obtenerLS();
  }, []);*/

  useEffect(() => {
    const pacientesLS = JSON.parse( localStorage.getItem('pacientes'));
    pacientesLS > 0 && setPacientes(pacientesLS);
  }, [pacientes]);

  useEffect(() => {
    localStorage.setItem('pacientes', JSON.stringify(pacientes) );
  }, [pacientes]);

  const eliminarPaciente = (id) => {
    const pacientesActualizados = pacientes.filter( paciente => paciente.id !== id);
    setPacientes(pacientesActualizados);
  }
  // const edad = 18
  //es necesario el return, al final de cuentas es una funcion y debe retornar algo
  return (
    //siempre debe haber un elemento padre, puede ser un div o un fragment
    //no se pueden hacer funciones dentro del return pero si codigo js
    <div className="container mx-auto mt-20">
      {/* llamamos <Header />, el comoponente que creamos hace un rato */}
      <Header />

      <div className='mt-12 md:flex'>
        <Formulario 
          setPacientes={setPacientes}
          pacientes={pacientes}
          paciente={paciente}
          setPaciente={setPaciente}
        />
        <ListadoPacientes
          pacientes={pacientes}
          setPaciente={setPaciente}
          eliminarPaciente={eliminarPaciente}
        />  
      </div>

      {/* {edad >= 18 ? 'Eres mayor de edad' : 'Eres menor de edad'} */}
      {/* <div>
        <h1>{'Citas App - HOLA MUNDO'.toUpperCase()}</h1>
        <img src="algunaimagen.jpg"/>
        <input type="text" placeholder="ingresa algo"/>
      </div> */}
      {/* <div>
        <h1>Citas App - HOLA MUNDO</h1>
        <img src="algunaimagen.jpg"/>
        <input type="text" placeholder="ingresa algo"/>
      </div> */}
    </div>
  )
  //todo lo que este en el return sera lo que se verá en pantalla
}

export default App

