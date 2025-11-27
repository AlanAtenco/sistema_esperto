function diagnosticar() {
    const caso = document.getElementById("sintoma").value;
    let diagnostico = "";
    let accion = "";

    switch (caso) {
        case "1":
            diagnostico = "Exfiltración de Datos";
            accion = "Bloquear IP de destino.";
            break;
        case "2":
            diagnostico = "Ataque de Fuerza Bruta";
            accion = "Bloquear temporalmente el IP de origen.";
            break;
        case "3":
            diagnostico = "Botnet / Malware Spammer";
            accion = "Aislar el servidor de correo.";
            break;
        case "4":
            diagnostico = "Denegación de Servicio a BD (Slowloris/Query Flood)";
            accion = "Mitigar consultas y analizar tráfico.";
            break;
        case "5":
            diagnostico = "Error de configuración de permisos";
            accion = "Corregir permisos a '644' o '755'.";
            break;
        case "6":
            diagnostico = "Intento de Escalada de Privilegios";
            accion = "Desactivar temporalmente el usuario.";
            break;
        case "7":
            diagnostico = "Suplantación MAC / ARP Spoofing";
            accion = "Bloquear dispositivo sospechoso.";
            break;
        case "8":
            diagnostico = "Ataque SYN Flood";
            accion = "Habilitar protección SYN.";
            break;
        case "9":
            diagnostico = "Intento de SQL Injection";
            accion = "Filtrar y validar entradas.";
            break;
        case "10":
            diagnostico = "Tráfico Comando y Control (C2)";
            accion = "Investigar origen y destino.";
            break;
    }

    document.getElementById("resultado").innerHTML = `
        <h2>🔍 Diagnóstico</h2>
        <p><strong>Evento Detectado:</strong> ${diagnostico}</p>
        <p><strong>Recomendación:</strong> ${accion}</p>
    `;
}
