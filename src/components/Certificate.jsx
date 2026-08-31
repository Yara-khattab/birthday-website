import React, { useState } from 'react'
import { useSite } from '../context/SiteContext.jsx'

function CertificateContent() {
  return (
    <div className="relative bg-cream border-2 border-rose rounded [outline:1px_solid_#c2185b] outline-offset-[6px] px-6 py-8 sm:px-10 sm:py-10 text-center">
      <div className="absolute w-8 h-8 border-2 border-pinkbrand/70 top-0 left-0 border-r-0 border-b-0 rounded-tl" />
      <div className="absolute w-8 h-8 border-2 border-pinkbrand/70 top-0 right-0 border-l-0 border-b-0 rounded-tr" />
      <div className="absolute w-8 h-8 border-2 border-pinkbrand/70 bottom-0 left-0 border-r-0 border-t-0 rounded-bl" />
      <div className="absolute w-8 h-8 border-2 border-pinkbrand/70 bottom-0 right-0 border-l-0 border-t-0 rounded-br" />
      <div className="text-2xl mb-2">🌸</div>
      <div className="font-changa text-2xl sm:text-[28px] text-rose">Certificate of Appreciation 💗</div>
      <div className="w-16 h-0.5 bg-pinkbrand mx-auto my-4" />
      <div className="text-xs tracking-[3px] uppercase text-plum/65 mb-2">Presented to</div>
      <div className="font-changa text-4xl sm:text-[38px] text-plum mb-6">Lolo</div>
      <p className="font-serifvoice italic text-[15px] sm:text-[17px] leading-8 text-plum mb-5">
        For being an amazing sister, a best friend,<br />
        and always being there when I need you.
      </p>
      <p className="font-serifvoice text-[15px] sm:text-[17px] leading-8 text-plum mb-6">
        Thank you for being a beautiful part of my life.<br />
        I'm so proud of you, and I know you'll be<br />
        the best mom in the world. 🥹💗
      </p>
      <div className="font-changa text-xl sm:text-[22px] text-rose mb-6">Happy 25th Birthday! 🎂</div>
      <div className="w-28 h-px bg-lightpink mx-auto mb-3" />
      <div className="font-serifvoice italic text-sm text-plum/85">Love you forever, ya Om Hamoza 💗</div>
    </div>
  )
}

export default function Certificate() {
  const { goTo, openModal } = useSite()
  const [isOpen, setIsOpen] = useState(false)

  function openGift() {
    setIsOpen(true)
    openModal({
      content: <CertificateContent />,
      wide: true,
      btnLabel: 'Officially Approved ✓',
      onClose: () => setIsOpen(false)
    })
  }

  return (
    <div className="screen" id="screen-certificate">
      <div className="font-changa text-2xl sm:text-[26px] text-plum mb-2">حاجة صغيرة ليكي 🎁</div>
      <div className="text-rose font-semibold text-sm mb-8">دي مخصوص ليكي، افتحيها 💗</div>
      <div className={'gift-box' + (isOpen ? ' open' : '')} onClick={openGift}>
        <div className="gift-lid">
          <div className="gift-bow">🎀</div>
        </div>
        <div className="gift-base">
          <div className="gift-ribbon-v"></div>
        </div>
      </div>
      <button className="mt-7 bg-rose text-white font-tajawal font-bold text-[15px] px-8 py-3 rounded-full shadow-lg transition-transform hover:-translate-y-1 hover:bg-plum" onClick={() => goTo('final')}>
       لسه عايزة أقولك حاجة 💗</button>
    </div>
  )
}
