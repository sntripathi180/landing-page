const JoinCommunity = () => {
  return (
    <section className="relative py-28 px-10 bg-gradient-to-br from-black via-[#12001a] to-black overflow-hidden">
      
      {/* Purple Glow */}
      <div className="absolute left-24 top-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600 blur-[140px] opacity-40" />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left Image */}
        <div className="flex justify-center">
          <div className="w-[320px] h-[320px] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1557683316-973673baf926"
              alt="Community Art"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Join The Community <br />
            And Get The Best NFT <br />
            Collection
          </h2>

          <button className="mt-10 bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 rounded-xl font-semibold hover:scale-105 transition">
            Join Community
          </button>
        </div>

      </div>
    </section>
  );
};

export default JoinCommunity;
