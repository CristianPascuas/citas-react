//import { useEffect } from "react"
import Paciente from "./Paciente"

const ListadoPacientes = ({pacientes, setPaciente, eliminarPaciente}) => {

  /*useEffect(() => {
    if (pacientes.length > 0){
          console.log('nuevos pacientes');
      }
  }, [pacientes])*/
  // console.log (pacientes.length === 0);

  return (
    <div className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll">

      {/* Si hay pacientes entonces se mostrara lo siguiente */}
      {pacientes && pacientes.length ? 
        (
          <>
            <h2 className="font-black text-3xl text-center">Listado Pacientes</h2>

            <p className="text-xl mt-5 mb-10 text-center">
              Administra tus {''}
              <span className="text-indigo-600 font-bold">Pacientes y Citas</span>
            </p>

            {pacientes.map( paciente /*, index*/ => (
              <Paciente
                //Key es un prop especial que ayuda a react a identificar que elementos han cambiado, agregado o eliminado
                //key={index}
                key={paciente.id}
                paciente={paciente}
                setPaciente={setPaciente}
                eliminarPaciente={eliminarPaciente}
              />
            ))}

        </>
        //Si no hay pacientes entonces se mostrara lo siguiente
        ) : (
          <>
            <h2 className="font-black text-3xl text-center">No hay Pacientes</h2>

              <p className="text-xl mt-5 mb-10 text-center">
                Comienza agregamdo pacientes {''}
                <span className="text-indigo-600 font-bold">y apareceran en esta seccion</span>
              </p>
          </>
        )}
    </div>
  )
}

export default ListadoPacientes
