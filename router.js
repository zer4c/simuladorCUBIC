class Router {
  constructor(tamanioBuffer, sender, receiver) {
    this.tamanioBuffer = tamanioBuffer;
    this.sender = sender;
    this.receiver = receiver;
  }

  recibirEnviarPaqueteSender(listaPaquetes) {
    const filtroPaquete = listaPaquetes.slice(0, this.tamanioBuffer);
    return this.receiver.recibirPaquetesRouter(filtroPaquete);
  }

  recibirEnviarDePaqueteReceiver(listaPaquetes) {
    this.sender.recibirACK(listaPaquetes);
  }
  
  setTamanioBuffer(tamanioBuffer){
    this.tamanioBuffer = tamanioBuffer;
  }
}
