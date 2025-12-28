import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce solution with user authentication, payment integration, and admin dashboard. Built with React, Node.js, and MongoDB.',
      image: '/ecommerce.jpg',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/TOSEEB/Ecommerce_App',
      live: 'https://ecommerce-app-h7wk.vercel.app/',
      featured: true,
    },
    {
      title: 'Good Moment',
      description:
        'A mini Instagram-like social platform where people can share their good moments with images and descriptions. Features user profiles, image uploads, likes, comments, and a beautiful feed interface.',
      image: '/good_moments.jpg',
      technologies: ['React', 'Node.js', 'MongoDB', 'Cloudinary', 'Express'],
      github: 'https://github.com/TOSEEB/Good_moments',
      live: 'https://good-moments-xzlz.vercel.app/',
      featured: true,
    },
    {
      title: 'Weather Dashboard',
      description:
        'A beautiful weather dashboard that displays current weather, forecasts, and interactive maps. Features location-based search and favorites.',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800',
      technologies: ['React', 'API Integration', 'Chart.js'],
      github: 'https://github.com/TOSEEB/weather-dashboard',
      live: 'https://weather-dashboard-chi-inky.vercel.app/',
      featured: false,
    },
    {
      title: 'Blog Platform',
      description:
        'A modern blog platform with markdown support, syntax highlighting, comments system, and SEO optimization.',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
      technologies: ['Next.js', 'MDX', 'Prisma', 'Vercel'],
      github: 'https://github.com/TOSEEB/Blog_Platform',
      live: 'https://blog-platform-self.vercel.app/',
      featured: false,
    },
    {
      title: 'Chat Application',
      description:
        'Real-time chat application with multiple rooms, file sharing, emoji support, and message encryption.',
      image: '/chat_app.jpg',
      technologies: ['React', 'Socket.io', 'Node.js', 'Express'],
      github: 'https://github.com/TOSEEB/ChattApp_mini_whatsup',
      live: 'https://chatt-app-mini-whatsup.vercel.app/',
      featured: false,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`glass rounded-xl overflow-hidden hover:bg-white/10 transition-all ${
                project.featured ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                {project.featured && (
                  <span className="absolute top-4 right-4 px-3 py-1 bg-purple-500 rounded-full text-xs font-semibold">
                    Featured
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <FaGithub /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

