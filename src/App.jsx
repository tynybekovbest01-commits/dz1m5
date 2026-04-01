import img1 from './assets/img1.png'
import img2 from './assets/img2.png'
import img3 from './assets/img3.png'

function App() {
  return (
    <div>
      <h1 className='text-4xl text-center'>Для любых событий и дорогих вам людей</h1>
      <div className="justify-between flex">
        <div className="card">
          <img src={img1} alt="" />
          <div className='flex flex-col'>
            <h4 className='text-3xl'>Кремовый замок</h4>
            <p className='text-2xl text-center w-80'>
              Нежный крем любого цвета на выбор, вафельная основа
            </p>
            <p className='text-2xl text-left'>150 ₽/шт.</p>
            <button className='text-3xl text-left'>Заказать</button>
          </div>
        </div>

        <div className="card">
          <img src={img2} alt="" />
          <div className='flex flex-col'>
            <h4 className='text-3xl'>Малиновый рай</h4>
            <p className='text-2xl text-center w-80'>
              Воздушный крем, темная основа и ягода малины
            </p>
            <p className='text-2xl text-left'>150 ₽/шт.</p>
            <button className='text-3xl text-left'>Заказать</button>
          </div>
        </div>

        <div className="card">
          <img src={img3} alt="" />
          <div className='flex flex-col'>
            <h4 className='text-3xl'>Фейерверк</h4>
            <p className='text-2xl text-center w-80'>
              Разноцветные крем, с бисквитной основой
            </p>
            <p className='text-2xl text-left'>150 ₽/шт.</p>
            <button className='text-3xl text-left'>Заказать</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
