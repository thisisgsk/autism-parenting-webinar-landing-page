import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen py-2">
      <section className="flex flex-col items-center justify-center text-center py-20 bg-slate-50 w-full">
        <h1 className="text-4xl font-bold text-gray-800">
          Autism Parenting Made a Little Easier
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Join our free webinar and learn evidence-based strategies to support your child.
        </p>
        <button className="mt-8 px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700">
          Register Now
        </button>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <Image src="/globe.svg" alt="Globe icon" width={64} height={64} />
              <h3 className="mt-4 text-xl font-bold text-gray-800">
                Learn from Experts
              </h3>
              <p className="mt-2 text-gray-600">
                Our webinars are led by certified professionals with years of experience.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Image src="/window.svg" alt="Window icon" width={64} height={64} />
              <h3 className="mt-4 text-xl font-bold text-gray-800">
                Practical Strategies
              </h3>
              <p className="mt-2 text-gray-600">
                Get access to actionable tips and techniques you can use immediately.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Image src="/file.svg" alt="File icon" width={64} height={64} />
              <h3 className="mt-4 text-xl font-bold text-gray-800">
                Community Support
              </h3>
              <p className="mt-2 text-gray-600">
                Connect with other parents and build a supportive network.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
