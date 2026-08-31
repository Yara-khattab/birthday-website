import { useSite } from '../context/SiteContext.jsx'
import photo1 from '../assets/photo1.jpg'
import photo2 from '../assets/photo2.jpg'
import photo3 from '../assets/photo3.jpg'
import photo4 from '../assets/photo4.jpg'
import photo5 from '../assets/photo5.jpg'
import photo6 from '../assets/photo6.jpg'
import photo7 from '../assets/photo7.jpg'
const memoryPhotos = [photo1, photo2, photo3, photo4, photo5, photo6, photo7]
export default function BackgroundBalloons() {
  const { screen } = useSite()
  if (screen === 'gallery' || screen === 'opening') return null
  const balloons = new Array(7).fill(0)

  return (
    <div id="bg-balloons">
      {balloons.map((_, i) => (
        <div key={i} className="balloon size-20 border-[2px] border-pinkbrand flex items-center justify-center text-lg shadow-lg bg-cover bg-center"
          style={{ right: `${5 + i * 13}%`,
            backgroundImage: `url(${memoryPhotos[i]})`,backgroundPosition: 'center 25%',
            animationDuration: `${13 + i * 1.9}s`,
            animationDelay: `-${i * 0.3}s`
          }}>
        </div>
      ))}
    </div>
  )
}
