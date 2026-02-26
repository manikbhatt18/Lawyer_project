import React from 'react';
import { 
  Scale, Phone, Calendar, MessageCircle, Shield, Award, 
  Landmark, GraduationCap, Briefcase, CheckCircle,
  Gavel, Users, Home as HomeIcon, FileText, ArrowRight,
  Target, Lock, Eye, Zap, MapPin
} from 'lucide-react';

const Home = () => {
  const practiceAreas = [
    {
      title: "Criminal Lawyer in Ranchi",
      services: "Bail, Anticipatory Bail, NDPS, 498A, Assault Cases",
      icon: <Gavel size={32} className="text-amber-500" />,
      link: "#criminal-lawyer-ranchi"
    },
    {
      title: "Divorce Lawyer in Ranchi",
      services: "Mutual Divorce, Contested Divorce, Maintenance Cases",
      icon: <Users size={32} className="text-amber-500" />,
      link: "#divorce-lawyer-ranchi"
    },
    {
      title: "Property Dispute Lawyer in Ranchi",
      services: "Land disputes, Partition suits, Property fraud",
      icon: <HomeIcon size={32} className="text-amber-500" />,
      link: "#property-lawyer-ranchi"
    },
    {
      title: "Cheque Bounce Case Lawyer in Ranchi",
      services: "NI Act Section 138 cases",
      icon: <FileText size={32} className="text-amber-500" />,
      link: "#cheque-bounce-lawyer-ranchi"
    },
    {
      title: "Civil Litigation Advocate in Ranchi",
      services: "Recovery suits, Contract disputes",
      icon: <Briefcase size={32} className="text-amber-500" />,
      link: "#civil-litigation-ranchi"
    }
  ];

  const chooseUsReasons = [
    {
      title: "Personalized Legal Strategy",
      description: "We don't believe in one-size-fits-all. Every case receives a customized approach tailored to its unique facts and your specific goals.",
      icon: <Target size={28} className="text-amber-500" />
    },
    {
      title: "Confidential & Professional",
      description: "Your privacy is our priority. We maintain strict confidentiality and the highest standards of legal professionalism at all times.",
      icon: <Lock size={28} className="text-amber-500" />
    },
    {
      title: "Strong Courtroom Representation",
      description: "With years of aggressive litigation experience, we provide formidable advocacy to protect your rights before the judge.",
      icon: <Gavel size={28} className="text-amber-500" />
    },
    {
      title: "Transparent Consultation",
      description: "We provide clear, honest assessments of your case prospects, legal procedures, and fee structures from day one.",
      icon: <Eye size={28} className="text-amber-500" />
    },
    {
      title: "Quick Response & Evaluation",
      description: "Legal emergencies require immediate action. We ensure prompt communication and rapid evaluation to safeguard your interests.",
      icon: <Zap size={28} className="text-amber-500" />
    }
  ];

  const practiceCourts = [
    "Jharkhand High Court",
    "Ranchi District Court",
    "Family Court Ranchi",
    "Sessions Court Ranchi"
  ];

  return (
    <div className="w-full flex flex-col">
      {/* 1. HERO SECTION */}
      <main id="home" className="relative bg-[#0f172a] pt-28 lg:pt-32 pb-8 px-6 lg:px-12 xl:px-20 overflow-hidden min-h-screen flex items-center">
        
        {/* Subtle Court Background */}
        <div className="absolute inset-0 z-0">
           <img 
              src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80" 
              alt="Court Background" 
              className="w-full h-full object-cover opacity-10" 
           />
           <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/95 to-[#0f172a]/40"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="order-2 lg:order-1 mt-4 lg:mt-0">
             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-transparent border border-amber-600/50 text-amber-500 font-medium text-sm mb-4">
               <Scale size={16} /> High Court & District Court Representation
             </div>
             
             <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 leading-tight">
               Best Criminal & Civil Advocate in <span className="text-amber-500">Ranchi</span>
             </h1>
             
             <p className="text-base md:text-lg text-slate-300 mb-8 max-w-xl leading-relaxed">
               Experienced Legal Support for Bail Matters, Divorce Cases, Property Disputes & Litigation in Ranchi.
             </p>

             {/* Call To Action Buttons */}
             <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8">
               <a href="tel:+917384818188" className="flex items-center justify-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white px-6 py-3 rounded-md font-semibold transition-colors shadow-lg shadow-amber-600/20 w-full sm:w-auto">
                 <Phone size={18} /> Call Now
               </a>
               <button className="flex items-center justify-center gap-2 bg-transparent hover:bg-slate-800 border border-slate-500 text-white px-6 py-3 rounded-md font-semibold transition-colors w-full sm:w-auto">
                 <Calendar size={18} /> Book Consultation
               </button>
               <a href="https://wa.me/917384818188" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3 rounded-md font-semibold transition-colors shadow-lg shadow-[#25D366]/20 w-full sm:w-auto">
                 <MessageCircle size={18} /> WhatsApp
               </a>
             </div>

             {/* Trust Badges */}
             <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 md:gap-6">
               <div className="flex items-center gap-3 bg-slate-800/40 border border-slate-700/50 p-3 rounded-xl backdrop-blur-sm flex-1 min-w-[180px]">
                 <div className="bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20">
                   <Award className="text-amber-500" size={24} />
                 </div>
                 <div>
                   <p className="text-white font-bold text-lg leading-none mb-1">10+ Years</p>
                   <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">Experience</p>
                 </div>
               </div>
               
               <div className="flex items-center gap-3 bg-slate-800/40 border border-slate-700/50 p-3 rounded-xl backdrop-blur-sm flex-1 min-w-[180px]">
                 <div className="bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20">
                   <Shield className="text-amber-500" size={24} />
                 </div>
                 <div>
                   <p className="text-white font-bold text-lg leading-none mb-1">500+</p>
                   <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">Cases Handled</p>
                 </div>
               </div>
             </div>
          </div>

          {/* Right Column: Advocate Image */}
          <div className="order-1 lg:order-2 relative w-full max-w-sm sm:max-w-md mx-auto lg:max-w-none lg:h-[500px] xl:h-[550px] flex items-center justify-center">
             {/* Decorative background glow */}
             <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-3xl z-0 transform translate-y-10 scale-75"></div>
             
             {/* Bottom gradient to blend with background on small screens */}
             <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0f172a] to-transparent z-20 rounded-b-2xl"></div>
             
             {/* Main Image Container */}
             <div className="relative z-10 w-full h-[350px] lg:h-full rounded-2xl shadow-2xl overflow-hidden border border-slate-700/50 bg-slate-800">
               <img 
                  src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80" 
                  alt="Professional Advocate in Ranchi" 
                  className="w-full h-full object-cover object-top" 
               />
             </div>
          </div>
        </div>
      </main>

      {/* 2. ABOUT THE ADVOCATE SECTION */}
      <section id="about" className="py-20 lg:py-28 px-6 lg:px-12 xl:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image/Profile Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80" 
                alt="Advocate handling legal documents" 
                className="w-full h-[400px] lg:h-[550px] object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-slate-900/90 backdrop-blur-sm p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">Advocate Name</h3>
                <p className="text-amber-500 font-medium">B.A. LL.B (Hons.), LL.M</p>
                <div className="mt-4 pt-4 border-t border-slate-700 flex items-center gap-3">
                  <Briefcase size={20} className="text-slate-400" />
                  <span className="text-slate-200">Enrolled with Bar Council of Jharkhand</span>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-500/10 rounded-full z-0 blur-2xl"></div>
          </div>

          {/* Right Column: Content & Qualifications */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-amber-600 font-bold uppercase tracking-wider text-sm mb-3">
              <Scale size={18} /> About The Advocate
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Experienced Advocate Practicing in <span className="text-amber-600">Ranchi Courts</span>
            </h2>
            
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              With over 10+ years of extensive courtroom experience, we provide aggressive and strategic legal representation. We are dedicated to protecting our clients' rights and delivering the best possible outcomes in complex criminal, civil, and family law matters.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Practice Courts */}
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-slate-900 p-2 rounded-lg text-amber-500">
                    <Landmark size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Practice Courts</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle size={18} className="text-amber-600 mt-1 shrink-0" />
                    <span>Jharkhand High Court</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle size={18} className="text-amber-600 mt-1 shrink-0" />
                    <span>Ranchi Civil Court</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle size={18} className="text-amber-600 mt-1 shrink-0" />
                    <span>Family Court Ranchi</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle size={18} className="text-amber-600 mt-1 shrink-0" />
                    <span>Sessions Court Ranchi</span>
                  </li>
                </ul>
              </div>

              {/* Core Strengths */}
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-slate-900 p-2 rounded-lg text-amber-500">
                    <GraduationCap size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Core Strengths</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle size={18} className="text-amber-600 mt-1 shrink-0" />
                    <span>Strategic Civil Litigation</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle size={18} className="text-amber-600 mt-1 shrink-0" />
                    <span>Criminal Defense & Bail Expertise</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle size={18} className="text-amber-600 mt-1 shrink-0" />
                    <span>Divorce & Maintenance Cases</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle size={18} className="text-amber-600 mt-1 shrink-0" />
                    <span>Property & Land Disputes</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80" 
                alt="Advocate Profile" 
                className="w-16 h-16 rounded-full object-cover border-2 border-amber-500"
              />
              <div>
                <p className="font-bold text-slate-900 text-lg">Advocate [Name]</p>
                <p className="text-slate-500 text-sm">Founder & Lead Counsel</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. PRACTICE AREAS SECTION */}
      <section id="practice-areas" className="py-20 lg:py-28 px-6 lg:px-12 xl:px-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-amber-600 font-bold uppercase tracking-wider text-sm mb-3">
              <Scale size={18} /> Legal Expertise
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Our Practice Areas
            </h2>
            <p className="text-slate-600 text-lg">
              We provide highly specialized and result-oriented legal services. Choose the area of practice below to learn more about how we can assist you in Ranchi courts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => (
              <a 
                key={index} 
                href={area.link}
                className="group bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
              >
                <div className="bg-slate-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-50 transition-colors duration-300 border border-slate-100 group-hover:border-amber-100">
                  {area.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-amber-600 transition-colors duration-300">
                  {area.title}
                </h3>
                <p className="text-slate-600 text-base mb-8 flex-grow">
                  {area.services}
                </p>
                <div className="flex items-center gap-2 text-amber-600 font-semibold mt-auto">
                  Learn More <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="py-20 lg:py-28 px-6 lg:px-12 xl:px-20 bg-slate-900 relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-amber-500 font-bold uppercase tracking-wider text-sm mb-3">
              <Award size={18} /> Our Commitment
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Choose Us?
            </h2>
            <p className="text-slate-400 text-lg">
              We stand apart through our dedication to our clients. Here is what you can expect when you entrust us with your legal matters in Ranchi.
            </p>
          </div>

          {/* Grid Layout for Reasons */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chooseUsReasons.map((reason, index) => (
              <div 
                key={index} 
                className={`bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:bg-slate-800 transition-colors duration-300 ${
                  index === 3 ? 'lg:col-span-1 lg:col-start-1 lg:ml-auto' : ''
                } ${
                  index === 4 ? 'lg:col-span-2 lg:col-start-2 lg:mr-auto' : ''
                }`}
              >
                <div className="bg-slate-900 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-slate-700">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>

          {/* Conversion CTA */}
          <div className="mt-16 text-center">
             <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-md font-semibold text-lg transition-colors shadow-lg shadow-amber-600/20 inline-flex items-center gap-2">
               Discuss Your Case With Us <ArrowRight size={20} />
             </button>
          </div>
        </div>
      </section>

      {/* 5. COURT REPRESENTATION SECTION */}
      <section id="court-representation" className="py-20 lg:py-28 px-6 lg:px-12 xl:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 text-amber-600 font-bold uppercase tracking-wider text-sm mb-3">
              <MapPin size={18} /> Jurisdiction
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Courts We Practice In
            </h2>
            <p className="text-slate-600 text-lg">
              Providing strong legal representation across all major courts and tribunals in Ranchi. We have extensive experience navigating the local judicial system.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {practiceCourts.map((court, index) => (
              <div 
                key={index}
                className="group bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center hover:bg-white hover:shadow-xl hover:border-amber-200 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100 group-hover:bg-amber-50 group-hover:border-amber-200 transition-colors">
                  <Landmark size={36} className="text-slate-700 group-hover:text-amber-600 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  {court}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;