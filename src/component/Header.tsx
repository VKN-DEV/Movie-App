import { Search } from "lucide-react";
const Header = ({
  searchTerm,
  setSearchTerm,
}: {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}) => {
  return (
    <header className="sticky border-b bg-bunker/10 border-shark">
      <div className="max-w-7xl m-auto px-6 py-4 flex justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎬</span>
          <h1 className="text-xl font-bold tracking-tight text-concrete">
            Movie
            <span className="text-buttercup">App</span>
          </h1>
        </div>
        <div className="relative max-w-sm">
          <Search className="absolute top-1/2 -translate-y-1/2 text-waterloo h-4 w-4 left-3" />
          <input
            className="w-full rounded-xl border border-shark px-4 py-2 pl-10 
            text-sm bg-shark-light outline-none text-concrete 
            placeholder:text-waterloo transition-all focus:border-buttercup focus:ring-buttercup 
            focus:ring-1"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </header>
  );
};
export default Header;
