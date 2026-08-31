import { useSite } from '../context/SiteContext.jsx'

const items = [
  {icon: '🧸',title: 'من وإحنا صغيرين',text: 'من وإحنا صغيرين بنلعب سوا وبرخم عليكي، ولسه بحب أرخم عليكي'},
  { icon: '🎒', title: 'أيام المدرسة', text: 'كنت بفتخر بيكي، خصوصًا لما المدرسين يعرفوا إني أختك' },
  { icon: '📚', title: 'امتحانات الثانوية العامة', text: 'من أول الامتحان لحد ما أخرج، كنتِ دايمًا جنبي تطمنيني' },
  { icon: '🎓', title: 'تقديم الكلية', text: 'متردده ومش عارفه حاجه بس إنتِ كنتِ بتظبطيلي كل حاجة' },
  { icon: '💗', title: 'ودلوقتي', text:'ومهما كبرنا واتغيرت حاجات كتير، لسه بنكبر سوا'}
]

export default function Timeline() {
  const { goTo } = useSite()
  return (
    <div className="screen" id="screen-timeline">
      <div className="font-changa text-2xl sm:text-[32px] text-plum mb-1 md:mb-3">كل خطوة كنتي معايا فيها 💗</div>
      <div className="text-rose text-lg mb-3 sm:mb-6">Every chapter had you in it</div>
      <div className="flex flex-col gap-2.5 sm:gap-4 max-w-[480px] w-full overflow-y-auto max-h-[70vh]">
        {items.map((it, i) => (
          <div className="bg-white border-2 border-lightpink rounded-2xl px-4 py-2.5 sm:py-4 text-right flex items-center gap-3 shadow-sm" key={i}>
            <div className="text-xl sm:text-2xl flex-shrink-0">{it.icon}</div>
            <div>
              <h4 className="font-changa text-[15px] sm:text-[17px] text-rose mb-1.5">{it.title}</h4>
              <p className="text-[12px] sm:text-sm text-plum/85 leading-tight sm:leading-normal">{it.text}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-5 bg-rose text-white font-tajawal font-bold text-base px-8 py-3.5 rounded-full shadow-lg transition-transform hover:-translate-y-1 hover:bg-plum" onClick={() => goTo('capsule')}>
      استني، افتكرت حاجة</button>
    </div>
  )
}
