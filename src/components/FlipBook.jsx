import { useState } from 'react'
import { useSite } from '../context/SiteContext.jsx'
import flipSpreads from '../data/flipPages.js'

export default function FlipBook() {
  const { goTo } = useSite()
  const [page, setPage] = useState(0)
  const [rotation, setRotation] = useState(0)
  const isLast = page === flipSpreads.length - 1
  const current = flipSpreads[page]
  function nextPage() {
    if (isLast) {
      goTo('lovequiz')
      return
    }
    const newRotation = rotation - 360
    setRotation(newRotation)
    setTimeout(() => {
      setPage((p) => p + 1)
    }, 350)
  }

  return (
    <div className="screen" id="screen-flipbook">
      <div className="font-changa text-2xl sm:text-[32px] text-plum mb-1">حكاية بين صفحتين 📖💗</div>
      <div className="text-rose text-sm mb-4 font-semibold">كل صفحة فيها حتة صغيرة من حكايتنا</div>
      <div className="book-flip-wrap mx-auto">
        <div className="book w-[min(520px,92vw)] h-[270px] sm:h-[300px]" style={{ transform: `rotateY(${rotation}deg)` }}>
          <div className="book-page book-page-photo !p-0 overflow-hidden h-full flex items-center justify-center bg-black/5">
            <img src={current.photo} alt="ذكرياتنا" className="w-full h-full object-cover"/>
          </div>
          <div className="book-spine"></div>
          <div className="book-page book-page-text h-full flex items-center">
            <p className="text-[13px] sm:text-[15px] leading-6 sm:leading-7 text-plum">{current.text}</p>
          </div>
        </div>
      </div>
      <div className="text-sm font-medium text-rose mt-3 mb-1">صفحة {page + 1} / {flipSpreads.length}</div>
      <button className="mt-3 bg-rose text-white font-tajawal font-bold text-base px-8 py-3.5 rounded-full shadow-lg transition-transform hover:-translate-y-1 hover:bg-plum" onClick={nextPage}>
        {isLast ? 'جاهزة لسؤال مهم؟ 👀' : 'نشوف اللي بعدها؟'}
      </button>
    </div>
  )
}