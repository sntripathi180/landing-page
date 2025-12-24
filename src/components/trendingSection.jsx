const trendingData = [
  {
    id: 1,
    title: "Sebastian",
    author: "Golden Flower",
    price: "2.2 ETH",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe",
  },
  {
    id: 2,
    title: "Ferhat Deniz",
    author: "Golden Flower",
    price: "2.3 ETH",
    image: "https://images.unsplash.com/photo-1614854262318-831574f15f1f",
  },
  {
    id: 3,
    title: "Javier Miranda",
    author: "Golden Flower",
    price: "2.3 ETH",
    image: "https://images.unsplash.com/photo-1634026781271-6a11c3c9b78b",
  },
  {
    id: 4,
    title: "Polina Kondrashova",
    author: "Golden Flower",
    price: "2.3 ETH",
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead",
  },
  {
    id: 5,
    title: "Milad Fakurian",
    author: "Golden Flower",
    price: "2.3 ETH",
    image: "https://images.unsplash.com/photo-1618005198919-2c9c3a6a7d8e",
  },
  {
    id: 6,
    title: "Erick Butler",
    author: "Golden Flower",
    price: "1.3 ETH",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d",
  },
];

const TrendingSection = () => {
  return (
    <section className="relative py-28 px-10 bg-gradient-to-br from-black via-[#12001a] to-black overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-purple-700 blur-[140px] opacity-40" />

      {/* Header */}
      <div className="relative max-w-6xl mx-auto">
        <h2 className="text-white text-4xl font-extrabold">
          Trending This Week
        </h2>
        <p className="text-gray-400 mt-2 max-w-md">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {trendingData.map((item) => (
            <TrendingCard key={item.id} item={item} />
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-end mt-14">
          <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition">
            Explore More
            <span>↗</span>
          </button>
        </div>
      </div>
    </section>
  );
};

const TrendingCard = ({ item }) => {
  return (
    <div className="group relative">
      
      {/* Image */}
      <div className="rounded-2xl overflow-hidden shadow-xl">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-72 object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Info */}
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-white font-semibold">{item.title}</h3>
          <p className="text-gray-400 text-sm">{item.author}</p>
        </div>
        <span className="text-purple-400 text-sm font-semibold">
          {item.price}
        </span>
      </div>
    </div>
  );
};

export default TrendingSection;
