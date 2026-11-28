export function estaAbiertoAhora(horaApertura, horaCierre) {
  const horaActual = new Date().getHours();
  // Si cierra después de medianoche (ej. abre 21, cierra 4)
  if (horaCierre < horaApertura) {
    return horaActual >= horaApertura || horaActual < horaCierre;
  }
  // Horario normal en el mismo día
  return horaActual >= horaApertura && horaActual < horaCierre;
}