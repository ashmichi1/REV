import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


interface FormData {
  username: string;
  password: string;
}

interface FormErrors {
  username?: string;
  password?: string;
}

export default function LoginForm() {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    password: '',
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loginSuccess, setLoginSuccess] = useState<boolean>(false);

  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'El nombre de usuario es requerido';
    } else if (formData.username.length < 3) {
      newErrors.username = 'El nombre de usuario debe tener al menos 3 caracteres';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (): Promise<void> => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/usuarios/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const usuarioId = data.usuario_id;
        const usuario_tipo_id = data.usuario_tipo_id;

        localStorage.setItem('usuario_id', usuarioId);
        localStorage.setItem('usuario_tipo_id', usuario_tipo_id);

        setErrors({});
        setFormData({ username: '', password: '' });
        setLoginSuccess(true);
        alert('Usuario logeado con éxito!');
      } else {
        const errorData: any = await response.json();
        alert(`Error al logear usuario: ${errorData.message || 'Error desconocido'}`);
      }
    } catch (error: unknown) {
      console.error('Error al logear usuario:', error);
      alert('Error de conexión. Por favor, intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4498fa] via-[#f589f0] to-[#47b3a3] flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl w-full max-w-md p-8 border border-[#4498fa]/30">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-[#4498fa] mb-2">Inicio de Sesión</h1>
          <p className="text-gray-600">Completa los datos para iniciar sesión</p>
        </div>

        {!loginSuccess ? (
          <div className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de Usuario
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#4498fa] focus:border-transparent transition-colors ${
                  errors.username ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ingresa el nombre de usuario"
              />
              {errors.username && (
                <p className="mt-1 text-sm text-red-600">{errors.username}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#4498fa] focus:border-transparent transition-colors ${
                  errors.password ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ingresa la contraseña"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-colors ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-[#4498fa] hover:bg-[#f589f0] focus:ring-2 focus:ring-[#47b3a3] focus:ring-offset-2'
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                  Iniciando sesión...
                </div>
              ) : (
                'Iniciar sesión'
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-center text-[#47b3a3]">
              Sesión iniciada correctamente
            </h2>
            <button
              onClick={() => navigate('/proyectos/lista')}
              className="w-full py-3 px-4 bg-[#4498fa] text-white rounded-lg hover:bg-[#f589f0] transition-colors"
            >
              Ir a Lista de Proyectos
            </button>
            <button
              onClick={() => navigate('/proyectos/invertir')}
              className="w-full py-3 px-4 bg-[#47b3a3] text-white rounded-lg hover:bg-[#4498fa] transition-colors"
            >
              Ir a Formulario de Inversión
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
