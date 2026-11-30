import React from 'react';
import type { CaseStudyItem } from '../data/jhLabsData';

interface CaseStudyMockupProps {
  type: CaseStudyItem['mockupType'];
}

export const CaseStudyMockup: React.FC<CaseStudyMockupProps> = ({ type }) => {
  if (type === 'nuvri') {
    return (
      <div className="w-full h-56 bg-[#F1F5F9] border border-gray-200 flex items-center justify-center p-4 overflow-hidden">
        <div className="w-44 h-full bg-white rounded-xl shadow-md border border-gray-200 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[#09090B]">Nuvri</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-50 text-[#14919B]">
              Repaso activo
            </span>
          </div>
          <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-2.5 text-center">
            <p className="text-[9px] text-gray-500">Meta diaria</p>
            <p className="text-xs font-semibold text-[#09090B] mt-0.5">Práctica guiada</p>
            <p className="text-[9px] text-[#14919B] mt-1">10 dinámicas activas</p>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-5 rounded bg-[#09090B] text-white text-[9px] flex items-center justify-center">
              Practicar
            </div>
            <div className="h-5 rounded bg-[#14919B] text-white text-[9px] flex items-center justify-center">
              Tutor IA
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'nexaflow') {
    return (
      <div className="w-full h-56 bg-[#F8FAFC] border border-gray-200 p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
          <span className="text-[10px] font-semibold text-[#09090B]">
            NexaFlow · Operación Unificada
          </span>
          <span className="text-[9px] px-1.5 py-0.5 bg-blue-100 text-[#2DD4BF] rounded">
            Flujo activo
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-2">
          {[
            { name: 'Acceso', tag: 'Seguro' },
            { name: 'Ventas', tag: 'En vivo' },
            { name: 'Reservas', tag: 'Agenda' },
            { name: 'Reportes', tag: 'Diarios' },
            { name: 'Alertas', tag: 'IA' },
            { name: 'Portal', tag: 'Clientes' },
          ].map((svc) => (
            <div
              key={svc.name}
              className="bg-white border border-gray-200 rounded p-1.5 text-center shadow-2xs"
            >
              <p className="text-[9px] font-semibold text-[#09090B]">{svc.name}</p>
              <p className="text-[8px] text-[#14919B]">{svc.tag}</p>
            </div>
          ))}
        </div>
        <div className="bg-[#09090B] text-white rounded px-2.5 py-1.5 flex items-center justify-between text-[9px]">
          <span>Datos aislados por negocio</span>
          <span className="text-[#E6C99B]">Resumen ejecutivo</span>
        </div>
      </div>
    );
  }

  if (type === 'secop') {
    return (
      <div className="w-full h-56 bg-[#F1F5F9] border border-gray-200 p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#09090B]">Observatorio SECOP II</span>
          <span className="text-[9px] text-[#14919B] bg-blue-50 px-1.5 py-0.5 rounded">
            Respuestas citadas
          </span>
        </div>
        <div className="bg-white border border-gray-200 rounded p-2.5 space-y-1.5">
          <p className="text-[9px] text-gray-500">Pregunta en lenguaje cotidiano:</p>
          <p className="text-[9px] font-mono text-[#09090B] bg-gray-50 p-1.5 rounded border border-gray-100">
            “¿Qué contratos tuvieron mayores adiciones este trimestre?”
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-white border border-gray-200 rounded p-1.5">
            <p className="text-xs font-semibold text-[#14919B]">50,000+</p>
            <p className="text-[8px] text-gray-500">Contratos ordenados</p>
          </div>
          <div className="bg-white border border-gray-200 rounded p-1.5">
            <p className="text-xs font-semibold text-[#09090B]">100%</p>
            <p className="text-[8px] text-gray-500">Fuente verificable</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'gitpulse') {
    return (
      <div className="w-full h-56 bg-[#09090B] border border-slate-800 flex items-center justify-center gap-3 p-4 overflow-hidden">
        <div className="w-32 h-44 bg-[#111827] rounded-xl border border-slate-700 p-2.5 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#5EEAD4] font-semibold">GitPulse</span>
            <span className="w-2 h-2 rounded-full bg-blue-400" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-semibold">Multicuenta</div>
            <div className="text-[8px] text-slate-300">Acceso sin conexión</div>
          </div>
          <div className="space-y-1">
            <div className="h-4 rounded bg-slate-800 px-1.5 flex items-center text-[8px] text-slate-200">
              Proyectos al día
            </div>
            <div className="h-4 rounded bg-slate-800 px-1.5 flex items-center text-[8px] text-[#93C5FD]">
              Favoritos guardados
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'iot') {
    return (
      <div className="w-full h-56 bg-[#09090B] border border-slate-800 p-4 flex flex-col justify-between text-white overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold">Flujo de Flotas en Vivo</span>
          <span className="text-[9px] text-[#5EEAD4]">Tiempo real</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[9px] bg-slate-800/80 px-2.5 py-1.5 rounded">
            <span>Señales procesadas</span>
            <span className="text-blue-400">10k+ / seg</span>
          </div>
          <div className="flex items-center justify-between text-[9px] bg-slate-800/80 px-2.5 py-1.5 rounded">
            <span>Tiempo de alerta</span>
            <span className="text-[#93C5FD]">&lt;50ms</span>
          </div>
        </div>
        <div className="text-[8px] text-slate-300">Sin cuellos de botella ni saturación</div>
      </div>
    );
  }

  return (
    <div className="w-full h-56 bg-[#F8FAFC] border border-gray-200 p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-[#09090B]">Automatización Operativa</span>
        <span className="text-[9px] bg-blue-50 text-[#14919B] px-1.5 py-0.5 rounded">24/7</span>
      </div>
      <div className="space-y-1.5">
        <div className="bg-white border border-gray-200 rounded px-2.5 py-1.5 text-[9px] flex justify-between">
          <span>Audio a texto automático</span>
          <span className="text-[#2DD4BF]">Activo</span>
        </div>
        <div className="bg-white border border-gray-200 rounded px-2.5 py-1.5 text-[9px] flex justify-between">
          <span>Limpieza documental</span>
          <span className="text-[#2DD4BF]">Activo</span>
        </div>
        <div className="bg-white border border-gray-200 rounded px-2.5 py-1.5 text-[9px] flex justify-between">
          <span>Vigilancia de operación</span>
          <span className="text-[#14919B]">Continuo</span>
        </div>
      </div>
      <div className="text-[8px] text-gray-500">Menos carga manual · Más foco estratégico</div>
    </div>
  );
};
