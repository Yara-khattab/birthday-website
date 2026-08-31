import { useEffect, useRef } from 'react'
import { useSite } from '../context/SiteContext.jsx'

import img1 from '../assets/memory1.jpg'
import img2 from '../assets/memory2.jpg'
import img3 from '../assets/memory3.jpg'
import img4 from '../assets/memory4.jpg'
import img5 from '../assets/memory5.jpg'
import img6 from '../assets/memory6.jpg'
import img7 from '../assets/memory7.jpg'
import img8 from '../assets/memory8.jpg'
import img9 from '../assets/memory9.jpg'

const photos = [
  { src: img1, caption: "الصورة اللي اتصورناها بدل صورة العيد وغالبا كننا رايحين للدكتور" },
  { src: img2, caption: "عيدميلادك ال 21 كننا عاملين سيشن في البيت على الضيق والفوتجورافر العظيمه هدير" },
  { src: img3, caption: "صورة العيد الحمدلله كانت بطه كبرت شوية كننا في 2023" },
  { src: img4, caption: "صورة العيد بردو كان اول عيد لبطه تقريبا كننا في 2021" },
  { src: img5, caption: "صورة من حنه بسنت عادي بس بحب الصورة دي اووي" },
  { src: img6, caption: "الصورة اللي بناخدها في المناسبات مع تيتا" },
  { src: img7, caption: "الصورة اللي صورتيها لي في فرحك وبقت الصورة المفضله عندي" },
  { src: img8, caption: "يوم فرحك والله ماشاء الله شكلك كان تحفههه اللهم بارك" },
  { src: img9, caption: "الصورة اللي بنتصورها في كل مناسبه والمناسبه المره دي كانت فرحك" },
]

const photoCount = photos.length
const loopPhotos = [...photos, ...photos]
const ITEM_WIDTH = 155,ITEM_MARGIN = 30,PERIOD_WIDTH = photoCount * (ITEM_WIDTH + ITEM_MARGIN)
const SPEED = 60
export default function Clothesline() {
  const { goTo } = useSite()
  const reelRef = useRef(null)
  const rafIdRef = useRef(null)
  const startTimeRef = useRef(null)
  const currentDistanceRef = useRef(0)

  useEffect(() => {
    function step(timestamp) {
      if (startTimeRef.current === null) startTimeRef.current = timestamp
      const elapsedSeconds = (timestamp - startTimeRef.current) / 1000
      const distance = (elapsedSeconds * SPEED) % PERIOD_WIDTH
      currentDistanceRef.current = distance
      if (reelRef.current) {
        reelRef.current.style.transform = `translateX(-${distance}px)`
      }
      rafIdRef.current = requestAnimationFrame(step)
    }
    rafIdRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafIdRef.current)
  }, [])

  function handleMouseEnter() {
    cancelAnimationFrame(rafIdRef.current)
  }
 function handleMouseLeave() {
    startTimeRef.current = performance.now() - (currentDistanceRef.current / SPEED) * 1000
    function step(timestamp) {
      const elapsedSeconds = (timestamp - startTimeRef.current) / 1000
      const distance = (elapsedSeconds * SPEED) % PERIOD_WIDTH
      currentDistanceRef.current = distance
      if (reelRef.current) {
        reelRef.current.style.transform = `translateX(-${distance}px)`
      }
      rafIdRef.current = requestAnimationFrame(step)
    }
    rafIdRef.current = requestAnimationFrame(step)
  }

  return (
    <div className="screen" id="screen-gallery">
      <div className="font-changa text-2xl sm:text-[35px] text-plum mb-2">من ألبومنا 📸</div>
      <div className="text-rose text-sm mb-4">كل صورة وراها حكاية صغيرة 💗</div>
      <div className="relative w-full max-w-[720px] mx-auto" dir="ltr">
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-plum/55 z-[1]" />
        <div className="overflow-hidden pt-6" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
          onTouchStart={handleMouseEnter} onTouchEnd={handleMouseLeave}>
          <div className="clothesline-reel" ref={reelRef}>
            {loopPhotos.map((item, i) => (
              <div className="polaroid flex flex-col items-center" key={i} style={{ width: `${ITEM_WIDTH}px` }}>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[20px] z-10">📌</div>
                <div className="w-[150px] h-[175px] overflow-hidden bg-gray-100 rounded-sm">
                  <img src={item.src} alt="Memory" className="w-full h-full object-cover object-[center_20%]" />
                  </div>
                <div className="text-center text-[11px] font-tajawal mt-1.5 text-plum font-medium whitespace-normal break-words leading-tight">
                  {item.caption}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <button className="mt-7 bg-rose text-white font-tajawal font-bold text-base px-8 py-3.5 rounded-full shadow-lg transition-transform hover:-translate-y-1 hover:bg-plum" onClick={() => goTo('wheel')}>
      نجرب حظنا؟ 🍀</button>
    </div>
  )
}