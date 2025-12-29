const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-8 px-4 text-sm -mt-8">
      <div className="max-w-6xl mx-auto">
        
        <p className="mb-4">
          Questions? Call <span className="underline cursor-pointer">000-800-919-1694</span>
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
          <p className="hover:underline cursor-pointer">FAQ</p>
          <p className="hover:underline cursor-pointer">Help Centre</p>
          <p className="hover:underline cursor-pointer">Account</p>
          <p className="hover:underline cursor-pointer">Media Centre</p>

          <p className="hover:underline cursor-pointer">Investor Relations</p>
          <p className="hover:underline cursor-pointer">Jobs</p>
          <p className="hover:underline cursor-pointer">Ways to Watch</p>
          <p className="hover:underline cursor-pointer">Terms of Use</p>

          <p className="hover:underline cursor-pointer">Privacy</p>
          <p className="hover:underline cursor-pointer">Cookie Preferences</p>
          <p className="hover:underline cursor-pointer">Corporate Information</p>
          <p className="hover:underline cursor-pointer">Contact Us</p>
        </div>

        <p className="text-xs text-gray-500">
          Netflix Clone • Built with React & TMDB API
        </p>
      </div>
    </footer>
  );
};

export default Footer;
