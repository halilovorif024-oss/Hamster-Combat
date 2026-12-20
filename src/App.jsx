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
    <div className='max-w-[50%] container mx-auto'>
      <div className='flex items-center justify-between py-5'>
        <div className='flex items-center gap-2 flex-col bg-base-300 w-44 py-4 rounded-lg'>
          <p className='text-xl'>Profit Per Tap</p>
          <div className='flex items-center gap-3'>
            <img className='w-12' src="https://www.coinspot.com.au/public/img/coinlg/hamster%20kombat.png?v=454" alt="" />
            <p className='text-xl font-semibold'>+{profitPerTap}</p>
          </div>
        </div>
        <div className='flex items-center gap-2 flex-col bg-base-300 w-44 py-4 rounded-lg'>
          <p className='text-xl'>Coin To Level Up</p>
          <div className='flex items-center gap-3'>
            <img className='w-12' src="https://www.coinspot.com.au/public/img/coinlg/hamster%20kombat.png?v=454" alt="" />
            <p className='text-xl font-semibold'>{coinToLevelUp}</p>
          </div>
        </div>
        <div className='flex items-center gap-2 flex-col bg-base-300 w-44 py-4 rounded-lg'>
          <p className='text-xl'>Profit Per second</p>
          <div className='flex items-center gap-3'>
            <img className='w-12' src="https://www.coinspot.com.au/public/img/coinlg/hamster%20kombat.png?v=454" alt="" />
            <p className='text-xl font-semibold'>+{MinerProfit}</p>
          </div>
        </div>
      </div>
      <div className='flex items-center justify-center py-5 gap-3'>
        <img className='w-32' src="https://www.coinspot.com.au/public/img/coinlg/hamster%20kombat.png?v=454" alt="" />
        <p className='text-6xl'>{coin}</p>
      </div>
      <div>
        <div className='flex items-center justify-between text-2xl'>
          <p>{grade[level - 1]}</p>
          <p>{level}/{maxLevel}</p>
        </div>
        <progress className="progress progress-primary w-full" value={progress} max={coinToLevelUp}></progress>
      </div>
      <div className="group bg-primary w-112.5 rounded-full border-8 border-primary-content mx-auto my-10 transition-transform duration-300 active:scale-90">
        <button onClick={IncrementCoin} className="w-full">
          <img
            src="https://images.cryptorank.io/coins/hamster_kombat1727340368581.png"
            alt=""
            className="w-full"
          />
        </button>
      </div>
      <div className='flex items-center gap-4'>
        <AiOutlineThunderbolt className='text-4xl text-warning' />
        <p className='text-3xl'>{energy}/{maxEnergy}</p>
        <button className='btn btn-primary' onClick={BuyEnergy} >buy energy</button>
      </div>
      <div>
        <div className='w-48 h-24 center' >
          <h2>Miner sotib olish {10 * MinerProfit}</h2>
          <p>{MinerProfit} coin/s</p>
          <button className='btn btn-primary' onClick={BuyMiner} >sotib olish</button>
        </div>
      </div>
    </div>
  )
}

export default App
