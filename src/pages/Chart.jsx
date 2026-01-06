const Chart = () => {
  return (
    <div className="w-full bg-[#1a1a2e] py-12 px-4">
      <div className="container mx-auto">
        <h1 className="text-4xl md:text-6xl text-white text-center mb-8">Live Chart</h1>
        <div 
          id="dexscreener-embed" 
          className="relative w-[90%] lg:w-[80%] xl:w-[85%] 2xl:w-[80%] mx-auto pb-[125%] xl:pb-[65%]"
        >
          <iframe 
            src="https://dexscreener.com/solana/7fiznA1uuyN1fSdH9PRRZwwibmKe2nivGGy5HL7PjyDj?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15"
            className="absolute w-full h-full top-0 left-0 border-0 rounded-lg"
            title="DexScreener Chart"
          />
        </div>
      </div>
    </div>
  )
}

export default Chart
