//importamos useState y useEffect, estos son hooks de React
/*los hooks son funciones que nos permiten tener acceso a ciertas funcionalidades de React,
como el manejo de estado y los efectos secundarios
1) useState nos permite crear y manejar el estado en un componente funcional
2) useEffect nos permite manejar efectos secundarios en un componente funcional*/

import { useState, useEffect, use } from 'react'
import Error from './Error'

/* useEffect
 import { useEffect } from 'react'
  useEffect( () => {
    console.log('El componente esta listo');
  }, []); */

/* const [cliente, setCliente] = useState({}) || asi es la sintaxis
  variable estado, funcion para actualizar el estado, useState es el valor inicial e inicia vacio*/

/* const [total, setTotal] = useState(0)
   const [cliente, setCliente] = useState([]) 
   const [modal, setModal] = useState(false) */



//con arrow function
const Formulario = ({ pacientes, setPacientes, paciente, setPaciente }) => {
  //los hooks van siempre al inicio del componente

  const [nombre, setNombre] = useState('');
  const [propietario, setPropietario] = useState('');
  const [email, setEmail] = useState('');
  const [fecha, setFecha] = useState('');
  const [sintomas, setSintomas] = useState('');

  const [error, setError] = useState(false);

  //useEffect para detectar si hay un paciente seleccionado para editar
  useEffect( () => {
    if  (Object.keys(paciente).length > 0) {
      setNombre(paciente.nombre);
      setPropietario(paciente.propietario);
      setEmail(paciente.email);
      setFecha(paciente.fecha);
      setSintomas(paciente.sintomas);
    }
  }, [paciente])

  //genera un id unico para cada paciente
  const generarid = () => {
    const random = Math.random().toString(36).substring(2);
    const fecha = Date.now().toString(36);
    return random + fecha;
  }

  const handleSubmint = (e) => {
    e.preventDefault();
    //validacion del formulario

    if ([nombre, propietario, email, fecha, sintomas].includes('')) {
      console.log('Hay al menos un campo vacio');
      
      setError(true);
      return;
    } else {
      console.log('Todo bien');
    }
    setError(false);

    //Objeto de paciente
    const objetoPaciente = {
      nombre,
      propietario,
      email,
      fecha,
      sintomas,
    }

    if(paciente.id){
      //Editando el registro
      objetoPaciente.id = paciente.id;

      const pacientesActualizados = pacientes.map( pacienteState => pacienteState.id === paciente.id ? objetoPaciente : pacienteState )

      setPacientes(pacientesActualizados);
      setPaciente({});

    } else {
      //Nuevo registro
      objetoPaciente.id = generarid();
      setPacientes([...pacientes, objetoPaciente]);
    }
    //console.log(objetoPaciente);
    //los tres puntos (...) es el operador spread, se usa para copiar un arreglo que ya existe y agregarle nuevos elementos
    setPacientes([...pacientes, objetoPaciente]);

    //Reiniciar el formulario
    setNombre('');
    setPropietario('');
    setEmail('');
    setFecha('');
    setSintomas('');
  }

  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
        <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

        <p className="text-lg mt-5 text-center mb-10">
          Añade Pacientes y {''}
          <span className="text-indigo-600 font-bold">Administralos</span>
        </p>

        <form className="bg-white shadow-md rounded-lg py-10 px-5 mb-10"
          onSubmit={handleSubmint}>

          {error && 
            <Error>
              <p>Todos los campos son obligatorios</p>
            </Error>
          }
          
          <div className="mt-2">
            {/* se usa htmlFor porque es js, el nombre del htmlFor debe ir en el id del input */}
            <label htmlFor="mascota" className="block text-gray-700 uppercase font-bold">
              Nombre Mascota
            </label>
            <input 
              type="text"
              id="mascota"
              placeholder="Nombre de la Mascota"
              className="border-2 w-full mt-2 placeholder-gray-400 rounded-md"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
          <div className="mt-5">
            {/* se usa htmlFor porque es js, el nombre del htmlFor debe ir en el id del input */}
            <label htmlFor="propietario" className="block text-gray-700 uppercase font-bold">
              Nombre Propietario
            </label>
            <input 
              type="text"
              id="propietario"
              placeholder="Nombre del Propietario"
              className="border-2 w-full mt-2 placeholder-gray-400 rounded-md"
              value={propietario}
              onChange={(e) => setPropietario(e.target.value)}
            />
          </div>
          <div className="mt-5">
            {/* se usa htmlFor porque es js, el nombre del htmlFor debe ir en el id del input */}
            <label htmlFor="email" className="block text-gray-700 uppercase font-bold">
              Email
            </label>
            <input 
              type="email"
              id="email"
              placeholder="Email contacto Propietario"
              className="border-2 w-full mt-2 placeholder-gray-400 rounded-md"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mt-5">
            {/* se usa htmlFor porque es js, el nombre del htmlFor debe ir en el id del input */}
            <label htmlFor="alta" className="block text-gray-700 uppercase font-bold">
              Fecha dado de Alta
            </label>
            <input 
              type="date"
              id="alta"
              className="border-2 w-full mt-2 placeholder-gray-400 rounded-md"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>
          <div className="mt-5">
            {/* se usa htmlFor porque es js, el nombre del htmlFor debe ir en el id del input */}
            <label htmlFor="sintomas" className="block text-gray-700 uppercase font-bold">
              Síntomas
            </label>
            <textarea
              id="sintomas"
              placeholder="Describe los síntomas"
              className="border-2 w-full mt-2 placeholder-gray-400 rounded-md"
              value={sintomas}
              onChange={(e) => setSintomas(e.target.value)}
            />
          </div>
          <input 
            type="submit"
            className="bg-indigo-600 w-full p-3 text-white 
            uppercase font-bold hover:bg-indigo-700 
            cursor-pointer transition-colors mt-5 rounded-md"
            value={paciente.id ? 'Editar Paciente' : 'Agregar Paciente'}
          />
        </form>
    </div>
  )
}

export default Formulario
