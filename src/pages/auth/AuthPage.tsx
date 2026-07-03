import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logoEdugabon from '@/assets/logo-edugabon.jpg';
import { 
  Lock, 
  Mail, 
  Phone, 
  User as UserIcon, 
  CheckCircle, 
  Check, 
  Eye, 
  EyeOff, 
  LogIn, 
  ArrowLeft, 
  ChevronDown, 
  Upload, 
  Info, 
  ShieldCheck, 
  AlertTriangle,
  FileText
} from 'lucide-react';
import { useAuth } from '../../components/providers/AuthProvider';

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, addEnrollment } = useAuth();

  // Navigation tab state
  const stateActiveTab = location.state?.activeTab === 'register' ? 'register' : 'login';
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(stateActiveTab);

  // --- LOGIN STATES ---
  const [loginRole, setLoginRole] = useState<'parent' | 'teacher' | 'admin'>('parent');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // --- REGISTER STATES ---
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentIdentity, setParentIdentity] = useState('CNI');
  const [parentIdentityNum, setParentIdentityNum] = useState('');

  const [studentName, setStudentName] = useState('');
  const [studentBirthdate, setStudentBirthdate] = useState('');
  const [studentLevel, setStudentLevel] = useState('Troisième (Collège)');
  const [schoolName, setSchoolName] = useState('');

  // Mock upload files
  const [parentFile, setParentFile] = useState<string | null>(null);
  const [studentFile, setStudentFile] = useState<string | null>(null);
  const [relationFile, setRelationFile] = useState<string | null>(null);

  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const [registerLoading, setRegisterLoading] = useState(false);

  // --- HANDLERS ---
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);

    try {
      // Small artificial delay for premium look and feel
      await new Promise(resolve => setTimeout(resolve, 800));
      const success = await login(loginEmail, loginRole);
      if (success) {
        if (loginRole === 'parent') {
          navigate('/espace-parent');
        } else {
          navigate('/');
        }
      } else {
        setLoginError('Identifiants invalides ou rôle incorrect.');
      }
    } catch (err) {
      setLoginError('Une erreur est survenue lors de la connexion.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1200));

      // Construct request
      const req = addEnrollment({
        parentName,
        parentEmail,
        parentPhone,
        parentAddress: 'Libreville, Gabon',
        studentName,
        studentLevel,
        subjects: ['Mathématiques', 'Physique-Chimie'],
        frequency: '2 fois par semaine',
        paymentNumber: parentPhone || '077458912',
      });

      setTrackingCode(req.trackingNumber);
      setRegisterSuccess(true);
    } catch (err) {
      alert("Une erreur s'est produite lors de la soumission de votre demande.");
    } finally {
      setRegisterLoading(false);
    }
  };

  const triggerMockUpload = (field: 'parent' | 'student' | 'relation') => {
    // Simulating a native file picker or prompt to type/choose a mock document
    const names = {
      parent: 'Piece_Identite_Parent_EDUGABON.pdf',
      student: 'Acte_Naissance_Eleve.jpg',
      relation: 'Livret_Famille_Page3.png'
    };
    
    if (field === 'parent') setParentFile(names.parent);
    if (field === 'student') setStudentFile(names.student);
    if (field === 'relation') setRelationFile(names.relation);
  };

  return (
    <div className="w-full min-h-screen bg-[#070c1a] text-white font-sans antialiased flex flex-col justify-between p-4 md:p-8 relative overflow-hidden">
      {/* Absolute Ambient Background Lights matching the template screenshot */}
      <div className="absolute top-[-20%] left-[-15%] w-[60%] h-[60%] bg-[#10b981]/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-15%] w-[60%] h-[60%] bg-[#6366f1]/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Top Bar with Home Navigation button */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between mb-6 z-10 relative">
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-gray-300 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-indigo-400" />
          <span>Retour à l'accueil</span>
        </button>
      </div>

      {/* Main Grid Content Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1 z-10 relative mb-8">
        
        {/* LEFT COLUMN: Visual and brand presentation */}
        <div className="lg:col-span-5 flex flex-col text-left space-y-8 pr-0 lg:pr-6 animate-fade-in self-center">
          
          {/* Header Brand */}
          <div className="flex items-center gap-3">
            <img
              src={logoEdugabon}
              alt="Logo EDUGABON"
              className="w-10 h-10 rounded-2xl object-cover border border-white/10 shadow-sm"
            />
            <div>
              <div className="flex items-baseline leading-none">
                <span className="text-2xl font-black tracking-tight text-white">EDU</span>
                <span className="text-2xl font-black tracking-tight text-indigo-400 ml-0.5">GABON</span>
              </div>
              <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mt-1">
                Cours à Domicile
              </p>
            </div>

            {/* Live Badge status */}
            <div className="ml-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10b981]/10 border border-[#10b981]/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]"></span>
              </span>
              <span className="text-[10px] text-[#10b981] font-bold uppercase tracking-wider">Live</span>
            </div>
          </div>

          {activeTab === 'login' ? (
            /* --- CONNEXION LEFT SIDE --- */
            <div className="space-y-6">
              <div className="space-y-3">
                <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                  Bienvenue sur <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                    EDUGABON
                  </span>
                </h1>
                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-sm">
                  La plateforme n°1 de gestion des cours à domicile en République Gabonaise.
                </p>
              </div>

              {/* Bullet Features (exact content of screenshot) */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-white tracking-wide">Professeurs 100% certifiés</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed font-medium">
                      Des enseignants qualifiés et expérimentés pour la réussite de vos enfants.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-green-600/15 border border-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-white tracking-wide">Siège social à Libreville</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed font-medium">
                      Une entreprise 100% gabonaise, proche de vous et à votre écoute.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-yellow-500/15 border border-yellow-500/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-sm font-bold text-white tracking-wide">Paiement sécurisé</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed font-medium">
                      Réglez facilement via Airtel Money en toute sécurité.
                    </p>
                  </div>
                </div>
              </div>

              {/* Real Testimonial container as requested */}
              <div className="bg-[#0c1328]/60 border border-white/5 p-5 rounded-2xl space-y-3 pt-4">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=80&h=80&q=80" 
                    alt="Mme Obiang" 
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-white">Mme Obiang, Parent</h5>
                    <div className="flex items-center gap-0.5 text-yellow-400 mt-0.5">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-400 italic leading-relaxed">
                  "Grâce à EDUGABON, mon fils a progressé de manière spectaculaire. Une équipe au top !"
                </p>
              </div>
            </div>
          ) : (
            /* --- INSCRIPTION LEFT SIDE --- */
            <div className="space-y-6">
              <div className="space-y-3">
                <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                  Inscription Parent <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                    EDUGABON
                  </span>
                </h1>
                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-sm">
                  Remplissez ce formulaire pour créer votre compte. Un compte parent vous sera envoyé par mail après validation de votre dossier.
                </p>
              </div>

              {/* Visual numbered bullet steps of screenshot */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 shrink-0 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] text-xs font-bold">
                    1
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Remplissez le formulaire</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Informations parent et élève</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 shrink-0 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] text-xs font-bold">
                    2
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Joignez les pièces justificatives</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Documents requis (parenté, identité...)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 shrink-0 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] text-xs font-bold">
                    3
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Analyse et validation</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Notre équipe vérifie votre dossier</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 shrink-0 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] text-xs font-bold">
                    4
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Réception des identifiants</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Vos accès vous seront envoyés par email</p>
                  </div>
                </div>
              </div>

              {/* Info Alert Banner */}
              <div className="bg-[#1e3a8a]/20 border border-blue-500/20 p-4 rounded-xl flex gap-3 text-left">
                <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h5 className="text-xs font-bold text-blue-300">Traitement sous 24 à 48h ouvrées</h5>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    Vous serez notifié par email de l'avancement de votre dossier d'inscription.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: The Magnificent Card containing both Login & Register */}
        <div className="lg:col-span-7 w-full animate-scale-up">
          <div className="bg-white rounded-[32px] text-slate-900 shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
            
            {/* Elegant Header with tabs switcher exactly as depicted */}
            <div className="flex border-b border-gray-100 bg-gray-50/50">
              <button 
                onClick={() => {
                  setActiveTab('login');
                  setRegisterSuccess(false);
                }}
                className={`flex-1 py-4.5 text-center font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-b-2 ${
                  activeTab === 'login' 
                    ? 'border-[#0a52be] text-[#0a52be] bg-white' 
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Connexion</span>
              </button>
              <button 
                onClick={() => {
                  setActiveTab('register');
                }}
                className={`flex-1 py-4.5 text-center font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-b-2 ${
                  activeTab === 'register' 
                    ? 'border-[#0a52be] text-[#0a52be] bg-white' 
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                <UserIcon className="w-4 h-4" />
                <span>Inscription</span>
              </button>
            </div>

            {/* CARD FORM WRAPPER */}
            <div className="p-8 md:p-10 text-left">
              
              {activeTab === 'login' ? (
                /* --- FORM: CONNEXION --- */
                <form onSubmit={handleLoginSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                      Connectez-vous à votre <span className="text-[#00a852]">espace</span>
                    </h2>
                    <p className="text-xs text-gray-500 font-medium">
                      Accédez à votre tableau de bord en toute sécurité
                    </p>
                  </div>

                  {loginError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-bold">
                      {loginError}
                    </div>
                  )}

                  {/* Spaces Dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Choisissez votre espace</label>
                    <div className="relative">
                      <select 
                        value={loginRole}
                        onChange={(e) => setLoginRole(e.target.value as any)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-800 appearance-none focus:outline-none focus:border-indigo-500 transition-colors"
                      >
                        <option value="parent">Parent d'élève (Suivi & Factures)</option>
                        <option value="teacher">Professeur certifié (Rapports & Planning)</option>
                        <option value="admin">Administration / Direction Générale</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Email ou identifiant</label>
                    <div className="relative">
                      <Mail className="w-4.5 h-4.5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input 
                        type="email" 
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="Entrez votre email" 
                        className="w-full bg-white border border-gray-200 rounded-xl pl-11 pr-11 py-3.5 text-sm text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-colors"
                      />
                      {loginEmail.includes('@') && (
                        <CheckCircle className="w-4.5 h-4.5 text-[#00a852] absolute right-4 top-1/2 -translate-y-1/2" />
                      )}
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Mot de passe</label>
                    <div className="relative">
                      <Lock className="w-4.5 h-4.5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input 
                        type={showPassword ? 'text' : 'password'} 
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Entrez votre mot de passe" 
                        className="w-full bg-white border border-gray-200 rounded-xl pl-11 pr-11 py-3.5 text-sm text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-colors"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                      >
                        {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Checkbox and Forgot Password link */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-600">
                      <input 
                        type="checkbox" 
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" 
                      />
                      <span>Se souvenir de moi</span>
                    </label>
                    <a 
                      href="#forgot" 
                      onClick={(e) => { e.preventDefault(); alert("Un email de récupération sera envoyé si l'adresse est valide."); }}
                      className="text-[#0a52be] hover:underline font-bold"
                    >
                      Mot de passe oublié ?
                    </a>
                  </div>

                  {/* Splendid Custom Connection Button with Lock Icon Section */}
                  <button
                    type="submit"
                    disabled={loginLoading}
                    className="w-full relative flex items-center bg-[#00a852] hover:bg-[#00c853] text-white font-bold rounded-xl overflow-hidden transition-all duration-300 shadow-lg shadow-emerald-500/10 cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed"
                  >
                    {/* Blue inner block on the left with Lock Icon */}
                    <div className="bg-[#0a52be] px-4.5 py-4 flex items-center justify-center shrink-0">
                      <Lock className="w-4.5 h-4.5 text-white animate-pulse" />
                    </div>
                    {/* Green connection text */}
                    <div className="flex-1 text-center pr-10 text-sm">
                      {loginLoading ? 'Connexion en cours...' : 'Se connecter'}
                    </div>
                  </button>

                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-gray-100"></div>
                    <span className="flex-shrink mx-4 text-xs font-bold text-gray-400 uppercase tracking-widest">ou</span>
                    <div className="flex-grow border-t border-gray-100"></div>
                  </div>

                  {/* Google Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setLoginLoading(true);
                      setTimeout(() => {
                        login('parent@edugabon.ga', 'parent');
                        navigate('/');
                      }, 1000);
                    }}
                    className="w-full py-3.5 px-4 bg-white border border-gray-200 hover:bg-gray-50 text-slate-700 font-bold rounded-xl text-xs flex items-center justify-center gap-3.5 transition-all shadow-sm cursor-pointer"
                  >
                    <svg className="w-4.5 h-4.5" viewBox="0 0 24 24">
                      <path fill="#ea4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.258-3.133C18.29 1.145 15.538 0 12.24 0 5.58 0 0 5.37 0 12s5.58 12 12.24 12c6.96 0 11.57-4.814 11.57-11.79 0-.79-.085-1.39-.188-1.925H12.24z"/>
                    </svg>
                    <span>Continuer avec Google</span>
                  </button>

                  {/* Account suggestion toggle */}
                  <div className="text-center text-xs font-semibold text-gray-500 pt-2">
                    Pas encore de compte ?{' '}
                    <button 
                      type="button" 
                      onClick={() => setActiveTab('register')}
                      className="text-[#0a52be] hover:underline font-bold cursor-pointer ml-1"
                    >
                      Créer un compte
                    </button>
                  </div>
                </form>
              ) : (
                /* --- FORM: INSCRIPTION --- */
                <div className="space-y-6">
                  {!registerSuccess ? (
                    <form onSubmit={handleRegisterSubmit} className="space-y-6">
                      <div className="space-y-1.5">
                        <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                          Créer un compte parent
                        </h2>
                        <p className="text-xs text-gray-500 font-semibold">
                          Toutes les informations sont obligatoires
                        </p>
                      </div>

                      {/* Alert banner information */}
                      <div className="bg-[#1e3a8a]/5 border border-[#1e3a8a]/10 p-3.5 rounded-xl flex gap-3 text-left">
                        <Info className="w-4 h-4 text-[#1e3a8a] shrink-0 mt-0.5" />
                        <p className="text-[11px] text-slate-700 leading-normal font-medium">
                          Après soumission, votre dossier sera analysé par notre équipe. Vous recevrez vos identifiants de connexion par email une fois validé.
                        </p>
                      </div>

                      {/* Parent Section */}
                      <div className="space-y-3.5">
                        <h3 className="text-xs font-extrabold text-indigo-900 uppercase tracking-wider pb-1 border-b border-gray-100">
                          Informations du Parent / Tuteur
                        </h3>
                        
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Nom complet</label>
                          <div className="relative">
                            <UserIcon className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input 
                              type="text" 
                              required
                              value={parentName}
                              onChange={(e) => setParentName(e.target.value)}
                              placeholder="Entrez votre nom complet" 
                              className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700">Email</label>
                            <div className="relative">
                              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                              <input 
                                type="email" 
                                required
                                value={parentEmail}
                                onChange={(e) => setParentEmail(e.target.value)}
                                placeholder="exemple@email.com" 
                                className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors"
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700">Téléphone</label>
                            <div className="relative">
                              <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                              <input 
                                type="tel" 
                                required
                                value={parentPhone}
                                onChange={(e) => setParentPhone(e.target.value)}
                                placeholder="07 12 34 56" 
                                className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700">Pièce d'identité</label>
                            <div className="relative">
                              <select 
                                value={parentIdentity}
                                onChange={(e) => setParentIdentity(e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-indigo-500 transition-colors"
                              >
                                <option value="CNI">CNI Gabonaise</option>
                                <option value="Passeport">Passeport</option>
                                <option value="Permis">Permis de Conduire</option>
                                <option value="Autre">Autre titre de séjour</option>
                              </select>
                              <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700">Numéro de pièce</label>
                            <input 
                              type="text" 
                              required
                              value={parentIdentityNum}
                              onChange={(e) => setParentIdentityNum(e.target.value)}
                              placeholder="Entrez le numéro" 
                              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Student Section */}
                      <div className="space-y-3.5 pt-1">
                        <h3 className="text-xs font-extrabold text-indigo-900 uppercase tracking-wider pb-1 border-b border-gray-100">
                          Informations de l'Élève / Enfant
                        </h3>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Nom complet de l'élève</label>
                          <div className="relative">
                            <UserIcon className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input 
                              type="text" 
                              required
                              value={studentName}
                              onChange={(e) => setStudentName(e.target.value)}
                              placeholder="Entrez le nom de l'élève" 
                              className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700">Date de naissance</label>
                            <input 
                              type="text" 
                              required
                              value={studentBirthdate}
                              onChange={(e) => setStudentBirthdate(e.target.value)}
                              placeholder="JJ / MM / AAAA" 
                              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700">Classe / Niveau</label>
                            <div className="relative">
                              <select 
                                value={studentLevel}
                                onChange={(e) => setStudentLevel(e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-indigo-500 transition-colors"
                              >
                                <option value="CP">CP (Primaire)</option>
                                <option value="CE1/CE2">CE1/CE2 (Primaire)</option>
                                <option value="CM1/CM2">CM1/CM2 (Primaire)</option>
                                <option value="Sixième/Cinquième">6ème / 5ème (Collège)</option>
                                <option value="Quatrième/Troisième">4ème / 3ème (Collège)</option>
                                <option value="Seconde">Seconde (Lycée)</option>
                                <option value="Première">Première (Lycée)</option>
                                <option value="Terminale">Terminale (Lycée)</option>
                              </select>
                              <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">Établissement scolaire</label>
                          <input 
                            type="text" 
                            required
                            value={schoolName}
                            onChange={(e) => setSchoolName(e.target.value)}
                            placeholder="Nom de l'école ou établissement" 
                            className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors"
                          />
                        </div>
                      </div>

                      {/* File uploads section of screenshot */}
                      <div className="space-y-3.5 pt-1">
                        <h3 className="text-xs font-extrabold text-indigo-900 uppercase tracking-wider pb-1 border-b border-gray-100">
                          Pièces justificatives <span className="text-[10px] text-gray-400 lowercase font-medium">(Formats acceptés : PDF, JPG, PNG - Max 5 Mo)</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          
                          {/* File 1 */}
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-center space-y-2 flex flex-col justify-between">
                            <span className="text-[10px] font-bold text-slate-700 block">Pièce d'identité du parent</span>
                            <button 
                              type="button" 
                              onClick={() => triggerMockUpload('parent')}
                              className="w-full py-1.5 bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Upload className="w-3 h-3" />
                              <span>Choisir un fichier</span>
                            </button>
                            <span className="text-[9px] text-gray-500 block truncate">
                              {parentFile || 'Aucun fichier choisi'}
                            </span>
                          </div>

                          {/* File 2 */}
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-center space-y-2 flex flex-col justify-between">
                            <span className="text-[10px] font-bold text-slate-700 block">Pièce d'identité de l'élève</span>
                            <button 
                              type="button" 
                              onClick={() => triggerMockUpload('student')}
                              className="w-full py-1.5 bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Upload className="w-3 h-3" />
                              <span>Choisir un fichier</span>
                            </button>
                            <span className="text-[9px] text-gray-500 block truncate">
                              {studentFile || 'Aucun fichier choisi'}
                            </span>
                          </div>

                          {/* File 3 */}
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-center space-y-2 flex flex-col justify-between">
                            <span className="text-[10px] font-bold text-slate-700 block">Justificatif de parenté</span>
                            <button 
                              type="button" 
                              onClick={() => triggerMockUpload('relation')}
                              className="w-full py-1.5 bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Upload className="w-3 h-3" />
                              <span>Choisir un fichier</span>
                            </button>
                            <span className="text-[9px] text-gray-500 block truncate">
                              {relationFile || 'Aucun fichier choisi'}
                            </span>
                          </div>

                        </div>
                      </div>

                      {/* Important Warning Banner of screenshot */}
                      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3 text-left">
                        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h5 className="text-xs font-bold text-amber-800">Important à savoir</h5>
                          <p className="text-[10px] text-amber-700 leading-normal font-medium">
                            Vos identifiants de connexion vous seront envoyés par email après validation de votre dossier. Vous pourrez les modifier dès votre première connexion.
                          </p>
                        </div>
                      </div>

                      {/* Submit button */}
                      <button
                        type="submit"
                        disabled={registerLoading}
                        className="w-full py-3.5 bg-[#00a852] hover:bg-[#00c853] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/10 cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed"
                      >
                        <FileText className="w-4 h-4" />
                        <span>{registerLoading ? 'Soumission de la demande...' : "Soumettre ma demande d'inscription"}</span>
                      </button>

                      {/* Footer toggle */}
                      <div className="text-center text-xs font-semibold text-gray-500 pt-1">
                        Déjà un compte ?{' '}
                        <button 
                          type="button" 
                          onClick={() => setActiveTab('login')}
                          className="text-[#0a52be] hover:underline font-bold cursor-pointer"
                        >
                          Se connecter
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* --- INSCRIPTION SUCCESS DISPLAY --- */
                    <div className="py-8 text-center space-y-6">
                      <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-[#00a852]">
                        <Check className="w-10 h-10 stroke-[3]" />
                      </div>
                      
                      <div className="space-y-2">
                        <h2 className="text-xl font-black text-slate-900">Demande Enregistrée !</h2>
                        <p className="text-xs text-gray-500 font-medium max-w-sm mx-auto leading-relaxed">
                          Félicitations, votre dossier d'inscription a été soumis à la direction générale d'EDUGABON pour analyse.
                        </p>
                      </div>

                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl max-w-xs mx-auto space-y-1 text-center">
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Numéro de suivi</span>
                        <span className="text-lg font-mono font-bold text-[#0a52be] tracking-wider block">{trackingCode}</span>
                      </div>

                      <div className="bg-[#1e3a8a]/5 border border-indigo-500/10 p-4 rounded-xl text-left text-xs text-slate-700 max-w-sm mx-auto leading-relaxed font-medium">
                        Un conseiller pédagogique prendra contact avec vous par téléphone sous 24h pour finaliser le profil de l'enseignant idéal pour votre enfant.
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
                        <button 
                          onClick={() => navigate('/')}
                          className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-slate-700 font-bold rounded-xl text-xs transition-all cursor-pointer"
                        >
                          Retour à l'accueil
                        </button>
                        <button 
                          onClick={() => {
                            // Direct mock fast login for presentation
                            login(parentEmail || 'ondo.mc@gmail.com', 'parent');
                            navigate('/');
                          }}
                          className="flex-1 py-3 bg-[#0a52be] hover:bg-blue-600 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-blue-500/10 cursor-pointer"
                        >
                          Accéder à mon espace
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM FOOTER BAR matching screenshot elements perfectly */}
      <div className="max-w-7xl mx-auto w-full border-t border-white/10 pt-6 mt-4 z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Badge 1 */}
          <div className="flex items-center gap-3.5 justify-center md:justify-start">
            <div className="w-11 h-11 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-left leading-tight">
              <h5 className="text-xs font-bold text-white">Plateforme sécurisée</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Vos données personnelles sont protégées</p>
            </div>
          </div>

          {/* Badge 2 */}
          <div className="flex items-center gap-3.5 justify-center">
            <div className="w-11 h-11 rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div className="text-left leading-tight">
              <h5 className="text-xs font-bold text-white">Connexion chiffrée</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Sécurité SSL 256 bits assurée</p>
            </div>
          </div>

          {/* Badge 3 */}
          <div className="flex items-center gap-3.5 justify-center md:justify-end">
            <div className="w-11 h-11 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="text-left leading-tight">
              <h5 className="text-xs font-bold text-white">Support disponible</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">+241 077 45 89 12 / +241 01 23 45 67</p>
            </div>
          </div>

        </div>

        <div className="text-center text-[10px] text-gray-500 mt-6 pt-4 border-t border-white/5">
          © 2026 EDUGABON. Tous droits réservés. Agrément Ministériel n°491/MENFC.
        </div>
      </div>

    </div>
  );
}
