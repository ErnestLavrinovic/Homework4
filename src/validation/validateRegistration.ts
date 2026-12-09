type RegistrationInput = {
    username: string;
    email: string
    password: string;
    confirmPassword: string;
};

export function validateRegistration({
    username,
    email,
    password,
    confirmPassword,
}: RegistrationInput): string | null {
    if (!username.trim()) {
        return "Įveskite vartotojo vardą.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return 'Įvesk tinkamą el. pašto adresą.';
    }

    if (password.length < 6) {
        return 'Slaptažodį turi sudaryti bent 6 simboliai.';
    }

    if (password !== confirmPassword) {
        return 'Slaptažodžiai nesutampa.';
    }

    return null;
}