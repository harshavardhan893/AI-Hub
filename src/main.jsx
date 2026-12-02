
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search,
  Sparkles,
  ArrowUpRight,
  WandSparkles,
  Sun,
  Moon,
  Menu,
  X,
  Star,
  Zap,
  Bot,
  ChevronRight,
  History,
  Trash2,
  Clock,
  ArrowLeft
} from 'lucide-react';
import './style.css';
import { supabase } from './supabase';

const categories = [
  {
    name: 'Writing & Creative',
    icon: '✍️',
    color: 'violet',
    desc: 'Write, rewrite, polish and create',
    tools: [
      'StoryForge AI', 'NovelCraft AI', 'ScriptMaster AI',
      'EmailGenius AI', 'ProposalPro AI', 'ResumeBuilder AI',
      'CoverLetter AI', 'GrammarFix AI', 'ParaphrasePro AI',
      'PlagiarismCheck AI'
    ]
  },
  {
    name: 'Marketing & Business',
    icon: '📈',
    color: 'blue',
    desc: 'Grow brands and businesses',
    tools: [
      'AdCopy Genius', 'BrandName AI', 'SloganMaker AI',
      'SalesPitch AI', 'ProductDesc AI', 'CompetitorAnalyzer AI',
      'MarketResearch AI', 'BusinessPlan AI', 'CustomerPersona AI',
      'CampaignPlanner AI'
    ]
  },
  {
    name: 'Image & Design',
    icon: '🎨',
    color: 'pink',
    desc: 'Create visuals and design assets',
    tools: [
      'LogoMaker AI', 'PosterGen AI', 'ThumbnailCraft AI',
      'ImageEnhancer AI', 'BackgroundRemover AI', 'PhotoRestorer AI',
      'AvatarCreator AI', 'InteriorDesign AI', 'FashionSketch AI',
      'InfographicMaker AI'
    ]
  },
  {
    name: 'Video & Audio',
    icon: '🎬',
    color: 'orange',
    desc: 'Video, sound, voice and animation',
    tools: [
      'VideoScript AI', 'VideoEditor AI', 'VoiceoverGen AI',
      'PodcastCreator AI', 'AudioCleaner AI', 'MusicComposer AI',
      'SubtitleMaker AI', 'VideoSummarizer AI', 'AnimationStudio AI',
      'LipSync AI'
    ]
  },
  {
    name: 'Productivity',
    icon: '⚡',
    color: 'green',
    desc: 'Work smarter and stay organized',
    tools: [
      'MeetingMinutes AI', 'TaskManager AI', 'ScheduleGenius AI',
      'NoteMaster AI', 'PDFChat AI', 'DocumentReader AI',
      'PresentationMaker AI', 'SpreadsheetGenius AI',
      'DataVisualizer AI', 'WorkflowBuilder AI'
    ]
  },
  {
    name: 'Education & Learning',
    icon: '🎓',
    color: 'cyan',
    desc: 'Learn, practice and prepare',
    tools: [
      'MathSolver AI', 'ScienceTutor AI', 'LanguageCoach AI',
      'VocabularyBuilder AI', 'QuizGenerator AI', 'FlashcardGenius AI',
      'ExamPrep AI', 'CodingTutor AI', 'HistoryExplorer AI',
      'StudyPlanner AI'
    ]
  },
  {
    name: 'Finance & E-commerce',
    icon: '💰',
    color: 'yellow',
    desc: 'Finance, stores and products',
    tools: [
      'BudgetPlanner AI', 'ExpenseTracker AI', 'InvoiceMaker AI',
      'TaxAssistant AI', 'FinancialReport AI', 'EcommerceWriter AI',
      'ShopifyStore AI', 'ProductResearch AI', 'PricingOptimizer AI',
      'ReviewAnalyzer AI'
    ]
  },
  {
    name: 'Lifestyle',
    icon: '🌿',
    color: 'lime',
    desc: 'Ideas for everyday living',
    tools: [
      'MealPlanner AI', 'RecipeGen AI', 'FitnessCoach AI',
      'MeditationGuide AI', 'TravelPlanner AI', 'GiftFinder AI',
      'PetCare Assistant', 'GardeningGuru AI', 'FashionStylist AI',
      'HomeOrganizer AI'
    ]
  }
];

