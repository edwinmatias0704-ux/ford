export default function RedesSociales() {
  return (
    <section id="redes" className="py-16 px-6
    bg-[#E7DED0] text-center">

      <h2 className="text-3xl font-bold
      text-[#756B5D] mb-6">
        Síguenos en redes sociales
      </h2>

      <p className="mb-8">
        Conoce nuestros diseños y novedades.
      </p>

      <div className="flex flex-wrap justify-center gap-6">

        <a href="https://www.facebook.com/"
          target="_blank"
          rel="noreferrer"
          className="bg-[#756B5D] text-white
          px-8 py-3 rounded-full">
          Facebook
        </a>

        <a href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="bg-[#756B5D] text-white
          px-8 py-3 rounded-full">
          Instagram
        </a>

        <a href="https://www.tiktok.com/"
          target="_blank"
          rel="noreferrer"
          className="bg-[#756B5D] text-white
          px-8 py-3 rounded-full">
          TikTok
        </a>

      </div>
    </section>
  );
}