// Shared frame for the Sign in and Create account pages
function AuthShell({ title, subtitle, children, footer }) {
    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-logo">
                    <div className="logo-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                            <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
                            <path d="M3 7l9 5 9-5M12 12v10" />
                        </svg>
                    </div>
                    <div>
                        <strong>Inventory Management System</strong>
                        <span>Product and stock control</span>
                    </div>
                </div>

                <div className="auth-card">
                    <h1>{title}</h1>
                    <p className="auth-subtitle">{subtitle}</p>
                    {children}
                </div>

                {footer && <div className="auth-footer">{footer}</div>}

                <p className="auth-copyright">© {new Date().getFullYear()} Inventory Management System</p>
            </div>
        </div>
    );
}

export default AuthShell;
