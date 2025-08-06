import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaSearch } from "react-icons/fa";

const NavbarSearch = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [noData, setNoData] = useState(false);
  const router = useRouter();

  const handleSearch = async () => {
    if (!keyword.trim()) return;

    try {
      const res = await fetch(`/api/search?query=${encodeURIComponent(keyword)}`);
      const data = await res.json();

      if (data?.length > 0) {
        setResults(data);
        setNoData(false);
      } else {
        setResults([]);
        setNoData(true);
      }
    } catch (error) {
      console.error("Search error:", error);
      setNoData(true);
    }
  };

  const handleResultClick = (id: number) => {
    router.push(`/details/${id}`);
    setShowSearch(false);
    setKeyword("");
    setResults([]);
  };

  type SearchItem = {
  id: number;
  name: string;
};

const searchResults: SearchItem[] = [{id:1,name:"test"}];

  return (
    <div className="relative">
      <button
        className="flex items-center gap-1 px-2 py-1 rounded-md text-sm hover:bg-grey hover:bg-opacity-10 cursor-pointer"
        onClick={() => setShowSearch(!showSearch)}
      >
        <span>Search</span>
        <FaSearch />
      </button>

      {showSearch && (
        <div className="absolute top-26 right-0 w-72 bg-white p-4 rounded-md shadow-lg z-[100]">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Enter keyword"
            className="w-full px-2 py-1 border border-gray-300 rounded mb-2 text-black"
          />
          <button
            onClick={handleSearch}
            className="w-full bg-[#163D5C] text-white py-1 rounded hover:bg-blue-700 cursor-pointer"
          >
            Search
          </button>

          {/* Results */}
          {searchResults.length > 0 && (
            <ul className="mt-2 max-h-40 overflow-y-auto">
              {searchResults.map((item) => (
                <li
                  key={item.id}
                  onClick={() => handleResultClick(item.id)}
                  className="cursor-pointer px-2 py-1 hover:bg-gray-100 rounded text-black"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          )}

          {/* No data */}
          {noData && (
            <p className="text-sm text-red-500 mt-2">No data found</p>
          )}
        </div>
      )}
    </div>
  );
};

export default NavbarSearch;