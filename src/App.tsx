import React, { useState, useMemo } from 'react';

// Estructura idéntica a las columnas de tu Excel
interface Contacto {
  id: number;
  empresa: string;
  industria: string;
  contacto: string;
  medio: string;
  presentacion: 'Sí' | 'No';
  encargado: 'Ana' | 'Camila';
  respuesta: 'Sí' | 'No' | 'Pendiente';
  observaciones: string;
}

export default function App() {
  // Datos iniciales cargados desde tu Planilla de Seguimiento 2026
  const [contactos, setContactos] = useState<Contacto[]>([
    { id: 1, empresa: 'Laboratorio PharmaTech', industria: 'Farmacéutica', contacto: 'Ing. Alejandro Sanz', medio: 'Mail', presentacion: 'Sí', encargado: 'Ana', respuesta: 'Sí', observaciones: 'Interesado en estuches impresos' },
    { id: 2, empresa: 'Cosméticos Fragancia', industria: 'Perfumera', contacto: 'Lic. Beatriz Pinzón', medio: 'LinkedIn', presentacion: 'No', encargado: 'Camila', respuesta: 'No', observaciones: 'Falta enviar presentación institucional' },
    { id: 3, empresa: 'Alimentos del Sur', industria: 'Alimenticia', contacto: 'Andrés Mendoza', medio: 'Teléfono', presentacion: 'Sí', encargado: 'Ana', respuesta: 'Pendiente', observaciones: 'Llamar para coordinar reunión comercial' },
    { id: 4, empresa: 'Autopartes Global', industria: 'Autopartes', contacto: 'Valeria Duque', medio: 'Mail', presentacion: 'Sí', encargado: 'Camila', respuesta: 'No', observaciones: 'Sin respuesta al primer contacto por correo' },
  ]);

  // Estados para el formulario de alta manual
  const [nuevaEmpresa, setNuevaEmpresa] = useState('');
  const [nuevaIndustria, setNuevaIndustria] = useState('Farmacéutica');
  const [nuevoContacto, setNuevoContacto] = useState('');
  const [nuevoMedio, setNuevoMedio] = useState('Mail');
  const [nuevaPresentacion, setNuevaPresentacion] = useState<'Sí' | 'No'>('No');
  const [nuevoEncargado, setNuevoEncargado] = useState<'Ana' | 'Camila'>('Ana');

  // CÁLCULO DE GRÁFICO 1: Distribución por Industria (Hecho con barras CSS puras)
  const resumenIndustria = useMemo(() => {
    const conteo: Record<string, number> = {};
    contactos.forEach(c => conteo[c.industria] = (conteo[c.industria] || 0) + 1);
    const maximo = Math.max(...Object.values(conteo), 1);
    return Object.keys(conteo).map(key => ({
      name: key,
      cantidad: conteo[key],
      porcentaje: (conteo[key] / maximo) * 100
    }));
  }, [contactos]);

  // CÁLCULO DE GRÁFICO 2: Avance y Efectividad de Contacto
  const resumenEfectividad = useMemo(() => {
    const total = contactos.length || 1;
    const si = contactos.filter(c => c.respuesta === 'Sí').length;
    const no = contactos.filter(c => c.respuesta === 'No').length;
    const pendiente = contactos.filter(c => c.respuesta === 'Pendiente').length;
    return {
      si: { cant: si, pct: (si / total) * 100 },
      no: { cant: no, pct: (no / total) * 100 },
      pendiente: { cant: pendiente, pct: (pendiente / total) * 100 }
    };
  }, [contactos]);

  // FILTRO DE ALERTAS: "NO RESPUESTA" o Falta de Presentación
  const alertas = useMemo(() => {
    return contactos.filter(c => c.respuesta === 'No' || c.presentacion === 'No');
  }, [contactos]);

  // Función para agregar un nuevo contacto al pipeline
  const agregarContacto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaEmpresa.trim()) return;

    const nuevo: Contacto = {
      id: Date.now(),
      empresa: nuevaEmpresa,
      industria: nuevaIndustria,
      contacto: nuevoContacto || 'Por definir',
      medio: nuevoMedio,
      presentacion: nuevaPresentacion,
      encargado: nuevoEncargado,
      respuesta: 'Pendiente',
      observaciones: 'Cargado desde el panel'
    };

    setContactos([nuevo, ...contactos]);
    setNuevaEmpresa('');
    setNuevoContacto('');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans antialiased p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Cabecera Principal */}
        <header className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Panel de Resumen Ejecutivo Comercial 2026</h1>
            <p className="text-gray-500 text-sm">Control y Seguimiento de Clientes Mapeados</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-lg text-center">
              <span className="block text-xs text-blue-600 font-bold uppercase">Empresas Mapeadas</span>
              <span className="text-xl font-extrabold text-blue-800">{contactos.length}</span>
            </div>
            <div className="bg-green-50 border border-green-100 px-4 py-2 rounded-lg text-center">
              <span className="block text-xs text-green-600 font-bold uppercase">Respuestas Recibidas</span>
              <span className="text-xl font-extrabold text-green-800">{resumenEfectividad.si.cant}</span>
            </div>
          </div>
        </header>

        {/* Sección de Módulos: Gráficos y Alertas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Módulo 1: Gráfico de Industrias (Barras CSS Nativas) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-700 uppercase tracking-wider">📊 Distribución por Industria</h3>
            <div className="space-y-3 pt-2">
              {resumenIndustria.map(ind => (
                <div key={ind.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-gray-600">
                    <span>{ind.name}</span>
                    <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">{ind.cantidad}</span>
                  </div>
                  <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${ind.porcentaje}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Módulo 2: Gráfico de Avance / Efectividad (Barras de Progreso) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-700 uppercase tracking-wider">📈 Efectividad de Contacto</h3>
            <div className="space-y-4 pt-2">
              <div>
                <div className="flex justify-between text-xs font-semibold text-green-700 mb-1">
                  <span>¿Hubo Respuesta? Sí ({resumenEfectividad.si.cant})</span>
                  <span>{Math.round(resumenEfectividad.si.pct)}%</span>
                </div>
                <div className="w-full bg-gray-100 h-3.5 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-full" style={{ width: `${resumenEfectividad.si.pct}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-red-600 mb-1">
                  <span>Alerta "NO RESPUESTA" ({resumenEfectividad.no.cant})</span>
                  <span>{Math.round(resumenEfectividad.no.pct)}%</span>
                </div>
                <div className="w-full bg-gray-100 h-3.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full" style={{ width: `${resumenEfectividad.no.pct}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-amber-600 mb-1">
                  <span>Pendientes ({resumenEfectividad.pendiente.cant})</span>
                  <span>{Math.round(resumenEfectividad.pendiente.pct)}%</span>
                </div>
                <div className="w-full bg-gray-100 h-3.5 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full" style={{ width: `${resumenEfectividad.pendiente.pct}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Módulo 3: Panel Crítico de Alertas */}
          <div className="bg-white p-5 rounded-xl border border-red-100 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-red-600 uppercase tracking-wider flex items-center">
              ⚠️ Alertas de Acción Comercial
            </h3>
            <div className="space-y-2 overflow-y-auto max-h-56 pr-1">
              {alertas.map(alerta => (
                <div key={alerta.id} className="bg-red-50/70 border border-red-100 p-3 rounded-lg flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-bold text-gray-800">{alerta.empresa}</h4>
                    <p className="text-red-600 font-medium mt-0.5">
                      {alerta.respuesta === 'No' ? '• Requiere re-contacto urgente' : '• Falta enviar presentación'}
                    </p>
                  </div>
                  <span className="bg-white px-2 py-1 rounded shadow-xs text-gray-500 border border-gray-100 font-medium">
                    {alerta.encargado}
                  </span>
                </div>
              ))}
              {alertas.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-12">No hay alertas pendientes hoy. ¡Buen trabajo!</p>
              )}
            </div>
          </div>

        </div>

        {/* Sección Inferior: Formulario e Historial */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Formulario de Alta */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm h-fit space-y-4">
            <h3 className="text-base font-bold text-gray-800">Cargar Nueva Empresa Mapeada</h3>
            <form onSubmit={agregarContacto} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-500 font-bold mb-1">Nombre de la Empresa</label>
                <input 
                  type="text" 
                  value={nuevaEmpresa} 
                  onChange={e => setNuevaEmpresa(e.target.value)}
                  placeholder="Ej. Laboratorio Sur"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-gray-500 font-bold mb-1">Industria</label>
                  <select 
                    value={nuevaIndustria} 
                    onChange={e => setNuevaIndustria(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 bg-white"
                  >
                    <option value="Farmacéutica">Farmacéutica</option>
                    <option value="Alimenticia">Alimenticia</option>
                    <option value="Autopartes">Autopartes</option>
                    <option value="Perfumera">Perfumera</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-500 font-bold mb-1">Contacto por</label>
                  <select 
                    value={nuevoMedio} 
                    onChange={e => setNuevoMedio(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 bg-white"
                  >
                    <option value="Mail">Mail</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Teléfono">Teléfono</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-500 font-bold mb-1">Nombre del Contacto / Cargo</label>
                <input 
                  type="text" 
                  value={nuevoContacto} 
                  onChange={e => setNuevoContacto(e.target.value)}
                  placeholder="Ej. Ing. Juan Pérez"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <label className="block text-gray-500 font-bold mb-1">¿Presentación Enviada?</label>
                  <select 
                    value={nuevaPresentacion} 
                    onChange={e => setNuevaPresentacion(e.target.value as 'Sí' | 'No')}
                    className="w-full border border-gray-300 rounded-lg p-2 bg-white font-semibold"
                  >
                    <option value="Sí">Sí</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-500 font-bold mb-1">Asignar Encargada</label>
                  <select 
                    value={nuevoEncargado} 
                    onChange={e => setNuevoEncargado(e.target.value as 'Ana' | 'Camila')}
                    className="w-full border border-gray-300 rounded-lg p-2 bg-white font-semibold"
                  >
                    <option value="Ana">Ana</option>
                    <option value="Camila">Camila</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition mt-2 shadow-xs">
                Ingresar al Control
              </button>
            </form>
          </div>

          {/* Tabla de Control de Contactos */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden h-fit">
            <div className="p-4 bg-gray-50 border-b border-gray-200">
              <h3 className="text-base font-bold text-gray-800">Historial y Control de Contactos</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-white border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider">
                    <th className="p-3">Empresa / Sector</th>
                    <th className="p-3">Contacto</th>
                    <th className="p-3 text-center">Encargada</th>
                    <th className="p-3 text-center">Presentación</th>
                    <th className="p-3 text-center">Respuesta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {contactos.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50/80 transition">
                      <td className="p-3">
                        <div className="font-bold text-gray-800">{c.empresa}</div>
                        <div className="text-gray-400 text-[11px] font-medium">{c.industria} • via {c.medio}</div>
                      </td>
                      <td className="p-3 text-gray-600">
                        <div className="font-medium">{c.contacto}</div>
                        <div className="text-[11px] text-gray-400 truncate max-w-[180px]">{c.observaciones}</div>
                      </td>
                      <td className="p-3 text-center font-semibold text-gray-600">{c.encargado}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2 py-0.5 rounded font-bold ${c.presentacion === 'Sí' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                          {c.presentacion}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span className={`px-2.5 py-1 rounded-full font-bold ${
                          c.respuesta === 'Sí' ? 'bg-green-100 text-green-700' :
                          c.respuesta === 'No' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {c.respuesta}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}