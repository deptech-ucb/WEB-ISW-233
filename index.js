
const Todo_Lista = {
    lista : [],

    agregar(tarea){
        this.lista.push(tarea);
    }
    
}


const boton_Agregar = document.getElementById("add-btn");


boton_Agregar.addEventListener("click", () => {
    const input_Texto = document.getElementById("todo-input");
    Todo_Lista.agregar(input_Texto.value);
    input_Texto.value = "";
    recargar_Tareas(); 
}); 


export function recargar_Tareas(){
    const contenedor_Tareas = document.getElementById("todo-list");
 
    contenedor_Tareas.innerHTML = "";

    Todo_Lista.lista.forEach(tarea => {
        const li_Elemento = document.createElement("li");
        li_Elemento.textContent = tarea;
        contenedor_Tareas.appendChild(li_Elemento);
    });


ç
}