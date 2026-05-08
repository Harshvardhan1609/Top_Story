let audioCtx = null

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
}

const playTone = (freq, type, duration, volume = 0.1) => {
  initAudio()
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  
  osc.type = type
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime)
  
  gain.gain.setValueAtTime(volume, audioCtx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration)
  
  osc.connect(gain)
  gain.connect(audioCtx.destination)
  
  osc.start()
  osc.stop(audioCtx.currentTime + duration)
}

export const jumpSound = () => {
  playTone(300, 'sine', 0.1)
  setTimeout(() => playTone(600, 'sine', 0.1), 50)
}

export const coinSound = () => {
  playTone(900, 'triangle', 0.08)
}

export const stompSound = () => {
  playTone(100, 'sawtooth', 0.15, 0.2)
  playTone(50, 'sawtooth', 0.15, 0.2)
}

export const powerUpSound = () => {
  const notes = [261.6, 329.6, 392, 523.3, 659.3]
  notes.forEach((f, i) => {
    setTimeout(() => playTone(f, 'square', 0.1), i * 80)
  })
}

export const levelWinSound = () => {
  const notes = [261.6, 329.6, 392, 523.3, 659.3, 784]
  notes.forEach((f, i) => {
    setTimeout(() => playTone(f, 'square', 0.1), i * 100)
  })
}

export const gameOverSound = () => {
  const notes = [392, 349.2, 329.6, 261.6]
  notes.forEach((f, i) => {
    setTimeout(() => playTone(f, 'square', 0.2), i * 200)
  })
}
