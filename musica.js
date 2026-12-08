/**
 * Motor de música navideña cálida (estilo cajita musical / celesta)
 * con Web Audio API. No requiere archivos externos ni internet y
 * regula el volumen suavemente para no saturar al entrar.
 */

(() => {
  const FREQ = {
  R: 0,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

const CANCIONES = [
  {
    id: "noche-de-paz",
    titulo: "Noche de Paz",
    descripcion: "Cálida, tranquila y emotiva (ideal para noche estrellada)",
    tempo: 96,
    notas: [
      ["G4", 1.5, "C3"], ["A4", 0.5], ["G4", 1], ["E4", 3, "G3"],
      ["G4", 1.5, "C3"], ["A4", 0.5], ["G4", 1], ["E4", 3, "G3"],
      ["D5", 2, "G3"], ["D5", 1], ["B4", 3, "D3"],
      ["C5", 2, "C3"], ["C5", 1], ["G4", 3, "E3"],
      ["A4", 2, "F3"], ["A4", 1], ["C5", 1.5, "A3"], ["B4", 0.5], ["A4", 1],
      ["G4", 1.5, "C3"], ["A4", 0.5], ["G4", 1], ["E4", 3, "G3"],
      ["A4", 2, "F3"], ["A4", 1], ["C5", 1.5, "A3"], ["B4", 0.5], ["A4", 1],
      ["G4", 1.5, "C3"], ["A4", 0.5], ["G4", 1], ["E4", 3, "G3"],
      ["D5", 2, "G3"], ["D5", 1], ["F5", 1.5, "B3"], ["D5", 0.5], ["B4", 1],
      ["C5", 3, "C3"], ["E5", 3, "G3"],
      ["C5", 1, "C3"], ["G4", 1], ["E4", 1], ["G4", 1.5, "G3"], ["F4", 0.5], ["D4", 1], ["C4", 4, "C3"],
      ["R", 1],
    ],
  },
  {
    id: "feliz-navidad-clasica",
    titulo: "Te Deseamos Feliz Navidad",
    descripcion: "Clásica, acogedora y familiar",
    tempo: 126,
    notas: [
      ["G4", 1, "C3"], ["C5", 1, "C3"], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 1, "F3"], ["A4", 1],
      ["A4", 1, "D3"], ["D5", 1, "D3"], ["D5", 0.5], ["E5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 1, "G3"], ["G4", 1],
      ["G4", 1, "E3"], ["E5", 1, "E3"], ["E5", 0.5], ["F5", 0.5], ["E5", 0.5], ["D5", 0.5], ["C5", 1, "A3"], ["A4", 1],
      ["G4", 0.5, "F3"], ["G4", 0.5], ["A4", 1], ["D5", 1, "G3"], ["B4", 1], ["C5", 2, "C3"],
      ["G4", 1, "C3"], ["C5", 1], ["C5", 1], ["C5", 1], ["B4", 2, "G3"],
      ["B4", 1], ["C5", 1], ["B4", 1], ["A4", 1], ["G4", 2, "E3"],
      ["D5", 1, "G3"], ["E5", 1], ["D5", 1], ["C5", 1], ["G5", 1, "C3"], ["G4", 1],
      ["G4", 0.5, "F3"], ["G4", 0.5], ["A4", 1], ["D5", 1, "G3"], ["B4", 1], ["C5", 3, "C3"],
      ["R", 1],
    ],
  },
  {
    id: "jingle-bells",
    titulo: "Navidad, Navidad (Jingle Bells)",
    descripcion: "Alegre, luminosa y festiva",
    tempo: 138,
    notas: [
      ["E5", 1, "C3"], ["E5", 1], ["E5", 2, "G3"],
      ["E5", 1, "C3"], ["E5", 1], ["E5", 2, "G3"],
      ["E5", 1, "C3"], ["G5", 1], ["C5", 1.5, "E3"], ["D5", 0.5], ["E5", 4, "C3"],
      ["F5", 1, "F3"], ["F5", 1], ["F5", 1.5], ["F5", 0.5],
      ["F5", 1, "C3"], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
      ["E5", 1, "D3"], ["D5", 1], ["D5", 1], ["E5", 1], ["D5", 2, "G3"], ["G5", 2],
      ["E5", 1, "C3"], ["E5", 1], ["E5", 2, "G3"],
      ["E5", 1, "C3"], ["E5", 1], ["E5", 2, "G3"],
      ["E5", 1, "C3"], ["G5", 1], ["C5", 1.5, "E3"], ["D5", 0.5], ["E5", 4, "C3"],
      ["F5", 1, "F3"], ["F5", 1], ["F5", 1.5], ["F5", 0.5],
      ["F5", 1, "C3"], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
      ["G5", 1, "G3"], ["G5", 1], ["F5", 1], ["D5", 1], ["C5", 4, "C3"],
      ["R", 1],
    ],
  },
  {
    id: "o-tannenbaum",
    titulo: "Oh Árbol de Navidad",
    descripcion: "Elegante, nostálgica y suave",
    tempo: 108,
    notas: [
      ["G4", 1, "C3"], ["C5", 0.75, "C3"], ["C5", 0.25], ["C5", 1.5], ["D5", 0.5],
      ["E5", 0.75, "E3"], ["E5", 0.25], ["E5", 1.5], ["E5", 0.5],
      ["D5", 0.5, "G3"], ["E5", 0.5], ["F5", 1], ["B4", 1, "G3"], ["D5", 1], ["C5", 2, "C3"],
      ["G4", 1, "C3"], ["C5", 0.75, "C3"], ["C5", 0.25], ["C5", 1.5], ["D5", 0.5],
      ["E5", 0.75, "E3"], ["E5", 0.25], ["E5", 1.5], ["E5", 0.5],
      ["D5", 0.5, "G3"], ["E5", 0.5], ["F5", 1], ["B4", 1, "G3"], ["D5", 1], ["C5", 2, "C3"],
      ["G5", 0.5, "C3"], ["G5", 0.5], ["E5", 0.5], ["A5", 1.5, "F3"],
      ["G5", 0.5], ["G5", 0.5], ["F5", 0.5], ["F5", 1.5, "D3"],
      ["F5", 0.5, "G3"], ["F5", 0.5], ["D5", 0.5], ["G5", 1.5, "G3"],
      ["F5", 0.5], ["F5", 0.5], ["E5", 0.5], ["E5", 1.5, "C3"],
      ["G4", 1, "C3"], ["C5", 0.75], ["C5", 0.25], ["C5", 1.5], ["D5", 0.5],
      ["E5", 0.75, "E3"], ["E5", 0.25], ["E5", 1.5], ["E5", 0.5],
      ["D5", 0.5, "G3"], ["E5", 0.5], ["F5", 1], ["B4", 1, "G3"], ["D5", 1], ["C5", 3, "C3"],
      ["R", 1],
    ],
  },
  {
    id: "campana-sobre-campana",
    titulo: "Campana sobre Campana",
    descripcion: "Villancico tradicional navideño en español",
    tempo: 112,
    notas: [
      ["C5", 1, "C3"], ["C5", 0.5], ["C5", 0.5], ["C5", 1, "E3"], ["B4", 0.5], ["C5", 0.5],
      ["D5", 1.5, "G3"], ["B4", 0.5], ["G4", 2, "G3"],
      ["D5", 1, "G3"], ["D5", 0.5], ["D5", 0.5], ["D5", 1, "B3"], ["C5", 0.5], ["D5", 0.5],
      ["E5", 1.5, "C3"], ["C5", 0.5], ["G4", 2, "C3"],
      ["C5", 1, "C3"], ["C5", 0.5], ["C5", 0.5], ["C5", 1, "E3"], ["B4", 0.5], ["C5", 0.5],
      ["D5", 1.5, "G3"], ["B4", 0.5], ["G4", 2, "G3"],
      ["E5", 1, "C3"], ["D5", 0.5], ["C5", 0.5], ["D5", 1, "G3"], ["C5", 0.5], ["B4", 0.5],
      ["C5", 3, "C3"],
      ["E5", 1, "C3"], ["G5", 1], ["F5", 0.5, "F3"], ["E5", 0.5], ["D5", 1, "G3"],
      ["D5", 0.5], ["E5", 0.5], ["F5", 1, "G3"], ["E5", 0.5], ["D5", 0.5], ["C5", 2, "C3"],
      ["E5", 1, "C3"], ["G5", 1], ["F5", 0.5, "F3"], ["E5", 0.5], ["D5", 1, "G3"],
      ["D5", 0.5], ["E5", 0.5], ["F5", 1, "G3"], ["E5", 0.5], ["D5", 0.5], ["C5", 3, "C3"],
      ["R", 1],
    ],
  },
];

class ReproductorNavideno {
  constructor({ cancionId = "noche-de-paz", volumen = 0.25 } = {}) {
    this.ctx = null;
    this.masterGain = null;
    this.volumen = Math.max(0, Math.min(1, volumen));
    this.cancionActual = CANCIONES.find((c) => c.id === cancionId) || CANCIONES[0];
    this.reproduciendo = false;
    this.indiceNota = 0;
    this.timerId = null;
    this.onStateChange = null;
  }

  _asegurarContexto() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      // Limitamos la ganancia máxima interna (0.45) para que incluso al 100% suene cálido y nunca estridente.
      this.masterGain.gain.setValueAtTime(this.volumen * 0.45, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
  }

    async iniciar() {
      this._asegurarContexto();
      if (this.ctx.state === "suspended") {
        try {
          await this.ctx.resume();
        } catch {
          return false;
        }
      }
      if (this.ctx.state !== "running") {
        return false;
      }

      // Desbloqueo silencioso para Safari / Chrome móvil
      try {
        const buffer = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = buffer;
        src.connect(this.ctx.destination);
        src.start(0);
      } catch {
        // Ignorar si ya está desbloqueado
      }

      if (!this.reproduciendo) {
        this.reproduciendo = true;
        this._programarSiguiente();
        this._notificar();
      }
      return true;
    }

  pausar() {
    this.reproduciendo = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this._notificar();
  }

  async alternar() {
    if (this.reproduciendo) {
      this.pausar();
      return false;
    }
    return this.iniciar();
  }

  setVolumen(valor0a1) {
    this.volumen = Math.max(0, Math.min(1, valor0a1));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volumen * 0.45, this.ctx.currentTime, 0.05);
    }
  }

  cambiarCancion(cancionId, reproducirAhora = true) {
    const encontrada = CANCIONES.find((c) => c.id === cancionId);
    if (!encontrada) return;
    this.cancionActual = encontrada;
    this.indiceNota = 0;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (reproducirAhora) {
      this.reproduciendo = false;
      this.iniciar();
    } else {
      this._notificar();
    }
  }

  _tocarNota(freq, duracionSeg, esBajo = false) {
    if (!freq || !this.ctx || !this.masterGain) return;
    const ahora = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscArm = this.ctx.createOscillator();
    const filtro = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    // Timbre cálido de cajita musical / celesta
    osc.type = esBajo ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, ahora);

    oscArm.type = "sine";
    oscArm.frequency.setValueAtTime(freq * 2, ahora);

    const armGain = this.ctx.createGain();
    armGain.gain.setValueAtTime(esBajo ? 0.06 : 0.16, ahora);

    filtro.type = "lowpass";
    filtro.frequency.setValueAtTime(esBajo ? 900 : 2400, ahora);

    const pico = esBajo ? 0.24 : 0.42;
    const cola = Math.min(duracionSeg * 1.35, 2.2);

    env.gain.setValueAtTime(0.0001, ahora);
    env.gain.exponentialRampToValueAtTime(pico, ahora + 0.025);
    env.gain.exponentialRampToValueAtTime(pico * 0.35, ahora + Math.max(0.08, duracionSeg * 0.55));
    env.gain.exponentialRampToValueAtTime(0.0001, ahora + cola);

    osc.connect(filtro);
    oscArm.connect(armGain);
    armGain.connect(filtro);
    filtro.connect(env);
    env.connect(this.masterGain);

    osc.start(ahora);
    oscArm.start(ahora);
    osc.stop(ahora + cola + 0.05);
    oscArm.stop(ahora + cola + 0.05);
  }

  _programarSiguiente() {
    if (!this.reproduciendo) return;

    const { tempo, notas } = this.cancionActual;
    const segPorPulso = 60 / tempo;
    const [nota, pulsos, bajo] = notas[this.indiceNota];
    const duracionSeg = pulsos * segPorPulso;

    if (nota !== "R") {
      this._tocarNota(FREQ[nota], duracionSeg, false);
    }
    if (bajo && FREQ[bajo]) {
      this._tocarNota(FREQ[bajo], duracionSeg * 1.4, true);
    }

    this.indiceNota = (this.indiceNota + 1) % notas.length;
    this.timerId = setTimeout(() => this._programarSiguiente(), duracionSeg * 1000);
  }

  _notificar() {
    if (typeof this.onStateChange === "function") {
      this.onStateChange({
        reproduciendo: this.reproduciendo,
        cancion: this.cancionActual,
        volumen: this.volumen,
      });
    }
  }
}

  window.NAVIDAD_CANCIONES = CANCIONES;
  window.ReproductorNavideno = ReproductorNavideno;
})();
