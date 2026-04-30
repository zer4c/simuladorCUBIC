class Receiver {
  constructor() {
    this.siguienteEsperado = 1;
    this.acksMalos = 0;
  }

  forzarACKsMalos() {
    this.acksMalos = 3;
  }

  recibirPaquetesRouter(paquetes) {
    const paquetesACK = [];
    for (const paquete of paquetes) {
      if (this.acksMalos > 0) {
        this.acksMalos--;
        const respuesta = new Paquete(paquete.tamanio);
        respuesta.setACK(this.siguienteEsperado);
        paquetesACK.push(respuesta);
      } else {
        if (paquete.tamanio === this.siguienteEsperado) {
          this.siguienteEsperado++;
        }
        const respuesta = new Paquete(paquete.tamanio);
        respuesta.setACK(this.siguienteEsperado);
        paquetesACK.push(respuesta);
      }
    }
    return paquetesACK;
  }
}
