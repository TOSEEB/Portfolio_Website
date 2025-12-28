import { motion } from 'framer-motion'
import { FaCode, FaLightbulb, FaRocket } from 'react-icons/fa'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  const features = [
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable code following best practices and design patterns.',
    },
    {
      icon: FaLightbulb,
      title: 'Problem Solver',
      description: 'Passionate about finding elegant solutions to complex problems.',
    },
    {
      icon: FaRocket,
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies and frameworks to deliver results.',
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
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <h3 className="text-3xl font-bold mb-6 text-white text-center">
            A Little Bit About Myself
          </h3>
          <p className="text-gray-400 mb-4 leading-relaxed">
            I'm a passionate developer with a love for creating digital experiences
            that make a difference. With expertise in modern web technologies, I
            specialize in building responsive, performant, and user-friendly
            applications.
          </p>
          <p className="text-gray-400 mb-4 leading-relaxed">
            My journey in tech started with curiosity and has evolved into a career
            where I continuously learn and grow. I believe in writing clean code,
            following best practices, and always putting the user experience first.
          </p>
          <p className="text-gray-400 leading-relaxed">
            When I'm not coding, you can find me exploring new technologies,
            contributing to open-source projects, or sharing knowledge with the
            developer community.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass rounded-xl p-6 hover:bg-white/10 transition-all"
            >
              <div className="text-purple-500 mb-4">
                <feature.icon size={40} />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-white">
                {feature.title}
              </h4>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About

