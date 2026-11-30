export default function CrimeReport() {
  return (
    <section className="py-24 px-4 bg-[#1a1a1a] relative overflow-hidden flex items-center justify-center">
      {/* Glitch background lines */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]" />
      
      <div className="reveal max-w-3xl w-full bg-[#e8e8e8] text-black p-8 md:p-12 shadow-2xl relative rotate-1">
        {/* Paper texture */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://i.pinimg.com/1200x/ab/82/b7/ab82b7cc2a30a19f0aee324cca9c87d4.jpg')]" />
        
        <h2 className="text-2xl md:text-3xl font-bold border-b-4 border-black pb-4 mb-6 uppercase tracking-wider text-center">
          IMPORTANT NOTICE FROM SANU'S DEPARTMENT OF FRIENDSHIP
        </h2>
        
        <div className="space-y-4 font-mono text-sm md:text-base">
          <p><strong>CASE NO:</strong> 2019–FOREVER</p>
          <p><strong>OFFENCE:</strong> FORGETTING SANU'S BIRTHDAY</p>
          <p><strong>STATUS:</strong> <span className="bg-yellow-300 px-2">UNDER INVESTIGATION</span></p>
          <p><strong>JUDGEMENT:</strong> <span className="text-green-700 font-bold text-xl">FORGIVEN.</span></p>
        </div>

        <div className="mt-8 border-t-2 border-black pt-6 border-dashed">
          <p className="font-bold text-lg">"Don't worry, I'm not super mad. I remember yours, so we're good. SEE? I'M A NICE PERSON."</p>
        </div>

        {/* Wanted Stamp */}
        <div className="absolute top-1/2 right-4 md:right-12 transform -translate-y-1/2 -rotate-12 border-4 border-red-600 text-red-600 font-bold text-4xl md:text-6xl px-4 py-2 opacity-80 uppercase tracking-widest pointer-events-none mix-blend-multiply">
          Case Closed
        </div>

        {/* Donkey Inspector */}
        <img src="/donkey.png" alt="Inspector Donkey" className="absolute -bottom-8 -left-8 w-24 md:w-32 transform -scale-x-100 opacity-80" />
      </div>
    </section>
  );
}