"use client";

/** Synthesised interface sounds. Off until the visitor turns them on. */
type Cue = "hover" | "click" | "whoosh";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let hum: OscillatorNode[] = [];
let noise: AudioBuffer | null = null;

/** Call from a click or key press: browsers keep audio suspended until a gesture. */
export async function enableSound(volume = 0.25) {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  await ctx.resume();
  master!.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
}

export async function disableSound() {
  if (!ctx || !master) return;
  stopHum();
  master.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
  await new Promise((r) => setTimeout(r, 150));
  await ctx.suspend();
}

function envelope(peak: number, attack: number, release: number) {
  const gain = ctx!.createGain();
  const t = ctx!.currentTime;
  gain.gain.setValueAtTime(0.0001, t); // exponential ramps cannot touch zero
  gain.gain.exponentialRampToValueAtTime(peak, t + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
  gain.connect(master!);
  return gain;
}

function tone(from: number, to: number, seconds: number, peak: number, type: OscillatorType) {
  const osc = ctx!.createOscillator();
  const t = ctx!.currentTime;
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + seconds);
  osc.connect(envelope(peak, 0.004, seconds));
  osc.start(t);
  osc.stop(t + seconds + 0.05);
}

export function play(cue: Cue) {
  if (!ctx || ctx.state !== "running") return;
  if (cue === "hover") return tone(1800, 2200, 0.05, 0.12, "sine");
  if (cue === "click") return tone(900, 220, 0.09, 0.35, "triangle");
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const t = ctx.currentTime;
  source.buffer = noise;
  filter.type = "bandpass";
  filter.Q.value = 1.2;
  filter.frequency.setValueAtTime(250, t);
  filter.frequency.exponentialRampToValueAtTime(3200, t + 0.35);
  source.connect(filter).connect(envelope(0.5, 0.2, 0.4));
  source.start(t);
  source.stop(t + 0.65);
}

export function startHum() {
  if (!ctx || hum.length) return;
  const gain = ctx.createGain();
  gain.gain.value = 0.06;
  gain.connect(master!);
  hum = [55, 55.4].map((frequency) => {
    const osc = ctx!.createOscillator();
    osc.frequency.value = frequency; // the 0.4 Hz gap makes a slow beat
    osc.connect(gain);
    osc.start();
    return osc;
  });
}

export function stopHum() {
  hum.forEach((osc) => osc.stop(ctx!.currentTime + 0.2));
  hum = [];
}
