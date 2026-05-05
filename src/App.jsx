import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2, CheckCircle2, ArrowRight, Sun, Moon, ArrowLeft, Hexagon, Fingerprint, Command, Sparkles, Shapes, Smile, Camera, Play, Pause } from 'lucide-react';

// ============================================================================
// 1. PREMIUM SAAS VARIANT (Original)
// ============================================================================
function VariantSaaS() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorShake, setErrorShake] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isMounted, setIsMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => { 
    const timer = setTimeout(() => setIsMounted(true), 50); 
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email || !password) {
      setErrorMessage('Please fill in all fields');
      setErrorShake((prev) => prev + 1);
      return;
    }
    if (!email.includes('@')) {
      setErrorMessage('Please enter a valid email');
      setErrorShake((prev) => prev + 1);
      return;
    }
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setStep(2);
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setStep(3);
  };

  const theme = {
    textMain: isDark ? 'text-white' : 'text-slate-900',
    textSec: isDark ? 'text-slate-400' : 'text-slate-600',
    textLabel: isDark ? 'text-slate-300' : 'text-slate-700',
    divider: isDark ? 'bg-slate-800' : 'bg-slate-200',
    icon: isDark ? 'text-slate-400' : 'text-slate-500',
    inputPl: isDark ? 'placeholder-slate-500' : 'placeholder-slate-400',
    headingGrad: isDark ? 'from-white via-slate-200 to-slate-500' : 'from-slate-900 via-slate-700 to-slate-500',
    socialText: isDark ? 'text-slate-300' : 'text-slate-700',
    linkHover: isDark ? 'hover:text-purple-300' : 'hover:text-purple-600',
    linkText: isDark ? 'text-white hover:text-purple-400' : 'text-slate-900 hover:text-purple-600',
  };

  return (
    <div className={`saas-theme min-h-screen flex overflow-hidden font-sans relative selection:bg-purple-500/30 transition-colors duration-500 ease-in-out ${isDark ? 'dark' : 'light'}`}>
      <style dangerouslySetInnerHTML={{__html: `
        .saas-theme.light {
          background-color: #f8fafc;
          --card-bg: linear-gradient(145deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.7) 100%);
          --card-border: rgba(226, 232, 240, 0.8);
          --card-shadow: 0 30px 60px -12px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1);
          --input-bg: rgba(255, 255, 255, 0.8);
          --input-border: rgba(226, 232, 240, 1);
          --input-focus-bg: #ffffff;
          --input-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
          --social-bg: #ffffff;
          --social-border: #e2e8f0;
          --social-hover-bg: #f8fafc;
          --blob-1: rgba(147, 51, 234, 0.15);
          --blob-2: rgba(37, 99, 235, 0.15);
        }
        .saas-theme.dark {
          background-color: #0a0f1c;
          --card-bg: linear-gradient(145deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.6) 100%);
          --card-border: rgba(255, 255, 255, 0.08);
          --card-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1);
          --input-bg: rgba(15, 23, 42, 0.5);
          --input-border: rgba(255, 255, 255, 0.05);
          --input-focus-bg: rgba(30, 41, 59, 0.7);
          --input-shadow: inset 0 2px 4px rgba(0,0,0,0.2);
          --social-bg: rgba(255, 255, 255, 0.03);
          --social-border: rgba(255, 255, 255, 0.05);
          --social-hover-bg: rgba(255, 255, 255, 0.08);
          --blob-1: rgba(147, 51, 234, 0.2);
          --blob-2: rgba(37, 99, 235, 0.2);
        }
        @keyframes saas-float { 0%, 100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-20px) scale(1.05); } }
        @keyframes saas-float-delayed { 0%, 100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(20px) scale(0.95); } }
        @keyframes saas-shake { 0%, 100%, 60% { transform: translateX(0); } 20%, 80% { transform: translateX(-5px); } 40% { transform: translateX(5px); } }
        @keyframes saas-slideInRight { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes saas-slideInLeft { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes saas-zoomIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        
        .saas-blob-1 { background-color: var(--blob-1); animation: saas-float 18s ease-in-out infinite; transition: all 0.5s; }
        .saas-blob-2 { background-color: var(--blob-2); animation: saas-float-delayed 22s ease-in-out infinite; transition: all 0.5s; }
        .saas-shake { animation: saas-shake 0.4s cubic-bezier(.36,.07,.19,.97) both; }
        .saas-step-right { animation: saas-slideInRight 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        .saas-step-left { animation: saas-slideInLeft 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        .saas-step-zoom { animation: saas-zoomIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        
        .saas-glass-card { background: var(--card-bg); backdrop-filter: blur(24px); border: 1px solid var(--card-border); box-shadow: var(--card-shadow); transition: all 0.5s; }
        .saas-input-wrapper { background: var(--input-bg); border: 1px solid var(--input-border); box-shadow: var(--input-shadow); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .saas-input-wrapper:focus-within { background: var(--input-focus-bg); border-color: rgba(168, 85, 247, 0.5); box-shadow: var(--input-shadow), 0 0 0 4px rgba(168, 85, 247, 0.15); }
        .saas-btn-primary { background: linear-gradient(135deg, #9333ea 0%, #7e22ce 100%); transition: all 0.3s ease; }
        .saas-btn-primary:hover { box-shadow: 0 10px 25px -5px rgba(147, 51, 234, 0.5); transform: translateY(-1px); }
        .saas-social-btn { background: var(--social-bg); border: 1px solid var(--social-border); transition: all 0.2s ease; }
        .saas-social-btn:hover { background: var(--social-hover-bg); border-color: rgba(168, 85, 247, 0.3); transform: translateY(-2px); }
      `}} />

      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] saas-blob-1 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[35vw] h-[35vw] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] saas-blob-2 pointer-events-none"></div>

      <div className="absolute top-0 left-0 w-full p-6 lg:px-16 lg:py-10 flex items-center justify-between z-50">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white text-slate-900 px-4 py-2.5 rounded-xl shadow-sm font-bold tracking-wide flex items-center gap-2.5 border border-slate-100/50">
              <div className="w-4 h-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-sm"></div>
              <span>Your Logo Here</span>
            </div>
          </div>
          <button onClick={() => setIsDark(!isDark)} className={`relative w-[60px] h-8 rounded-full transition-colors duration-500 flex items-center px-1 shadow-inner focus:outline-none ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-slate-200 border border-slate-300'}`}>
            <div className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-500 ease-out flex items-center justify-center ${isDark ? 'translate-x-[28px]' : 'translate-x-0'}`}>
              {isDark ? <Moon className="w-3.5 h-3.5 text-slate-800" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
            </div>
          </button>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto flex z-10 relative mt-20 lg:mt-0">
        <div className="hidden lg:flex w-1/2 flex-col justify-center px-16 relative">
          <div className={`transition-all duration-1000 transform ${isMounted ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
            <h1 className={`text-5xl lg:text-6xl font-bold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r ${theme.headingGrad} transition-colors duration-500`}>
              Welcome back to <br/> your digital space.
            </h1>
            <p className={`text-lg max-w-md leading-relaxed transition-colors duration-500 ${theme.textSec}`}>
              Experience the next generation of our platform. Seamlessly sync your workflow across all devices with military-grade encryption.
            </p>
            <div className={`mt-12 flex items-center gap-4 text-sm font-medium tracking-wide uppercase transition-colors duration-500 ${theme.textSec}`}>
              <span className={`w-12 h-[1px] transition-colors duration-500 ${theme.divider}`}></span> Premium Access
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16">
          <div className={`saas-glass-card w-full max-w-md rounded-[2rem] p-8 sm:p-10 relative overflow-hidden transition-all duration-700 ease-out transform ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            {step === 3 ? (
              <div className="flex flex-col items-center justify-center py-6 text-center saas-step-zoom">
                <div className="w-full flex justify-start mb-6">
                   <button onClick={() => setStep(2)} className={`flex items-center text-sm font-medium transition-colors duration-300 ${theme.textSec} hover:${theme.textMain}`}><ArrowLeft className="w-4 h-4 mr-1.5" /> Back</button>
                </div>
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6"><CheckCircle2 className="w-10 h-10 text-green-500" /></div>
                <h2 className={`text-2xl font-bold mb-2 transition-colors duration-500 ${theme.textMain}`}>Login Successful</h2>
                <p className={`mb-8 transition-colors duration-500 ${theme.textSec}`}>Routing you to your dashboard...</p>
                <div className={`w-full h-1 rounded-full overflow-hidden transition-colors duration-500 ${theme.divider}`}>
                  <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 w-full animate-[pulse_1.5s_ease-in-out_infinite]"></div>
                </div>
                <button onClick={() => setStep(1)} className={`mt-10 text-sm font-medium transition-colors duration-300 ${theme.linkHover} ${theme.textSec}`}>Restart Flow</button>
              </div>
            ) : step === 2 ? (
              <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-70 pointer-events-none' : 'opacity-100'} saas-step-right`}>
                <button onClick={() => setStep(1)} className={`mb-8 flex items-center text-sm font-medium transition-colors duration-300 ${theme.textSec} hover:${theme.textMain}`}><ArrowLeft className="w-4 h-4 mr-1.5" /> Back</button>
                <h2 className={`text-3xl font-bold mb-2 transition-colors duration-500 ${theme.textMain}`}>Verification</h2>
                <p className={`text-sm mb-8 transition-colors duration-500 ${theme.textSec}`}>We sent a 4-digit code to <span className="font-semibold text-purple-500">{email || 'your email'}</span>.</p>
                <form onSubmit={handleVerify}>
                  <div className="flex justify-between gap-3 mb-10">
                    {[0, 1, 2, 3].map((index) => (
                      <div key={index} className={`saas-input-wrapper flex-1 aspect-[4/5] rounded-xl flex items-center justify-center`}>
                        <input type="text" maxLength={1} className={`w-full h-full text-center text-2xl font-bold bg-transparent border-none outline-none focus:ring-0 transition-colors duration-500 ${theme.textMain}`} onChange={(e) => { const newOtp = [...otp]; newOtp[index] = e.target.value; setOtp(newOtp); }} value={otp[index]} />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" disabled={isLoading} className="saas-btn-primary flex-1 text-white font-medium rounded-xl py-3.5 flex items-center justify-center gap-2 disabled:opacity-70">{isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Verify <ArrowRight className="w-4 h-4" /></>}</button>
                    <button type="button" onClick={() => setStep(3)} className={`px-8 py-3.5 rounded-xl font-medium transition-all ${isDark ? 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700' : 'bg-white text-slate-700 border border-slate-300'}`}>Next</button>
                  </div>
                </form>
                <p className={`text-center text-sm mt-8 transition-colors duration-500 ${theme.textSec}`}>Didn't receive the code? <a href="#" className={`font-medium transition-colors ${theme.linkText}`}>Resend</a></p>
              </div>
            ) : (
              <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-70 pointer-events-none' : 'opacity-100'} saas-step-left`}>
                <h2 className={`text-3xl font-bold mb-2 transition-colors duration-500 ${theme.textMain}`}>Sign in</h2>
                <p className={`text-sm mb-8 transition-colors duration-500 ${theme.textSec}`}>Enter your details to access your account.</p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <button type="button" className={`saas-social-btn flex items-center justify-center gap-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-500 ${theme.socialText}`}>
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                  </button>
                  <button type="button" className={`saas-social-btn flex items-center justify-center gap-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-500 ${theme.socialText}`}>
                     <svg className="w-5 h-5" viewBox="0 0 24 24" fill={isDark ? "#ffffff" : "#0f172a"}>
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.15 2.95.97 3.63 2.38-3.52 1.94-2.87 6.44.82 7.71-.69 1.19-1.54 2.22-3.1 3.92zm-5.01-14.2c.26-2.15 2.04-3.95 4.04-4.08.34 2.3-1.61 4.36-4.04 4.08z"/>
                    </svg>
                    Apple
                  </button>
                </div>
                <div className="flex items-center mb-8">
                  <div className={`flex-grow h-px transition-colors duration-500 ${theme.divider}`}></div>
                  <span className={`px-4 text-xs font-medium uppercase tracking-wider transition-colors duration-500 ${theme.icon}`}>Or continue with</span>
                  <div className={`flex-grow h-px transition-colors duration-500 ${theme.divider}`}></div>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5" key={errorShake}>
                  <div className="space-y-1.5">
                    <label className={`text-sm font-medium ml-1 transition-colors duration-500 ${theme.textLabel}`}>Email address</label>
                    <div className={`saas-input-wrapper flex items-center rounded-xl overflow-hidden px-4 py-3 ${errorMessage.includes('email') || errorMessage === 'Please fill in all fields' ? '!border-red-500/50' : ''}`}>
                      <Mail className={`w-5 h-5 flex-shrink-0 transition-colors duration-500 ${theme.icon}`} />
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className={`bg-transparent border-none outline-none w-full ml-3 focus:ring-0 transition-colors duration-500 ${theme.textMain} ${theme.inputPl}`} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className={`text-sm font-medium ml-1 transition-colors duration-500 ${theme.textLabel}`}>Password</label>
                    <div className={`saas-input-wrapper flex items-center rounded-xl overflow-hidden px-4 py-3 ${errorMessage && !errorMessage.includes('email') ? '!border-red-500/50' : ''}`}>
                      <Lock className={`w-5 h-5 flex-shrink-0 transition-colors duration-500 ${theme.icon}`} />
                      <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className={`bg-transparent border-none outline-none w-full ml-3 focus:ring-0 transition-colors duration-500 ${theme.textMain} ${theme.inputPl}`} />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className={`transition-colors focus:outline-none ml-2 ${theme.icon}`}>
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  <div className={`h-6 flex items-center ${errorShake > 0 ? 'saas-shake' : ''}`}>
                     {errorMessage && <p className="text-red-500 text-sm font-medium flex items-center gap-1.5 ml-1"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block"></span>{errorMessage}</p>}
                  </div>
                  <div className="flex items-center justify-between mt-2 mb-6">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className={`relative flex items-center justify-center w-4 h-4 rounded border transition-colors group-hover:border-purple-500/50 ${isDark ? 'border-slate-600 bg-slate-800/50' : 'border-slate-300 bg-white'}`}>
                        <input type="checkbox" className="opacity-0 absolute inset-0 cursor-pointer peer" />
                        <CheckCircle2 className="w-3 h-3 text-purple-500 opacity-0 peer-checked:opacity-100 transition-opacity" />
                      </div>
                      <span className={`text-sm transition-colors group-hover:text-purple-500 ${theme.textSec}`}>Remember me</span>
                    </label>
                    <a href="#" className={`text-sm text-purple-600 dark:text-purple-400 font-medium transition-colors ${theme.linkHover}`}>Forgot password?</a>
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" disabled={isLoading} className="saas-btn-primary flex-1 text-white font-medium rounded-xl py-3.5 flex items-center justify-center gap-2 disabled:opacity-70">{isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign in <ArrowRight className="w-4 h-4" /></>}</button>
                    <button type="button" onClick={() => setStep(2)} className={`px-8 py-3.5 rounded-xl font-medium transition-all ${isDark ? 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700' : 'bg-white text-slate-700 border border-slate-300'}`}>Next</button>
                  </div>
                </form>
                <p className={`text-center text-sm mt-8 transition-colors duration-500 ${theme.textSec}`}>Don't have an account? <a href="#" className={`font-medium transition-colors ${theme.linkText}`}>Request access</a></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. LUXURY / EDITORIAL / E-COMMERCE VARIANT
// ============================================================================
function VariantEditorial() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => { 
    const timer = setTimeout(() => setIsMounted(true), 50); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#fbfbf9] font-serif text-stone-900 selection:bg-stone-300">
      <div className="hidden lg:block lg:w-[45%] relative overflow-hidden bg-stone-200">
        <img 
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80" 
          alt="Interior Design" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute bottom-12 left-12 text-white">
          <h2 className="text-4xl font-normal mb-2 tracking-wide">MAISON</h2>
          <p className="text-white/80 font-sans text-sm tracking-widest uppercase">Spring / Summer Collection</p>
        </div>
      </div>

      <div className="w-full lg:w-[55%] flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative">
        <div className={`max-w-md w-full mx-auto transition-all duration-1000 transform ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="mb-16">
            <h1 className="text-3xl sm:text-4xl font-normal mb-4">Welcome back.</h1>
            <p className="text-stone-500 font-sans text-sm leading-relaxed">Sign in to access your curated selections and exclusive member benefits.</p>
          </div>

          <form className="space-y-8 font-sans">
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-widest uppercase text-stone-500">Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-transparent border-b border-stone-300 py-3 text-stone-900 placeholder-stone-300 focus:outline-none focus:border-stone-900 transition-colors rounded-none"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold tracking-widest uppercase text-stone-500">Password</label>
                <a href="#" className="text-xs text-stone-400 hover:text-stone-900 transition-colors">Forgot?</a>
              </div>
              <input 
                type="password" 
                placeholder="Enter your password" 
                className="w-full bg-transparent border-b border-stone-300 py-3 text-stone-900 placeholder-stone-300 focus:outline-none focus:border-stone-900 transition-colors rounded-none"
              />
            </div>

            <button type="button" className="w-full bg-stone-900 text-white font-semibold tracking-widest uppercase text-xs py-5 hover:bg-stone-800 transition-colors mt-4">
              Sign In
            </button>
          </form>

          <div className="mt-12 text-center font-sans">
            <p className="text-stone-500 text-sm">
              New to Maison? <a href="#" className="text-stone-900 border-b border-stone-900 pb-0.5 hover:text-stone-600 transition-colors ml-2">Create an account</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. FINTECH / CRYPTO / GAMING VARIANT
// ============================================================================
function VariantWeb3() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => { 
    const timer = setTimeout(() => setIsMounted(true), 50); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 font-mono text-zinc-300 selection:bg-emerald-500/30 relative overflow-hidden p-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none opacity-20"></div>

      <div className={`relative z-10 w-full max-w-[420px] transition-all duration-700 transform ${isMounted ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center gap-2 text-emerald-400">
             <Command className="w-6 h-6" />
             <span className="font-bold text-lg tracking-wider text-white">NEXUS</span>
           </div>
           <div className="flex gap-1.5">
             <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
             <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
           </div>
        </div>

        <div className="bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 p-8 shadow-2xl relative">
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-emerald-500"></div>
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-emerald-500"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-emerald-500"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-emerald-500"></div>

          <div className="mb-8">
            <h2 className="text-2xl text-white font-semibold mb-2">SYSTEM.LOGIN</h2>
            <p className="text-xs text-zinc-500 uppercase tracking-widest">Authenticate to access terminal</p>
          </div>

          <button className="w-full bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 hover:border-emerald-500/50 text-white py-3.5 px-4 flex items-center justify-center gap-3 transition-all duration-300 mb-6 group">
            <Hexagon className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
            <span className="text-sm font-medium tracking-wide">Connect Wallet</span>
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="h-px bg-zinc-800 flex-1"></div>
            <span className="text-xs text-zinc-600 uppercase">OR</span>
            <div className="h-px bg-zinc-800 flex-1"></div>
          </div>

          <form className="space-y-5">
             <div>
                <input 
                  type="text" 
                  placeholder="USERNAME // EMAIL" 
                  className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-emerald-500 text-emerald-50 placeholder-zinc-600 px-4 py-3 text-sm focus:outline-none transition-colors"
                />
             </div>
             <div>
                <input 
                  type="password" 
                  placeholder="PASSWORD" 
                  className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-emerald-500 text-emerald-50 placeholder-zinc-600 px-4 py-3 text-sm focus:outline-none transition-colors"
                />
             </div>
             
             <button type="button" className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold tracking-widest uppercase text-sm py-3.5 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
               Initialize Sequence
             </button>
          </form>
        </div>

        <div className="mt-6 flex justify-between items-center text-xs text-zinc-500">
           <span>v2.4.1 // SECURE</span>
           <a href="#" className="hover:text-emerald-400 transition-colors">REQ. RECOVERY</a>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. PREMIUM 3D / SPATIAL UI VARIANT
// ============================================================================
function Variant3DPremium() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => { 
    const timer = setTimeout(() => setIsMounted(true), 50); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0d12] font-sans text-white p-6 relative overflow-hidden selection:bg-purple-500/30">
      
      {/* 3D Floating Orbs */}
      <div 
        className="absolute top-[15%] left-[10%] lg:left-[20%] w-48 h-48 rounded-full pointer-events-none animate-[float_7s_ease-in-out_infinite]"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #d8b4fe, #9333ea, #3b0764)',
          boxShadow: '0 20px 40px rgba(147,51,234,0.4), inset -10px -10px 20px rgba(0,0,0,0.5), inset 10px 10px 20px rgba(255,255,255,0.4)',
          animation: 'float 7s ease-in-out infinite'
        }}
      />
      <div 
        className="absolute bottom-[10%] right-[10%] lg:right-[20%] w-64 h-64 rounded-full pointer-events-none animate-[float-delayed_9s_ease-in-out_infinite]"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #93c5fd, #2563eb, #1e3a8a)',
          boxShadow: '0 20px 40px rgba(37,99,235,0.3), inset -15px -15px 30px rgba(0,0,0,0.5), inset 10px 10px 20px rgba(255,255,255,0.4)',
          animation: 'float-delayed 9s ease-in-out infinite'
        }}
      />

      {/* Embedded Animation Styles for 3D Variant */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes float-delayed { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(20px); } }
      `}} />

      {/* 3D Glass Container */}
      <div 
        className={`relative z-10 w-full max-w-[420px] rounded-[2.5rem] p-10 bg-white/5 backdrop-blur-2xl transition-all duration-1000 ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
        style={{
          boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 1px 2px rgba(255,255,255,0.2), inset 0 -4px 10px rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.08)'
        }}
      >
        <div className="absolute inset-0 rounded-[2.5rem] pointer-events-none bg-gradient-to-br from-white/10 to-transparent opacity-50" />

        <div className="relative z-10 text-center mb-10">
          <div 
            className="w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center bg-black/30 backdrop-blur-md"
            style={{ boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.1), 0 10px 20px rgba(0,0,0,0.3)' }}
          >
            <div 
              className="w-10 h-10 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
                boxShadow: 'inset 2px 2px 5px rgba(255,255,255,0.4), inset -2px -2px 5px rgba(0,0,0,0.3), 0 5px 15px rgba(168,85,247,0.5)'
              }}
            />
          </div>
          <h2 className="text-3xl font-bold tracking-tight drop-shadow-md">Portal Access</h2>
          <p className="text-slate-400 font-medium mt-2 text-sm drop-shadow-sm">Authenticate your 3D identity</p>
        </div>

        <form className="relative z-10 space-y-6">
          <div className="space-y-4">
            <input 
              type="email" 
              placeholder="E-mail coordinates" 
              className="w-full bg-black/40 rounded-2xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.6), inset 0 1px 1px rgba(0,0,0,1), 0 1px 1px rgba(255,255,255,0.05)' }}
            />
            <input 
              type="password" 
              placeholder="Security key" 
              className="w-full bg-black/40 rounded-2xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.6), inset 0 1px 1px rgba(0,0,0,1), 0 1px 1px rgba(255,255,255,0.05)' }}
            />
          </div>
          
          <div className="pt-2">
            <button 
              type="button" 
              className="w-full relative group rounded-2xl font-bold tracking-wide text-lg py-4 transition-all active:translate-y-[4px] active:shadow-none"
              style={{
                background: 'linear-gradient(180deg, #a855f7, #7e22ce)',
                boxShadow: '0 12px 24px rgba(126,34,206,0.4), inset 0 2px 2px rgba(255,255,255,0.4), inset 0 -4px 8px rgba(0,0,0,0.3)'
              }}
            >
              <span className="relative z-10 drop-shadow-lg text-white">Enter Dimension</span>
            </button>
          </div>
        </form>

        <div className="relative z-10 mt-8 flex items-center justify-center gap-2">
           <div className="w-full h-px bg-white/5" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05)' }}></div>
           <span className="text-slate-400 font-medium text-xs whitespace-nowrap px-4 drop-shadow-sm">FINGERPRINT SYNC</span>
           <div className="w-full h-px bg-white/5" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05)' }}></div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. PLAYFUL / EDTECH VARIANT
