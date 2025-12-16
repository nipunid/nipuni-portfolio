const Skills = () => {
  const technicalSkills = [
    { name: 'JavaScript', level: 'Advanced' },
    { name: 'TypeScript', level: 'Advanced' },
    { name: 'React', level: 'Advanced' },
    { name: 'Node.js', level: 'Advanced' },
    { name: 'Python', level: 'Intermediate' },
    { name: 'Java', level: 'Intermediate' },
    { name: 'SQL', level: 'Advanced' },
    { name: 'HTML/CSS', level: 'Advanced' },
    { name: 'REST APIs', level: 'Advanced' },
    { name: 'GraphQL', level: 'Intermediate' },
  ];

  const tools = [
    'Git & GitHub',
    'Docker',
    'AWS',
    'CI/CD',
    'Jest',
    'Webpack',
    'Vite',
    'Postman',
    'VS Code',
    'Figma',
    'Jira',
    'Agile/Scrum',
  ];

  const frameworks = [
    'React',
    'Next.js',
    'Express.js',
    'Tailwind CSS',
    'Material-UI',
    'Bootstrap',
  ];

  const skillColors = ['bg-blue-900', 'bg-black', 'bg-blue-900'];

  return (
    <section id="skills" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 fade-in-up">
            <h2 className="section-title text-center">
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-blue-900 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
            </p>
          </div>

          {/* Programming Languages - Enhanced Card Design */}
          <div className="mb-20 fade-in-up">
            <h3 className="text-2xl font-bold text-blue-900 mb-12 text-center uppercase tracking-wider text-sm">
              Programming Languages
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {technicalSkills.map((skill, index) => (
                <div 
                  key={skill.name}
                  className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-900 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-900 font-semibold text-base">{skill.name}</span>
                    <span className={`text-xs ${skillColors[index % skillColors.length]} text-white px-2.5 py-1 rounded-full font-bold uppercase tracking-wider text-[10px]`}>
                      {skill.level}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                    <div 
                      className={`h-3 ${skillColors[index % skillColors.length]} transition-all duration-1000 rounded-full group-hover:shadow-md`}
                      style={{ width: skill.level === 'Advanced' ? '90%' : '70%' }}
                    ></div>
                  </div>
                  <div className="mt-3 text-xs text-gray-500 font-medium">
                    {skill.level === 'Advanced' ? '90%' : '70%'} Proficiency
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks & Libraries - Grid Layout */}
          <div className="mb-20 fade-in-up">
            <h3 className="text-2xl font-bold text-blue-900 mb-12 text-center uppercase tracking-wider text-sm">
              Frameworks & Libraries
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {frameworks.map((framework, index) => {
                const colors = ['bg-blue-900', 'bg-black', 'bg-blue-900'];
                return (
                  <div
                    key={framework}
                    className={`${colors[index % colors.length]} text-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group`}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold mb-2 group-hover:scale-110 transition-transform">
                        {framework.charAt(0)}
                      </div>
                      <div className="text-sm font-medium uppercase tracking-wider">
                        {framework}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tools & Technologies - Tag Cloud Style */}
          <div className="fade-in-up">
            <h3 className="text-2xl font-bold text-blue-900 mb-12 text-center uppercase tracking-wider text-sm">
              Tools & Technologies
            </h3>
            <div className="bg-white p-10 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex flex-wrap gap-3 justify-center">
                {tools.map((tool, index) => {
                  const colors = ['bg-blue-900', 'bg-black', 'bg-blue-900'];
                  const sizes = ['text-sm', 'text-base', 'text-sm'];
                  return (
                    <span
                      key={tool}
                      className={`${colors[index % colors.length]} ${sizes[index % sizes.length]} text-white px-6 py-3 font-medium uppercase tracking-wider hover:scale-110 transition-all duration-300 rounded-full shadow-md hover:shadow-lg cursor-pointer`}
                    >
                      {tool}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
