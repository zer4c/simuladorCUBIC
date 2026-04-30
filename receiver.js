class Receiver {
  constructor() {
    this.siguienteEsperado = 1;
  }

  recibirPaquetesRouter(paquetes) {
    const paquetesACK = [];
    for (const paquete of paquetes) {
      if (paquete.tamanio === this.siguienteEsperado) {
        this.siguienteEsperado++;
      }
      const respuesta = new Paquete(paquete.tamanio);
      respuesta.setACK(this.siguienteEsperado);
      paquetesACK.push(respuesta);
    }
    return paquetesACK;
  }
}
