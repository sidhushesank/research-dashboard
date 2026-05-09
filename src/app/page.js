"use client";
import { useState } from 'react';

export default function ResearchCallChecklistDashboard() {
  const [showLogin, setShowLogin] = useState(true);

  if (showLogin) {
    return <LoginScreen onLoginSuccess={() => setShowLogin(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-8">
          <div>
            <h1 className="text-4xl font-extrabold tracking-wide text-[#0b4fa3]">
              AM<span className="text-[#4ea3ff]">STAT</span>
            </h1>
            <p className="text-xs text-gray-500 -mt-1">A CAMP Company</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#0d2f66]">
              Research Call - Checklist
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="text-center cursor-pointer">
            <div className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-lg">
              ↻
            </div>
            <p className="text-sm mt-1">Reset</p>
          </div>

          <div className="text-center cursor-pointer">
            <div className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-lg">
              i
            </div>
            <p className="text-sm mt-1">Help</p>
          </div>

          <div className="flex items-center gap-3 border-l pl-6">
            <div className="w-12 h-12 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-lg">
              AN
            </div>

            <div>
              <p className="font-semibold text-gray-700">Analyst Name</p>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-[260px] bg-[#f7f8fc] border-r border-gray-200 flex flex-col justify-between relative overflow-hidden">
          <div className="p-4 relative">
            <div className="absolute left-[34px] top-[60px] h-[240px] w-[2px] bg-gray-300"></div>

            <div className="space-y-3 relative z-10">
              <SidebarStep
                number="1"
                title="Pre-Call"
                subtitle="3 of 3 Verified"
                active
              />

              <SidebarStep
                number="2"
                title="In-Call"
                subtitle="Complete call to continue"
              />

              <SidebarStep
                number="3"
                title="Post-Call"
                subtitle="Notes & Summary"
              />
            </div>
          </div>

          <div className="bg-[#f5f7ff] rounded-2xl border border-[#d9e0ff] p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center text-xl">
                🤖
              </div>

              <h3 className="font-bold text-[#234]">Chatbot Assistance</h3>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              Ask me anything about process, policies or customer information.
            </p>

            <button className="w-full bg-white border border-[#3056d3] text-[#3056d3] py-3 rounded-xl font-semibold hover:bg-[#3056d3] hover:text-white transition-all">
              Open Chatbot
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Top Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-5 py-4 mb-6 flex items-center justify-between min-h-[90px] overflow-hidden">
            <div className="flex items-end gap-4 flex-1 min-w-0">
              <div className="flex flex-col w-[280px] shrink-0">
                <label className="text-sm text-gray-500 mb-2 font-medium">
                  Customer / Company
                </label>

                <input
                  type="text"
                  defaultValue="ABC Aviation Services LLC"
                  className="border border-gray-300 rounded-lg px-4 py-3 text-[#183b7a] font-bold text-[16px] outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>

              <div className="flex flex-col w-[170px] shrink-0">
                <label className="text-sm text-gray-500 mb-2 font-medium">
                  Date
                </label>

                <input
                  type="date"
                  defaultValue="2025-05-15"
                  className="border border-gray-300 rounded-lg px-3 py-3 text-[#183b7a] font-bold text-[15px] outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>

              <div className="flex flex-col w-[150px] shrink-0">
                <label className="text-sm text-gray-500 mb-2 font-medium">
                  Time
                </label>

                <input
                  type="time"
                  defaultValue="10:30"
                  className="border border-gray-300 rounded-lg px-3 py-3 text-[#183b7a] font-bold text-[15px] outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 ml-4 shrink-0">
              <button className="border border-[#3056d3] text-[#3056d3] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#3056d3] hover:text-white transition-all whitespace-nowrap text-sm">
                Clear Form
              </button>

              <button className="bg-[#0d46c2] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#0a399e] transition-all whitespace-nowrap shadow-md text-sm">
                Submit Form
              </button>
            </div>
          </div>

          {/* PRE CALL */}
          <SectionCard title="PRE-CALL" number="1" color="blue">
            <ChecklistRow
              label="1. Verify the Customer Address"
              value="Verified"
            />

            <ChecklistRow
              label="2. Verify the Customer Contacts (Names, Designations, Phone Numbers)"
              value="Verified"
            />

            <ChecklistRow
              label="3. Verify if all the aircraft are owned/operated by this company"
              value="Verified"
            />
          </SectionCard>

          {/* IN CALL */}
          <SectionCard title="IN-CALL" number="2" color="purple">
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                Call Status
              </label>

              <select className="w-[300px] border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-purple-500">
                <option>Call successful</option>
                <option>Customer unavailable</option>
                <option>Call rescheduled</option>
              </select>
            </div>

            <div className="space-y-4">
              <ChecklistRow
                label="1. Is the company information up to date?"
                value="Yes"
              />

              <ChecklistRow
                label="2. Are the company points of contact up to date?"
                value="Yes"
              />

              <ChecklistRow
                label="3. Have there been any changes in key management / ownership?"
                value="No"
              />

              <ChecklistRow
                label="4. Has the company name changed?"
                value="No"
              />

              <ChecklistRow
                label="5. Are all aircraft listed accurate?"
                value="Yes"
              />

              <ChecklistRow
                label="6. Are all aircraft still owned/operated by this company?"
                value="Yes"
              />

              <ChecklistRow
                label="7. Any new aircraft acquired?"
                value="No"
              />

              <ChecklistRow
                label="8. Any aircraft sold or disposed?"
                value="No"
              />

              <ChecklistRow
                label="9. Aircraft for sale?"
                value="Yes"
              />

              <ChecklistRow
                label="9a. Aircraft for sale verification status"
                value="Verified"
              />
            </div>
          </SectionCard>

          {/* POST CALL */}
          <SectionCard title="POST-CALL" number="3" color="green">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Notes
                </label>

                <textarea
                  rows={7}
                  defaultValue="Customer mentioned they have one aircraft under contract for sale.\nNew Director of Operations appointed in April 2025."
                  className="w-full border border-gray-300 rounded-xl p-4 resize-none outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <div className="mb-4">
                  <label className="block font-semibold text-gray-700 mb-2">
                    Did the customer mention any changes?
                  </label>

                  <select className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500">
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-2">
                    Change details
                  </label>

                  <textarea
                    rows={5}
                    defaultValue="1. New Director of Operations – John Smith\n2. One aircraft (N123AB) under contract for sale"
                    className="w-full border border-gray-300 rounded-xl p-4 resize-none outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Bottom Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            <button className="px-8 py-3 border border-[#3056d3] text-[#3056d3] rounded-xl font-semibold hover:bg-[#3056d3] hover:text-white transition-all">
              Save Draft
            </button>

            <button className="px-8 py-3 bg-[#0d46c2] text-white rounded-xl font-semibold hover:bg-[#0a399e] transition-all shadow-lg">
              Submit
            </button>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-[360px] bg-white border-l border-gray-200 flex flex-col">
          <div className="bg-[#0d46c2] text-white px-5 py-4 font-bold text-lg flex items-center justify-between">
            <span>Chatbot Assistance</span>
            <span>-</span>
          </div>

          <div className="p-5 flex-1 flex flex-col">
            <div className="flex items-start gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#ede8ff] flex items-center justify-center text-xl">
                🤖
              </div>

              <div>
                <p className="font-medium text-gray-700">
                  Hi! I'm your assistant.
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  How can I help you today?
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <ChatSuggestion text="What if customer didn't pick up?" />
              <ChatSuggestion text="How to handle aircraft for sale?" />
              <ChatSuggestion text="Create task – when & why?" />
              <ChatSuggestion text="Any other help" />
            </div>

            <div className="bg-white border border-gray-300 rounded-xl p-4 flex-1 overflow-hidden flex flex-col shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="font-bold text-[30px] text-[#1f2a44] leading-none">
                    Checklist Summary
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    Copy the text below and paste it in the Phoenix Notes.
                  </p>
                </div>
                <button className="text-xl">×</button>
              </div>

              <div className="flex-1 overflow-y-auto border border-gray-300 rounded-xl p-5 text-[14px] leading-7 text-gray-700 bg-white mt-4">
                <p className="font-bold">--- PRE-CALL ---</p>
                <p>1. Verify the Customer Address: Verified</p>
                <p>
                  2. Verify the Customer Contacts: Verified
                </p>
                <p>
                  3. Verify aircraft ownership/operations: Verified
                </p>

                <br />

                <p className="font-bold mt-3">--- IN-CALL ---</p>
                <p>Call Status: Call successful</p>
                <p>Company information up to date: Yes</p>
                <p>Aircraft for sale: Yes</p>
                <p>Aircraft sale verification: Verified</p>

                <br />

                <p className="font-bold mt-3">--- POST-CALL ---</p>
                <p>
                  Customer mentioned they have one aircraft under contract
                  for sale.
                </p>
                <p>New Director appointed in April 2025.</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-5">
                <button className="border border-[#3056d3] text-[#3056d3] py-3 rounded-lg font-semibold hover:bg-[#3056d3] hover:text-white transition-all">
                  Copy to Clipboard
                </button>

                <button className="bg-[#0d46c2] text-white py-3 rounded-lg font-semibold hover:bg-[#0a399e] transition-all">
                  Close
                </button>
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <input
                type="text"
                placeholder="Type your question..."
                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button className="bg-[#0d46c2] text-white px-5 rounded-xl hover:bg-[#0a399e] transition-all">
                ➤
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="bg-[#00338d] text-white text-center py-4 text-sm">
        © 2025 AMSTAT. All rights reserved.
      </footer>
    </div>
  );
}

function SidebarStep({ number, title, subtitle, active = false }) {
  return (
    <div
      className={`rounded-2xl border p-5 flex items-start gap-4 transition-all relative ${
        active
          ? 'bg-[#eef4ff] border-[#bdd0ff] shadow-sm'
          : 'bg-white border-gray-200'
      }`}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shrink-0 ${
          active ? 'bg-[#0d46c2]' : 'bg-gray-400'
        }`}
      >
        {number}
      </div>

      <div>
        <h3 className="font-bold text-[24px] leading-none text-[#223] mb-2">
          {title}
        </h3>
        <p className="text-[16px] text-gray-500 leading-5">{subtitle}</p>
      </div>
    </div>
  );
}

function InfoItem({ title, value }) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className="font-bold text-[#21407c]">{value}</p>
    </div>
  );
}

function SectionCard({ title, number, color, children }) {
  const styles = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    green: 'bg-green-50 border-green-200 text-green-700',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm mb-6 overflow-hidden">
      <div
        className={`px-5 py-4 border-b flex items-center gap-4 ${styles[color]}`}
      >
        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center font-bold border">
          {number}
        </div>

        <h2 className="text-xl font-bold">{title}</h2>
      </div>

      <div className="p-6">{children}</div>
    </div>
  );
}

function ChecklistRow({ label, value }) {
  return (
    <div className="grid grid-cols-[1fr_220px] gap-5 items-center py-1">
      <p className="text-gray-700 text-[15px] leading-6">{label}</p>

      <select className="border border-gray-300 rounded-md px-4 py-2.5 outline-none bg-white focus:ring-2 focus:ring-blue-500 text-[15px]">
        <option>{value}</option>
        <option>Yes</option>
        <option>No</option>
        <option>Verified</option>
        <option>Pending</option>
      </select>
    </div>
  );
}

function ChatSuggestion({ text }) {
  return (
    <button className="w-full border border-purple-300 rounded-xl px-4 py-3 text-left text-purple-700 font-medium hover:bg-purple-50 transition-all">
      {text}
    </button>
  );
}

function LoginScreen({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    if (email === 'admin@amstat.com' && password === 'admin123') {
      setError('');
      onLoginSuccess();
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-6">

      <div className="w-full max-w-[1500px] min-h-[850px] rounded-[36px] overflow-hidden bg-[#0f172a] border border-[#1f2a44] shadow-2xl grid lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative flex flex-col justify-between p-16 bg-gradient-to-br from-[#1d4ed8] via-[#1e3a8a] to-[#0b1120] overflow-hidden">

          {/* Background Glow */}
          <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative z-10">

            <h1 className="text-6xl font-black text-white tracking-wide">
              AMSTAT
            </h1>

            <p className="text-blue-100 text-xl mt-4 max-w-lg leading-9">
              Research Call Checklist & Aircraft Verification Dashboard
            </p>

          </div>

          <div className="relative z-10">

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/10 backdrop-blur border border-white/10 text-white mb-8">
              <span className="w-3 h-3 rounded-full bg-green-400" />
              Secure Enterprise Platform
            </div>

            <h2 className="text-white text-7xl font-black leading-[0.95] max-w-xl">
              Welcome
              <br />
              Back.
            </h2>

            <p className="text-blue-100 text-xl leading-10 mt-8 max-w-2xl">
              Manage research calls, checklist operations,
              aircraft ownership verification, customer updates
              and workflow tracking from one unified platform.
            </p>

          </div>

          <div className="relative z-10 flex gap-4">

            <div className="bg-white/10 backdrop-blur border border-white/10 rounded-2xl px-6 py-5">
              <h3 className="text-white text-3xl font-bold">2K+</h3>
              <p className="text-blue-100 mt-2">Research Calls</p>
            </div>

            <div className="bg-white/10 backdrop-blur border border-white/10 rounded-2xl px-6 py-5">
              <h3 className="text-white text-3xl font-bold">98%</h3>
              <p className="text-blue-100 mt-2">Accuracy Rate</p>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-[#111827] flex items-center justify-center p-16">

          <div className="w-full max-w-[520px]">

            <div className="mb-12">

              <h2 className="text-white text-5xl font-black">
                Sign In
              </h2>

              <p className="text-gray-400 text-xl mt-4 leading-8">
                Login to access your research dashboard
                and manage checklist workflows.
              </p>

            </div>

            {/* EMAIL */}
            <div className="mb-7">

              <label className="block text-gray-300 text-sm mb-3 font-medium">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@amstat.com"
                className="w-full h-[68px] rounded-2xl bg-[#1a2438] border border-[#2c3a57] px-5 text-white text-lg outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

            {/* PASSWORD */}
            <div className="mb-4">

              <label className="block text-gray-300 text-sm mb-3 font-medium">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-[68px] rounded-2xl bg-[#1a2438] border border-[#2c3a57] px-5 pr-16 text-white text-lg outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 text-xl"
                >
                  {showPassword ? '🙈' : '👁'}
                </button>

              </div>
            </div>

            {/* FORGOT */}
            <div className="flex justify-end mb-8">
              <button className="text-blue-400 hover:text-blue-300">
                Forgot Password?
              </button>
            </div>

            {/* ERROR */}
            {error && (
              <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-300 rounded-2xl px-5 py-4">
                {error}
              </div>
            )}

            {/* LOGIN BUTTON */}
            <button
              onClick={handleLogin}
              className="w-full h-[68px] rounded-2xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white text-xl font-bold hover:scale-[1.01] transition-all shadow-xl"
            >
              Login
            </button>

            {/* DEMO */}
            <div className="mt-8 bg-[#1a2438] border border-[#2c3a57] rounded-2xl p-5">

              <p className="text-white font-semibold mb-3">
                Demo Credentials
              </p>

              <p className="text-gray-300">
                Email: admin@amstat.com
              </p>

              <p className="text-gray-300">
                Password: admin123
              </p>

            </div>

            {/* SOCIAL */}
            <div className="mt-10">

              <div className="flex items-center gap-4 mb-6">

                <div className="flex-1 h-px bg-[#2c3a57]" />

                <span className="text-gray-500 text-sm">
                  CONTINUE WITH
                </span>

                <div className="flex-1 h-px bg-[#2c3a57]" />

              </div>

              <div className="grid grid-cols-2 gap-5">

                <button className="h-[60px] rounded-2xl bg-[#1a2438] border border-[#2c3a57] text-white hover:bg-[#22304d] transition-all">
                  Google
                </button>

                <button className="h-[60px] rounded-2xl bg-[#1a2438] border border-[#2c3a57] text-white hover:bg-[#22304d] transition-all">
                  Apple
                </button>

              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}