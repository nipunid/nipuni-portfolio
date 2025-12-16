const OngoingProjects = () => {
  const ongoingProjects = [
    {
      title: 'AI-Powered Code Review Tool',
      description:
        'Developing an intelligent code review assistant that uses machine learning to analyze code quality and suggest improvements.',
      progress: 65,
      technologies: ['Python', 'TensorFlow', 'React', 'FastAPI'],
      status: 'In Development',
    },
    {
      title: 'Real-Time Collaboration Platform',
      description:
        'Building a real-time collaboration platform with WebSocket integration for seamless team communication and document editing.',
      progress: 40,
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      status: 'In Development',
    },
    {
      title: 'Mobile App - Task Tracker',
      description:
        'Creating a cross-platform mobile application for task management with offline support and cloud synchronization.',
      progress: 30,
      technologies: ['React Native', 'TypeScript', 'Firebase'],
      status: 'Early Stage',
    },
  ];

  const projectColors = [
    { bg: 'bg-blue-900', progress: 'bg-blue-800', accent: 'text-blue-900', border: 'border-gray-200' },
    { bg: 'bg-black', progress: 'bg-gray-900', accent: 'text-black', border: 'border-gray-200' },
    { bg: 'bg-blue-900', progress: 'bg-blue-800', accent: 'text-blue-900', border: 'border-gray-200' },
  ];

  return (
    <section id="ongoing-projects" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-left fade-in-up">
            Ongoing Projects
          </h2>
          <div className="w-20 h-1 bg-blue-900 mb-20 rounded-full"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
            {ongoingProjects.map((project, index) => {
              const colors = projectColors[index % projectColors.length];
              return (
                <div
                  key={index}
                  className={`fade-in-up bg-white border ${colors.border} p-10 rounded-xl hover:shadow-xl transition-all duration-300 shadow-sm`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
                    <span className={`px-4 py-2 ${colors.bg} text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm`}>
                      {project.status}
                    </span>
                    <span className={`text-2xl font-bold ${colors.accent}`}>
                      {project.progress}%
                    </span>
                  </div>

                  <h3 className={`text-3xl font-bold ${colors.accent} mb-6`}>
                    {project.title}
                  </h3>
                  <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                    {project.description}
                  </p>

                  <div className="mb-8">
                    <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                      <div
                        className={`h-3 ${colors.progress} transition-all duration-1000 rounded-full`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.technologies.map((tech, techIndex) => {
                      const techColors = ['bg-blue-900', 'bg-black', 'bg-blue-900'];
                      return (
                        <span
                          key={tech}
                          className={`px-4 py-2 ${techColors[techIndex % techColors.length]} text-white text-xs font-medium uppercase tracking-wider rounded-lg shadow-sm hover:scale-105 transition-all`}
                        >
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OngoingProjects;