// ============================================================================
function VariantPlayful() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => { 
    const timer = setTimeout(() => setIsMounted(true), 50); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-100 font-sans text-slate-800 p-6">
      <div className={`w-full max-w-[400px] bg-white rounded-[2.5rem] p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 ${isMounted ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
        
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-20 h-20 bg-amber-300 rounded-[1.5rem] rotate-3 flex items-center justify-center mb-6 shadow-inner">
            <Smile className="w-10 h-10 text-amber-700" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Welcome Back!</h2>
          <p className="text-slate-500 font-medium">Ready to learn something new today?</p>
        </div>

        <form className="space-y-5">
          <input 
            type="email" 
            placeholder="Email address" 
            className="w-full bg-slate-50 border-2 border-slate-100 px-5 py-4 rounded-2xl text-slate-700 font-medium placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:bg-white transition-all"
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full bg-slate-50 border-2 border-slate-100 px-5 py-4 rounded-2xl text-slate-700 font-medium placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:bg-white transition-all"
          />
          
          <div className="pt-2">
            <button type="button" className="w-full bg-sky-500 hover:bg-sky-400 text-white font-bold text-lg py-4 rounded-2xl shadow-[0_8px_0_rgb(14,165,233)] hover:shadow-[0_4px_0_rgb(14,165,233)] hover:translate-y-1 transition-all active:shadow-none active:translate-y-2">
              Let's Go!
            </button>
          </div>
        </form>

        <div className="mt-8 flex items-center justify-center gap-2">
          <span className="text-slate-400 font-medium">New here?</span>
          <a href="#" className="text-sky-500 font-bold hover:text-sky-600 transition-colors">Sign up</a>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. CINEMATIC / DARK MINIMAL VARIANT
// ============================================================================
function VariantCinematic() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => { 
    const timer = setTimeout(() => setIsMounted(true), 50); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black font-sans text-white p-6 relative overflow-hidden selection:bg-white/30">
      <img 
        src="https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&w=2000&q=80" 
        alt="Abstract Dark Art" 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

      <div className={`relative z-10 w-full max-w-[400px] p-10 bg-black/30 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl transition-all duration-1000 ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        
        <div className="mb-12">
          <Camera className="w-8 h-8 text-white/80 mb-6" strokeWidth={1} />
          <h2 className="text-3xl font-light tracking-wide mb-2">Sign In</h2>
          <p className="text-white/50 text-sm font-light">Access your cinematic portfolio.</p>
        </div>

        <form className="space-y-8">
          <div className="relative group">
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="relative group">
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors"
            />
          </div>
          
          <button type="button" className="w-full bg-white text-black hover:bg-white/90 font-medium py-4 rounded-xl mt-4 transition-colors flex items-center justify-center gap-2">
            Continue <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APP COMPONENT - THE GALLERY SWITCHER
// ============================================================================
export default function App() {
  const variants = ['saas', 'editorial', 'web3', '3d', 'playful', 'cinematic'];
  const [activeVariant, setActiveVariant] = useState('saas');
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Handle auto-looping every 2.5 seconds
  useEffect(() => {
    let interval;
    if (isAutoPlay) {
      interval = setInterval(() => {
        setActiveVariant((prev) => {
          const currentIndex = variants.indexOf(prev);
          const nextIndex = (currentIndex + 1) % variants.length;
          return variants[nextIndex];
        });
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  // Pause the loop if the user manually clicks a button
  const handleManualSelect = (variant) => {
    setActiveVariant(variant);
    setIsAutoPlay(false);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      
      {/* Render the selected variant */}
      <div className="w-full h-full relative z-0">
        {activeVariant === 'saas' && <VariantSaaS />}
        {activeVariant === 'editorial' && <VariantEditorial />}
        {activeVariant === 'web3' && <VariantWeb3 />}
        {activeVariant === '3d' && <Variant3DPremium />}
        {activeVariant === 'playful' && <VariantPlayful />}
        {activeVariant === 'cinematic' && <VariantCinematic />}
      </div>

      {/* Floating Theme Switcher - Fixed Visibility (Global Dark Bar) */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-[999] bg-slate-900/90 backdrop-blur-xl border border-slate-700 p-2 rounded-full shadow-2xl flex items-center gap-2 overflow-x-auto w-[90vw] sm:w-auto scrollbar-hide">
        
        {/* Play/Pause Toggle */}
        <button 
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className={`flex items-center justify-center w-9 h-9 rounded-full transition-all shrink-0 ${isAutoPlay ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'}`}
          title={isAutoPlay ? "Pause Auto-play" : "Start Auto-play"}
        >
          {isAutoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <div className="w-px h-6 bg-slate-700 shrink-0 mx-1"></div>

        <button 
          onClick={() => handleManualSelect('saas')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
            activeVariant === 'saas' 
              ? 'bg-purple-600 text-white shadow-md' 
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Premium SaaS</span>
        </button>

        <button 
          onClick={() => handleManualSelect('editorial')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
            activeVariant === 'editorial' 
              ? 'bg-stone-100 text-stone-900 shadow-md' 
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Fingerprint className="w-4 h-4" />
          <span className="hidden sm:inline">Luxury Brand</span>
        </button>

        <button 
          onClick={() => handleManualSelect('web3')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
            activeVariant === 'web3' 
              ? 'bg-emerald-500 text-zinc-950 shadow-md' 
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Command className="w-4 h-4" />
          <span className="hidden sm:inline">Web3 / Cyber</span>
        </button>

        <button 
          onClick={() => handleManualSelect('3d')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
            activeVariant === '3d' 
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-[0_4px_10px_rgba(168,85,247,0.4)]' 
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Shapes className="w-4 h-4" />
          <span className="hidden sm:inline">Premium 3D</span>
        </button>

        <button 
          onClick={() => handleManualSelect('playful')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
            activeVariant === 'playful' 
              ? 'bg-blue-500 text-white shadow-md' 
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Smile className="w-4 h-4" />
          <span className="hidden sm:inline">Playful</span>
        </button>

        <button 
          onClick={() => handleManualSelect('cinematic')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
            activeVariant === 'cinematic' 
              ? 'bg-white/20 text-white backdrop-blur-md shadow-md border border-white/20' 
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span className="hidden sm:inline">Cinematic</span>
        </button>

      </div>
    </div>
  );
}