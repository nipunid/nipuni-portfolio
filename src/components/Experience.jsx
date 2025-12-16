const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'N-Ach (Pvt) Ltd',
      location: 'Sri Lanka',
      period: 'May 2024 - Present',
      type: 'Full-time',
      description: [
        'Connect app to RESTful APIs for real-time product data',
        'Implementing state management for smooth user experiences',
        'Mentored and trained an intern, conducted code reviews, and managed the mobile team as the leader',
        'Deployed the apps on the Google Play Store',
        'Stay updated with Flutter and best practices',
        'Conducting testing and debugging to ensure app stability',
      ],
    },
    {
      title: 'Associate Software Engineer',
      company: 'N-Ach (Pvt) Ltd',
      location: 'Sri Lanka',
      period: 'May 2023 - May 2024',
      type: 'Full-time',
      description: [
        'Creating an e-commerce app using Flutter with API integration, state management, and local storage',
        'Connect app to RESTful APIs for real-time product data',
        'Implementing state management for smooth user experiences',
        'Utilize local storage for cart items and user preferences',
        'Mentoring and trained an intern, and conducted code reviews',
        'Conducting testing and debugging to ensure app stability',
        'Integrated Stripe payment gateway for secure transactions',
        'Deployed the apps on the Google Play Store',
        'Stay updated with Flutter and best practices',
      ],
    },
    {
      title: 'Intern Software Engineer',
      company: 'Knovik (PVT) Ltd',
      location: 'Sri Lanka',
      period: 'Sep 2022 - Feb 2023',
      type: 'Internship',
      description: [
        'Developed cross-platform mobile apps using Flutter',
        'Developed web apps using MUI React JS',
        'Demonstrated strong problem-solving skills by resolving complex technical issues and delivering high-quality code',
        'Experience in version control systems',
        'Integration of Firebase Analytics',
        'Using Redux for state management',
      ],
    },
  ];

  const expColors = [
    { accent: 'text-blue-900', border: 'border-gray-200', badge: 'bg-blue-900' },
    { accent: 'text-black', border: 'border-gray-200', badge: 'bg-black' },
    { accent: 'text-blue-900', border: 'border-gray-200', badge: 'bg-blue-900' },
  ];

  return (
    <section id="experience" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-left fade-in-up">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-blue-900 mb-20 rounded-full"></div>

          <div className="space-y-24">
            {experiences.map((exp, index) => {
              const colors = expColors[index % expColors.length];
              return (
                <div
                  key={index}
                  className={`fade-in-up pb-24 border-b ${colors.border} last:border-0 bg-white p-8 rounded-xl shadow-sm`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-10">
                    <div>
                      <h3 className={`text-4xl md:text-5xl font-bold ${colors.accent} mb-4`}>
                        {exp.title}
                      </h3>
                      <p className="text-2xl text-gray-700 mb-2">{exp.company}</p>
                      <p className="text-gray-600 text-lg">{exp.location}</p>
                    </div>
                    <div className="mt-6 md:mt-0 md:text-right">
                      <p className={`${colors.accent} font-bold text-lg mb-2`}>{exp.period}</p>
                      <p className={`px-4 py-1 inline-block ${colors.badge} text-white text-xs font-bold uppercase tracking-wider rounded-full`}>
                        {exp.type}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-5 text-gray-700 text-lg">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className={`${colors.accent} mr-4 mt-1 font-bold text-xl`}>—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
