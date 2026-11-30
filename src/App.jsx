import React from 'react';
import SectionOne from './components/SectionOne';
import SectionTwo from './components/SectionTwo';
import SectionThree from './components/SectionThree';
import CrimeReport from './components/CrimeReport';

export default function App() {
  return (
    <main className="relative min-h-screen font-sans overflow-hidden">
      <SectionOne />
      <SectionTwo />
      <CrimeReport />
      <SectionThree />
    </main>
  );
}