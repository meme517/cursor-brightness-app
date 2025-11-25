const HeroSection = ({ onCtaClick }) => (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-10 pt-20 text-center"
    >
      <div>
        <h1 className="text-6xl font-bold mb-4 italic bg-gradient-to-r from-white to-pink-500 bg-clip-text text-transparent">
          TETERO Portfolio
        </h1>
  
        <p className="text-2xl mb-8 text-gray-300">
          Full-Stack Developer & Creative Problem Solver
        </p>
  
        <button
          onClick={onCtaClick}
          className="px-8 py-3 rounded-full bg-white text-black shadow-lg transition-all duration-300 hover:bg-gray-100 hover:shadow-xl dark:bg-slate-200 dark:hover:bg-slate-100"
        >
          Explore My Work
        </button>
      </div>
    </section>
  );
  
  export default HeroSection;
  