import Logo from "./logo";


const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-[#1a0025] to-black overflow-hidden">
      
    
      <nav className="flex items-center justify-between px-10 py-6">
        <div className="text-white text-2xl font-bold"><img src="/Union.png" alt="Logo"  className="
    absolute
    w-[36px]
    h-[30.57px]
    top-[44.55px]
    left-[120px]
    opacity-100
  " />
</div>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#">About us</a>
          <a href="#">Store</a>
          <a href="#">Games</a>
        </div>

        <button className="bg-white text-black px-5 py-2 rounded-lg font-semibold">
          Connect Wallet
        </button>
      </nav>

     
      <div className="grid md:grid-cols-2 gap-10 items-center px-10 mt-10">
        
       
        <div>
          <h1 className="text-white text-5xl md:text-6xl font-extrabold leading-tight">
            Discover Rare <br />
            Collections Of <br />
            Art & NFT’s
          </h1>

          <p className="text-gray-400 mt-6 max-w-md">
            Create, Explore, & Collect Digital Art NFTs
          </p>

          <button className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 rounded-xl text-white font-semibold">
            Explore
          </button>

         
          <div className="flex gap-12 mt-14">
            <Stat value="32k+" label="Artwork" />
            <Stat value="20k+" label="Auctions" />
            <Stat value="10k+" label="Artists" />
          </div>
        </div>

       
        <div className="relative flex justify-center">
          
         
          <div className="absolute w-96 h-96 bg-purple-600 blur-[120px] opacity-40"></div>

         
          <div className="relative">
            
           
            <div className="absolute -left-6 -top-6 rotate-[-10deg] bg-white rounded-2xl shadow-xl w-64 h-80"></div>

            
            <div className="relative bg-white rounded-2xl shadow-2xl w-72 overflow-hidden">
              
              <img
                src="/hero1.png"
                alt="NFT"
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Laura</span>
                  <span>Remaining Time</span>
                </div>

                <div className="flex items-center justify-between mt-1">
                  <span className="font-semibold text-purple-600">
                    Current Bid
                  </span>
                  <span className="font-semibold">
                    18h : 57m : 14s
                  </span>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <span className="font-bold">2.8 ETH</span>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm">
                    Place a Bid
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ value, label }) => (
  <div>
    <p className="text-white text-2xl font-bold">{value}</p>
    <p className="text-gray-400 text-sm">{label}</p>
  </div>
);

export default Hero;