const descriptions = {
  'StoryForge AI': 'Turn a spark of imagination into a story.',
  'NovelCraft AI': 'Develop chapters, characters and plot arcs.',
  'ScriptMaster AI': 'Structure scenes and dialogue for scripts.',
  'EmailGenius AI': 'Draft clear and professional emails.',
  'ProposalPro AI': 'Build persuasive business proposals.',
  'ResumeBuilder AI': 'Create polished, role-focused resumes.',
  'CoverLetter AI': 'Write tailored cover letters.',
  'GrammarFix AI': 'Improve grammar, clarity and spelling.',
  'ParaphrasePro AI': 'Rewrite text in a new style.',
  'PlagiarismCheck AI': 'Review text for potential originality concerns.',
  'AdCopy Genius': 'Create persuasive advertising copy.',
  'BrandName AI': 'Brainstorm memorable brand names.',
  'SloganMaker AI': 'Generate catchy slogans.',
  'SalesPitch AI': 'Build a compelling sales pitch.',
  'ProductDesc AI': 'Write engaging product descriptions.',
  'CompetitorAnalyzer AI': 'Explore competitors and positioning.',
  'MarketResearch AI': 'Draft market research and insights.',
  'BusinessPlan AI': 'Outline a business plan.',
  'CustomerPersona AI': 'Build useful customer profiles.',
  'CampaignPlanner AI': 'Plan a marketing campaign.',
  'LogoMaker AI': 'Explore logo concepts and directions.',
  'PosterGen AI': 'Create promotional poster concepts.',
  'ThumbnailCraft AI': 'Plan attention-grabbing thumbnails.',
  'ImageEnhancer AI': 'Improve image quality and clarity.',
  'BackgroundRemover AI': 'Prepare images with clean backgrounds.',
  'PhotoRestorer AI': 'Restore old or damaged photographs.',
  'AvatarCreator AI': 'Create custom avatar concepts.',
  'InteriorDesign AI': 'Explore interior design ideas.',
  'FashionSketch AI': 'Develop fashion sketch concepts.',
  'InfographicMaker AI': 'Turn information into infographic outlines.',
  'VideoScript AI': 'Write engaging video scripts.',
  'VideoEditor AI': 'Plan edits and video workflows.',
  'VoiceoverGen AI': 'Prepare narration and voiceover scripts.',
  'PodcastCreator AI': 'Outline and draft podcast episodes.',
  'AudioCleaner AI': 'Guide audio cleanup workflows.',
  'MusicComposer AI': 'Create original music ideas and briefs.',
  'SubtitleMaker AI': 'Create subtitle text and timing drafts.',
  'VideoSummarizer AI': 'Summarize video transcripts.',
  'AnimationStudio AI': 'Plan animated scenes.',
  'LipSync AI': 'Plan audio and lip-sync workflows.',
  'MeetingMinutes AI': 'Turn notes into meeting minutes.',
  'TaskManager AI': 'Organize tasks and priorities.',
  'ScheduleGenius AI': 'Create realistic daily schedules.',
  'NoteMaster AI': 'Organize and summarize notes.',
  'PDFChat AI': 'Ask questions about document content.',
  'DocumentReader AI': 'Extract and organize document information.',
  'PresentationMaker AI': 'Create slide outlines and presentations.',
  'SpreadsheetGenius AI': 'Analyze spreadsheet data.',
  'DataVisualizer AI': 'Recommend charts for your data.',
  'WorkflowBuilder AI': 'Map and automate workflows.',
  'MathSolver AI': 'Work through math step by step.',
  'ScienceTutor AI': 'Understand scientific concepts.',
  'LanguageCoach AI': 'Practice language skills.',
  'VocabularyBuilder AI': 'Learn and review vocabulary.',
  'QuizGenerator AI': 'Generate practice quizzes.',
  'FlashcardGenius AI': 'Create study flashcards.',
  'ExamPrep AI': 'Build exam preparation resources.',
  'CodingTutor AI': 'Learn programming step by step.',
  'HistoryExplorer AI': 'Explore historical topics.',
  'StudyPlanner AI': 'Build personalized study plans.',
  'BudgetPlanner AI': 'Plan a monthly budget.',
  'ExpenseTracker AI': 'Categorize and review spending.',
  'InvoiceMaker AI': 'Draft professional invoices.',
  'TaxAssistant AI': 'Organize tax questions and calculations.',
  'FinancialReport AI': 'Summarize financial information.',
  'EcommerceWriter AI': 'Write online store content.',
  'ShopifyStore AI': 'Plan store pages and content.',
  'ProductResearch AI': 'Explore product opportunities.',
  'PricingOptimizer AI': 'Explore pricing approaches.',
  'ReviewAnalyzer AI': 'Summarize themes from customer reviews.',
  'MealPlanner AI': 'Plan meals for your week.',
  'RecipeGen AI': 'Create recipes from ingredients.',
  'FitnessCoach AI': 'Plan workouts and fitness routines.',
  'MeditationGuide AI': 'Create guided mindfulness sessions.',
  'TravelPlanner AI': 'Build travel itineraries.',
  'GiftFinder AI': 'Find thoughtful gift ideas.',
  'PetCare Assistant': 'Get general pet-care information.',
  'GardeningGuru AI': 'Plan gardening tasks and tips.',
  'FashionStylist AI': 'Explore outfit ideas.',
  'HomeOrganizer AI': 'Organize rooms and routines.'
};

