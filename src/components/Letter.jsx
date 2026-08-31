import { useSite } from '../context/SiteContext.jsx'

export default function Letter() {
  const { goTo } = useSite()
  return (
    <div className="screen" id="screen-letter">
    <div className="bg-white rounded-3xl border-2 border-lightpink shadow-2xl px-5 py-7 sm:px-9 sm:py-10 max-w-[540px] w-full animate-pop overflow-y-auto max-h-full text-center">
    <h1 className="font-changa text-xl sm:text-3xl text-plum mb-3 lg:mb-5"> يا لولييييييييييي💗💗💗</h1>
    <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
      <span className="font-poppins text-rose font-semibold">Happy birthday to my sister, my best friend, and my fav person foreverr</span>
    </p>
    <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
    إنتِ literally الشخص اللي دايمًا بلاقيه جنبي في كل حاجة، وأول واحدة بفكر أروح لها لما أحتاج أي حاجة.</p>
    <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
      <span className="font-poppins text-rose font-semibold">
        Thank you for always believing in me, supporting me, and being there through every little step
      </span>
    </p>
    <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
     ربنا يخليكي ليا ويبارك لي فيكيي يارب يارب 
      <br />
      <span className="font-poppins text-rose font-semibold">
       💗🥹🥹 I love you so so much, Loly 
      </span>
    </p>
    <button className="mt-5 bg-rose text-white font-tajawal font-bold text-base px-8 py-3.5 rounded-full shadow-lg transition-transform hover:-translate-y-1 hover:bg-plum"
      onClick={() => goTo('timeline')}>👀 ?Ready for more</button>
  </div>
</div>
  )
}
