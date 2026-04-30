class Receiver {
  constructor() {
    this.siguienteEsperado = 1;
  }

  recibirPaquetesRouter(paquetes) {
    const paquetesACK = [];
    for (const paquete of paquetes) {
      if (paquete.secuencia === this.siguienteEsperado) {
        this.siguienteEsperado++;
      }
      const respuesta = new Paquete(paquete.secuencia);
      respuesta.setACK(this.siguienteEsperado);
      paquetesACK.push(respuesta);
    }
    return paquetesACK;
  }
}
