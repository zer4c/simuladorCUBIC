class Sender {
  constructor(smss, sstresh) {
    this.iw = 0;
    this.cwnd = 0;
    this.cwndEpoch = 0;
    this.wmax = 0;
    this.sstresh = sstresh;
    this.primerThreshold = false;
    this.flightSize = 0;
    if (smss > 2190) {
      iw = 2;
    } else if (smss > 1095 && smss <= 2190) {
      iw = 3;
    } else {
      iw = 4;
    }
  }

  actualizarCWND(cantPaquetes) {
    if (this.cwnd < this.sstresh) {
      cwnd += cantPaquetes;
    } else {
      if(!this.primerThreshold){
        this.primerThreshold = true;
        this.wmax = this.cwnd;
        k = 0;
      }else{
        this.cwndEpoch = this.cwnd;
        c = 0.4;
      }
    }
    this.wmax = this.cwnd;
  }

  set;
}
