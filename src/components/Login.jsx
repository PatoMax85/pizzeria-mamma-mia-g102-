import React, { useState } from 'react'

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
      })

      const [message, setMessage] = useState('')
        const [messageType, setMessageType] = useState('')
      
        const handleChange = (e) => {
          const { name, value } = e.target
          setFormData({
            ...formData,
            [name]: value
          })
        }
      
        const validateForm = () => {
          const { email, password} = formData
      
          // Validar que los campos no estén vacíos
          if (!email || !password) {
            setMessage('Todos los campos son requeridos')
            setMessageType('error')
            return false
          }      

          // Validar que la contraseña tenga al menos 6 caracteres
          if (password.length < 6) {
            setMessage('La contraseña debe tener al menos 6 caracteres')
            setMessageType('error')
            return false
          }
      
      
          return true
        }
      
        const handleSubmit = (e) => {
          e.preventDefault()
          
          if (validateForm()) {
            setMessage('¡Registro exitoso!')
            setMessageType('success')
            // Limpiar el formulario
            setFormData({
              email: '',
              password: '',
              confirmPassword: ''
            })
          }
        }


  return (
    <>
      <div className="register-container">
      <div className="register-form-wrapper">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email"
              name="email"
              placeholder='Ingrese su email' 
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="password">Contraseña</label>
            <input 
              type="password" 
              id="password"
              name="password"
              placeholder='Ingrese contraseña' 
              value={formData.password}
              onChange={handleChange}
            />
          </div>


          <button type="submit">Registrarse</button>
        </form>

        {message && (
          <div className={`message ${messageType}`}>
            {message}
          </div>
        )}
      </div>
    </div>
    </>
  )
}

export default Login
