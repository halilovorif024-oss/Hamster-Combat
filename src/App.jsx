import { useEffect, useState } from 'react'
import './App.css'
import { AiOutlineThunderbolt } from "react-icons/ai";

function App() {
  //about progress
  const [progress, setProgress] = useState(0)

  //about coins
  const [coin, setCoin] = useState(0)
  const [profitPerTap, setProfitPerTap] = useState(10000)
  const [coinToLevelUp, setCoinToLevelUp] = useState(100)
  const [showCoinToLevelUp, setShowCoinToLevelUp] = useState(0)

  //about energy
  const [energy, setEnergy] = useState(100)
  const [maxEnergy, setMaxEnergy] = useState(1000)
  const [EnergyIncrease, setEnergyIncrease] = useState(100)
  const [EnergyIncreasePrice, setEnergyIncreasePrice] = useState(10000)
  
  //about Miner
  const [MinerProfit, setMinerProfit] = useState(0)
  const [MinerProfitPrice, setMinerProfitPrice] = useState(10)

  //about level
  const [level, setLevel] = useState(1)
  const [maxLevel, setMaxLevel] = useState(10)
  const grade = [
    "Silver",
    "Bronze",
    "iron",
    "gold",
    "emerald",
    "diamond",
    "platinum",
    "titan",
    "boss",
    "final boss"
  ]

  //incremantion Level
  function IncreaseClasses() {
    if (level == 10) {
      console.log("absolute boss")
      setCoinToLevelUp(NaN)
    } else {
      setProgress(0)
      setCoinToLevelUp(prev => prev * 2) 
      setLevel((prev) => prev + 1)
      setProfitPerTap((prev) => prev + 1)
    }
  }
  const BuyMiner = () => {
    if (coin >= MinerProfitPrice) {
      setCoin(prev => prev -= MinerProfitPrice)
      setMinerProfit(prev => prev += 1)
      setMinerProfitPrice(prev => prev += 10)
      setProgress(prev => prev - MinerProfitPrice)
    } else {
      alert("coin yetarli emas")
    }

  }
  {}

  useEffect(() => {

    const interval = setInterval(() => {
      setCoin(prev => prev + MinerProfit)
      setProgress(prev => prev + MinerProfit)
      if (progress >= coinToLevelUp) {
        IncreaseClasses()
        console.log("patch")
      } else {
        console.log("retime")
      }
    }, 1000)
    return () => {
      clearInterval(interval)
    }

  }, [MinerProfit])

  const BuyEnergy = () => {
    if (coin !== 0 && energy < maxEnergy) {
      setEnergy((prev) => prev + 5)
      setCoin((prev) => prev - 1)
      setProgress((prev) => prev - 1)
      if (energy >= maxEnergy) {
        setEnergy((prev) => prev == maxEnergy)
      }
    } else {
      alert("coin yetarli emas yoki energy toldi")
    }
  }
  const IncreaseEnergy = () => {

  }

  const IncrementCoin = () => {
    if (energy > 0) {
      setCoin((prev) => prev + profitPerTap)
      if (progress >= coinToLevelUp) {
        IncreaseClasses()
        setEnergy(prev => prev - 1)
      } else {
        setProgress(prev => prev + profitPerTap)
        setEnergy(prev => prev - 1)
      }


    } else {
      alert("energy yetarli emas!")
    }
  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className='mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8'>
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4'>
          <div className='flex w-full flex-col items-center gap-2 rounded-xl bg-base-100 px-4 py-4 shadow-sm'>
            <p className='text-center text-sm font-medium text-base-content/70 sm:text-base'>Profit Per Tap</p>
            <div className='flex items-center gap-2 sm:gap-3'>
              <img className='h-9 w-9 object-contain sm:h-11 sm:w-11' src="https://www.coinspot.com.au/public/img/coinlg/hamster%20kombat.png?v=454" alt="coin" />
              <p className='text-lg font-semibold sm:text-xl'>+{profitPerTap}</p>
            </div>
          </div>
          <div className='flex w-full flex-col items-center gap-2 rounded-xl bg-base-100 px-4 py-4 shadow-sm'>
            <p className='text-center text-sm font-medium text-base-content/70 sm:text-base'>Coin To Level Up</p>
            <div className='flex items-center gap-2 sm:gap-3'>
              <img className='h-9 w-9 object-contain sm:h-11 sm:w-11' src="https://www.coinspot.com.au/public/img/coinlg/hamster%20kombat.png?v=454" alt="coin" />
              <p className='text-lg font-semibold sm:text-xl'>{Number.isNaN(coinToLevelUp) ? 'MAX' : coinToLevelUp}</p>
            </div>
          </div>
          <div className='flex w-full flex-col items-center gap-2 rounded-xl bg-base-100 px-4 py-4 shadow-sm'>
            <p className='text-center text-sm font-medium text-base-content/70 sm:text-base'>Profit Per Second</p>
            <div className='flex items-center gap-2 sm:gap-3'>
              <img className='h-9 w-9 object-contain sm:h-11 sm:w-11' src="https://www.coinspot.com.au/public/img/coinlg/hamster%20kombat.png?v=454" alt="coin" />
              <p className='text-lg font-semibold sm:text-xl'>+{MinerProfit}</p>
            </div>
          </div>
        </div>

        <div className='mt-8 flex items-center justify-center gap-3 sm:mt-10 sm:gap-4'>
          <img className='h-16 w-16 object-contain sm:h-24 sm:w-24 md:h-28 md:w-28' src="https://www.coinspot.com.au/public/img/coinlg/hamster%20kombat.png?v=454" alt="coin" />
          <p className='text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl'>{coin}</p>
        </div>

        <div className='mx-auto mt-6 w-full max-w-2xl sm:mt-8'>
          <div className='mb-2 flex items-center justify-between gap-4 text-base font-medium sm:text-xl'>
            <p className='capitalize'>{grade[level - 1]}</p>
            <p className='text-base-content/70'>{level}/{maxLevel}</p>
          </div>
          <progress className="progress progress-primary h-3 w-full sm:h-4" value={Number.isFinite(progress) ? progress : 0} max={Number.isFinite(coinToLevelUp) && coinToLevelUp > 0 ? coinToLevelUp : 1}></progress>
        </div>

        <div className="mx-auto my-8 w-full max-w-[260px] select-none sm:my-10 sm:max-w-[340px] md:max-w-[420px]">
          <button
            onClick={IncrementCoin}
            className="group w-full rounded-full border-4 border-primary-content bg-primary p-2 shadow-lg transition-transform duration-150 active:scale-95 sm:border-8 sm:p-3"
            aria-label="Tap to earn coins"
          >
            <img
              src="https://images.cryptorank.io/coins/hamster_kombat1727340368581.png"
              alt="Hamster"
              className="pointer-events-none w-full select-none"
              draggable="false"
            />
          </button>
        </div>

        <div className='mx-auto flex w-full max-w-2xl flex-col gap-4 sm:flex-row sm:items-stretch'>
          <div className='flex flex-1 flex-col justify-between rounded-xl bg-base-100 p-4 shadow-sm sm:p-5'>
            <div className='flex items-center gap-3'>
              <div className='rounded-full bg-warning/15 p-2'>
                <AiOutlineThunderbolt className='text-3xl text-warning sm:text-4xl' />
              </div>
              <div>
                <p className='text-sm text-base-content/70'>Energy</p>
                <p className='text-2xl font-semibold sm:text-3xl'>{energy}<span className='text-base font-normal text-base-content/60 sm:text-lg'> / {maxEnergy}</span></p>
              </div>
            </div>
            <button className='btn btn-primary mt-4 w-full sm:w-auto' onClick={BuyEnergy}>Buy energy</button>
          </div>

          <div className='flex flex-1 flex-col justify-between rounded-xl bg-base-100 p-4 shadow-sm sm:p-5'>
            <div>
              <p className='text-sm text-base-content/70'>Auto miner</p>
              <h2 className='mt-1 text-xl font-semibold sm:text-2xl'>Miner</h2>
              <p className='mt-2 text-base text-base-content/80'>
                <span className='font-semibold text-primary'>+{MinerProfit}</span> coin/s
              </p>
              <p className='mt-1 text-sm text-base-content/60'>Narxi: {MinerProfitPrice} coin</p>
            </div>
            <button className='btn btn-primary mt-4 w-full sm:w-auto' onClick={BuyMiner}>Sotib olish</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
