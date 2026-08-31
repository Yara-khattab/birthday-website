import { useSite } from '../context/SiteContext.jsx'

const options = [
  { text: 'بحبك', val: 1 },
  { text: 'بحبك اووي', val: 2 },
  { text: 'بحبك اووي اووي', val: 3 },
  { text: 'بحبك اوووي اوووي اوووي 💗', val: 4 }
]

export default function LoveQuiz() {
  const { goTo, openModal } = useSite()
  function handleClick(val) {
    if (val === 4) {
      openModal({
        icon: '🥹',
        text: 'كنت متأكدة! يلا بقى نكمل آخر حاجة',
        wrong: false,
        btnLabel: 'يلا',
        onClose: () => goTo('certificate')
      })
    } else {
      openModal({
        icon: '😤',
        text: 'إجابة غلط، خلاص مافيش عيد ميلاد... جربي تاني!',
        wrong: true,
        btnLabel: 'حاضر، هجرب تاني'
      })
    }
  }

  return (
    <div className="screen" id="screen-lovequiz">
      <div className="bg-white rounded-3xl border-2 border-lightpink shadow-2xl px-6 py-7 sm:px-8 sm:py-10 max-w-[480px] w-full">
        <div className="text-xs text-rose font-bold tracking-wide mb-2">سؤال أخير</div>
        <h2 className="font-changa text-xl sm:text-2xl text-plum mb-5">بتحبيني قد ايه؟ 👀</h2>
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {options.map((o) => (
            <button className="bg-palepink border-2 border-lightpink rounded-2xl px-4 py-3 text-[15px] text-plum text-center transition-all hover:border-rose hover:bg-lightpink hover:scale-[1.02]"
              key={o.val}  onClick={() => handleClick(o.val)}>{o.text}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
