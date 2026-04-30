class Sender {
  constructor(smss, sstresh) {
    this.smss = smss;
    this.sstresh = sstresh;
    this.wmax = 0;
    this.K = 0;
    this.t = 0;
    this.flightSize = 0;
    this.tamanioActual = 1;
    this.ultimoAck = 0;
    this.primerThreshold = false;
    this.C = 0.4;
    this.bCubic = 0.7;

    if (smss > 2190) {
      this.iw = 2;
    } else if (smss > 1095 && smss <= 2190) {
      this.iw = 3;
    } else {
      this.iw = 4;
    }

    this.cwnd = this.iw;
    this.cwndEpoch = this.iw;
  }

  crearPaquetes() {
    const cant = Math.max(1, Math.floor(this.cwnd));
    const paquetes = [];
    for (let i = 0; i < cant; i++) {
      paquetes.push(new Paquete(this.tamanioActual + i));
    }
    this.flightSize = cant;
    return paquetes;
  }

  recibirACK(paquetesACK) {
    if (paquetesACK.length < this.flightSize) {
      this.manejarTimeout();
      return;
    }

    let ackDuplicados = 0;
    let nuevosAcks = 0;

    for (const paquete of paquetesACK) {
      if (paquete.ack > this.ultimoAck) {
        ackDuplicados = 0;
        nuevosAcks++;
        this.ultimoAck = paquete.ack;
        this.tamanioActual = paquete.ack;
      } else if (paquete.ack === this.ultimoAck) {
        ackDuplicados++;
        if (ackDuplicados === 3) {
          this.manejarPerdida();
          return;
        }
      }
    }

    if (this.primerThreshold && this.cwnd >= this.sstresh) {
      this.t++;
    }

    for (let i = 0; i < nuevosAcks; i++) {
      this.actualizarCWND();
    }
  }

  actualizarCWND() {
    if (this.cwnd < this.sstresh) {
      this.cwnd = Math.min(this.cwnd + 1, this.sstresh);
    } else {
      if (!this.primerThreshold) {
        this.iniciarCA();
      }

      const siguiente = this.C * Math.pow(this.t + 1 - this.K, 3) + this.wmax;
      let target;
      if (siguiente < this.cwnd) {
        target = this.cwnd;
      } else if (siguiente > 1.5 * this.cwnd) {
        target = 1.5 * this.cwnd;
      } else {
        target = siguiente;
      }
      this.cwnd += (target - this.cwnd) / this.cwnd;
    }
  }

  iniciarCA() {
    this.primerThreshold = true;
    this.cwndEpoch = this.cwnd;
    if (this.wmax === 0) {
      this.wmax = this.cwnd;
      this.K = 0;
    } else {
      this.K = Math.pow((this.wmax - this.cwndEpoch) / this.C, 1 / 3);
    }
    this.t = 0;
  }

  manejarPerdida() {
    this.wmax = this.cwnd;
    this.sstresh = Math.max(this.flightSize * this.bCubic, 2);
    this.cwnd = this.sstresh;
    this.cwndEpoch = this.cwnd;
    this.K = Math.pow((this.wmax - this.cwndEpoch) / this.C, 1 / 3);
    this.t = 0;
    this.primerThreshold = true;
  }

  manejarTimeout() {
    this.wmax = this.cwnd;
    this.sstresh = Math.max(this.flightSize * this.bCubic, 2);
    this.cwnd = this.iw;
    this.K = 0;
    this.t = 0;
    this.primerThreshold = false;
  }
}
