import { useSite } from '../context/SiteContext.jsx'
import Background from "../assets/background.jpg"

const balloonColors = ['#f48fb1', '#ffd36e', '#c2185b', '#b389f0', '#7ecbe0']

export default function Opening() {
  const { goTo } = useSite()
  return (
    <div className="screen !p-0 justify-end" id="screen-opening">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${Background})`, backgroundPosition: 'center 25%'}}/>
        <div  className="absolute inset-0"  style={{
         background:'linear-gradient(180deg, rgba(122,18,64,0.1) 0%, rgba(122,18,64,0.45) 100%)'}}/>
        <div className="absolute inset-0 flex items-center justify-center text-plum/60 text-sm font-semibold text-center px-6">
        </div>
      </div>
      {balloonColors.map((color, i) => (
        <div key={i} className="balloon"
          style={{  right: `${8 + i * 17}%`,  width: `${44 + (i % 3) * 6}px`, height: `${58 + (i % 3) * 8}px`,
            background: color,  animationDuration: `${12 + i * 1.6}s`,  animationDelay: `-${i * 0.5}s`
          }}
        />
      ))}
      <button  className="relative z-10 mb-10 bg-rose/50 text-white font-tajawal font-bold text-lg px-9 py-4 rounded-full shadow-2xl transition-transform hover:-translate-y-1 hover:bg-plum"
        onClick={() => goTo('envelope')}> يلا نبدأ العيد ميلاد 🎉</button>
    </div>
  )
}