function App() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All tools');
  const [dark, setDark] = useState(true);
  const [selected, setSelected] = useState(null);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loading, setLoading] = useState(false);

  // Authentication state
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // History state
  const [showHistory, setShowHistory] = useState(false);
  const [historyItems, setHistoryItems] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState('');
  const [expandedHistoryId, setExpandedHistoryId] = useState(null);
  const [deletingHistoryId, setDeletingHistoryId] = useState(null);

  // Load Supabase session and listen for authentication events.
  useEffect(() => {
    let mounted = true;

    const loadSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (mounted) {
          setSession(data.session);
        }
      } catch (error) {
        console.error('Session loading error:', error.message);
      } finally {
        if (mounted) setAuthLoading(false);
      }
    };

    loadSession();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
      setAuthLoading(false);

      if (event === 'PASSWORD_RECOVERY') {
        setAuthMode('update_password');
        setAuthPassword('');
        setAuthError('');
        setAuthMessage('');
        setShowAuth(true);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const allTools = useMemo(
    () =>
      categories.flatMap(c =>
        c.tools.map(t => ({
          name: t,
          category: c.name,
          icon: c.icon,
          color: c.color
        }))
      ),
    []
  );

  const filtered = useMemo(
    () =>
      allTools.filter(
        t =>
          (activeCategory === 'All tools' ||
            t.category === activeCategory) &&
          `${t.name} ${t.category} ${descriptions[t.name] || ''}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [allTools, activeCategory, query]
  );

  const choose = tool => {
    setSelected(tool);
    setShowHistory(false);
    setInput('');
    setOutput('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Authentication handler
  const handleAuth = async event => {
    event.preventDefault();

    setAuthError('');
    setAuthMessage('');
    setAuthSubmitting(true);

    try {
      if (authMode === 'register') {
        if (authPassword.length < 6) {
          throw new Error('Password must contain at least 6 characters.');
        }

        const { data, error } = await supabase.auth.signUp({
          email: authEmail.trim(),
          password: authPassword,
          options: {
            data: {
              full_name: authName.trim()
            }
          }
        });

        if (error) throw error;

        if (data.session && data.user) {
          const { error: profileError } = await supabase
            .from('profiles')
            .upsert({
              id: data.user.id,
              full_name: authName.trim()
            });

          if (profileError) {
            console.error('Profile save error:', profileError.message);
          }

          setAuthMessage('Registration successful! You are now logged in.');
          setShowAuth(false);
        } else {
          setAuthMessage(
            'Registration successful! Please check your email and confirm your account before logging in.'
          );
        }

      } else if (authMode === 'forgot_password') {
        if (!authEmail.trim()) {
          throw new Error('Please enter your registered email address.');
        }

        const { error } = await supabase.auth.resetPasswordForEmail(
          authEmail.trim(),
          {
            redirectTo: `${window.location.origin}/`
          }
        );

        if (error) throw error;

        setAuthMessage(
          'Password reset email sent! Check your inbox and open the reset link.'
        );
        setAuthMode('login');
        setAuthPassword('');

      } else if (authMode === 'update_password') {
        if (authPassword.length < 6) {
          throw new Error('New password must contain at least 6 characters.');
        }

        const { error } = await supabase.auth.updateUser({
          password: authPassword
        });

        if (error) throw error;

        setAuthPassword('');
        setShowAuth(false);
        setAuthMode('login');
        setAuthMessage('Your password has been updated successfully!');

      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: authEmail.trim(),
          password: authPassword
        });

        if (error) throw error;

        if (data.user) {
          const fullName =
            data.user.user_metadata?.full_name ||
            data.user.email?.split('@')[0] ||
            'AI-Hub User';

          const { error: profileError } = await supabase
            .from('profiles')
            .upsert({
              id: data.user.id,
              full_name: fullName
            });

          if (profileError) {
            console.error('Profile save error:', profileError.message);
          }
        }

        setShowAuth(false);
        setAuthMessage('Login successful!');
        setAuthPassword('');
      }
    } catch (error) {
      setAuthError(error.message || 'Authentication failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setAuthError(error.message);
      return;
    }

    setSession(null);
    setSelected(null);
    setShowHistory(false);
    setHistoryItems([]);
    setOutput('');
    setAuthMessage('You have been logged out.');
  };

  // Fetch the logged-in user's generation history.
  const fetchHistory = async () => {
    if (!session?.user?.id) {
      setHistoryError('Please log in to view your generation history.');
      return;
    }

    setHistoryLoading(true);
    setHistoryError('');

    try {
      const { data, error } = await supabase
        .from('generation_history')
        .select('id, tool_name, category, prompt, response, created_at')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setHistoryItems(data || []);
    } catch (error) {
      console.error('History fetch error:', error);
      setHistoryError(error.message || 'Unable to load generation history.');
    } finally {
      setHistoryLoading(false);
    }
  };

  // Delete one history record belonging to the logged-in user.
  const deleteHistory = async id => {
    if (!session?.user?.id) return;

    const confirmed = window.confirm(
      'Are you sure you want to delete this history item?'
    );

    if (!confirmed) return;

    setDeletingHistoryId(id);
    setHistoryError('');

    try {
      const { error } = await supabase
        .from('generation_history')
        .delete()
        .eq('id', id)
        .eq('user_id', session.user.id);

      if (error) throw error;

      setHistoryItems(items => items.filter(item => item.id !== id));

      if (expandedHistoryId === id) {
        setExpandedHistoryId(null);
      }
    } catch (error) {
      console.error('History delete error:', error);
      setHistoryError(error.message || 'Unable to delete history item.');
    } finally {
      setDeletingHistoryId(null);
    }
  };

  // Open history and load records from Supabase.
  const openHistory = async () => {
    setSelected(null);
    setShowHistory(true);
    setMobileMenu(false);
    setExpandedHistoryId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    await fetchHistory();
  };

  // Generate AI response and save it to Supabase.
  const generate = async () => {
    if (!input.trim() || loading) return;

    if (!selected) return;

    setLoading(true);
    setOutput('Generating AI response...');

    try {
      const response = await fetch(
        'https://ai-hub-backend-t9t0.onrender.com/api/generate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            tool_name: selected.name,
            category: selected.category,
            prompt: input
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'AI generation failed');
      }

      setOutput(data.response);

      if (session?.user?.id) {
        const { error: historyError } = await supabase
          .from('generation_history')
          .insert({
            user_id: session.user.id,
            tool_name: selected.name,
            category: selected.category,
            prompt: input,
            response: data.response
          });

        if (historyError) {
          console.error('History save error:', historyError.message);
        }
      }
    } catch (error) {
      console.error('AI generation error:', error);
      setOutput('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const openAuth = mode => {
    setAuthMode(mode);
    setAuthError('');
    setAuthMessage('');
    setAuthPassword('');
    setShowAuth(true);
  };

  const isUpdatePassword = authMode === 'update_password';
  const isForgotPassword = authMode === 'forgot_password';

  return (
    <div className={dark ? 'app dark' : 'app light'}>
      <header className="header">
        <a
          className="brand"
          href="#home"
          onClick={() => {
            setSelected(null);
            setShowHistory(false);
          }}
        >
          <span className="brand-icon">
            <Sparkles size={19} />
          </span>
          <span>
            AI<span className="brand-accent">-Hub</span>
          </span>
        </a>

        <nav className="nav">
          <a
            href="#home"
            onClick={() => {
              setSelected(null);
              setShowHistory(false);
            }}
          >
            Home
          </a>
          <a
            href="#categories"
            onClick={() => setShowHistory(false)}
          >
            Categories
          </a>
          <a
            href="#tools"
            onClick={() => setShowHistory(false)}
          >
            Explore tools
          </a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            title="Toggle theme"
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {!authLoading && session && (
            <button
              className="small-cta"
              onClick={openHistory}
              title="View your generation history"
            >
              <History size={16} />
              History
            </button>
          )}

          {authLoading ? (
            <span className="small-cta">Checking account...</span>
          ) : session ? (
            <button
              className="small-cta"
              onClick={handleLogout}
              title={session.user.email}
            >
              Logout
            </button>
          ) : (
            <button
              className="small-cta"
              onClick={() => openAuth('login')}
            >
              Login / Sign up
            </button>
          )}

          <button
            className="menu-btn"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

          <a className="small-cta" href="#tools">
            Explore tools <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {mobileMenu && (
        <div className="mobile-nav">
          <a
            href="#home"
            onClick={() => {
              setSelected(null);
              setShowHistory(false);
              setMobileMenu(false);
            }}
          >
            Home
          </a>
          <a
            href="#categories"
            onClick={() => {
              setShowHistory(false);
              setMobileMenu(false);
            }}
          >
            Categories
          </a>
          <a
            href="#tools"
            onClick={() => {
              setShowHistory(false);
              setMobileMenu(false);
            }}
          >
            Explore tools
          </a>

          {session && (
            <button
              className="small-cta"
              onClick={openHistory}
            >
              <History size={16} />
              History
            </button>
          )}
        </div>
      )}

      {showAuth && (
        <div style={authStyles.overlay}>
          <div style={authStyles.card}>
            <button
              type="button"
              onClick={() => setShowAuth(false)}
              style={authStyles.close}
              aria-label="Close authentication"
            >
              <X size={22} />
            </button>

            <div style={authStyles.logo}>
              <Sparkles size={28} />
            </div>

            <h2 style={authStyles.title}>
              {authMode === 'login'
                ? 'Welcome back!'
                : authMode === 'register'
                  ? 'Create your account'
                  : authMode === 'forgot_password'
                    ? 'Reset your password'
                    : 'Choose a new password'}
            </h2>

            <p style={authStyles.subtitle}>
              {authMode === 'login'
                ? 'Log in to continue using AI-Hub.'
                : authMode === 'register'
                  ? 'Join AI-Hub and explore AI-powered tools.'
                  : authMode === 'forgot_password'
                    ? 'Enter your registered email. We will send you a password reset link.'
                    : 'Enter a new password for your AI-Hub account.'}
            </p>

            <form onSubmit={handleAuth} style={authStyles.form}>
              {authMode === 'register' && (
                <input
                  type="text"
                  placeholder="Full name"
                  value={authName}
                  onChange={e => setAuthName(e.target.value)}
                  required
                  style={authStyles.input}
                />
              )}

              {!isUpdatePassword && (
                <input
                  type="email"
                  placeholder="Email address"
                  value={authEmail}
                  onChange={e => setAuthEmail(e.target.value)}
                  required
                  style={authStyles.input}
                />
              )}

              {!isForgotPassword && (
                <input
                  type="password"
                  placeholder={
                    isUpdatePassword
                      ? 'New password (minimum 6 characters)'
                      : 'Password (minimum 6 characters)'
                  }
                  value={authPassword}
                  onChange={e => setAuthPassword(e.target.value)}
                  minLength={6}
                  required
                  style={authStyles.input}
                />
              )}

              {authMode === 'login' && (
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('forgot_password');
                    setAuthError('');
                    setAuthMessage('');
                    setAuthPassword('');
                  }}
                  style={authStyles.forgotButton}
                >
                  Forgot password?
                </button>
              )}

              {authError && (
                <p style={authStyles.error}>{authError}</p>
              )}

              {authMessage && (
                <p style={authStyles.success}>{authMessage}</p>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {authSubmitting
                  ? 'Please wait...'
                  : authMode === 'login'
                    ? 'Login'
                    : authMode === 'register'
                      ? 'Create account'
                      : authMode === 'forgot_password'
                        ? 'Send reset link'
                        : 'Update password'}
              </button>
            </form>

            {!isUpdatePassword && (
              <p style={authStyles.switchText}>
                {isForgotPassword
                  ? 'Remember your password?'
                  : authMode === 'login'
                    ? "Don't have an account?"
                    : 'Already have an account?'}
                {' '}
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode(
                      isForgotPassword ? 'login' :
                        authMode === 'login' ? 'register' : 'login'
                    );
                    setAuthError('');
                    setAuthMessage('');
                    setAuthPassword('');
                  }}
                  style={authStyles.switchButton}
                >
                  {isForgotPassword
                    ? 'Back to Login'
                    : authMode === 'login'
                      ? 'Sign up'
                      : 'Login'}
                </button>
              </p>
            )}
          </div>
        </div>
      )}

      {authMessage && !showAuth && (
        <div style={authStyles.notice}>
          {authMessage}
          <button
            onClick={() => setAuthMessage('')}
            style={authStyles.noticeClose}
            aria-label="Dismiss message"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <main id="home">
        {showHistory ? (
          <section className="tools-section history-section">
            <button
              className="back"
              onClick={() => {
                setShowHistory(false);
                setSelected(null);
              }}
            >
              <ArrowLeft size={16} />
              Back to home
            </button>

            <div className="section-heading">
              <div>
                <span className="eyebrow">YOUR PERSONAL LIBRARY</span>
                <h2>
                  Generation <span>History</span>
                </h2>
                <p className="muted">
                  View and manage your previous AI generations.
                </p>
              </div>

              <button
                className="filter-reset"
                onClick={fetchHistory}
                disabled={historyLoading}
              >
                {historyLoading ? 'Refreshing...' : 'Refresh history'}
              </button>
            </div>

            {historyError && (
              <div className="empty">
                {historyError}
              </div>
            )}

            {historyLoading ? (
              <div className="empty">
                <Clock size={22} />
                <p>Loading your generation history...</p>
              </div>
            ) : historyItems.length === 0 && !historyError ? (
              <div className="empty">
                <History size={30} />
                <h3>No history yet</h3>
                <p>
                  Your AI-generated content will appear here after you use a tool.
                </p>
              </div>
            ) : (
              <div className="history-list">
                {historyItems.map(item => (
                  <article className="history-card" key={item.id}>
                    <div className="history-card-header">
                      <div>
                        <span className="eyebrow">
                          {item.category || 'AI Tool'}
                        </span>
                        <h3>{item.tool_name}</h3>
                        <p className="history-date">
                          <Clock size={14} />
                          {new Date(item.created_at).toLocaleString()}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="icon-btn history-delete"
                        title="Delete history"
                        onClick={() => deleteHistory(item.id)}
                        disabled={deletingHistoryId === item.id}
                      >
                        {deletingHistoryId === item.id
                          ? '...'
                          : <Trash2 size={17} />}
                      </button>
                    </div>

                    <div className="history-prompt">
                      <strong>Prompt</strong>
                      <p>{item.prompt}</p>
                    </div>

                    {expandedHistoryId === item.id ? (
                      <div className="history-response">
                        <strong>AI response</strong>
                        <pre>{item.response}</pre>
                        <button
                          className="secondary"
                          onClick={() =>
                            navigator.clipboard?.writeText(item.response)
                          }
                        >
                          Copy response
                        </button>
                      </div>
                    ) : (
                      <button
                        className="secondary history-view"
                        onClick={() => setExpandedHistoryId(item.id)}
                      >
                        View full response
                        <ChevronRight size={16} />
                      </button>
                    )}

                    {expandedHistoryId === item.id && (
                      <button
                        className="secondary history-view"
                        onClick={() => setExpandedHistoryId(null)}
                      >
                        Hide response
                      </button>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        ) : selected ? (
          <section className="tool-workspace">
            <button
              className="back"
              onClick={() => setSelected(null)}
            >
              ← Back to tools
            </button>

            <div className="workspace-card">
              <div className={`tool-icon ${selected.color}`}>
                {selected.icon}
              </div>

              <span className="eyebrow">{selected.category}</span>
              <h1>{selected.name}</h1>
              <p>{descriptions[selected.name]}</p>

              <label htmlFor="tool-input">Your prompt</label>

              <textarea
                id="tool-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={`Tell ${selected.name} what you'd like to create...`}
                rows={6}
              />

              <div className="character-count">
                {input.length} characters
              </div>

              <button
                className="primary"
                onClick={generate}
                disabled={loading}
              >
                <WandSparkles size={18} />
                {loading ? 'Generating...' : 'Generate'}
                <ArrowUpRight size={16} />
              </button>

              {output && (
                <div className="result">
                  <h3>AI response</h3>
                  <pre>{output}</pre>
                  <button
                    className="secondary"
                    onClick={() =>
                      navigator.clipboard?.writeText(output)
                    }
                  >
                    Copy response
                  </button>
                </div>
              )}

              <p className="note">
                Powered by AI-Hub and Groq AI.
                {session
                  ? ' Your generation will be saved to your account history.'
                  : ' Log in to save your generation history.'}
              </p>
            </div>
          </section>
        ) : (
          <>
            <section className="hero">
              <div className="hero-glow"></div>

              <div className="eyebrow">
                <span className="eyebrow-dot"></span>
                YOUR ALL-IN-ONE AI DESTINATION
              </div>

              <h1>
                One hub. <span>Limitless AI.</span>
              </h1>

              <p className="hero-copy">
                Discover powerful AI tools to create, learn, work and
                bring your ideas to life — all in one place.
              </p>

              <div className="hero-search">
                <Search size={19} />
                <input
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value);
                    setActiveCategory('All tools');
                  }}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      document.getElementById('tools')?.scrollIntoView({
                        behavior: 'smooth'
                      });
                    }
                  }}
                  placeholder="Search 80+ AI tools..."
                />
                <kbd>⌕</kbd>
              </div>

              <div className="hero-bottom">
                <span><Zap size={15} /> 80+ AI-powered tools</span>
                <span><Bot size={15} /> 8 categories</span>
                <span><Star size={15} /> Built for everyone</span>
              </div>

              <div className="hero-orbit">
                <div className="orbit-center">
                  <Sparkles size={38} />
                </div>
                <span className="orbit-chip chip1">✍️ Writing</span>
                <span className="orbit-chip chip2">🎨 Design</span>
                <span className="orbit-chip chip3">📈 Business</span>
                <span className="orbit-chip chip4">🎓 Learning</span>
                <span className="orbit-chip chip5">⚡ Productivity</span>
              </div>
            </section>

            <section className="categories-section" id="categories">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">EXPLORE BY CATEGORY</span>
                  <h2>
                    Find the right tool for <span>every task.</span>
                  </h2>
                </div>

                <a href="#tools" className="text-link">
                  All tools <ChevronRight size={16} />
                </a>
              </div>

              <div className="category-grid">
                {categories.map(c => (
                  <button
                    key={c.name}
                    className={`category-card ${c.color} ${
                      activeCategory === c.name ? 'active' : ''
                    }`}
                    onClick={() => {
                      setActiveCategory(c.name);
                      setQuery('');
                      document
                        .getElementById('tools')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span className="category-emoji">{c.icon}</span>
                    <span className="category-name">{c.name}</span>
                    <span className="category-desc">{c.desc}</span>
                    <span className="category-count">
                      {c.tools.length} tools <ArrowUpRight size={14} />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="tools-section" id="tools">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">THE TOOL DIRECTORY</span>
                  <h2>
                    {activeCategory === 'All tools'
                      ? 'Explore AI tools'
                      : activeCategory}
                  </h2>
                  <p className="muted">
                    Pick a tool and start creating.
                  </p>
                </div>

                <button
                  className="filter-reset"
                  onClick={() => {
                    setActiveCategory('All tools');
                    setQuery('');
                  }}
                >
                  View all
                </button>
              </div>

              <div className="tool-filter">
                <Search size={17} />
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Filter tools..."
                />
                <span>{filtered.length} tools</span>
              </div>

              <div className="tool-grid">
                {filtered.map(t => (
                  <button
                    key={t.name}
                    className="tool-card"
                    onClick={() => choose(t)}
                  >
                    <div className={`tool-icon ${t.color}`}>
                      {t.icon}
                    </div>

                    <div className="tool-card-text">
                      <h3>{t.name}</h3>
                      <p>{descriptions[t.name]}</p>
                      <span className="tool-category">
                        {t.category}
                      </span>
                    </div>

                    <ArrowUpRight
                      className="tool-arrow"
                      size={17}
                    />
                  </button>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="empty">
                  No tools found. Try a different search.
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <footer>
        <a
          className="brand"
          href="#home"
          onClick={() => {
            setSelected(null);
            setShowHistory(false);
          }}
        >
          <span className="brand-icon">
            <Sparkles size={16} />
          </span>
          <span>
            AI<span className="brand-accent">-Hub</span>
          </span>
        </a>

        <span>One hub. Limitless AI.</span>
        <span>AI-Hub · Powered by Groq AI</span>
      </footer>
    </div>
  );
}

const authStyles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 1000,
    background: 'rgba(0,0,0,0.72)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  card: {
    position: 'relative',
    width: '100%',
    maxWidth: '420px',
    background: '#151525',
    color: '#ffffff',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '20px',
    padding: '35px',
    boxShadow: '0 25px 80px rgba(0,0,0,0.4)'
  },
  close: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    border: 'none',
    background: 'transparent',
    color: '#ffffff',
    cursor: 'pointer'
  },
  logo: {
    width: '55px',
    height: '55px',
    borderRadius: '15px',
    background: 'linear-gradient(135deg,#7657ff,#bb5cff)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px'
  },
  title: {
    fontSize: '25px',
    margin: '0 0 8px'
  },
  subtitle: {
    color: '#aaaabe',
    marginBottom: '25px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '14px',
    borderRadius: '9px',
    border: '1px solid #414158',
    background: '#222236',
    color: '#ffffff',
    fontSize: '15px'
  },
  error: {
    color: '#ff7777',
    fontSize: '14px',
    margin: 0
  },
  success: {
    color: '#69e6a5',
    fontSize: '14px',
    lineHeight: 1.5
  },
  switchText: {
    textAlign: 'center',
    color: '#aaaabe',
    marginTop: '22px',
    fontSize: '14px'
  },
  switchButton: {
    border: 'none',
    background: 'transparent',
    color: '#ad91ff',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  forgotButton: {
    alignSelf: 'flex-end',
    border: 'none',
    background: 'transparent',
    color: '#ad91ff',
    cursor: 'pointer',
    fontWeight: 'bold',
    padding: '0',
    fontSize: '14px'
  },
  notice: {
    position: 'fixed',
    top: '85px',
    right: '20px',
    zIndex: 900,
    maxWidth: '380px',
    padding: '14px 18px',
    borderRadius: '10px',
    background: '#183c2c',
    color: '#a6f5c8',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  noticeClose: {
    border: 'none',
    background: 'transparent',
    color: '#a6f5c8',
    cursor: 'pointer'
  }
};

createRoot(document.getElementById('root')).render(<App />);
