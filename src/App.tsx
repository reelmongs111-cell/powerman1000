/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { BrandAndValuesSection } from './components/BrandAndValuesSection';
import { HealthCategoriesSection } from './components/HealthCategoriesSection';
import { PromiseAndLifestyleSection } from './components/PromiseAndLifestyleSection';
import { FaqAndContactSection } from './components/FaqAndContactSection';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F5F0] text-[#18202A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#132033] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F7F5F0]"
      >
        본문 바로가기
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <ProductsSection />
        <BrandAndValuesSection />
        <HealthCategoriesSection />
        <PromiseAndLifestyleSection />
        <FaqAndContactSection />
      </main>
    </div>
  );
}
