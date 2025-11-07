import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <section className="container-narrow pt-28 pb-24">
        <div className="mx-auto text-center max-w-2xl animate-fade-in opacity-0 [animation-fill-mode:forwards] [animation-duration:800ms]">
          <span className="inline-block text-sm tracking-widest text-gold-600/90 uppercase">Palmist Vision</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">
            Discover Your Future Through Your Palms
          </h1>
          <p className="mt-5 text-lg text-gray-600">
            Submit your details and receive a personalized palm reading report within 24 hours.
          </p>
          <div className="mt-8">
            <Link href="/start" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="card p-6">
            <h3 className="font-semibold">Premium Experience</h3>
            <p className="mt-2 text-gray-600">A refined, luxurious interface with gold accents and soft gradients.</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold">Human Insight</h3>
            <p className="mt-2 text-gray-600">Experienced palmists analyze your palm photos offline with care.</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold">Fast Delivery</h3>
            <p className="mt-2 text-gray-600">Receive a personalized PDF report via email within 24 hours.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
