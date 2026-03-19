import { useState, useEffect, useRef } from 'preact/hooks';

// Icons as inline SVG to avoid dependency issues
const MailIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 20 20"
        fill="currentColor"
    >
        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
    </svg>
);

const CheckIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

export default function ContactForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // --- CONFIGURATION ---
    // In Astro, use import.meta.env.PROD or specific vars
    const ENABLE_TURNSTILE = import.meta.env.PROD;
    const SITE_KEY = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';
    const API_URL = import.meta.env.PUBLIC_API_URL || 'https://api.autoinsync.com/v1/contact';

    // --- TURNSTILE STATE ---
    const [turnstileToken, setTurnstileToken] = useState('');
    const turnstileRef = useRef(null);
    const widgetId = useRef(null);

    // --- TURNSTILE INITIALIZATION ---
    useEffect(() => {
        if (!ENABLE_TURNSTILE) return;

        const scriptId = 'cf-turnstile-script';
        let script = document.getElementById(scriptId);

        if (!script) {
            script = document.createElement('script');
            script.id = scriptId;
            script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
            script.async = true;
            script.defer = true;
            document.body.appendChild(script);
        }

        const renderWidget = () => {
            if (window.turnstile && turnstileRef.current && !widgetId.current) {
                try {
                    widgetId.current = window.turnstile.render(turnstileRef.current, {
                        sitekey: SITE_KEY,
                        callback: (token) => {
                            setTurnstileToken(token);
                            setError('');
                        },
                        'expired-callback': () => setTurnstileToken(''),
                        'error-callback': () => {
                            setError('Security check failed. Please refresh.');
                            setTurnstileToken('');
                        },
                        theme: 'light', // Force light for this white background
                    });
                } catch (e) {
                    console.warn('Turnstile render error:', e);
                }
            }
        };

        if (window.turnstile) {
            renderWidget();
        } else {
            script.addEventListener('load', renderWidget);
        }

        return () => {
            // Cleanup if needed, though usually fine to leave in single page
        };
    }, [ENABLE_TURNSTILE]);

    const validate = () => {
        if (!name.trim() || !email.trim() || !message.trim()) {
            setError('All fields are required.');
            return false;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email address.');
            return false;
        }
        if (ENABLE_TURNSTILE && !turnstileToken) {
            setError('Please complete the security check.');
            return false;
        }
        setError('');
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    email,
                    message,
                    cfToken: ENABLE_TURNSTILE ? turnstileToken : undefined,
                }),
            });

            if (!response.ok) {
                const data = await response.json().catch(() => ({}));
                throw new Error(data.message || 'Failed to send message.');
            }

            setSuccess(true);
        } catch (err) {
            console.error(err);
            setError(err.message || 'An unknown error occurred. Please try again.');

            // Reset Turnstile on failure
            if (ENABLE_TURNSTILE && window.turnstile && widgetId.current) {
                window.turnstile.reset(widgetId.current);
                setTurnstileToken('');
            }
        } finally {
            setLoading(false);
        }
    };

    const isButtonDisabled = (ENABLE_TURNSTILE && !turnstileToken) || loading;

    return (
        <div className="mx-auto my-12 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-xl bg-white shadow-2xl md:grid-cols-2">
            {/* Left Column: Info/Branding */}
            <div className="flex h-full min-h-[300px] flex-col justify-between bg-blue-600 p-8 text-white">
                <div>
                    <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                        <MailIcon />
                    </div>
                    <h2 className="mb-4 text-2xl font-bold">Get In Touch</h2>
                    <p className="text-sm leading-relaxed text-blue-100">
                        We're here to help you simplify compliance. Fill out the form or reach us
                        directly via email.
                    </p>
                </div>
                <div className="mt-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-200">
                        Support Email
                    </p>
                    <a
                        href="mailto:support@autoinsync.com"
                        className="flex items-center font-medium transition-colors hover:text-blue-100"
                    >
                        support@autoinsync.com
                    </a>
                </div>
            </div>

            {/* Right Column: Form */}
            <div className="p-8">
                {success ? (
                    <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                            <CheckIcon />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Message Sent!</h2>
                        <p className="mt-2 text-slate-600">
                            We received your request and will follow up shortly at{' '}
                            <span className="font-semibold">{email}</span>.
                        </p>
                        <a
                            href="/"
                            className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-2 font-bold text-white transition-colors hover:bg-blue-700"
                        >
                            Back to Home
                        </a>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <h3 className="text-xl font-bold text-slate-900 md:hidden">
                            Send a Message
                        </h3>

                        {error && (
                            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        <div>
                            <label
                                htmlFor="name"
                                className="mb-1 block text-sm font-medium text-slate-700"
                            >
                                Your Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                placeholder="Jane Doe"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-1 block text-sm font-medium text-slate-700"
                            >
                                Your Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="you@example.com"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="mb-1 block text-sm font-medium text-slate-700"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                                rows="4"
                                placeholder="How can we help you?"
                                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Turnstile Widget Container */}
                        {ENABLE_TURNSTILE && (
                            <div className="min-h-[65px]">
                                <div ref={turnstileRef}></div>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isButtonDisabled}
                            className={`w-full rounded-lg px-4 py-3 font-bold text-white shadow-md transition-all ${
                                isButtonDisabled
                                    ? 'cursor-not-allowed bg-slate-300 shadow-none'
                                    : 'bg-blue-600 hover:-translate-y-0.5 hover:bg-blue-700'
                            } `}
                        >
                            {loading ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
