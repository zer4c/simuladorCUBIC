class Router {
  constructor(tamanioBuffer, sender, receiver) {
    this.tamanioBuffer = tamanioBuffer;
    this.sender = sender;
    this.receiver = receiver;
  }

  recibirPaqueteSender(listaPaquetes) {
    listaPaquetes.slice(0, this.tamanioBuffer);
    this.tamanioBuffer.push(listaPaquetes);
  }
  enviarPaqueteReceiver() {
    this.receiver.recibirPaquetesRouter(listaPaquetes);
  }
  recibirEnviarDePaqueteReceiver(listaPaquetes) {
    this.sender(listaPaquetes);
  }
}
