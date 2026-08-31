import { useState } from 'react'
import { useSite } from '../context/SiteContext.jsx'
import memories from '../data/memories.js'

export default function MemoryCapsule() {
  const { goTo, openModal } = useSite()
  const [index, setIndex] = useState(-1)
  const [isOpen, setIsOpen] = useState(false)
  function openCapsule() {
    const nextIndex = (index + 1) % memories.length
    setIndex(nextIndex)
    setIsOpen(true)
    openModal({
      icon: '🕰️',
      text: memories[nextIndex],
      wrong: false,
      btnLabel: 'فاكره',
      onClose: () => setIsOpen(false)
    })
  }

  return (
    <div className="screen" id="screen-capsule">
      <div className="font-changa text-4xl sm:text-[35px] text-plum mb-3">زمان شوية🕰️</div>
      <div className="text-rose text-[18px] mb-5 font-semibold">دوسي… وخليها تحكي</div>
      <div className={'capsule-shape' + (isOpen ? ' open' : '')} onClick={openCapsule}>
        <div className="capsule-lid"></div>
        <div className="capsule-body">
          <div className="capsule-shine"></div>
        </div>
      </div>
      <div className="text-[16px] text-rose mt-4 font-bold">
      {index < 0 ? 'الحكاية لسه بتبدأ' : `ذكرى ${index + 1} من ${memories.length}`}
     </div>
    {index >= memories.length - 1 && (
     <button className="mt-5 bg-rose text-white font-tajawal font-bold text-base px-6 py-3.5 rounded-full shadow-lg transition-transform hover:-translate-y-1 hover:bg-plum"
    onClick={() => goTo('quiz1')}> حان وقت إظهار الحب 💗</button>)}
    </div>
  )
}
