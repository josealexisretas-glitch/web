function ocultarSecciones() {
  document.querySelectorAll("main > section, main > div.content-container > section").forEach((section) => {
    section.classList.add("seccion-oculta")
  })

  const secciones = [
    "#inicio",
    ".why-choose-us",
    ".bienvenida",
    ".services",
    ".oferta-educativa",
    "#seccion-serv-escolares",
    "#seccion-serv-docentes",
    "#seccion-vinculacion",
    "#seccion-contraloria",
    "#seccion-electronica",
    "#seccion-construccion",
    "#seccion-programacion",
    "#seccion-recursos-humanos",
    "#seccion-ciberseguridad",
  ]

  secciones.forEach((sel) => {
    const elemento = document.querySelector(sel)
    if (elemento) {
      elemento.classList.add("seccion-oculta")
    }
  })
}

function mostrarInicio() {
  ocultarSecciones()
  document.querySelector("#inicio").classList.remove("seccion-oculta")
  document.querySelector(".why-choose-us").classList.remove("seccion-oculta")
  document.querySelector(".bienvenida").classList.remove("seccion-oculta")
  document.querySelector(".services").classList.remove("seccion-oculta")
  document.querySelector(".oferta-educativa").classList.remove("seccion-oculta")
}

function abrirModal(tipoDocumento) {
  
  const modal = document.getElementById("modal-solicitud");
  const documentoTipo = document.getElementById("documento-tipo");
  documentoTipo.textContent = tipoDocumento;
  modal.classList.add("active");

  // Aquí se envía la solicitud al backend
  enviarSolicitud(tipoDocumento);
}



function enviarSolicitud(documento) {
  const datos = new FormData();
  datos.append("documento", documento);

  fetch("guardar_solicitud.php", {
    method: "POST",
    body: datos
  })
  .then(res => res.text())
  .then(data => {
    if (data === "OK") {
      alert("Solicitud guardada correctamente en la base de datos.");
    } else {
      alert("Error al guardar la solicitud: " + data);
    }
  })
  .catch(err => console.error("Error al conectar con el servidor:", err));
}


function cerrarModal() {
  const modal = document.getElementById("modal-solicitud")
  modal.classList.remove("active")
}

// Cerrar modal al hacer clic fuera del contenido
document.addEventListener("click", (e) => {
  const modal = document.getElementById("modal-solicitud")
  if (e.target === modal) {
    cerrarModal()
  }
})

// Cerrar modal con tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarModal()
  }
})

document.addEventListener("DOMContentLoaded", () => {
  mostrarInicio()

  // NavegaciÃ³n principal
  document.querySelector('a[href="#inicio"]').addEventListener("click", (e) => {
    e.preventDefault()
    mostrarInicio()
  })

  document.querySelector('a[href="#serv-escolares"]').addEventListener("click", (e) => {
    e.preventDefault()
    ocultarSecciones()
    document.getElementById("seccion-serv-escolares").classList.remove("seccion-oculta")
  })

  document.querySelector('a[href="#serv-docentes"]').addEventListener("click", (e) => {
    e.preventDefault()
    ocultarSecciones()
    document.getElementById("seccion-serv-docentes").classList.remove("seccion-oculta")
  })

  document.querySelector('a[href="#vinculacion"]').addEventListener("click", (e) => {
    e.preventDefault()
    ocultarSecciones()
    document.getElementById("seccion-vinculacion").classList.remove("seccion-oculta")
  })

  document.querySelector('a[href="#contraloria"]').addEventListener("click", (e) => {
    e.preventDefault()
    ocultarSecciones()
    document.getElementById("seccion-contraloria").classList.remove("seccion-oculta")
  })

  // Botones de regresar
  document.getElementById("regresar-serv-escolares").addEventListener("click", (e) => {
    e.preventDefault()
    mostrarInicio()
  })

  document.getElementById("regresar-serv-docentes").addEventListener("click", (e) => {
    e.preventDefault()
    mostrarInicio()
  })

  document.getElementById("regresar-vinculacion").addEventListener("click", (e) => {
    e.preventDefault()
    mostrarInicio()
  })

  document.getElementById("regresar-contraloria").addEventListener("click", (e) => {
    e.preventDefault()
    mostrarInicio()
  })

  // Event listeners para items de servicios clickeables
  document.querySelectorAll(".btn-primary-modern").forEach((button) => {
    button.addEventListener("click", () => {
      const doc = button.getAttribute("data-doc")
      abrirModal(doc)
    })
  })

  // Event listeners para items de servicios clickeables
  document.querySelectorAll(".services-list-modern li").forEach((item) => {
    item.addEventListener("click", () => {
      const doc = item.getAttribute("data-doc")
      abrirModal(doc)
    })
  })

  document.querySelectorAll(".carrera-card-modern").forEach((card) => {
  card.addEventListener("click", () => {
    const carrera = card.getAttribute("data-carrera")
    ocultarSecciones()
    document.getElementById(`seccion-${carrera}`).classList.remove("seccion-oculta")
  })
})

const carreras = ["electronica", "construccion", "programacion", "recursos-humanos", "ciberseguridad"]

carreras.forEach((carrera) => {
  const backButton = document.getElementById(`regresar-${carrera}`)
  if (backButton) {
    backButton.addEventListener("click", (e) => {
      e.preventDefault()
      mostrarInicio()
    })
  }
})

  
  
})