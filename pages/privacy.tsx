// components/PrivacyPolicy/PrivacyPolicy.tsx
'use client';

import { Fragment, useState } from 'react';
import { 
  CheckIcon, 
  ShieldCheckIcon, 
  UserGroupIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

interface Principle {
  title: string;
  description: string;
  color: string;
}

const PRINCIPLES: Principle[] = [
  {
    title: 'Lawfulness, Fairness, Transparency',
    description: 'Processed lawfully with clear legal basis.',
    color: 'purple'
  },
  {
    title: 'Data Minimisation',
    description: 'Only minimum necessary data collected.',
    color: 'green'
  },
  {
    title: 'Storage Limitation',
    description: 'Not retained longer than necessary.',
    color: 'blue'
  },
  {
    title: 'Integrity & Confidentiality',
    description: 'Security measures protect against unauthorized access, loss, or misuse.',
    color: 'orange'
  }
];

const SCOPE_ITEMS = [
  {
    icon: 'team',
    title: 'Internal Teams',
    description: 'Directors, employees, contractors, consultants'
  },
  {
    icon: 'platform',
    title: 'Digital Platforms',
    description: 'eMigrant and all company systems'
  },
  {
    icon: 'partners',
    title: 'Third Parties',
    description: 'Service providers and partners'
  }
];

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 py-16 space-y-12">
        {/* Policy Statement */}
        <PolicyStatementSection />
        
        {/* Purpose */}
        <PurposeSection />
        
        {/* Scope */}
        <ScopeSection />
        
        {/* Principles */}
        <PrinciplesSection />
        
        {/* Rights & Approval */}
        <RightsSection />
      </main>
      
      {/* CTA */}
      <ContactCTA />
    </div>
  );
}

function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Data Protection & GDPR Policy
        </h1>
        <p className="text-xl opacity-90 font-medium mb-8">
          Omfys Technologies UK Ltd
        </p>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
          <p className="text-lg leading-relaxed">
            Committed to protecting your privacy and security in accordance with 
            UK GDPR and Data Protection Act 2018.
          </p>
        </div>
      </div>
    </header>
  );
}

function PolicyStatementSection() {
  return (
    <section className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10">
      <div className="flex items-start space-x-4">
        <div className="w-10 h-10 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-blue-600 font-bold text-lg">1</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Policy Statement</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Omfys Technologies UK Ltd is committed to protecting the privacy and security 
            of personal data. We process personal information in accordance with applicable 
            data protection laws, including the UK General Data Protection Regulation and 
            the Data Protection Act 2018. Personal data is handled responsibly, 
            transparently, and securely across all operations and digital platforms.
          </p>
        </div>
      </div>
    </section>
  );
}

function PurposeSection() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl shadow-lg p-10 border border-indigo-100">
      <div className="flex items-start space-x-4">
        <div className="w-10 h-10 bg-indigo-100 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-indigo-600 font-bold text-lg">2</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Purpose</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <PurposeCard 
              title="Compliance & Protection"
              items={[
                'Ensure compliance with UK data protection legislation',
                'Protect personal data processed by the company'
              ]}
            />
            <PurposeCard 
              title="Clear Processes"
              items={[
                'Establish clear principles for data handling',
                'Promote transparency and accountability'
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PurposeCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/30 hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-lg text-gray-900 mb-4">{title}</h3>
      <ul className="space-y-3 text-gray-700">
        {items.map((item, index) => (
          <li key={index} className="flex items-start space-x-3">
            <span className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-white font-bold text-sm">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ScopeSection() {
  return (
    <section className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10">
      <div className="flex items-start space-x-4">
        <div className="w-10 h-10 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-green-600 font-bold text-lg">3</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Scope</h2>
          <p className="text-lg text-gray-600 mb-6">This policy applies to:</p>
          <div className="grid md:grid-cols-3 gap-6">
            {SCOPE_ITEMS.map((item, index) => (
              <ScopeItem key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ScopeItem({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl hover:shadow-md transition-all hover:-translate-y-1 group">
      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-blue-600 transition-colors">
        <CheckIcon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
}

function PrinciplesSection() {
  return (
    <section className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10">
      <div className="flex items-start space-x-4">
        <div className="w-10 h-10 bg-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-purple-600 font-bold text-lg">5</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Data Protection Principles</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {PRINCIPLES.map((principle, index) => (
              <PrincipleCard key={index} {...principle} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PrincipleCard({ title, description, color }: Principle) {
  return (
    <div className={`group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-${color}-50 to-${color}-100 p-6 rounded-2xl border border-${color}-100 hover:-translate-y-1 cursor-pointer`}>
      <h3 className={`font-bold text-xl text-${color}-900 mb-3 group-hover:text-${color}-700 transition-colors`}>
        {title}
      </h3>
      <p className="text-gray-700 leading-relaxed">{description}</p>
    </div>
  );
}

function RightsSection() {
  const rights = [
    'Right to access your data',
    'Request corrections',
    'Request deletion',
    'Data portability'
  ];

  return (
    <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16 px-8 rounded-3xl shadow-2xl">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Your Rights</h2>
            <ul className="space-y-3 text-lg">
              {rights.map((right, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">✓</span>
                  {right}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center md:text-left">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <p className="text-2xl font-bold mb-2">Approved by</p>
              <p className="text-xl opacity-90 mb-6">Board of Directors</p>
              <p className="text-lg opacity-75 mb-6">Omfys Technologies UK Ltd</p>
              <p className="text-sm opacity-60 border-t border-white/10 pt-6">
                Date: 18 Jan 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="mt-20 bg-blue-600 text-white py-12">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Questions about your data?</h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Contact our Data Protection Officer for assistance with rights requests 
          or policy inquiries.
        </p>
        <button className="bg-white text-blue-600 px-12 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Contact DPO
        </button>
      </div>
    </section>
  );
}
