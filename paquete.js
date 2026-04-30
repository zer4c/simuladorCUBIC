class Paquete {
  constructor(smss) {
    this.ack = -1;
    this.smss = smss;
  }

  setACK(tamanio){
    this.ack = tamanio;
  }
}