import React from 'react'
import { useSite } from '../context/SiteContext.jsx'

export default function Modal() {
  const { modal, closeModal } = useSite()
  const show = !!modal

  return (
    <div className={'modal-overlay' + (show ? ' show' : '')} onClick={(e) => {
      if (e.target === e.currentTarget) closeModal()
    }}>
      <div className={'modal-box' + (modal && modal.wide ? ' wide' : '')}>
        {modal && modal.content ? (
          <>
            {modal.content}
            <button className="mt-4 bg-rose text-white font-tajawal font-bold text-sm px-7 py-2.5 rounded-full" onClick={closeModal}>
              {modal.btnLabel || 'فاكره'}
            </button>
          </>
        ) : (
          <>
            <div className="text-4xl mb-3">{modal ? modal.icon : ''}</div>
            <div className={'text-lg font-semibold leading-8 mb-5 ' + (modal && modal.wrong ? 'text-red-600' : 'text-plum')}>
              {modal ? modal.text : ''}
            </div>
            <button className="bg-rose text-white font-tajawal font-bold text-sm px-7 py-2.5 rounded-full" onClick={closeModal}>
              {modal ? modal.btnLabel : 'فاكره'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
