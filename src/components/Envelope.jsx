import { useState } from 'react'
import { useSite } from '../context/SiteContext.jsx'

export default function Envelope() {
  const { goTo } = useSite()
  const [open, setOpen] = useState(false)
  function handleClick() {
    setOpen(true)
    setTimeout(() => goTo('letter'), 650)
  }

  return (
    <div className="screen" id="screen-envelope">
      <div id="envelope-wrap" className={'cursor-pointer ' + (open ? 'open' : '')} onClick={handleClick}>
        <div className="envelope">
          <div className="env-body"></div>
          <div className="env-heart">💗</div>
          <div className="env-flap"></div>
        </div>
      </div>
      <div className="mt-5 text-rose text-lg font-semibold opacity-90">افتح يا سمسم 😍</div>
    </div>
  )
}
