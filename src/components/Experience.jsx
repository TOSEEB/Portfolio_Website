import { motion } from 'framer-motion'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa'

const Experience = () => {
  const experiences = [
    {
      type: 'work',
      title: 'Trainee Software Engineer',
      company: 'SJ Innovation LLC',
      location: 'On-site',
      period: 'May 2025 - Present · 8 mos',
      description: [
        'Project: Toolkit - Developed a full-stack marketing asset management platform using React (TypeScript), Express, and PostgreSQL',
        'Implemented role-based and program-specific access control supporting multiple healthcare programs',
        'Integrated AWS services including S3 for secure file storage and built analytics dashboards',
        'Project: Account Management System (AMS) - Developed enterprise-level system using React (TypeScript), Express.js, and PostgreSQL',
        'Built comprehensive client lifecycle management with advanced filtering, analytics, and activity tracking',
        'Designed real-time activity tracking and audit logs using Socket.io and Server-Sent Events',
        'Built calendar, task, contract, inventory, and document management modules with AWS S3 integration',
        'Project: WarehouseOS – CBD Inventory Management System - Developed full-stack warehouse management using React (TypeScript), Supabase, and PostgreSQL',
        'Implemented real-time inventory tracking across multiple warehouse zones with batch and expiry management',
        'Built multi-zone warehouse workflows and integrated QR code scanning for batch tracking',
        'Designed real-time analytics dashboards for inventory levels, revenue, and order status',
      ],
    },
    {
      type: 'work',
      title: 'Intern Software Engineer',
      company: 'SJ Innovation LLC',
      location: 'Goa, India',
      period: 'Jan 2025 - May 2025 · 5 mos',
      description: [
        'Project: ReTeamNow – Enterprise HR & Collaboration Platform - Built multi-workspace enterprise SaaS platform using React, Node.js, Express, and MongoDB',
        'Implemented role-based access control (RBAC) with JWT authentication supporting multiple user roles',
        'Developed 50+ REST APIs and designed 30+ MongoDB models for scalable data handling',
        'Integrated real-time features (notifications, feeds) using Socket.io',
        'Created survey, compliance testing, and analytics modules with real-time dashboards',
        'Worked on secure file uploads, asset management, and third-party integrations (Google Calendar)',
        'Improved performance, security, and UX for enterprise-scale usage',
      ],
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#111111] to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-purple-500 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                  <div className="w-4 h-4 bg-purple-500 rounded-full border-4 border-[#0a0a0a]" />
                </div>

                {/* Content */}
                <div
                  className={`ml-16 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass rounded-xl p-6 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-purple-500 mt-1">
                        {exp.type === 'work' ? (
                          <FaBriefcase size={24} />
                        ) : (
                          <FaGraduationCap size={24} />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-purple-400 font-semibold mb-1">
                          {exp.company}
                        </p>
                        <p className="text-gray-500 text-sm mb-2">
                          {exp.location} • {exp.period}
                        </p>
                      </div>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-gray-400 ml-8">
                      {exp.description.map((item, itemIndex) => {
                        // Check if item starts with "Project:" and make it bold
                        if (item.startsWith('Project:')) {
                          const parts = item.split(' - ');
                          if (parts.length > 1) {
                            return (
                              <li key={itemIndex} className="leading-relaxed">
                                <strong className="text-white font-semibold">{parts[0]}</strong> - {parts.slice(1).join(' - ')}
                              </li>
                            )
                          }
                          return (
                            <li key={itemIndex} className="leading-relaxed">
                              <strong className="text-white font-semibold">{item}</strong>
                            </li>
                          )
                        }
                        return (
                          <li key={itemIndex} className="leading-relaxed">
                            {item}
                          </li>
                        )
                      })}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

