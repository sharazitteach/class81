import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-6xl font-bold text-red-600 mb-8">Welcome to Retro Site</h1>
      <p className="text-xl text-teal-600 mb-8 text-center max-w-lg">
        Experience the nostalgia with bright colors and bold designs!
      </p>
      <Image
        src="/shari.jpg"
        alt="Retro image"
        width={300}
        height={200}
        className="rounded-md border-dashed border-4 border-red-600"
      />
    </main>
  );
}
