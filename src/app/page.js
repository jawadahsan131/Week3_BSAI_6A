import React from "react";
import Image from "next/image";
import { FaFacebookSquare } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa6"; 

function Page() {
  return (
    <div className="min-h-screen bg-[#050b27] text-white">
      {/* Top bar */}
      <header className="flex items-center justify-between px-8 py-6 text-sm ">
        <span className=" text-slate-100 ">NEXT</span>
        <button className="rounded-full bg-sky-400 px-6 py-2  text-[#050b27] hover:bg-blue-700">
          CV
        </button>
      </header>

      {/* Main Body Detailed part */}
      <main className="flex flex-col items-center px-6 pb-16 text-center">
        <div className="mt-6">
          <h1 className="text-4xl font-bold text-slate-100 ">John Wick</h1>
          <p className="text-lg  text-slate-200">Actor and Artist</p>
          <p className=" max-w-3xl  text-slate-300">
            John Wick is a 2014 American action thriller film directed by Chad Stahelskiin America from a screenplay by Derek Kolstad.
          </p>
        </div>
        <div className="w-[25%] ">
          <div className="flex items-center justify-between">
            <div><FaFacebookSquare /></div>
            <div><IoLogoInstagram /></div>
            <div><FaWhatsapp /></div>
          </div>
        </div>

        <div className="inline-flex h-36 w-36 items-center justify-center rounded-full   ">
          <Image
            src="/image4.jpg"
            alt="John Wick portrait"
            width={144}
            height={144}
            priority
            className="h-32 w-32 rounded-full object-cover"
          />
        </div>
      </main>

      {/* Services */}
      <section className="border-t border-white/20 bg-[#040820] px-6 py-12 sm:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="w-[95%]">
            <h2 className="text-xl font-bold text-slate-100">Services I Offer</h2>
            <p className="max-w-4xl text-sm leading-relaxed text-slate-300 text-justify ">
              Legendary assassin John Wick (Keanu Reeves) retired from his violent career after marrying the love of his
              life. Her sudden death leaves John in deep mourning. When sadistic mobster Iosef Tarasov (Alfie Allen) and
              his thugs steal John's prized car and kill the puppy that was a last gift from his wife, John unleashes the
              remorseless killing machine within and seeks vengeance. Meanwhile, Iosef's father (Michael Nyqvist) - John's
              former colleague - puts a huge bounty on John's head.
            </p>
          </div>


        </div>
      </section>
    </div>
  );
}

export default Page;



