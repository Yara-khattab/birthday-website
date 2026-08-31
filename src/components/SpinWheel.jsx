import { useState } from 'react'
import { useSite } from '../context/SiteContext.jsx'
import wheelPrizes from '../data/wheelPrizes.js'

const segmentAngle = 360 / wheelPrizes.length
export default function SpinWheel() {
  const { goTo, openModal } = useSite()
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  function spin() {
    if (spinning) return
    setSpinning(true)
    const prizeIndex = Math.floor(Math.random() * wheelPrizes.length)
    const segmentCenter = prizeIndex * segmentAngle + segmentAngle / 2
    const currentMod = ((rotation % 360) + 360) % 360
    const desiredMod = (360 - segmentCenter) % 360
    let delta = desiredMod - currentMod
    if (delta <= 0) delta += 360
    const extraSpins = 5 * 360
    const newRotation = rotation + delta + extraSpins
    setRotation(newRotation)
    setTimeout(() => {
      setSpinning(false)
      openModal({
        icon: '🎁',
        text: `مبروك! كسبتِ: ${wheelPrizes[prizeIndex]}`,
        wrong: false,
        btnLabel: 'يلا كمّلي'
      })
    }, 4100)
  }

  return (
    <div className="screen" id="screen-wheel">
      <div className="font-changa text-2xl sm:text-[32px] text-plum mb-10">عجلة الحظ 🎡</div>
      <div className="relative w-[min(230px,62vw)] h-[min(230px,62vw)] mx-auto mb-3">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl z-[5]">📍</div>
        <div className="wheel" style={{ transform: `rotate(${rotation}deg)` }}>
          {wheelPrizes.map((prize, i) => {
            const angle = i * segmentAngle + segmentAngle / 2
            const angleRad = (angle * Math.PI) / 180
            const radiusPct = 30
            const x = 50 + radiusPct * Math.sin(angleRad)
            const y = 50 - radiusPct * Math.cos(angleRad)
            return (
            <div className="wheel-label" key={i} style={{ left: `${x}%`, top: `${y}%` }}>{prize}</div>
            )
          })}
        </div>
      </div>
      <button className="bg-rose text-white font-tajawal font-bold text-base px-8 py-3.5 rounded-full shadow-lg transition-transform hover:-translate-y-1 hover:bg-rose/80 disabled:opacity-60 disabled:translate-y-0"
       onClick={spin} disabled={spinning}>{spinning ? 'بتلف...' : 'لفي العجلة يلا'}</button>
      <button className="mt-5 bg-transparent text-rose border-2 border-rose font-tajawal font-bold text-sm px-6 py-2.5 rounded-full"
      onClick={() => goTo('flipbook')}>نكمّل الحكاية ؟📖</button>
    </div>
  )
}
