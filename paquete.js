class Paquete {
  constructor(tamanio) {
    this.ack = -1;
    this.tamanio = tamanio;
  }

  setACK(tamanio){
    this.ack = tamanio;
  }
}