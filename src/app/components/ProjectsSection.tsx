import Image from "next/image";
import Link from "next/link";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Face Recognition-Based Attendance System",
      description: "A system that uses facial recognition technology for attendance tracking.",
      image: "/projects/face_recognition.jpg",
      tags: ["Python", "OpenCV", "Machine Learning"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Online Banking System",
      description: "A secure online banking system with user authentication and transaction management.",
      image: "/projects/online_banking.jpg",
      tags: ["Java", "Spring Boot", "Thymeleaf", "MySQL"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Encrypted Chat Application",
      description: "A secure chat application that uses end-to-end encryption for user privacy.",
      image: "/projects/encrypted_chat.jpg",
      tags: ["Python", "WebSocket", "Cryptography"],
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section id="projects" className="section bg-muted">
      <div className="container">
        <h2 className="text-3xl font-bold mb-8 text-center">My Projects</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-background rounded-lg overflow-hidden shadow-lg">
              <div className="relative h-48">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  style={{objectFit: "cover"}}
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-muted rounded-md text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <Link href={project.liveLink} className="text-primary hover:underline" target="_blank">
                    Live Demo
                  </Link>
                  <Link href={project.githubLink} className="text-primary hover:underline" target="_blank">
                    GitHub
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
