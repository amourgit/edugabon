import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  GraduationCap, MapPin, Smartphone, ArrowRight, Lock, ChevronLeft, ChevronRight, 
  CheckCircle, Plus, Users, Calendar, Award, Star, TrendingUp, BarChart3, Clock, 
  Send, User as UserIcon, BookOpen, CreditCard, DollarSign, Eye, EyeOff, ShieldCheck, 
  Briefcase, Activity, Check, Trash2, HelpCircle, X
} from 'lucide-react';
import { useAuth } from '../../providers/AuthProvider';
import { EnrollmentRequest, Teacher, SessionReport } from '../../../types';
import Header from '../../layout/Header/header';
import GlobalFooter from '../../layout/Footer/global-footer';

export default function HomePageContent() {
  const navigate = useNavigate();
  const { 
    user, login, logout, teachers, enrollments, sessions, 
    addEnrollment, matchTeacher, addSession, approveSession 
  } = useAuth();

  // Slider state
  const [activeSlide, setActiveSlide] = useState(0);
  const slidesCount = 4;

  // Modals state
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginRole, setLoginRole] = useState<'parent' | 'teacher' | 'admin'>('parent');
  const [loginLoading, setLoginLoading] = useState(false);

  // Register parent form state
  const [regStep, setRegStep] = useState(1);
  const [regParentName, setRegParentName] = useState('');
  const [regParentEmail, setRegParentEmail] = useState('');
  const [regParentPhone, setRegParentPhone] = useState('');
  const [regParentAddress, setRegParentAddress] = useState('Angondjé');
  const [regStudentName, setRegStudentName] = useState('');
  const [regStudentLevel, setRegStudentLevel] = useState('3ème (Collège)');
  const [regSubjects, setRegSubjects] = useState<string[]>([]);
  const [regFrequency, setRegFrequency] = useState('2 fois par semaine');
  const [regPaymentPhone, setRegPaymentPhone] = useState('');
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [createdRequest, setCreatedRequest] = useState<EnrollmentRequest | null>(null);

  // Teacher report state
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [repEnrollmentId, setRepEnrollmentId] = useState('');
  const [repDate, setRepDate] = useState(new Date().toISOString().split('T')[0]);
  const [repDuration, setRepDuration] = useState(2);
  const [repTopic, setRepTopic] = useState('');
  const [repRating, setRepRating] = useState(4);
  const [repFeedback, setRepFeedback] = useState('');

  // Admin match state
  const [selectedRequestForMatch, setSelectedRequestForMatch] = useState<EnrollmentRequest | null>(null);

  // Notification state
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Auto slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slidesCount);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const triggerNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Handle Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setTimeout(async () => {
      await login(loginEmail, loginRole);
      setLoginLoading(false);
      setIsLoginModalOpen(false);
      if (loginRole === 'parent') {
        navigate('/espace-parent');
      } else {
        setShowDashboard(true);
      }
      triggerNotification(`Bienvenue, ${loginRole === 'admin' ? 'Administration' : loginRole === 'teacher' ? 'Professeur' : 'Espace Parent'} !`);
    }, 800);
  };

  // Handle Parent Enrollment Request
  const handleEnrollmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regParentName || !regParentPhone || !regStudentName || regSubjects.length === 0) {
      alert('Veuillez remplir tous les champs obligatoires et sélectionner au moins une matière.');
      return;
    }

    setRegSubmitting(true);
    setTimeout(() => {
      const req = addEnrollment({
        parentName: regParentName,
        parentEmail: regParentEmail || `${regParentName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
        parentPhone: regParentPhone,
        parentAddress: regParentAddress,
        studentName: regStudentName,
        studentLevel: regStudentLevel,
        subjects: regSubjects,
        frequency: regFrequency,
        paymentNumber: regPaymentPhone,
      });
      setCreatedRequest(req);
      setRegSubmitting(false);
      setRegStep(4); // Thank you page
      triggerNotification('Félicitations ! Votre demande d’inscription a été validée avec succès.', 'success');
    }, 2000);
  };

  const toggleSubject = (subject: string) => {
    setRegSubjects(prev => 
      prev.includes(subject) ? prev.filter(s => s !== subject) : [...prev, subject]
    );
  };

  // Handle Teacher lesson report submission
  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repTopic || !repFeedback || !repEnrollmentId) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const enrollment = enrollments.find(e => e.id === repEnrollmentId);
    if (!enrollment) return;

    addSession({
      enrollmentId: repEnrollmentId,
      studentName: enrollment.studentName,
      teacherName: user?.name || 'Professeur',
      date: repDate,
      duration: Number(repDuration),
      topic: repTopic,
      performanceRating: repRating,
      feedback: repFeedback,
    });

    setIsReportModalOpen(false);
    // Clear inputs
    setRepTopic('');
    setRepFeedback('');
    triggerNotification('Votre rapport de séance a été soumis pour validation administrative.', 'success');
  };

  // Admin triggers matching
  const handleMatchSubmit = (requestId: string, teacherId: string) => {
    matchTeacher(requestId, teacherId);
    const teacher = teachers.find(t => t.id === teacherId);
    const enrollment = enrollments.find(e => e.id === requestId);
    setSelectedRequestForMatch(null);
    triggerNotification(`Professeur ${teacher?.name} attribué à l'élève ${enrollment?.studentName} !`, 'success');
  };

  // Filter objects for active user
  const parentRequests = enrollments.filter(e => e.parentEmail === user?.email);
  const teacherMatchedRequests = enrollments.filter(e => e.teacherId === user?.id);
  const teacherSessions = sessions.filter(s => s.teacherName === user?.name);

  // Standard static image seed or our beautiful generated asset
  const heroImage = "/src/assets/images/mother_son_studying_1783082899612.jpg";

  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white font-sans antialiased">
      <Header 
        onOpenLogin={() => {
          setLoginEmail('');
          setIsLoginModalOpen(true);
        }} 
        onOpenRegister={() => {
          setRegStep(1);
          setCreatedRequest(null);
          setIsRegisterModalOpen(true);
        }}
        onGoToDashboard={() => setShowDashboard(true)}
      />
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl bg-[#0b1b3d] border border-emerald-500/30 text-white shadow-2xl shadow-emerald-950/20 animate-slide-up">
          <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <Check className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-xs font-semibold">{notification.message}</p>
        </div>
      )}

      {/* --- HOMEPAGE / LANDING --- */}
      {!showDashboard && (
        <div>
          {/* Hero Slider Wrapper */}
          <section className="relative w-full min-h-[95vh] flex flex-col justify-center px-4 md:px-12 py-12 overflow-hidden bg-[#070c1a]">
            {/* Ambient Background Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              
              {/* Left Content Column */}
              <div className="lg:col-span-7 flex flex-col text-left space-y-8 animate-fade-in">
                
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider self-start">
                  <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
                  N°1 du soutien scolaire à domicile au Gabon
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] md:leading-[1.1]">
                  L'Excellence Académique <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">
                    chez vous.
                  </span>
                </h1>

                {/* Subtitle description */}
                <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed font-medium">
                  EDUGABON connecte les parents, les meilleurs enseignants et la direction pour un suivi scolaire simple, efficace et transparent.
                </p>

                {/* Key Certified bullet points */}
                <div className="flex flex-col gap-5 max-w-md pt-2">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-sm font-bold text-white tracking-wide">Professeurs 100% certifiés</h4>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">Sélection rigoureuse et suivie</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-sm font-bold text-white tracking-wide">Siège social à Libreville</h4>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">Service de proximité au Gabon (Face Sénat)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-sm font-bold text-white tracking-wide">Paiement sécurisé</h4>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">via Airtel Money & Moov Money</p>
                    </div>
                  </div>
                </div>

                {/* Action CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    onClick={() => {
                      navigate('/auth/login/inscription', { state: { activeTab: 'register' } });
                    }}
                    className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all cursor-pointer transform hover:-translate-y-0.5 duration-200"
                  >
                    <span>Inscrire mon enfant</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      navigate('/auth/login/inscription', { state: { activeTab: 'login' } });
                    }}
                    className="flex items-center justify-center gap-2 bg-slate-900 border border-white/10 hover:border-indigo-500/30 text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-all cursor-pointer shadow-lg transform hover:-translate-y-0.5 duration-200"
                  >
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Accéder aux espaces privés</span>
                  </button>
                </div>

              </div>

              {/* Right Media Column - Matches the image visual of mother & son */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/5 bg-[#121c35]">
                  <img
                    src={heroImage}
                    alt="Mère et fils étudiant ensemble à domicile au Gabon"
                    className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Small absolute card tag */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#081229]/95 backdrop-blur border border-white/10 flex items-center justify-between z-10">
                    <div>
                      <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Tutorat Actif</span>
                      <h4 className="text-xs font-bold text-white mt-0.5">Suivi en direct par SMS & WhatsApp</h4>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-indigo-400" />
                    </div>
                  </div>
                </div>

                {/* Main Floating Tutor Card from Design */}
                <div className="absolute -left-12 top-10 z-20 w-64 bg-slate-900/95 backdrop-blur-xl border border-white/10 p-5 rounded-3xl shadow-2xl rotate-2 hidden md:block">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500 flex-shrink-0 flex items-center justify-center text-xl font-bold border border-white/20 overflow-hidden">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Tuteur" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-bold text-sm text-white">Dr. Thomas M.</h4>
                      <p className="text-[10px] text-indigo-400 font-medium">Expert Mathématiques</p>
                    </div>
                  </div>
                  <div className="space-y-2.5 text-left text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400 text-[11px]">Note moyenne</span>
                      <span className="text-yellow-400 text-[11px]">★ 4.9/5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 text-[11px]">Expérience</span>
                      <span className="font-medium text-[11px] text-white">12 ans (UOB)</span>
                    </div>
                    <div className="h-[1px] bg-white/10 w-full"></div>
                    <button 
                      onClick={() => {
                        navigate('/auth/login/inscription', { state: { activeTab: 'register' } });
                      }}
                      className="w-full py-2 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 rounded-xl text-[10px] font-bold text-indigo-300 transition-colors cursor-pointer text-center"
                    >
                      Demander ce tuteur
                    </button>
                  </div>
                </div>

                {/* Small Floating Success Bubble */}
                <div className="absolute -right-4 -bottom-4 z-30 bg-indigo-600 p-3.5 rounded-2xl shadow-xl -rotate-6 animate-bounce text-center">
                  <div className="text-lg font-black text-white">98%</div>
                  <div className="text-[8px] uppercase tracking-wider font-bold text-indigo-200">Réussite Bac</div>
                </div>
              </div>

            </div>

            {/* Slider Dots Indicator */}
            <div className="flex items-center justify-center gap-6 mt-16 text-gray-500">
              <button onClick={() => setActiveSlide(prev => (prev - 1 + slidesCount) % slidesCount)} className="hover:text-white transition-colors cursor-pointer">
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>
              <div className="flex items-center gap-2.5">
                {[...Array(slidesCount)].map((_, i) => (
                  <span
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${activeSlide === i ? 'w-5 bg-white' : 'w-2 bg-gray-600'}`}
                  />
                ))}
              </div>
              <button onClick={() => setActiveSlide(prev => (prev + 1) % slidesCount)} className="hover:text-white transition-colors cursor-pointer">
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>

          </section>

          {/* --- SECTION 2: STATS SECTION --- */}
          <section className="bg-slate-950/40 border-t border-b border-white/10 py-20 px-4 md:px-8 relative text-white">
            
            <div className="max-w-5xl mx-auto text-center space-y-12">
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                  Une référence de confiance au Gabon
                </h2>
                <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full" />
                <p className="text-slate-400 text-sm font-medium max-w-xl mx-auto pt-2 leading-relaxed">
                  EDUGABON s’engage chaque jour pour offrir un accompagnement scolaire d’exception, accessible à tous.
                </p>
              </div>

              {/* Bento Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                
                {/* Stat 1 */}
                <div className="p-6 rounded-2xl bg-[#091127]/60 border border-white/10 flex flex-col items-center justify-center text-center space-y-3 shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tight">2 450+</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Élèves suivis</p>
                </div>

                {/* Stat 2 */}
                <div className="p-6 rounded-2xl bg-[#091127]/60 border border-white/10 flex flex-col items-center justify-center text-center space-y-3 shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tight">320+</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Enseignants certifiés</p>
                </div>

                {/* Stat 3 */}
                <div className="p-6 rounded-2xl bg-[#091127]/60 border border-white/10 flex flex-col items-center justify-center text-center space-y-3 shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-400 fill-yellow-400/20" />
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tight">98%</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Taux de réussite</p>
                </div>

                {/* Stat 4 */}
                <div className="p-6 rounded-2xl bg-[#091127]/60 border border-white/10 flex flex-col items-center justify-center text-center space-y-3 shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tight">4.8/5</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Satisfaction des parents</p>
                </div>

              </div>
            </div>
          </section>

          {/* --- SECTION 3: PARTNERS SECTION --- */}
          <section className="bg-[#070c1a] py-20 px-4 md:px-8">
            <div className="max-w-5xl mx-auto text-center space-y-12">
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">Nos partenaires de confiance</h2>
                <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full" />
                <p className="text-slate-400 text-sm font-medium max-w-xl mx-auto pt-2 leading-relaxed">
                  Ils nous font confiance et nous accompagnent dans notre mission éducative au Gabon.
                </p>
              </div>

              {/* Partners Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                
                {/* Partner 1: MINISTÈRE DE L'ÉDUCATION NATIONALE */}
                <div className="bg-[#121c35]/40 border border-white/10 rounded-2xl p-5 flex items-center gap-4 text-left shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-yellow-400/10 flex items-center justify-center border border-yellow-500/20">
                    <span className="text-xl font-bold text-yellow-400">🇬🇦</span>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">MINISTÈRE DE</span>
                    <span className="text-xs font-black text-white mt-0.5">L’ÉDUCATION NATIONALE</span>
                  </div>
                </div>

                {/* Partner 2: Airtel Money */}
                <div className="bg-[#121c35]/40 border border-white/10 rounded-2xl p-5 flex items-center gap-4 text-left shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                    <span className="text-lg font-bold text-red-500">🔴</span>
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="text-[14px] font-black text-red-500 tracking-tight">airtel</span>
                    <span className="text-sm font-black text-white mt-1">Money</span>
                  </div>
                </div>

                {/* Partner 3: Université Omar Bongo */}
                <div className="bg-[#121c35]/40 border border-white/10 rounded-2xl p-5 flex items-center gap-4 text-left shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                    <span className="text-lg font-bold text-indigo-400">🟢</span>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-xs font-black text-white">Université</span>
                    <span className="text-[10px] font-black text-indigo-400 mt-0.5">OMAR BONGO</span>
                  </div>
                </div>

                {/* Partner 4: BANQUE GABONAISE DE DÉVELOPPEMENT */}
                <div className="bg-[#121c35]/40 border border-white/10 rounded-2xl p-5 flex items-center gap-4 text-left shadow-2xl hover:border-indigo-500/30 transition-all duration-300">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                    <span className="text-lg font-bold text-blue-400">🔵</span>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[9px] font-black text-blue-400 tracking-wider">BANQUE GABONAISE</span>
                    <span className="text-[10px] font-black text-white mt-0.5">DE DÉVELOPPEMENT</span>
                  </div>
                </div>

              </div>

              {/* Scroll down button */}
              <div className="flex justify-center pt-8">
                <button 
                  onClick={() => {
                    setLoginRole('parent');
                    setIsLoginModalOpen(true);
                  }}
                  className="w-12 h-12 rounded-full bg-[#121c35] hover:bg-indigo-600 border border-white/10 flex items-center justify-center text-white transition-all duration-300 hover:scale-105 shadow-md cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 rotate-90" />
                </button>
              </div>

            </div>
          </section>
        </div>
      )}

      {/* --- DASHBOARDS PANEL --- */}
      {showDashboard && user && (
        <section className="min-h-[85vh] bg-slate-900 text-slate-100 p-4 md:p-8 animate-fade-in">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Dashboard Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'}
                  alt={user.name}
                  className="w-14 h-14 rounded-full border-2 border-emerald-500 object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl md:text-2xl font-black text-white">{user.name}</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wide">
                      {user.role}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Espace de gestion des cours à domicile — Libreville, Gabon</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowDashboard(false)}
                  className="px-4.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Retour Accueil
                </button>
                <button
                  onClick={() => {
                    logout();
                    setShowDashboard(false);
                  }}
                  className="px-4.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all cursor-pointer shadow-md shadow-red-900/15"
                >
                  Déconnexion
                </button>
              </div>
            </div>

            {/* PARENT SPACE DASHBOARD */}
            {user.role === 'parent' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Side: Summary Cards */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Active Lessons / Matches */}
                  <div className="bg-slate-800/50 border border-white/5 p-6 rounded-2xl space-y-4">
                    <h3 className="text-md font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-emerald-400" />
                      <span>Mes Demandes & Inscriptions</span>
                    </h3>

                    {parentRequests.length === 0 ? (
                      <div className="py-8 text-center text-gray-500 text-sm">
                        Aucune demande en cours. Inscrivez votre enfant dès maintenant !
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {parentRequests.map(req => {
                          const matchedTeacher = teachers.find(t => t.id === req.teacherId);
                          return (
                            <div key={req.id} className="p-4.5 rounded-xl bg-slate-800 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <h4 className="text-sm font-bold text-white">{req.studentName}</h4>
                                  <span className="text-xs text-gray-400">• {req.studentLevel}</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {req.subjects.map(s => (
                                    <span key={s} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                                      {s}
                                    </span>
                                  ))}
                                  <span className="px-2 py-0.5 rounded bg-white/5 text-gray-300 text-[10px] font-bold">
                                    {req.frequency}
                                  </span>
                                </div>
                                <p className="text-[11px] text-gray-500 flex items-center gap-1">
                                  <MapPin className="w-3 h-3 shrink-0" />
                                  <span>Lieu : {req.parentAddress}</span>
                                </p>
                              </div>

                              <div className="flex flex-col sm:items-end justify-between h-full gap-2 text-right">
                                <div className="flex items-center gap-2 justify-end">
                                  <span className="text-[10px] font-bold text-gray-400 uppercase">Statut :</span>
                                  {req.status === 'matched' ? (
                                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase">
                                      Prof Assigné
                                    </span>
                                  ) : (
                                    <span className="px-2.5 py-0.5 rounded-full bg-yellow-500/15 text-yellow-400 border border-yellow-500/20 text-[10px] font-bold uppercase animate-pulse">
                                      Recherche Prof
                                    </span>
                                  )}
                                </div>

                                {req.status === 'matched' && matchedTeacher ? (
                                  <div className="flex items-center gap-2.5 p-2 bg-white/5 rounded-xl border border-white/5 text-left">
                                    <img src={matchedTeacher.avatar} alt={matchedTeacher.name} className="w-8 h-8 rounded-full object-cover" />
                                    <div>
                                      <h5 className="text-[11px] font-bold text-white">{matchedTeacher.name}</h5>
                                      <p className="text-[9px] text-gray-400 mt-0.5">{matchedTeacher.phone}</p>
                                    </div>
                                  </div>
                                ) : (
                                  <span className="text-[11px] text-gray-400">Validation & matching en cours</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Reports & Sessions follow-up */}
                  <div className="bg-slate-800/50 border border-white/5 p-6 rounded-2xl space-y-4">
                    <h3 className="text-md font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Award className="w-5 h-5 text-emerald-400" />
                      <span>Rapports de Séances & Suivi</span>
                    </h3>

                    <div className="space-y-4">
                      {sessions.filter(s => parentRequests.some(pr => pr.id === s.enrollmentId)).length === 0 ? (
                        <div className="py-8 text-center text-gray-500 text-sm">
                          Aucun rapport de cours disponible pour le moment.
                        </div>
                      ) : (
                        sessions
                          .filter(s => parentRequests.some(pr => pr.id === s.enrollmentId))
                          .map(sess => (
                            <div key={sess.id} className="p-4.5 rounded-xl bg-slate-800 border border-white/5 space-y-3">
                              <div className="flex justify-between items-start gap-4">
                                <div className="space-y-1 text-left">
                                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
                                    Séance du {sess.date} ({sess.duration}h)
                                  </h4>
                                  <h3 className="text-sm font-bold text-white">Sujet : {sess.topic}</h3>
                                </div>

                                <div className="flex items-center gap-1 bg-[#121c35] border border-white/15 px-2.5 py-1 rounded-xl">
                                  <span className="text-xs font-bold text-yellow-400">{sess.performanceRating}</span>
                                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                                </div>
                              </div>

                              <p className="text-xs text-gray-300 italic bg-white/5 p-3 rounded-lg border border-white/5 leading-relaxed">
                                &ldquo; {sess.feedback} &rdquo;
                              </p>

                              <div className="flex items-center justify-between text-[11px] text-gray-400">
                                <span>Enseignant : {sess.teacherName}</span>
                                <div className="flex items-center gap-1.5">
                                  {sess.status === 'approved' ? (
                                    <span className="text-emerald-400 font-semibold uppercase">Validé par Direction</span>
                                  ) : (
                                    <span className="text-yellow-400 font-semibold uppercase animate-pulse">En attente validation</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))
                      )}
                    </div>
                  </div>

                </div>

                {/* Right Side: Quick Action & Invoices */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-600/20 to-teal-600/5 border border-emerald-500/10 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Besoin d'un autre cours ?</h4>
                    <p className="text-xs text-gray-300 leading-relaxed font-medium">
                      Inscrivez un autre enfant ou ajoutez une matière à tout moment ! Notre équipe est réactive.
                    </p>
                    <button
                      onClick={() => {
                        setRegStep(1);
                        setCreatedRequest(null);
                        setIsRegisterModalOpen(true);
                      }}
                      className="w-full py-2.5 bg-[#00a852] hover:bg-[#00c853] text-white rounded-xl text-xs font-bold transition-all"
                    >
                      Nouvelle Inscription
                    </button>
                  </div>

                  {/* Pricing / Payment summary info */}
                  <div className="bg-slate-800/50 border border-white/5 p-6 rounded-2xl space-y-4">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Facturation & Paiement</h3>
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white">Forfait Mensuel Standard</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5">2h / séance, 2x par semaine</p>
                      </div>
                      <span className="text-xs font-black text-emerald-400">80 000 FCFA</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-400">
                      <span>Moyen de paiement :</span>
                      <span className="text-emerald-400 font-bold">Airtel Money</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TEACHER SPACE DASHBOARD */}
            {user.role === 'teacher' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Side: Summary & Assigned Students */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Students list */}
                  <div className="bg-slate-800/50 border border-white/5 p-6 rounded-2xl space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-md font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-blue-400" />
                        <span>Mes Élèves Attribués</span>
                      </h3>
                      <button
                        onClick={() => {
                          if (teacherMatchedRequests.length === 0) {
                            alert("Aucun élève ne vous est encore attribué.");
                            return;
                          }
                          setRepEnrollmentId(teacherMatchedRequests[0].id);
                          setIsReportModalOpen(true);
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Déclarer un cours</span>
                      </button>
                    </div>

                    {teacherMatchedRequests.length === 0 ? (
                      <div className="py-8 text-center text-gray-500 text-sm">
                        Aucun élève ne vous est attribué pour le moment. La direction prendra contact avec vous sous peu.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {teacherMatchedRequests.map(req => (
                          <div key={req.id} className="p-4 rounded-xl bg-slate-800 border border-white/5 space-y-3 text-left">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-sm font-bold text-white">{req.studentName}</h4>
                                <span className="text-[10px] text-gray-400 uppercase tracking-wide">{req.studentLevel}</span>
                              </div>
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-bold">
                                Actif
                              </span>
                            </div>

                            <p className="text-xs text-gray-300">
                              <span className="font-semibold text-gray-400">Matières :</span> {req.subjects.join(', ')}
                            </p>
                            <p className="text-xs text-gray-300">
                              <span className="font-semibold text-gray-400">Fréquence :</span> {req.frequency}
                            </p>
                            <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-2">
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span>{req.parentAddress}</span>
                            </p>

                            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-400">
                              <span>Parent : {req.parentName}</span>
                              <span>{req.parentPhone}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* History of sessions logged by this teacher */}
                  <div className="bg-slate-800/50 border border-white/5 p-6 rounded-2xl space-y-4">
                    <h3 className="text-md font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Clock className="w-5 h-5 text-blue-400" />
                      <span>Rapports de cours soumis ({teacherSessions.length})</span>
                    </h3>

                    {teacherSessions.length === 0 ? (
                      <div className="py-8 text-center text-gray-500 text-sm">
                        Aucun cours déclaré à votre actif pour le moment.
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {teacherSessions.map(sess => (
                          <div key={sess.id} className="p-4 rounded-xl bg-slate-800 border border-white/5 space-y-3 text-left">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-xs font-bold text-gray-400">Séance du {sess.date} — {sess.studentName}</h4>
                                <h3 className="text-sm font-bold text-white mt-0.5">Sujet : {sess.topic}</h3>
                              </div>
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${sess.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                                {sess.status === 'approved' ? 'Payé' : 'En Attente'}
                              </span>
                            </div>
                            <p className="text-xs text-gray-300 bg-white/5 p-2.5 rounded italic">
                              &ldquo; {sess.feedback} &rdquo;
                            </p>
                            <div className="flex items-center justify-between text-[11px] text-gray-400">
                              <span>Durée : {sess.duration} heures</span>
                              <span>Gain estimé : <strong className="text-emerald-400">{sess.earnings.toLocaleString()} FCFA</strong></span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>

                {/* Right Side: Stats & Billing */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Earnings dashboard */}
                  <div className="bg-slate-800/50 border border-white/5 p-6 rounded-2xl space-y-4 text-left">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-emerald-400" />
                      <span>Mes Rémunérations</span>
                    </h3>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                      <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Gains Validés (Mois en cours)</span>
                      <h4 className="text-3xl font-black text-emerald-400">
                        {teacherSessions
                          .filter(s => s.status === 'approved')
                          .reduce((sum, s) => sum + s.earnings, 0)
                          .toLocaleString()}{' '}
                        <span className="text-xs font-bold">FCFA</span>
                      </h4>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                      <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">En attente de validation adm.</span>
                      <h4 className="text-2xl font-black text-yellow-400">
                        {teacherSessions
                          .filter(s => s.status === 'pending_admin')
                          .reduce((sum, s) => sum + s.earnings, 0)
                          .toLocaleString()}{' '}
                        <span className="text-xs font-bold">FCFA</span>
                      </h4>
                    </div>

                    <p className="text-[10px] text-gray-400 leading-relaxed font-medium">
                      * Les paiements sont effectués chaque fin de mois par Airtel Money ou virement bancaire après validation administrative de vos fiches de suivi.
                    </p>
                  </div>

                  {/* Teacher Support Box */}
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600/20 to-teal-600/5 border border-blue-500/10 text-left space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">Besoin d'aide pédagogique ?</h4>
                    <p className="text-xs text-gray-300 leading-relaxed font-medium">
                      La direction d'EDUGABON met à votre disposition des manuels scolaires et des fiches d'exercices conformes au programme gabonais.
                    </p>
                    <a href="mailto:support@edugabon.ga" className="inline-block w-full text-center py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all">
                      Contacter l'administration
                    </a>
                  </div>

                </div>

              </div>
            )}

            {/* ADMIN SPACE DASHBOARD */}
            {user.role === 'admin' && (
              <div className="space-y-8 text-left">
                
                {/* Admin Quick stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  <div className="p-5 rounded-2xl bg-slate-800 border border-white/5 space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Total Demandes</span>
                    <h4 className="text-3xl font-black text-white">{enrollments.length}</h4>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-800 border border-white/5 space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Demandes en attente</span>
                    <h4 className="text-3xl font-black text-yellow-400">
                      {enrollments.filter(e => e.status === 'pending').length}
                    </h4>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-800 border border-white/5 space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Rapports de séances</span>
                    <h4 className="text-3xl font-black text-blue-400">{sessions.length}</h4>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-800 border border-white/5 space-y-2">
                    <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-semibold">Paiements validés</span>
                    <h4 className="text-3xl font-black text-emerald-400">
                      {sessions
                        .filter(s => s.status === 'approved')
                        .reduce((sum, s) => sum + s.earnings, 0)
                        .toLocaleString()}{' '}
                      <span className="text-xs font-bold">FCFA</span>
                    </h4>
                  </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left block: Pending Matches */}
                  <div className="lg:col-span-7 bg-slate-800/50 border border-white/5 p-6 rounded-2xl space-y-5">
                    <h3 className="text-md font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Users className="w-5 h-5 text-yellow-400" />
                      <span>Matching Professeurs / Élèves ({enrollments.filter(e => e.status === 'pending').length})</span>
                    </h3>

                    {enrollments.filter(e => e.status === 'pending').length === 0 ? (
                      <div className="py-8 text-center text-gray-500 text-sm">
                        Toutes les demandes ont été associées à un professeur. Félicitations !
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {enrollments.filter(e => e.status === 'pending').map(req => (
                          <div key={req.id} className="p-4 rounded-xl bg-slate-800 border border-white/5 space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-sm font-bold text-white">{req.studentName}</h4>
                                <span className="text-xs text-gray-400">{req.studentLevel}</span>
                              </div>
                              <span className="px-2.5 py-0.5 rounded-full bg-yellow-500/15 border border-yellow-500/20 text-yellow-400 text-[10px] font-bold uppercase">
                                En attente
                              </span>
                            </div>

                            <div className="space-y-1.5 text-xs text-gray-300">
                              <p><span className="font-semibold text-gray-400">Matières :</span> {req.subjects.join(', ')}</p>
                              <p><span className="font-semibold text-gray-400">Lieu de résidence :</span> {req.parentAddress}</p>
                              <p><span className="font-semibold text-gray-400">Parent :</span> {req.parentName} ({req.parentPhone})</p>
                            </div>

                            {/* Select matching teacher drop trigger */}
                            {selectedRequestForMatch?.id === req.id ? (
                              <div className="pt-3 border-t border-white/5 space-y-2.5">
                                <h5 className="text-xs font-bold text-white">Sélectionner un professeur :</h5>
                                <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                                  {teachers
                                    .filter(t => t.subjects.some(sub => req.subjects.includes(sub)))
                                    .map(teach => (
                                      <div key={teach.id} className="p-2 rounded bg-white/5 border border-white/5 hover:border-emerald-500/20 flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-2">
                                          <img src={teach.avatar} alt={teach.name} className="w-6 h-6 rounded-full object-cover" />
                                          <div>
                                            <p className="font-bold text-white">{teach.name}</p>
                                            <p className="text-[9px] text-gray-400">{teach.subjects.join(', ')}</p>
                                          </div>
                                        </div>
                                        <button
                                          onClick={() => handleMatchSubmit(req.id, teach.id)}
                                          className="px-3 py-1 bg-[#00a852] hover:bg-[#00c853] text-white rounded font-bold text-[10px]"
                                        >
                                          Attribuer
                                        </button>
                                      </div>
                                    ))}
                                </div>
                                <button
                                  onClick={() => setSelectedRequestForMatch(null)}
                                  className="text-xs text-red-400 font-bold hover:underline"
                                >
                                  Annuler
                                </button>
                              </div>
                            ) : (
                              <div className="pt-2 border-t border-white/5">
                                <button
                                  onClick={() => setSelectedRequestForMatch(req)}
                                  className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all text-center"
                                >
                                  Trouver un professeur compatible
                                </button>
                              </div>
                            )}

                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right block: Verify Session Reports */}
                  <div className="lg:col-span-5 bg-slate-800/50 border border-white/5 p-6 rounded-2xl space-y-5">
                    <h3 className="text-md font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                      <span>Approbations Fiches de Cours ({sessions.filter(s => s.status === 'pending_admin').length})</span>
                    </h3>

                    {sessions.filter(s => s.status === 'pending_admin').length === 0 ? (
                      <div className="py-8 text-center text-gray-500 text-sm">
                        Aucun rapport de cours en attente de validation administrative.
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {sessions.filter(s => s.status === 'pending_admin').map(sess => (
                          <div key={sess.id} className="p-4 rounded-xl bg-slate-800 border border-white/5 space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-xs font-bold text-gray-400">Élève : {sess.studentName}</h4>
                                <h3 className="text-xs text-white font-bold mt-1">Sujet : {sess.topic}</h3>
                              </div>
                              <span className="text-xs font-black text-emerald-400">{sess.earnings.toLocaleString()} FCFA</span>
                            </div>

                            <p className="text-xs text-gray-300 italic bg-white/5 p-2 rounded">
                              &ldquo; {sess.feedback} &rdquo;
                            </p>

                            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-400">
                              <span>Par : {sess.teacherName}</span>
                              <button
                                onClick={() => {
                                  approveSession(sess.id);
                                  triggerNotification(`Fiche de cours approuvée et validée pour paiement.`, 'success');
                                }}
                                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-all"
                              >
                                Valider & Payer
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

          </div>
        </section>
      )}

      {/* --- LOGIN MODAL --- */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-white/10 w-full max-w-md rounded-2xl overflow-hidden p-6 space-y-6 text-left relative shadow-2xl">
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/5"
            >
              <ChevronLeft className="w-5 h-5 rotate-18" />
            </button>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-white">Connexion aux Espaces</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">
                Accédez à votre espace sécurisé pour suivre l'évolution scolaire ou renseigner vos séances de cours.
              </p>
            </div>

            {/* Quick pre-filled account selectors */}
            <div className="space-y-2.5">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Sélection rapide du profil démo</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => {
                    setLoginRole('parent');
                    setLoginEmail('ondo.mc@gmail.com');
                  }}
                  className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${loginRole === 'parent' ? 'bg-blue-600/10 border-blue-500 text-blue-400' : 'bg-white/5 border-white/5 text-gray-400'}`}
                >
                  Parent
                </button>
                <button
                  onClick={() => {
                    setLoginRole('teacher');
                    setLoginEmail('mba.prof@edugabon.ga');
                  }}
                  className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${loginRole === 'teacher' ? 'bg-blue-600/10 border-blue-500 text-blue-400' : 'bg-white/5 border-white/5 text-gray-400'}`}
                >
                  Enseignant
                </button>
                <button
                  onClick={() => {
                    setLoginRole('admin');
                    setLoginEmail('admin@edugabon.ga');
                  }}
                  className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${loginRole === 'admin' ? 'bg-blue-600/10 border-blue-500 text-blue-400' : 'bg-white/5 border-white/5 text-gray-400'}`}
                >
                  Direction
                </button>
              </div>
            </div>

            {/* Login form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-gray-300">Identifiant / Adresse Email</label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="nom@exemple.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-gray-300">Mot de passe</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  defaultValue="demo123"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3 bg-[#0a52be] hover:bg-blue-600 disabled:bg-blue-800 text-white rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {loginLoading ? (
                  <div className="w-4 h-4 border-2 border-white/25 border-top-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Se connecter</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- ENROLLMENT REGISTRATION WIZARD --- */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-2xl overflow-hidden p-6 space-y-6 text-left relative shadow-2xl">
            
            <button
              onClick={() => setIsRegisterModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header / Step Tracker */}
            <div className="space-y-2">
              <h3 className="text-xl font-black text-white">Demande de soutien scolaire</h3>
              {regStep < 4 && (
                <div className="flex gap-2.5 pt-1">
                  {[1, 2, 3].map(s => (
                    <div
                      key={s}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${regStep >= s ? 'bg-[#00a852]' : 'bg-white/10'}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* STEP 1: PARENT CONTACT */}
            {regStep === 1 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-[#00c853]">Étape 1 sur 3 : Informations Parent</h4>
                
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Nom du parent *</label>
                      <input
                        type="text"
                        required
                        value={regParentName}
                        onChange={(e) => setRegParentName(e.target.value)}
                        placeholder="Mme. / M. Ondo"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Téléphone Airtel Money *</label>
                      <input
                        type="tel"
                        required
                        value={regParentPhone}
                        onChange={(e) => setRegParentPhone(e.target.value)}
                        placeholder="+241 077 XX XX XX"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Email</label>
                      <input
                        type="email"
                        value={regParentEmail}
                        onChange={(e) => setRegParentEmail(e.target.value)}
                        placeholder="parent@exemple.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Quartier à Libreville *</label>
                      <select
                        value={regParentAddress}
                        onChange={(e) => setRegParentAddress(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Angondjé">Angondjé</option>
                        <option value="Akanda">Akanda</option>
                        <option value="Alibandeng">Alibandeng</option>
                        <option value="Nzeng-Ayong">Nzeng-Ayong</option>
                        <option value="Sablière">La Sablière</option>
                        <option value="Lalala">Lalala</option>
                        <option value="Louis">Louis</option>
                        <option value="Owendo">Owendo</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!regParentName || !regParentPhone) {
                      alert('Veuillez renseigner votre nom et numéro de téléphone.');
                      return;
                    }
                    setRegStep(2);
                  }}
                  className="w-full py-3 bg-[#00a852] hover:bg-[#00c853] text-white rounded-xl text-sm font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Continuer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* STEP 2: CHILD & ACADEMIC NEEDS */}
            {regStep === 2 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-[#00c853]">Étape 2 sur 3 : Besoins de l'élève</h4>
                
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Nom complet de l'enfant *</label>
                      <input
                        type="text"
                        required
                        value={regStudentName}
                        onChange={(e) => setRegStudentName(e.target.value)}
                        placeholder="Yannick"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300">Classe *</label>
                      <select
                        value={regStudentLevel}
                        onChange={(e) => setRegStudentLevel(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Primaire (CP-CM2)">Primaire (CP - CM2)</option>
                        <option value="6ème (Collège)">6ème (Collège)</option>
                        <option value="5ème (Collège)">5ème (Collège)</option>
                        <option value="4ème (Collège)">4ème (Collège)</option>
                        <option value="3ème (Collège)">3ème (Collège)</option>
                        <option value="Seconde (Lycée)">Seconde (Lycée)</option>
                        <option value="Première (Lycée)">Première (Lycée)</option>
                        <option value="Terminale (Lycée)">Terminale (Lycée)</option>
                      </select>
                    </div>
                  </div>

                  {/* Subjects checkboxes */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-300 block">Matières souhaitées *</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Mathématiques', 'Physique-Chimie', 'Français', 'Anglais', 'SVT', 'Aide aux devoirs'].map(sub => (
                        <button
                          key={sub}
                          onClick={() => toggleSubject(sub)}
                          className={`p-2 rounded-xl border text-left text-xs font-semibold transition-all ${regSubjects.includes(sub) ? 'bg-emerald-500/15 border-emerald-500 text-emerald-400' : 'bg-white/5 border-white/10 text-gray-300'}`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-300">Fréquence des cours *</label>
                    <select
                      value={regFrequency}
                      onChange={(e) => setRegFrequency(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="1 fois par semaine">1 fois par semaine (Préparation / Soutien léger)</option>
                      <option value="2 fois par semaine">2 fois par semaine (Idéal standard)</option>
                      <option value="3 fois par semaine">3 fois par semaine (Intensif)</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setRegStep(1)}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-bold transition-all text-center cursor-pointer"
                  >
                    Retour
                  </button>
                  <button
                    onClick={() => {
                      if (!regStudentName) {
                        alert('Veuillez spécifier le nom de votre enfant.');
                        return;
                      }
                      if (regSubjects.length === 0) {
                        alert('Veuillez sélectionner au moins une matière.');
                        return;
                      }
                      setRegStep(3);
                    }}
                    className="flex-1 py-3 bg-[#00a852] hover:bg-[#00c853] text-white rounded-xl text-sm font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Continuer</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: PAYMENT METHOD (SIMULATION) */}
            {regStep === 3 && (
              <form onSubmit={handleEnrollmentSubmit} className="space-y-4">
                <h4 className="text-sm font-bold text-[#00c853]">Étape 3 sur 3 : Réservation & Validation</h4>
                
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                  <h5 className="text-xs font-bold text-white uppercase">Résumé de votre forfait</h5>
                  <div className="flex justify-between text-xs text-gray-300">
                    <span>Matières choisies :</span>
                    <span className="font-bold text-white">{regSubjects.join(', ')}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-300">
                    <span>Élève :</span>
                    <span className="font-bold text-white">{regStudentName} ({regStudentLevel})</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-300 border-t border-white/5 pt-2">
                    <span>Fréquence :</span>
                    <span className="font-bold text-white">{regFrequency}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-emerald-400 border-t border-white/5 pt-2">
                    <span>Prix d'accompagnement / mois :</span>
                    <span>80 000 FCFA</span>
                  </div>
                </div>

                <div className="space-y-2 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] text-red-500 bg-red-500/10 px-2 py-0.5 rounded font-black uppercase">Partenaire Officiel</span>
                    <span className="text-xs font-bold text-white">Paiement via Airtel Money</span>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-normal mb-2 font-medium">
                    Pour valider l’inscription et lancer la mise en relation, un premier acompte de frais de dossier (10 000 FCFA) sera débité de votre compte Airtel Money après confirmation de la notification push sur votre téléphone.
                  </p>
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-300">Numéro de téléphone Airtel Money *</label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        value={regPaymentPhone}
                        onChange={(e) => setRegPaymentPhone(e.target.value)}
                        placeholder="077 XX XX XX"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      />
                      <div className="absolute left-3.5 top-3 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[8px] font-black">
                        AM
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setRegStep(2)}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-bold transition-all text-center cursor-pointer"
                  >
                    Retour
                  </button>
                  <button
                    type="submit"
                    disabled={regSubmitting}
                    className="flex-1 py-3 bg-[#00a852] hover:bg-[#00c853] disabled:bg-emerald-800 text-white rounded-xl text-sm font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {regSubmitting ? (
                      <div className="w-4 h-4 border-2 border-white/25 border-top-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Confirmer & Payer</span>
                        <Check className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 4: REGISTRATION SUCCESS */}
            {regStep === 4 && createdRequest && (
              <div className="text-center space-y-5 py-4 animate-scale-up">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-emerald-400" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white">Demande Enregistrée !</h3>
                  <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
                    Votre paiement a été validé. La direction d'EDUGABON recherche actuellement le meilleur professeur certifié disponible à <strong>{createdRequest.parentAddress}</strong>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 max-w-sm mx-auto space-y-2">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold block">Numéro de suivi</span>
                  <span className="text-xl font-black text-emerald-400 block tracking-wider">
                    {createdRequest.trackingNumber}
                  </span>
                  <p className="text-[10px] text-gray-500 pt-1 leading-normal font-medium">
                    Un conseiller pédagogique va vous appeler sous 24h au <strong>{createdRequest.parentPhone}</strong> pour finaliser l’attribution et définir le planning du premier cours.
                  </p>
                </div>

                <div className="pt-4 flex gap-3 max-w-sm mx-auto">
                  <button
                    onClick={async () => {
                      setIsRegisterModalOpen(false);
                      // Auto login to space parent to view booking
                      await login(createdRequest.parentEmail, 'parent');
                      setShowDashboard(true);
                    }}
                    className="flex-1 py-3 bg-[#0a52be] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    Suivre sur mon espace Parent
                  </button>
                  <button
                    onClick={() => setIsRegisterModalOpen(false)}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* --- TEACHER REPORT SUBMISSION MODAL --- */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-white/10 w-full max-w-md rounded-2xl overflow-hidden p-6 space-y-6 text-left relative shadow-2xl">
            
            <button
              onClick={() => setIsReportModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-white">Nouveau Rapport de Séance</h3>
              <p className="text-xs text-gray-400">Renseignez les détails du cours effectué à domicile.</p>
            </div>

            <form onSubmit={handleReportSubmit} className="space-y-4">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300">Sélectionner l'élève *</label>
                <select
                  value={repEnrollmentId}
                  onChange={(e) => setRepEnrollmentId(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                >
                  <option value="">-- Choisir un élève --</option>
                  {teacherMatchedRequests.map(req => (
                    <option key={req.id} value={req.id}>
                      {req.studentName} ({req.studentLevel})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-300">Date du cours *</label>
                  <input
                    type="date"
                    required
                    value={repDate}
                    onChange={(e) => setRepDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-300">Durée (heures) *</label>
                  <select
                    value={repDuration}
                    onChange={(e) => setRepDuration(Number(e.target.value))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                  >
                    <option value={1.5}>1h 30m</option>
                    <option value={2}>2h 00m</option>
                    <option value={2.5}>2h 30m</option>
                    <option value={3}>3h 00m</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300">Notion ou Chapitre enseigné *</label>
                <input
                  type="text"
                  required
                  value={repTopic}
                  onChange={(e) => setRepTopic(e.target.value)}
                  placeholder="ex: Calcul de dérivées ou Lecture suivie"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300 block">Compréhension & Participation de l'élève *</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(stars => (
                    <button
                      key={stars}
                      type="button"
                      onClick={() => setRepRating(stars)}
                      className={`p-2 rounded-lg border flex-1 text-center font-bold text-sm ${repRating >= stars ? 'bg-yellow-500/10 border-yellow-500 text-yellow-400' : 'bg-white/5 border-white/10 text-gray-400'}`}
                    >
                      {stars} ★
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300">Commentaire & Conseils pédagogiques *</label>
                <textarea
                  required
                  rows={3}
                  value={repFeedback}
                  onChange={(e) => setRepFeedback(e.target.value)}
                  placeholder="Écrivez un avis constructif visible par le parent et la direction d'EDUGABON."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 text-left leading-normal"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition-all text-center cursor-pointer"
              >
                Soumettre la fiche de cours
              </button>

            </form>

          </div>
        </div>
      )}

      <GlobalFooter />
    </div>
  );
}
