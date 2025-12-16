import { useState } from 'react';

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    {
      title: 'Done Right – Service Booking Application',
      description:
        'Done Right is a user-friendly service booking mobile application that allows users to browse service categories, select service frequency, choose dates and time slots, allocate resources, and make secure payments. The app focuses on simplifying everyday service needs with a smooth booking and management experience.',
      role: [
        'Implemented the complete mobile application',
        'Developed service listing, booking flow, and checkout process',
        'Integrated secure payment handling',
        'Implemented state management and form validations',
        'Worked closely with the client to deliver production-ready features',
        'Managed App Store and Play Store deployment',
      ],
      technologies: ['Flutter', 'Dart', 'REST APIs', 'Stripe Payment Integration', 'State Management (Provider/Redux)'],
      platform: 'iOS & Android',
      appStoreLink: 'https://apps.apple.com/lk/app/done-right/id6670172831',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop',
      type: 'Professional Project',
      status: 'Published',
    },
    {
      title: 'CRM N-ACH – Customer Relationship Management Application',
      description:
        'CRM N-ACH is a mobile CRM application designed to manage companies, customers, bookings, and operational workflows efficiently. The app supports structured data management and real-time updates to streamline business processes.',
      role: [
        'Implemented core CRM features and screens',
        'Developed API integrations for company and user management',
        'Handled dynamic forms, validations, and data flows',
        'Ensured smooth navigation and optimized performance',
        'Assisted with App Store submission and release',
      ],
      technologies: ['Flutter', 'Dart', 'REST APIs', 'State Management'],
      platform: 'iOS',
      appStoreLink: 'https://apps.apple.com/lk/app/crm-n-ach/id6749268476',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      type: 'Professional Project',
      status: 'Published',
    },
    {
      title: 'Property Selling Application',
      description:
        'Currently working on a property selling mobile application that allows users to browse properties, view detailed listings, and manage inquiries. The application focuses on clean UI, performance, and scalable architecture.',
      role: [
        'Active development of property listing and detail screens',
        'API integration for property data',
        'UI/UX improvements and performance optimization',
      ],
      technologies: ['Flutter', 'Dart', 'REST APIs'],
      platform: 'iOS & Android',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      type: 'Professional Project',
      status: 'In Progress',
    },
    {
      title: 'N-Ach ECOM Mobile Application',
      description:
        'Expert in building cross-platform e-commerce apps with Flutter, featuring secure payments (Stripe, Apple/Google Pay), smooth API integration, and optimized checkout. Skilled in user authentication, local storage, and performance tuning. Successfully published apps on Play Store and App Store, delivering intuitive UX and scalable solutions.',
      technologies: ['Flutter', 'Stripe', 'Apple Pay', 'Google Pay', 'REST API', 'Redux'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      period: 'May 2023 - Present',
      type: 'Professional Project',
      features: [
        'Cross-platform mobile e-commerce application',
        'Secure payment integration (Stripe, Apple Pay, Google Pay)',
        'RESTful API integration for real-time product data',
        'State management with Redux',
        'Local storage for cart items and user preferences',
        'Published on Google Play Store and App Store',
      ],
    },
   
    {
      title: 'Virtual Rivals Organizer',
      description:
        'An admin mobile application that allows event organizers to manage games and attendees. The application includes a QR code scanning feature that enables organizers to scan attendee QR codes and verify if they are enrolled for the game. The application also includes a data grid that allows organizers to view and edit the progress and marks of each game.',
      technologies: ['Flutter', 'Firebase', 'Redux', 'QR Code Scanner'],
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
      period: 'Feb 2023 - July 2023',
      type: 'Group Project',
      features: [
        'Event management system for gaming competitions',
        'QR code scanning for attendee verification',
        'Real-time data grid for game progress tracking',
        'Firebase backend integration',
        'Redux for state management',
        'Admin dashboard functionality',
      ],
    },
    {
      title: 'Knovik Carmine',
      description:
        'Carmine mobile app utilizes Mongoose models to fetch data from MongoDB, integrating seamlessly with Redux for efficient state management. Firebase Analytics enhances user experience insights, while Google Ads functionality boosts revenue by promoting relevant products, ensuring data consistency and financial success.',
      technologies: ['Flutter', 'MongoDB', 'NodeJS', 'Redux', 'Firebase Analytics', 'Google Ads'],
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&h=600&fit=crop',
      period: 'Sep 2022 - Nov 2022',
      type: 'Professional Project',
      features: [
        'MongoDB integration with Mongoose models',
        'Redux state management',
        'Firebase Analytics integration',
         'Google Ads integration for revenue generation',
        'Data consistency and optimization',
        'E-commerce functionality',
      ],
    },
  ];

  const projectColors = [
    { bg: 'bg-blue-900', border: 'border-blue-300', text: 'text-blue-900', hover: 'hover:bg-blue-800' },
    { bg: 'bg-black', border: 'border-gray-300', text: 'text-black', hover: 'hover:bg-gray-900' },
    { bg: 'bg-blue-900', border: 'border-blue-300', text: 'text-blue-900', hover: 'hover:bg-blue-800' },
    { bg: 'bg-black', border: 'border-gray-300', text: 'text-black', hover: 'hover:bg-gray-900' },
    { bg: 'bg-blue-900', border: 'border-blue-300', text: 'text-blue-900', hover: 'hover:bg-blue-800' },
    { bg: 'bg-black', border: 'border-gray-300', text: 'text-black', hover: 'hover:bg-gray-900' },
    { bg: 'bg-blue-900', border: 'border-blue-300', text: 'text-blue-900', hover: 'hover:bg-blue-800' },
  ];

  return (
    <section id="projects" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 fade-in-up">
            <h2 className="section-title text-center">
              Professional Projects
            </h2>
            <div className="w-20 h-1 bg-blue-900 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A collection of mobile applications I've developed, showcasing expertise in Flutter, 
              API integration, and modern mobile development practices.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-20">
            {projects.map((project, index) => {
              const colors = projectColors[index % projectColors.length];
              return (
                <div
                  key={index}
                  className="fade-in-up bg-white rounded-xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div
                    className={`relative h-80 ${colors.bg} cursor-pointer mb-12 overflow-hidden group rounded-lg`}
                    onClick={() => setSelectedImage(project.image)}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/80 transition-all duration-300 flex items-end justify-center pb-6">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium uppercase tracking-wider text-xs bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        Click to view
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`text-3xl md:text-4xl font-bold ${colors.text}`}>
                        {project.title}
                      </h3>
                      <div className="flex flex-col items-end gap-2">
                        {project.status && (
                          <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${
                            project.status === 'Published' ? 'bg-green-600 text-white' : 
                            project.status === 'In Progress' ? 'bg-amber-500 text-white' : 
                            'bg-gray-600 text-white'
                          }`}>
                            {project.status}
                          </span>
                        )}
                        <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${
                          project.type === 'Professional Project' ? 'bg-blue-900 text-white' : 
                          project.type === 'Group Project' ? 'bg-black text-white' : 
                          'bg-gray-600 text-white'
                        }`}>
                          {project.type}
                        </span>
                      </div>
                    </div>
                    
                    {project.period && (
                      <p className="text-sm text-gray-500 mb-4 font-medium">{project.period}</p>
                    )}
                    
                    <p className="text-gray-700 mb-6 leading-relaxed text-lg">{project.description}</p>

                    {/* My Role Section */}
                    {project.role && (
                      <div className={`mb-6 pb-6 border-b ${colors.border}`}>
                        <h4 className={`font-bold ${colors.text} mb-4 uppercase tracking-wider text-xs`}>My Role & Responsibilities</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {project.role.map((responsibility, i) => (
                            <li key={i} className="flex items-start">
                              <span className={`${colors.text} mr-3 mt-1 font-bold`}>•</span>
                              <span>{responsibility}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <h4 className={`font-bold ${colors.text} mb-4 uppercase tracking-wider text-xs`}>Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => {
                          const techColors = ['bg-blue-900', 'bg-black', 'bg-blue-900'];
                          return (
                            <span
                              key={tech}
                              className={`px-3 py-1.5 ${techColors[techIndex % techColors.length]} text-white text-xs font-medium uppercase tracking-wider rounded-lg shadow-sm hover:scale-105 transition-all`}
                            >
                              {tech}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Platform */}
                    {project.platform && (
                      <div className="mb-6">
                        <h4 className={`font-bold ${colors.text} mb-2 uppercase tracking-wider text-xs`}>Platform</h4>
                        <p className="text-gray-700 text-sm font-medium">{project.platform}</p>
                      </div>
                    )}

                    {/* Key Features (for older projects) */}
                    {project.features && (
                      <div className={`mb-6 pb-6 border-b ${colors.border}`}>
                        <h4 className={`font-bold ${colors.text} mb-4 uppercase tracking-wider text-xs`}>Key Features</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {project.features.map((feature, i) => (
                            <li key={i} className="flex items-start">
                              <span className={`${colors.text} mr-3 mt-1 font-bold`}>—</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* App Store Link */}
                    {project.appStoreLink && (
                      <a
                        href={project.appStoreLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full flex items-center justify-center px-8 py-4 ${colors.bg} ${colors.hover} text-white font-medium uppercase tracking-wider text-xs transition-all rounded-lg shadow-md hover:shadow-lg gap-2`}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-1.02.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                        </svg>
                        View on App Store
                      </a>
                    )}

                    {/* Status for In Progress projects */}
                    {project.status === 'In Progress' && (
                      <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                        <p className="text-amber-800 text-sm font-medium text-center">
                          🚧 Currently in active development
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-full">
            <img
              src={selectedImage}
              alt="Project"
              className="max-w-full max-h-[90vh] object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white hover:opacity-60 transition-opacity"
            >
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
