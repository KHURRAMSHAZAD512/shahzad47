export default function HomePage() {
  return (
    <section className="text-center py-24">
      <h2 className="text-6xl font-extrabold mb-6 text-indigo-700 glow-text">
        Welcome to My Portfolio
      </h2>
      <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
        Creating <span className="font-bold text-purple-600">elegant</span>, 
        <span className="font-bold text-blue-600">modern</span>, and 
        <span className="font-bold text-pink-600">premium</span> websites.
      </p>
      <button className="btn-glow">🚀 Explore My Work</button>

      <div className="relative mt-16 group max-w-4xl mx-auto perspective">
        <img
          src="khurram.jpg"
          alt="Portfolio Banner"
          className="mx-auto rounded-3xl shadow-2xl border-4 border-white transform group-hover:rotate-1 group-hover:scale-105 transition-transform duration-500"width={100}height={100}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center text-white text-4xl font-bold">
          ✨ Premium Design
        </div>
      </div>
    </section>
  );
}
