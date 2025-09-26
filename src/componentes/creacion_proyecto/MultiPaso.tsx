import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Paso1 } from "./Paso1";
import { Paso2 } from "./Paso2";
import { Paso3 } from "./Paso3";
import { Paso4 } from "./Paso4";

export interface FormData {
  nombre: string;
  energia: string;
  descripcion: string;
  pasos: string[];
  software: string[];
  hardware: string[];
  recursos: {
    nombre: string;
    valor: number;
    cantidad: number;
  }[];
  usuario_id: number;
}

const MultiPaso: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    energia: "",
    descripcion: "",
    pasos: [],
    software: [],
    hardware: [],
    recursos: [
      { nombre: "", valor: 0, cantidad: 0 },
      { nombre: "", valor: 0, cantidad: 0 },
      { nombre: "", valor: 0, cantidad: 0 },
    ],
    usuario_id: +localStorage.getItem("usuario_id")!
  });

  const navigate = useNavigate();

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const updateFormData = (newData: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  const handleSubmit = async () => {
    try {
      console.log("Datos finales:", formData);

      const response = await fetch('http://localhost:3000/proyecto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Error en la API");

      const data = await response.json();
      console.log("✅ Respuesta de la API:", data);

      alert("Formulario enviado con éxito 🎉");
      navigate("/proyectos/lista");
    } catch (error) {
      console.error(error);
      alert("❌ No se pudo guardar el proyecto");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4498fa] via-[#f589f0] to-[#47b3a3] flex items-center justify-center p-6">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl w-full max-w-2xl p-8 border border-[#4498fa]/30">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-[#4498fa] mb-2">
            Formulario Proyectos
          </h2>
          <p className="text-gray-600">
            Completa los pasos para registrar tu proyecto de energía
          </p>
        </div>

        {/* Steps */}
        <div className="mb-6 flex justify-between items-center">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="flex-1 flex flex-col items-center">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full font-bold 
                ${step === num
                  ? "bg-[#4498fa] text-white shadow-lg"
                  : step > num
                  ? "bg-[#47b3a3] text-white"
                  : "bg-gray-200 text-gray-500"}`}
              >
                {num}
              </div>
              <span className="text-xs mt-2 text-gray-700">Paso {num}</span>
            </div>
          ))}
        </div>

        {/* Form Steps */}
        {step === 1 && <Paso1 data={formData} update={updateFormData} />}
        {step === 2 && <Paso2 data={formData} update={updateFormData} />}
        {step === 3 && <Paso3 data={formData} update={updateFormData} />}
        {step === 4 && <Paso4 data={formData} update={updateFormData} />}

        {/* Buttons */}
        <div className="flex justify-between mt-8">
          {step > 1 && (
            <button
              className="px-6 py-3 bg-gray-400 hover:bg-gray-500 text-white rounded-lg shadow transition-colors"
              onClick={prevStep}
            >
              Atrás
            </button>
          )}
          {step < 4 ? (
            <button
              className="ml-auto px-6 py-3 bg-[#4498fa] hover:bg-[#f589f0] text-white rounded-lg shadow transition-colors"
              onClick={nextStep}
            >
              Siguiente
            </button>
          ) : (
            <button
              className="ml-auto px-6 py-3 bg-[#47b3a3] hover:bg-[#4498fa] text-white rounded-lg shadow transition-colors"
              onClick={handleSubmit}
            >
              Enviar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MultiPaso;
