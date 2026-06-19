import Link from "next/link";

export default function Home() {
  return (
    <div className="homeWrapper">
      <div className="home flex justify-center gap-6 items-center py-16">
        <Link href="/pages/koselig">
          <button className="p-4 bg-indigo-800 text-white hover:bg-indigo-600 rounded cursor-pointer">
            Koselig
          </button>
        </Link>
        <Link href="/pages/luxurious">
          <button className="p-4 bg-indigo-800 text-white hover:bg-indigo-600 rounded cursor-pointer">
            Luksus
          </button>
        </Link>
      </div>
    </div>
  );
}
