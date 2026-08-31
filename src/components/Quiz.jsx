import { useSite } from '../context/SiteContext.jsx'

export default function Quiz({ screenId, data, nextScreen }) {
  const { goTo, openModal } = useSite()
  function handleClick(i) {
    const correct = i === data.correctIndex
    if (correct) {
      openModal({
        icon: '💗',
        text: data.correctMsg,
        wrong: false,
        btnLabel: data.num === 10 ? 'تعالي نشوف صورنا 📸💗' : 'يلا كمّلي',
        onClose: () => goTo(nextScreen)
      })
    } else {
      openModal({
        icon: '🙄',
        text: data.wrongMsg,
        wrong: true,
        btnLabel: 'جربي تاني'
      })
    }
  }

  return (
    <div className="screen" id={`screen-${screenId}`}>
      <div className="bg-white rounded-3xl border-2 border-lightpink shadow-2xl px-6 py-7 sm:px-8 sm:py-10 max-w-[480px] w-full">
        <div className="text-sm text-rose font-bold tracking-wide mb-2">سؤال {data.num}</div>
        <h2 className="font-changa text-xl sm:text-2xl text-plum mb-5">{data.question}</h2>
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {data.options.map((opt, i) => (
            <button className="bg-palepink border-2 border-lightpink rounded-2xl px-4 py-3 text-[15px] text-plum text-center transition-all hover:border-rose hover:bg-lightpink hover:scale-[1.02]"
              key={i} onClick={() => handleClick(i)} >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
