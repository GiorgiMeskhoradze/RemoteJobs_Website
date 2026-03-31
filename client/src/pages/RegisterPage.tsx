import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import { Mail, Lock, User, Phone, ArrowRight, Globe, ChevronDown } from 'lucide-react';
import { useStore } from '@/store/useStore';

// ─── Styled Select ────────────────────────────────────────────
function StyledSelect({
  icon: Icon,
  value,
  onChange,
  required,
  className = '',
  children,
}: {
  icon?: React.ElementType;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative ${className}`}>
      {Icon && (
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={`w-full appearance-none cursor-pointer rounded-[20px] border border-input bg-card text-foreground
          h-11 text-sm transition-colors
          focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
          ${Icon ? 'pl-10 pr-10' : 'px-4 pr-10'}
          [&>option]:bg-card [&>option]:text-foreground
        `}
      >
        {children}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
    </div>
  );
}

// ─── Field Wrapper ───────────────────────────────────────────
function Field({
  label,
  children,
  className = '',
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

// ─── Input with Icon ─────────────────────────────────────────
function IconInput({
  icon: Icon,
  type = 'text',
  placeholder,
  value,
  onChange,
  required,
}: {
  icon: React.ElementType;
  type?: string;
  placeholder: string;
  value?: string;
  onChange?: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="w-full rounded-[20px] border border-input bg-card text-foreground
          h-11 pl-10 pr-4 text-sm transition-colors placeholder:text-muted-foreground
          focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
        required={required}
      />
    </div>
  );
}

// ─── Framer Motion Variants ─────────────────────────────────
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// ─── Main Component ─────────────────────────────────────────
export default function RegisterPage() {
  const { login } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+995');
  const [country, setCountry] = useState('');
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [gender, setGender] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      id: '1',
      fullName: name || 'New User',
      email: email || 'user@example.com',
      phone: `${countryCode} ${phone}`,
      country,
    });
    navigate('/');
  };

  const days = Array.from({ length: 31 }, (_, i) => String(i + 1));
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => String(currentYear - i));

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8 sm:py-12">
      <motion.div
        className="w-full max-w-lg"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Create Account
          </h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">
            Join RemoteEU and find your next opportunity
          </p>
        </motion.div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name + Email */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Name">
              <IconInput icon={User} placeholder="John Doe" value={name} onChange={setName} required />
            </Field>
            <Field label="Email">
              <IconInput icon={Mail} type="email" placeholder="john@example.com" value={email} onChange={setEmail} required />
            </Field>
          </motion.div>

          {/* Phone */}
          <motion.div variants={itemVariants}>
            <Field label="Phone Number">
              <div className="flex gap-2">
                <StyledSelect
                  value={countryCode}
                  onChange={setCountryCode}
                  className="w-28 sm:w-32 shrink-0"
                >
                  <option value="+995">+995 GE</option>
                  <option value="+44">+44 UK</option>
                  <option value="+33">+33 FR</option>
                  <option value="+49">+49 DE</option>
                  <option value="+34">+34 ES</option>
                  <option value="+39">+39 IT</option>
                  <option value="+31">+31 NL</option>
                  <option value="+48">+48 PL</option>
                </StyledSelect>
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 min-w-0 rounded-[20px] border border-input bg-card text-foreground
                    h-11 px-4 text-sm transition-colors placeholder:text-muted-foreground
                    focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  required
                />
              </div>
            </Field>
          </motion.div>

          {/* Country */}
          <motion.div variants={itemVariants}>
            <Field label="Country">
              <StyledSelect icon={Globe} value={country} onChange={setCountry} required>
                <option value="">Select your country</option>
                <option value="GE">Georgia</option>
                <option value="DE">Germany</option>
                <option value="FR">France</option>
                <option value="ES">Spain</option>
                <option value="GB">United Kingdom</option>
                <option value="IT">Italy</option>
                <option value="NL">Netherlands</option>
                <option value="PL">Poland</option>
              </StyledSelect>
            </Field>
          </motion.div>

          {/* Date of Birth */}
          <motion.div variants={itemVariants}>
            <Field label="Date of Birth">
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <StyledSelect value={day} onChange={setDay} required>
                  <option value="">Day</option>
                  {days.map((d) => <option key={d} value={d}>{d}</option>)}
                </StyledSelect>
                <StyledSelect value={month} onChange={setMonth} required>
                  <option value="">Month</option>
                  {months.map((m, i) => <option key={m} value={String(i + 1)}>{m}</option>)}
                </StyledSelect>
                <StyledSelect value={year} onChange={setYear} required>
                  <option value="">Year</option>
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </StyledSelect>
              </div>
            </Field>
          </motion.div>

          {/* Gender */}
          <motion.div variants={itemVariants}>
            <Field label="Gender">
              <StyledSelect icon={User} value={gender} onChange={setGender} required>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-binary</option>
                <option value="prefer-not">Prefer not to say</option>
              </StyledSelect>
            </Field>
          </motion.div>

          {/* Passwords */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Password">
              <IconInput icon={Lock} type="password" placeholder="Password" value={password} onChange={setPassword} required />
            </Field>
            <Field label="Confirm Password">
              <IconInput icon={Lock} type="password" placeholder="Confirm password" value={confirmPassword} onChange={setConfirmPassword} required />
            </Field>
          </motion.div>

          {/* Submit */}
          <motion.div variants={itemVariants}>
            <button
              type="submit"
              className="w-full h-11 rounded-[20px] bg-[hsl(var(--accent))] text-primary-foreground font-medium text-sm
                flex items-center justify-center gap-2
                hover:bg-[hsl(var(--accent)/0.9)] transition-colors
                focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              Create Account
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}
