import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="min-h-[80vh] flex items-center">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="text-primary">Kartavya Dongre</span>
          </h1>
          <h2 className="text-2xl md:text-3xl mb-6">
            Full Stack Engineer
          </h2>
          <p className="text-lg mb-8">
            I specialize in data-focused full stack development, crafting responsive web solutions that balance technical excellence with exceptional user experiences.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="#projects" className="btn btn-primary">
              View My Work
            </Link>
            <Link href="#contact" className="btn border border-foreground hover:bg-muted">
              Contact Me
            </Link>
          </div>
        </div>
        <div className="flex justify-start md:justify-end lg:pl-13">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary">
            <Image 
              src="/Profile.jpg" 
              alt="Profile" 
              fill 
              style={{objectFit: "cover"}}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
