import React, {useEffect, useRef, useState} from 'react';

// Icons as inline SVG to avoid dependency issues
const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
    const API_URL = "https://api.prod.autoinsync.com/v1/contact"; // Hardcode or use env var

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
            script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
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
                        theme: 'light' // Force light for this white background
                    });
                } catch (e) {
                    console.warn("Turnstile render error:", e);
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
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    message,
                    cfToken: ENABLE_TURNSTILE ? turnstileToken : undefined
                })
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
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 shadow-2xl rounded-xl overflow-hidden bg-white mx-auto my-12">

            {/* Left Column: Info/Branding */}
            <div className="p-8 bg-blue-600 text-white flex flex-col justify-between h-full min-h-[300px]">
                <div>
                    <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center mb-6">
                        <MailIcon />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">Get In Touch</h2>
                    <p className="text-blue-100 text-sm leading-relaxed">
                        We're here to help you simplify compliance. Fill out the form or reach us directly via email.
                    </p>
                </div>
                <div className="mt-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-2">Support Email</p>
                    <a href="mailto:support@autoinsync.com" className="flex items-center font-medium hover:text-blue-100 transition-colors">
                        support@autoinsync.com
                    </a>
                </div>
            </div>

            {/* Right Column: Form */}
            <div className="p-8">
                {success ? (
                    <div className="h-full flex flex-col justify-center items-center text-center py-10">
                        <div className="w-16 h-16 mx-auto text-green-600 bg-green-50 rounded-full flex items-center justify-center mb-6">
                            <CheckIcon />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Message Sent!</h2>
                        <p className="mt-2 text-slate-600">
                            We received your request and will follow up shortly at <span className="font-semibold">{email}</span>.
                        </p>
                        <a href="/" className="mt-8 inline-block bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                            Back to Home
                        </a>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <h3 className="text-xl font-bold text-slate-900 md:hidden">Send a Message</h3>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                placeholder="Jane Doe"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Your Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="you@example.com"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                            <textarea
                                id="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                                rows="4"
                                placeholder="How can we help you?"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-all"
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
                            className={`w-full py-3 px-4 rounded-lg font-bold text-white transition-all shadow-md
                                ${isButtonDisabled
                                ? 'bg-slate-300 cursor-not-allowed shadow-none'
                                : 'bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5'
                            }
                            `}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}