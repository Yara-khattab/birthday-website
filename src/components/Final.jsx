import { useSite } from '../context/SiteContext.jsx'

export default function Final() {
  const { goTo } = useSite()
  return (
    <div className="screen " id="screen-final">
      <div className="max-w-[560px] w-full animate-pop overflow-y-auto max-h-full bg-pink-100/40 p-4 rounded-md">
        <div className="text-5xl mb-2">🎂</div>
        <h1 className="font-changa text-3xl sm:text-5xl text-plum mb-4">
          Happy birthday ya om hamozaaaaaaaa
        </h1>
        <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
          you’ve always been more than just my sister. you’re my best friend, my fav person, and such a big part of my life. you’re the person I always know I can count on، وأول واحدة بتيجي في بالي لما أحتاج أي حاجة، وأقول على طول: هسأل خلود، خلود هتساعدني، هروح أنا وخلود 😂💗
        </p>
        <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
          سنين العمر كلها في سعادة وهنا يا لولييييييييي 🥹💗 وعقبال سنين كتير حلوة أوي يا رب، وتحققي كل اللي بتتمنيه، وأشوفك دايمًا مبسوطة وفرحانة بكل حاجة نفسك فيها.
        </p>
        <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
          شكرًا إنك كنتِ معايا في كل مرة احتاجتك فيها، من تقديم المدرسة وامتحانات الثانوية لحد تقديم الكلية، وكل خطوة وكل حاجة كنت محتاجة فيها حد جنبي. وخصوصًا إنك دايمًا كنتِ أول واحدة تصدقني وتشجعني وتتحمس لأي حاجة بعملها، حتى الحاجات الصغيرة أوي 🥹💗
        </p>
        <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
          بحب أوي إني عارفة إن مهما حصل، هلاقيكي معايا، وده من أكتر الحاجات اللي بتطمني. بتمنى تفضلي دايمًا شطورة زي ما إنتِ، ونفضل قريبين من بعض ونعيش حاجات كتير حلوة سوا، ونفضل دايمًا نلاقي نفسنا بنقول: هروح أنا وخلود 😂💗
        </p>
        <p className="text-sm sm:text-base leading-7 sm:leading-8 text-plum/90 mb-2 text-right">
          <span className="font-poppins text-rose font-semibold">
            I love you so much, happy birthday to my forever person
          </span>
          <br />
          Love you forever ya om hamozaaaaaaa 💗💗💗
        </p>
        <div className="text-xl mt-2 tracking-wider">💗💗💗💗💗💗💗</div>
        <button className="mt-6 bg-transparent text-rose border-2 border-rose font-tajawal font-bold text-sm px-6 py-2.5 rounded-full"
          onClick={() => goTo('opening')} > نعيشها تاني؟ 💗</button>
      </div>
    </div>
  )
}