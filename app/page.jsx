'use client'

import { useState } from 'react'

export default function CalculadoraPrestamos() {
    const [monto, setMonto] = useState(500000)
    const [tasaAnual, setTasaAnual] = useState(12)
    const [plazoMeses, setPlazoMeses] = useState(24)
    const [mostrarTabla, setMostrarTabla] = useState(false)

    const calcularCuotaMensual = () => {
        const tasaMensual = tasaAnual / 12 / 100
        const numerador = tasaMensual * Math.pow(1 + tasaMensual, plazoMeses)
        const denominador = Math.pow(1 + tasaMensual, plazoMeses) - 1
        return monto * (numerador / denominador)
    }

    const calcularTotalPagar = () => {
        return calcularCuotaMensual() * plazoMeses
    }

    const calcularTotalIntereses = () => {
        return calcularTotalPagar() - monto
    }

    const generarTablaAmortizacion = () => {
        const tabla = []
        const cuotaMensual = calcularCuotaMensual()
        const tasaMensual = tasaAnual / 12 / 100
        let saldoPendiente = monto

        for (let mes = 1; mes <= plazoMeses; mes++) {
            const interesMes = saldoPendiente * tasaMensual
            const capitalMes = cuotaMensual - interesMes
            saldoPendiente = saldoPendiente - capitalMes

            tabla.push({
                mes,
                cuota: cuotaMensual,
                capital: capitalMes,
                interes: interesMes,
                saldo: Math.max(0, saldoPendiente),
            })
        }

        return tabla
    }

    const formatearMoneda = (valor) => {
        return `RD$${valor.toLocaleString('es-DO', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`
    }

    const cuotaMensual = calcularCuotaMensual()
    const totalPagar = calcularTotalPagar()
    const totalIntereses = calcularTotalIntereses()

    return (

        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">
                        Calculadora de Préstamos
                    </h1>
                    <p className="text-slate-600">
                        Herramienta de simulación financiera
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Input: Monto */}
                        <div>
                            <label htmlFor="monto" className="block text-sm font-medium text-slate-700 mb-2">
                                Monto del Préstamo (RD$)
                            </label>
                            <div className="relative rounded-md shadow-sm">
                                <input
                                    id="monto"
                                    type="number"
                                    min="1000"
                                    value={monto}
                                    onChange={(e) => setMonto(Number(e.target.value))}
                                    className="block w-full rounded-md border-0 py-2.5 pl-4 pr-4 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                            <p className="mt-1 text-sm text-slate-500">
                                {formatearMoneda(monto)}
                            </p>
                        </div>

                        {/* Input: Tasa */}
                        <div>
                            <label htmlFor="tasa" className="block text-sm font-medium text-slate-700 mb-2">
                                Tasa de Interés Anual (%)
                            </label>
                            <div className="relative rounded-md shadow-sm">
                                <input
                                    id="tasa"
                                    type="number"
                                    min="0"
                                    step="0.1"
                                    value={tasaAnual}
                                    onChange={(e) => setTasaAnual(Number(e.target.value))}
                                    className="block w-full rounded-md border-0 py-2.5 pl-4 pr-4 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                            <p className="mt-1 text-sm text-slate-500">
                                {(tasaAnual / 12).toFixed(2)}% mensual
                            </p>
                        </div>

                        {/* Input: Plazo */}
                        <div>
                            <label htmlFor="plazo" className="block text-sm font-medium text-slate-700 mb-2">
                                Plazo (meses)
                            </label>
                            <div className="relative rounded-md shadow-sm">
                                <input
                                    id="plazo"
                                    type="number"
                                    min="1"
                                    value={plazoMeses}
                                    onChange={(e) => setPlazoMeses(Number(e.target.value))}
                                    className="block w-full rounded-md border-0 py-2.5 pl-4 pr-4 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                            <p className="mt-1 text-sm text-slate-500">
                                {(plazoMeses / 12).toFixed(1)} años
                            </p>
                        </div>
                    </div>
                </div>

                {/* Results Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">
                            Cuota Mensual
                        </h3>
                        <p className="text-2xl font-bold text-slate-900">
                            {formatearMoneda(cuotaMensual)}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">
                            Total a Pagar
                        </h3>
                        <p className="text-2xl font-bold text-slate-900">
                            {formatearMoneda(totalPagar)}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">
                            Total Intereses
                        </h3>
                        <p className="text-2xl font-bold text-slate-900">
                            {formatearMoneda(totalIntereses)}
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-center mb-8">
                    <button
                        onClick={() => setMostrarTabla(!mostrarTabla)}
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                        {mostrarTabla ? 'Ocultar Tabla' : 'Ver Tabla de Amortización'}
                    </button>
                </div>

                {/* Amortization Table */}
                {mostrarTabla && (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                            <h3 className="text-lg font-medium text-slate-900">
                                Tabla de Amortización
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            #
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Cuota
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Capital
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Interés
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                                            Saldo
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {generarTablaAmortizacion().map((fila) => (
                                        <tr key={fila.mes} className="hover:bg-slate-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                                {fila.mes}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-slate-600">
                                                {formatearMoneda(fila.cuota)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-700 font-medium">
                                                {formatearMoneda(fila.capital)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-red-700 font-medium">
                                                {formatearMoneda(fila.interes)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-slate-600">
                                                {formatearMoneda(fila.saldo)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )

}
