import { useSite, SCREEN_ORDER } from '../context/SiteContext.jsx'

export default function ProgressDots() {
  const { screen } = useSite()
  if (screen === 'opening') return null
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
      {SCREEN_ORDER.filter((id) => id !== 'opening').map((id) => (
        <div
          key={id}
          className={
            'h-2 rounded-full transition-all ' +
            (id === screen ? 'w-[22px] bg-rose' : 'w-2 bg-lightpink')
          }
        />
      ))}
    </div>
  )
}
