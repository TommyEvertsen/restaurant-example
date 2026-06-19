import Image from "next/image";
import bistro from "@/public/images/styles/bistro.jpg";
import style from "@/app/page.module.css";
import Header from "@/app/components/header";

export default function Home() {
  return (
    <div className="homeWrapper">
      <Header />
      <div className="home relative">
        <div className="absolute top-1/3 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-white text-center">
          <h1 className="text-4xl">Oleiv's bistro</h1>
          <h2 className="mt-2 text-xl">Restaurant & bar</h2>
          <div className="mt-6">
            <button className="border rounded px-2 py-1 w-20  mx-2 bg-amber-800 cursor-pointer">
              Meny
            </button>
            <button className="border rounded px-2 py-1 w-20  mx-2 bg-amber-800 cursor-pointer">
              Booking
            </button>
          </div>
        </div>

        <Image
          src={bistro}
          alt="bistro"
          loading="eager"
          className={style.darkenImage}
        />
      </div>
    </div>
  );
}
