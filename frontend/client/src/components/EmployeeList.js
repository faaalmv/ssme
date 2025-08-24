// frontend/client/src/components/EmployeeList.js
import React, { useState, useEffect } from 'react';

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await fetch('http://127.0.0.1:8000/api/empleados');
                if (!response.ok) {
                    throw new Error('Error al obtener los datos de la API');
                }
                const data = await response.json();
                setEmployees(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchEmployees();
    }, []);

    if (loading) return <p>Cargando empleados...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="container">
            <h1>Expedientes de Empleados - SSME-HCG</h1>
            <table>
                <thead>
                    <tr>
                        <th>RUD</th>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Adscripción</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Nombres de propiedad en minúsculas para coincidir con la API */}
                    {employees.map(employee => (
                        <tr key={employee.rud}>
                            <td>{employee.rud}</td>
                            <td>{employee.nombre}</td>
                            <td>{employee.categoria}</td>
                            <td>{employee.adscripcion}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default EmployeeList;