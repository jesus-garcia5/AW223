// Servidor del Backend 
const URL="http://127.0.0.1:5000";

//Servicio 1: Peticion para consulta todo
export const obtenerEstudiantes = async() =>{
    const respuesta = await fetch(`${URL}/consultarAlumnos`);
    if (!respuesta.ok){
        throw new Error("No se contesto la consulta");
    }
    return await respuesta.json();
}


//Servicio 2: Peticion para guardar alumno 

export const guardarEstudiante = async(nombre, carrera)=>{
    const formData = new FormData();
    formData.append("txtNombre", nombre);
    formData.append("txtCarrera", carrera);

    const respuesta = await fetch(`${URL}/guardarAlumno`, {method: "POST", body: formData});
    if (!respuesta.ok){
        throw new Error("No se contesto la ruta de insert");
    }
    return await respuesta.json();
}


//Servicio 3: Peticion para alimiar un etudianete 
export const eliminarEstudiante = async(id)=>{
    const respuesta = await fetch(`${URL}/eliminarAlumno/${id}`, {method:"PUT"});
    
    if (!respuesta.ok){
        throw new Error("No se contesto el delete");
    }
    return await respuesta.json();
}
