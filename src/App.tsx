import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  AlertCircle, 
  TrendingDown, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Stethoscope,
  Lock,
  DollarSign,
  UserCheck
} from 'lucide-react';
import { QUESTIONS, Question } from './constants';

const BASE_MANAGEMENT_VALUE = 15; // USD per administrative task

export default function App() {
  const [step, setStep] = useState(0); // 0: Intro, 1-15: Questions, 16: Form, 17: Results
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isWhatsAppWarning, setIsWhatsAppWarning] = useState(false);

  const handleAnswer = (questionId: number, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    
    // Logic for WhatsApp warning
    if (questionId === 1 && value === "WhatsApp") {
      setIsWhatsAppWarning(true);
      setTimeout(() => setIsWhatsAppWarning(false), 3000);
    }

    // Auto-advance for choice questions
    if (QUESTIONS[step - 1]?.type === 'choice') {
      setTimeout(() => setStep(s => s + 1), 400);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => Math.max(0, s - 1));

  const calculateRevenueLeak = () => {
    const weeklyRequests = parseInt(answers[5]) || 0;
    return weeklyRequests * BASE_MANAGEMENT_VALUE;
  };

  const calculateTimeRecovery = () => {
    // Estimate based on Q6 answer
    const timeAnswer = answers[6];
    let dailyHours = 0;
    if (timeAnswer === "Menos de 30 min") dailyHours = 0.5;
    else if (timeAnswer === "30 a 60 min") dailyHours = 1;
    else if (timeAnswer === "1 a 2 horas") dailyHours = 1.5;
    else if (timeAnswer === "Más de 2 horas") dailyHours = 2.5;
    
    return Math.round(dailyHours * 22); // Monthly recovery
  };

  return (
    <div className="min-h-screen medical-grid flex flex-col items-center justify-center p-4 md:p-8">
      {/* Header */}
      <div className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-quik-cyan rounded-lg flex items-center justify-center text-white shadow-lg shadow-quik-cyan/20">
            <Stethoscope size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-800">QUIK<span className="text-quik-cyan">MED</span></span>
        </div>
        {step > 0 && step <= 15 && (
          <div className="hidden md:flex items-center gap-4">
            <div className="h-2 w-48 bg-slate-200 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(step / 15) * 100}%` }}
                className="h-full bg-quik-cyan"
              />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Paso {step} de 15</span>
          </div>
        )}
      </div>

      <main className="w-full max-w-2xl relative">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card p-8 md:p-12 rounded-3xl text-center space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-quik-coral/10 text-quik-coral rounded-full text-sm font-bold uppercase tracking-wider">
                <TrendingDown size={16} />
                ¿Fuga de ingresos en tu consultorio?
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight">
                Recupera tu <span className="text-quik-cyan underline decoration-quik-cyan/30">Privacidad</span> y Monetiza cada Consulta Digital.
              </h1>
              <p className="text-lg text-slate-500 max-w-md mx-auto">
                Descubre cuánto dinero y tiempo estás perdiendo por gestionar pacientes a través de WhatsApp.
              </p>
              <button 
                onClick={nextStep}
                className="pill-button bg-quik-cyan text-white hover:bg-quik-cyan/90 w-full md:w-auto flex items-center justify-center gap-2 mx-auto"
              >
                Comenzar Diagnóstico Profesional
                <ChevronRight size={20} />
              </button>
              <div className="flex justify-center gap-8 pt-4 border-t border-slate-100">
                <div className="text-center">
                  <div className="text-xl font-bold text-slate-800">100%</div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Privado</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-slate-800">HIPAA</div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Compliant</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-slate-800">2min</div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Duración</div>
                </div>
              </div>
            </motion.div>
          )}

          {step >= 1 && step <= 15 && (
            <motion.div 
              key={`step-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-8 md:p-12 rounded-3xl space-y-8"
            >
              <div className="space-y-2">
                <span className="text-quik-cyan font-bold text-sm uppercase tracking-widest">Pregunta {step}</span>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
                  {QUESTIONS[step - 1].text}
                </h2>
              </div>

              <div className="space-y-3">
                {QUESTIONS[step - 1].type === 'choice' && QUESTIONS[step - 1].options?.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(step, option)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group ${
                      answers[step] === option 
                        ? 'border-quik-cyan bg-quik-cyan/5 text-quik-cyan' 
                        : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <span className="font-semibold">{option}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      answers[step] === option ? 'border-quik-cyan bg-quik-cyan' : 'border-slate-200'
                    }`}>
                      {answers[step] === option && <CheckCircle2 size={14} className="text-white" />}
                    </div>
                  </button>
                ))}

                {QUESTIONS[step - 1].type === 'input' && (
                  <div className="space-y-6">
                    <input 
                      type="text"
                      placeholder={QUESTIONS[step - 1].placeholder}
                      className="w-full p-6 text-2xl font-bold rounded-2xl border-2 border-slate-100 focus:border-quik-cyan outline-none transition-all"
                      onChange={(e) => handleAnswer(step, e.target.value)}
                      value={answers[step] || ''}
                    />
                    <button 
                      onClick={nextStep}
                      disabled={!answers[step]}
                      className="pill-button bg-quik-cyan text-white w-full disabled:opacity-50"
                    >
                      Continuar
                    </button>
                  </div>
                )}

                {QUESTIONS[step - 1].type === 'calculator' && (
                  <div className="space-y-6">
                    <div className="relative">
                      <input 
                        type="number"
                        placeholder={QUESTIONS[step - 1].placeholder}
                        className="w-full p-6 text-3xl font-bold rounded-2xl border-2 border-slate-100 focus:border-quik-cyan outline-none transition-all"
                        onChange={(e) => handleAnswer(step, e.target.value)}
                        value={answers[step] || ''}
                      />
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                        / semana
                      </div>
                    </div>
                    
                    <div className="bg-quik-coral/5 border border-quik-coral/20 p-6 rounded-2xl space-y-4">
                      <div className="flex items-center gap-2 text-quik-coral font-bold uppercase text-xs tracking-widest">
                        <AlertCircle size={16} />
                        Calculadora de Fuga de Ingresos
                      </div>
                      <div className="flex justify-between items-end">
                        <div className="text-slate-500 text-sm">Pérdida estimada mensual:</div>
                        <div className="text-4xl font-black text-quik-coral">
                          ${(calculateRevenueLeak() * 4).toLocaleString()}
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-400 italic">
                        * Basado en un valor de gestión administrativa base de ${BASE_MANAGEMENT_VALUE} por solicitud.
                      </p>
                    </div>
                    
                    <button 
                      onClick={nextStep}
                      disabled={!answers[step]}
                      className="pill-button bg-quik-cyan text-white w-full disabled:opacity-50"
                    >
                      Continuar Diagnóstico
                    </button>
                  </div>
                )}
              </div>

              {step > 1 && QUESTIONS[step - 1].type !== 'calculator' && (
                <button 
                  onClick={prevStep}
                  className="text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors"
                >
                  ← Volver
                </button>
              )}
            </motion.div>
          )}

          {step === 16 && (
            <motion.div 
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 md:p-12 rounded-3xl space-y-8"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-quik-cyan/10 text-quik-cyan rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-800">Validación de Perfil</h2>
                <p className="text-slate-500">Para enviarte el Plan de Recuperación detallado, necesitamos validar tu identidad profesional.</p>
              </div>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Profesional</label>
                  <input 
                    required
                    type="email"
                    placeholder="doctor@ejemplo.com"
                    className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-quik-cyan outline-none"
                    onChange={(e) => setAnswers(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <button 
                  type="submit"
                  className="pill-button bg-quik-cyan text-white w-full mt-4"
                >
                  Ver mi Plan de Recuperación
                </button>
              </form>
            </motion.div>
          )}

          {step === 17 && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8 md:p-12 rounded-3xl space-y-10 overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-quik-cyan" />
              
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-black text-slate-800">Plan de Recuperación de Tiempo</h2>
                <p className="text-slate-500">Basado en tu diagnóstico, esto es lo que QuikMed hará por ti:</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-2">
                  <div className="flex items-center gap-2 text-quik-cyan font-bold text-xs uppercase tracking-widest">
                    <Clock size={16} />
                    Tiempo Recuperado
                  </div>
                  <div className="text-5xl font-black text-slate-800">
                    {calculateTimeRecovery()}h
                    <span className="text-lg font-bold text-slate-400 ml-2">/ mes</span>
                  </div>
                  <p className="text-sm text-slate-500">Horas que hoy pierdes en WhatsApp y ahora serán para ti.</p>
                </div>

                <div className="p-6 rounded-3xl bg-quik-coral/5 border border-quik-coral/10 space-y-2">
                  <div className="flex items-center gap-2 text-quik-coral font-bold text-xs uppercase tracking-widest">
                    <DollarSign size={16} />
                    Ingresos Capturados
                  </div>
                  <div className="text-5xl font-black text-quik-coral">
                    ${(calculateRevenueLeak() * 4).toLocaleString()}
                    <span className="text-lg font-bold text-quik-coral/50 ml-2">/ mes</span>
                  </div>
                  <p className="text-sm text-slate-500">Dinero que dejas de percibir por gestiones no monetizadas.</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <Shield className="text-quik-cyan" size={20} />
                  Tu Nueva Realidad Profesional:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Privacidad total: Tu número personal ya no es público.",
                    "Monetización automática de recetas y consultas digitales.",
                    "Triaje inteligente de pacientes 24/7.",
                    "Cumplimiento total con leyes de protección de datos médicos."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                      <CheckCircle2 className="text-quik-cyan shrink-0" size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                className="pill-button bg-quik-cyan text-white w-full text-xl hover:shadow-quik-cyan/40"
                style={{ borderRadius: '50px' }}
              >
                Recuperar mis ingresos ahora
              </button>

              <div className="flex items-center justify-center gap-4 text-slate-400">
                <div className="flex items-center gap-1 text-xs">
                  <Lock size={12} />
                  Encriptación Bancaria
                </div>
                <div className="w-1 h-1 bg-slate-200 rounded-full" />
                <div className="flex items-center gap-1 text-xs">
                  <Shield size={12} />
                  Soporte Médico 24/7
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* WhatsApp Warning Overlay */}
      <AnimatePresence>
        {isWhatsAppWarning && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-quik-coral text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border-2 border-white/20"
          >
            <AlertCircle size={24} />
            <div>
              <div className="font-bold">Riesgo de Privacidad Detectado</div>
              <div className="text-xs opacity-90">WhatsApp no cumple con normativas de seguridad médica.</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Decorative Elements */}
      <div className="fixed -top-20 -right-20 w-96 h-96 bg-quik-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed -bottom-20 -left-20 w-96 h-96 bg-quik-coral/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
