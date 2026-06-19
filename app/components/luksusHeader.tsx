import { FaBars } from "react-icons/fa";

export default function LuksusHeader() {
  return (
    <div className="headerWrapper">
      <div className="header flex justify-baseline px-8 py-4 items-center bg-black text-yellow-400">
        <FaBars />
      </div>
    </div>
  );
}
