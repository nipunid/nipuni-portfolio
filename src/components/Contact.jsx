const Contact = () => {
  const contactCards = [
    {
      type: 'Email',
      href: 'mailto:nipuni.diluk@gmail.com',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      bg: 'bg-blue-900',
      textColor: 'text-blue-900',
      text: 'nipuni.diluk@gmail.com',
      subtitle: 'Send me an email',
    },
    {
      type: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nipud/',
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      bg: 'bg-black',
      textColor: 'text-black',
      text: 'Connect with me',
      subtitle: 'LinkedIn Profile',
    },
    {
      type: 'GitHub',
      href: 'https://github.com/nipunid',
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
      bg: 'bg-blue-900',
      textColor: 'text-blue-900',
      text: 'View my code',
      subtitle: 'GitHub Profile',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-left fade-in-up">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-blue-900 mb-20 rounded-full"></div>

          <div className="text-center mb-20">
            <p className="text-2xl text-gray-700 mb-4 max-w-3xl mx-auto leading-relaxed">
              I'm always open to discussing new opportunities, interesting projects, 
              or just having a conversation about technology. Feel free to reach out!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 mb-20">
            {contactCards.map((card, index) => (
              <a
                key={index}
                href={card.href}
                target={card.type !== 'Email' ? '_blank' : undefined}
                rel={card.type !== 'Email' ? 'noopener noreferrer' : undefined}
                className="flex flex-col items-center p-10 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-xl transition-all duration-300 group hover:scale-105"
              >
                <div className={`w-20 h-20 ${card.bg} flex items-center justify-center mb-8 rounded-full text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {card.icon}
                </div>
                <h3 className={`font-bold ${card.textColor} mb-3 uppercase tracking-wider text-xs`}>
                  {card.type}
                </h3>
                <p className="text-gray-600 text-sm text-center break-all font-medium">
                  {card.text}
                </p>
                <p className="text-gray-400 text-xs mt-2">{card.subtitle}</p>
              </a>
            ))}
          </div>

          <div className="text-center border-t border-gray-200 pt-20">
            <p className="text-gray-700 mb-8 text-xl">
              Prefer to send a message? Feel free to email me directly or connect on LinkedIn.
            </p>
            <a
              href="mailto:nipuni.diluk@gmail.com"
              className="inline-block px-14 py-5 bg-blue-900 hover:bg-blue-800 text-white font-medium uppercase tracking-widest text-xs transition-all rounded-lg shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Send Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
