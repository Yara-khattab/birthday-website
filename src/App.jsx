import { SiteProvider, useSite } from './context/SiteContext.jsx'
import BackgroundBalloons from './components/BackgroundBalloons.jsx'
import ProgressDots from './components/ProgressDots.jsx'
import Modal from './components/Modal.jsx'
import Opening from './components/Opening.jsx'
import Envelope from './components/Envelope.jsx'
import Letter from './components/Letter.jsx'
import Timeline from './components/Timeline.jsx'
import MemoryCapsule from './components/MemoryCapsule.jsx'
import Quiz from './components/Quiz.jsx'
import Clothesline from './components/Clothesline.jsx'
import SpinWheel from './components/SpinWheel.jsx'
import FlipBook from './components/FlipBook.jsx'
import LoveQuiz from './components/LoveQuiz.jsx'
import Certificate from './components/Certificate.jsx'
import Final from './components/Final.jsx'
import quizData from './data/quizData.js'

const quizNextMap = {
  quiz1: 'quiz2',
  quiz2: 'quiz3',
  quiz3: 'quiz4',
  quiz4: 'quiz5',
  quiz5: 'quiz6',
  quiz6: 'quiz7',
  quiz7: 'quiz8',
  quiz8: 'quiz9',
  quiz9: 'quiz10',
  quiz10: 'gallery'
}

function ActiveScreen() {
  const { screen } = useSite()

  switch (screen) {
    case 'opening': return <Opening />
    case 'envelope': return <Envelope />
    case 'letter': return <Letter />
    case 'timeline': return <Timeline />
    case 'capsule': return <MemoryCapsule />
    case 'quiz1': return <Quiz screenId="quiz1" data={quizData[0]} nextScreen={quizNextMap.quiz1} />
    case 'quiz2': return <Quiz screenId="quiz2" data={quizData[1]} nextScreen={quizNextMap.quiz2} />
    case 'quiz3': return <Quiz screenId="quiz3" data={quizData[2]} nextScreen={quizNextMap.quiz3} />
    case 'quiz4': return <Quiz screenId="quiz4" data={quizData[3]} nextScreen={quizNextMap.quiz4} />
    case 'quiz5': return <Quiz screenId="quiz5" data={quizData[4]} nextScreen={quizNextMap.quiz5} />
    case 'quiz6': return <Quiz screenId="quiz6" data={quizData[5]} nextScreen={quizNextMap.quiz6} />
    case 'quiz7': return <Quiz screenId="quiz7" data={quizData[6]} nextScreen={quizNextMap.quiz7} />
    case 'quiz8': return <Quiz screenId="quiz8" data={quizData[7]} nextScreen={quizNextMap.quiz8} />
    case 'quiz9': return <Quiz screenId="quiz9" data={quizData[8]} nextScreen={quizNextMap.quiz9} />
    case 'quiz10': return <Quiz screenId="quiz10" data={quizData[9]} nextScreen={quizNextMap.quiz10} />
    case 'gallery': return <Clothesline />
    case 'wheel': return <SpinWheel />
    case 'flipbook': return <FlipBook />
    case 'lovequiz': return <LoveQuiz />
    case 'certificate': return <Certificate />
    case 'final': return <Final />
    default: return <Opening />
  }
}

export default function App() {
  return (
    <SiteProvider>
      <BackgroundBalloons />
      <ActiveScreen />
      <Modal />
      <ProgressDots />
    </SiteProvider>
  )
}
