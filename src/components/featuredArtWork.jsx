const FeaturedArtwork = () => {
  return (
    <section className="relative py-24 px-10 bg-gradient-to-br from-black via-[#12001a] to-black overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute left-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600 blur-[130px] opacity-40" />

      <div className="relative grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left Artwork */}
        <div className="flex justify-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl w-[340px] md:w-[420px]">
            <img
              src="https://images.unsplash.com/photo-1639322537228-f710d846310a"
              alt="Bitcoin Artwork"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="text-white">
          
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Bitcoin <br /> Art Work
          </h2>

          <p className="mt-4 text-gray-400">
            Created by <span className="text-purple-400">Jonathan Borba</span>
          </p>

          {/* Bid + Timer */}
          <div className="flex gap-12 mt-10 items-center">
            
            {/* Current Bid */}
            <div>
              <p className="text-gray-400 text-sm">Current Bid</p>
              <p className="text-2xl font-bold mt-1">1.09 ETH</p>
              <p className="text-gray-400 text-sm">$1,835</p>
            </div>

            {/* Divider */}
            <div className="h-16 w-px bg-gray-700"></div>

            {/* Auction Timer */}
            <div>
              <p className="text-gray-400 text-sm mb-2">Auction Ends In</p>
              <div className="flex gap-6">
                <Timer value="18" label="Hours" />
                <Timer value="57" label="Minutes" />
                <Timer value="14" label="Seconds" />
              </div>
            </div>

          </div>

          {/* Button */}
          <button className="mt-10 bg-white text-black px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition">
            View Art Work
            <span>↗</span>
          </button>

        </div>
      </div>
    </section>
  );
};

const Timer = ({ value, label }) => (
  <div className="text-center">
    <p className="text-2xl font-bold">{value}</p>
    <p className="text-gray-400 text-xs">{label}</p>
  </div>
);

export default FeaturedArtwork;
