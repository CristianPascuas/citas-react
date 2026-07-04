//componente errores
const Error = ({children}) => {
  return (
    <div className='bg-red-200 text-red-900 text-center border-red-500 uppercase p-3 font-bold mb-3 round-md'>
            {children}    
    </div>
    )
}

export default Error
