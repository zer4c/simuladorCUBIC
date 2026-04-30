const smss = 1460;
const sender = new Sender(smss, 100);
const receiver = new Receiver();
const router = new Router(190, sender, receiver);

let rtt = 1;

function siguiente() {
  const paquetes = sender.crearPaquetes();
  const paquetesACK = router.recibirEnviarPaqueteSender(paquetes);
  router.recibirEnviarDePaqueteReceiver(paquetesACK);

  console.table({
    rtt: rtt,
    cwnd: +sender.cwnd.toFixed(2),
    sstresh: +sender.sstresh.toFixed(2),
    wmax: +sender.wmax.toFixed(2),
    K: +sender.K.toFixed(2),
    t: sender.t,
    paquetesEnviados: paquetes.length,
    tamanioBuffer: router.tamanioBuffer,
    fase: sender.cwnd < sender.sstresh ? "Slow Start" : "Congestion Avoidance",
  });

  rtt++;
}

function cambiarBuffer(nuevoTamanio) {
  router.setTamanioBuffer(nuevoTamanio);
  console.log("Buffer: " + nuevoTamanio);
}

function acksMalos() {
  receiver.forzarACKsMalos();
  console.log("Proximo RTT: 3 ACKs duplicados");
}
