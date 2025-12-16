const About = () => {
  const educationJourney = [
    {
      year: 'Jan 2019 - Jan 2024',
      degree: 'BSc (Hons) in Computing & Information Systems',
      institution: 'Sabaragamuwa University of Sri Lanka',
      location: 'Sri Lanka',
      achievements: [
        'Completed Bachelor\'s degree in Computing & Information Systems',
        'Strong foundation in software development and information systems',
      ],
      coursework: [
        'Software Engineering',
        'Database Systems',
        'Data Structures & Algorithms',
        'Computer Networks',
        'Information Systems',
      ],
      color: 'blue-900',
    },
    {
      year: 'Aug 2017',
      degree: 'G.C.E. Advanced Level Examination',
      institution: 'Rajapaksha Central College',
      location: 'Sri Lanka',
      achievements: [
        'Physical Science Stream',
        'Results: 1A pass, 1B pass, 1C pass',
      ],
      coursework: [
        'Mathematics',
        'Physics',
        'Chemistry',
        'Combined Mathematics',
      ],
      color: 'black',
    },
    {
      year: 'Dec 2012',
      degree: 'G.C.E. Ordinary Level Examination',
      institution: 'Rajapaksha Central College',
      location: 'Sri Lanka',
      achievements: [
        '9A passes',
        'Excellent academic performance',
      ],
      coursework: [
        'Mathematics',
        'Science',
        'English',
        'Information Technology',
      ],
      color: 'blue-900',
    },
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-20 fade-in-up">
            <h2 className="section-title text-center">
              About Me
            </h2>
            <div className="w-20 h-1 bg-blue-900 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A highly motivated and proficient software developer with substantial expertise in the complete 
              software development lifecycle, covering design, implementation, and ongoing maintenance.
            </p>
          </div>

          {/* Introduction */}
          <div className="max-w-4xl mx-auto mb-24 fade-in-up">
            <div className="bg-gray-50 p-10 rounded-2xl border border-gray-200 shadow-sm">
              <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-800 mb-8">
                I am a highly motivated and proficient software developer with substantial expertise in the 
                complete software development lifecycle, covering design, implementation, and ongoing maintenance. 
                My technical acumen spans multiple platforms, programming languages, and contemporary technologies.
              </p>
              
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                I've had the privilege of collaborating with state-of-the-art development tools and advanced 
                methodologies, equipping me with a versatile skill set that contributes to effective and 
                innovative software solutions. Specialized in mobile application development using Flutter and 
                web application development with ReactJS.
              </p>
              
              <p className="text-xl leading-relaxed text-gray-700">
                With experience in mentoring, code reviews, and team leadership, I bring both technical 
                excellence and collaborative skills to every project. I stay updated with the latest industry 
                trends and best practices to deliver high-quality, scalable applications.
              </p>
            </div>
          </div>

          {/* Education Journey Timeline */}
          <div className="mb-16 fade-in-up">
            <h3 className="text-4xl font-bold text-blue-900 mb-4 text-center uppercase tracking-wider text-sm">
              Education Journey
            </h3>
            <div className="w-24 h-1 bg-blue-900 mx-auto mb-16 rounded-full"></div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 transform md:-translate-x-1/2"></div>

              {educationJourney.map((edu, index) => (
                <div
                  key={index}
                  className={`relative mb-16 fade-in-up ${
                    index % 2 === 0 ? 'md:pr-1/2 md:pr-12' : 'md:pl-1/2 md:pl-12 md:text-right'
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-8 md:left-1/2 w-4 h-4 rounded-full border-4 border-white shadow-lg transform -translate-x-1/2 z-10 ${
                    edu.color === 'blue-900' ? 'bg-blue-900' : 'bg-black'
                  }`}></div>

                  {/* Content Card */}
                  <div className={`ml-20 md:ml-0 bg-white border-2 border-gray-200 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 ${
                    edu.color === 'blue-900' ? 'hover:border-blue-900' : 'hover:border-black'
                  }`}>
                    {/* Year Badge */}
                    <div className={`inline-block px-4 py-2 text-white text-sm font-bold uppercase tracking-wider rounded-full mb-6 ${
                      edu.color === 'blue-900' ? 'bg-blue-900' : 'bg-black'
                    }`}>
                      {edu.year}
                    </div>

                    {/* Degree */}
                    <h4 className={`text-3xl font-bold mb-3 ${
                      edu.color === 'blue-900' ? 'text-blue-900' : 'text-black'
                    }`}>
                      {edu.degree}
                    </h4>
                    
                    {/* Institution */}
                    <p className="text-xl text-gray-700 mb-2 font-semibold">
                      {edu.institution}
                    </p>
                    <p className="text-gray-600 mb-6">{edu.location}</p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h5 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Key Achievements</h5>
                      <ul className="space-y-3">
                        {edu.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start">
                            <span className={`mr-3 mt-1 font-bold ${
                              edu.color === 'blue-900' ? 'text-blue-900' : 'text-black'
                            }`}>✓</span>
                            <span className="text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Coursework */}
                    <div>
                      <h5 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Relevant Coursework</h5>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course, i) => (
                          <span
                            key={i}
                            className={`px-3 py-1.5 bg-gray-100 text-xs font-medium rounded-lg border border-gray-200 ${
                              edu.color === 'blue-900' ? 'text-blue-900' : 'text-black'
                            }`}
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What I Do & My Approach */}
          <div className="grid md:grid-cols-2 gap-8 mt-24 pt-24 border-t border-gray-200 fade-in-up">
            <div className="bg-blue-900 text-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-1 bg-white mb-8 rounded-full"></div>
              <h3 className="text-2xl font-bold mb-10 uppercase tracking-wider text-sm">What I Do</h3>
              <ul className="space-y-6 text-lg">
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>Mobile Application Development (Flutter)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>Web Application Development (ReactJS)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>RESTful API Integration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>State Management (Redux, Bloc)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>Payment Gateway Integration (Stripe, Apple Pay, Google Pay)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>App Store Deployment (Play Store, App Store)</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-black text-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-1 bg-white mb-8 rounded-full"></div>
              <h3 className="text-2xl font-bold mb-10 uppercase tracking-wider text-sm">My Skills</h3>
              <ul className="space-y-6 text-lg">
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>Interpersonal communication skills</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>Strong critical thinking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>Team leadership and mentoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>Fast learning and adaptability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-4 mt-1 font-bold text-xl">—</span>
                  <span>Problem-solving and debugging</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
