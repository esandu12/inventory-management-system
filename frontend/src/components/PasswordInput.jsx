import { useState } from "react";

// Password field with a Show / Hide button
function PasswordInput({ value, onChange, minLength, autoComplete }) {
    const [visible, setVisible] = useState(false);

    return (
        <div className="password-field">
            <input
                type={visible ? "text" : "password"}
                value={value}
                onChange={onChange}
                minLength={minLength}
                autoComplete={autoComplete}
                required
            />
            <button type="button" className="password-toggle" onClick={() => setVisible(!visible)}>
                {visible ? "Hide" : "Show"}
            </button>
        </div>
    );
}

export default PasswordInput;
