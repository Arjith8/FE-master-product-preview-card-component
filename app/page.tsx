export default function Home() {
  return (
    <div className="p-3 flex items-center justify-center h-screen">
      <main className="sm:flex sm:flex-row bg-white">
        <picture className="">
          <source srcSet="/image-product-mobile.jpg" media="(max-width: 40rem)" />
          <img className="rounded-t-lg sm:rounded-l-lg sm:w-100" src="/image-product-desktop.jpg" />
        </picture>
        <article className="bg-white p-8 sm:p-9 rounded-b-lg sm:w-100">
          <p className="font-sans tracking-[0.5em] font-normal text-xs sm:text-base pb-5 text-black/60">PERFUME</p>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl"> Gabrielle Essence Eau De Parfum </h1>
          <p className="text-black/70 pt-6 sm:text-xl"> A floral, solar and voluptuous interpretation composed by Olivier Polge, Perfumer-Creator for the House of CHANEL. </p>
          <div className="flex items-center gap-2 py-6 sm:py-8">
            <p className="text-4xl font-serif text-green-500"> $149.99 </p>
            <p className="line-through text-xs text-black/70"> $169.99 </p>
          </div>
          <button type="button" className="bg-green-500 p-4 rounded-lg flex w-full text-white gap-2 items-center justify-center hover:bg-green-700">
            <img src="/icon-cart.svg" className="fill-amber-" alt="Add to cart" />
            Add to Cart 
          </button>
        </article>
      </main>
    </div>
  );
}
