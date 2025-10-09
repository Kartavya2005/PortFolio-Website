export default function AboutSection() {
  return (
    <section id="about" className="section bg-muted">
      <div className="container">
        <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
        <div className="max-w-3xl mx-auto">
          <p className="mb-4 text-lg">
            I’m a final-year Computer Science Engineering student with a deep interest in software development, cloud technologies, and data-driven systems. My technical journey blends hands-on development with strong academic fundamentals — from compiler design and algorithms to real-world projects in AI and IoT.
          </p>
          <p className="mb-4 text-lg">
            I’ve built impactful projects like a Face Recognition-Based Attendance System, which integrates OpenCV, Python, and GUI development to automate attendance tracking efficiently. Alongside this, I’ve earned AWS certifications and gained practical experience with SQL, IoT protocols, and data engineering concepts.
          </p>
          <p className="text-lg">
            My goal is to grow as a Software Developer or Data Engineer, designing scalable solutions that bridge innovation and user experience.
          </p>
          <p className="mt-4 text-lg">
           Beyond code, I enjoy driving and continuously improving my communication skills to express ideas with clarity and confidence.
          </p>
          <p className="mt-6 text-center">
            <a 
              href="/KartavyaD Resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View My Resume
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
