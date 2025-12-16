const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University Name',
      location: 'City, Country',
      period: '2018 - 2022',
      gpa: '3.8/4.0',
      highlights: [
        'Dean\'s List for 3 semesters',
        'Relevant coursework: Data Structures, Algorithms, Software Engineering, Database Systems',
        'Senior Project: Developed a web-based inventory management system',
      ],
    },
    {
      degree: 'High School Diploma',
      institution: 'High School Name',
      location: 'City, Country',
      period: '2014 - 2018',
      highlights: [
        'Honor Roll',
        'Mathematics and Science focus',
      ],
    },
  ];

  const eduColors = [
    { accent: 'text-blue-900', border: 'border-gray-200', badge: 'bg-blue-900' },
    { accent: 'text-black', border: 'border-gray-200', badge: 'bg-black' },
  ];

  return (
    <section id="education" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-left fade-in-up">
            Education
          </h2>
          <div className="w-20 h-1 bg-blue-900 mb-20 rounded-full"></div>

          <div className="space-y-24">
            {education.map((edu, index) => {
              const colors = eduColors[index % eduColors.length];
              return (
                <div
                  key={index}
                  className={`fade-in-up pb-24 border-b ${colors.border} last:border-0 bg-gray-50 p-8 rounded-xl shadow-sm`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-10">
                    <div>
                      <h3 className={`text-4xl md:text-5xl font-bold ${colors.accent} mb-4`}>
                        {edu.degree}
                      </h3>
                      <p className="text-2xl text-gray-700 mb-2">{edu.institution}</p>
                      <p className="text-gray-600 text-lg">{edu.location}</p>
                    </div>
                    <div className="mt-6 md:mt-0">
                      <p className={`${colors.accent} font-bold text-lg mb-2`}>{edu.period}</p>
                      {edu.gpa && (
                        <p className={`px-4 py-1 inline-block ${colors.badge} text-white text-sm font-bold uppercase tracking-wider rounded-full`}>
                          GPA: {edu.gpa}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className={`font-bold ${colors.accent} mb-6 uppercase tracking-wider text-xs`}>Highlights</h4>
                    <ul className="space-y-4 text-gray-700 text-lg">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start">
                          <span className={`${colors.accent} mr-4 mt-1 font-bold text-xl`}>—</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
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

export default Education;
