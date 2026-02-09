import './App.css'
import Card from './Components/card'
import Header from './components/Header'
import img1 from './img/img1.svg'
import img2 from './img/img2.svg'
import img3 from './img/img3.svg'
import img4 from './img/img4.svg'
import img5 from './img/img5.svg'
import img6 from './img/img6.svg'
import img7 from './img/img7.svg'
import img8 from './img/img8.svg'
function App() {

  return (
    <>
      <Header />
      <div className="container">
        <input type="text" className="search" placeholder='Search for a country…' />
        <div className="card-parent">
          <Card img={img1} text={'Germany'} />
          <Card img={img2} text={'United States of America'} />
          <Card img={img3} text={'Brazil'} />
          <Card img={img4} text={'Iceland'} />
          <Card img={img5} text={'Afghanistan'} />
          <Card img={img6} text={'Åland Islands'} />
          <Card img={img7} text={'Albania'} />
          <Card img={img8} text={'Algeria'} />
        </div>
      </div>
    </>
  )
}

export default App
