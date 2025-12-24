const artists = [
  {
    id: 1,
    name: "Ferhat Deniz",
    image: "/artists/ferhat.jpg",
  },
  {
    id: 2,
    name: "Sebastian",
    image: "/artists/se.jpg",
  },
  {
    id: 3,
    name: "Javier Miranda",
    image: "/artists/j.jpg",
  },
  {
    id: 4,
    name: "Erick Butler",
    image: "/artists/e.jpg",
  },
];

const PopularArtists = () => {
  return (
    <section className="relative py-20 px-10 bg-gradient-to-r from-black via-[#12001a] to-black">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-white text-3xl font-bold">
          Popular Artists
        </h2>

        <button className="bg-white text-black px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:scale-105 transition">
          View All Artists
          <span>↗</span>
        </button>
      </div>

      {/* Artists */}
      <div className="flex gap-12">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </section>
  );
};

const ArtistCard = ({ artist }) => {
  return (
    <div className="flex flex-col items-center gap-3 group cursor-pointer">
      
      {/* Avatar */}
      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-purple-500 group-hover:scale-105 transition">
        <img
          src={artist.image}
          alt={artist.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name */}
      <p className="text-white text-sm font-medium">
        {artist.name}
      </p>
    </div>
  );
};

export default PopularArtists;
