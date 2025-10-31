import React from 'react';
import Header from './components/Header';
import InfoCard from './components/InfoCard';
import VariableTable from './components/VariableTable';
import { Variable } from './types';

const App: React.FC = () => {

  const businessStatement = `
    The Thai banking sector serves as the circulatory system of one of Southeast Asia's most dynamic economies. It is a highly concentrated industry, dominated by a few major players, making it a powerful proxy for the nation's overall economic health, investor sentiment, and monetary policy direction. Analyzing this sector provides a high-conviction lens into macroeconomic trends, capital flows, and consumer behavior in Thailand. For investors and strategists, understanding the drivers of banking performance is not just about a single industry; it's about gaining a strategic advantage in predicting the trajectory of the entire Thai market.
  `;

  const researchImplications = `
    This analysis has significant implications for various stakeholders. For portfolio managers, it enables the construction of robust hedging strategies and alpha-generation models by identifying leading indicators of banking stock performance. For corporate strategists, it offers insights into credit conditions and the cost of capital, informing investment and expansion decisions. For policymakers and regulators, tracking these variables provides a real-time dashboard on financial stability and the effectiveness of monetary interventions. Ultimately, this research transforms raw data into actionable intelligence for risk management and strategic forecasting in the Thai financial landscape.
  `;

  const variables: Variable[] = [
    {
      name: 'Thai Banking Sector (Proxy)',
      ticker: 'BBL.BK',
      description: 'Using Bangkok Bank (BBL.BK) as a key proxy for the overall health and performance of the Thai banking industry.',
    },
    {
      name: 'SET Index',
      ticker: '^SET.BK',
      description: 'The Stock Exchange of Thailand Index represents the broader market sentiment and economic health of Thailand.',
    },
    {
      name: 'S&P 500 Index',
      ticker: '^GSPC',
      description: 'A key benchmark for global investor risk appetite. A rising S&P 500 often indicates a "risk-on" environment, which can drive capital flows into emerging markets like Thailand.',
    },
    {
      name: 'Thai Baht to US Dollar Exchange Rate',
      ticker: 'THB=X',
      description: 'The THB/USD exchange rate impacts foreign investment flows, trade balance, and can affect banks with international operations.',
    },
    {
      name: 'Crude Oil (Brent)',
      ticker: 'BZ=F',
      description: 'Oil prices are a key indicator of global economic activity and can influence inflation and business costs in Thailand.',
    },
    {
      name: 'Thai 10-Year Government Bond Yield',
      ticker: 'N/A',
      description: 'The long-term risk-free rate, which is a benchmark for lending rates and influences net interest margins for banks.',
      sourceUrl: 'https://www.investing.com/rates-bonds/thailand-10-year-bond-yield-historical-data'
    },
    {
      name: 'Thai 1-Year Government Bond Yield',
      ticker: 'N/A',
      description: 'Represents short-term borrowing costs and investor expectations on near-term economic conditions and monetary policy.',
      sourceUrl: 'https://www.investing.com/rates-bonds/thailand-1-year-bond-yield-historical-data'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <InfoCard title="Business Statement">
            <p className="text-gray-400 leading-relaxed">{businessStatement}</p>
          </InfoCard>
          <InfoCard title="Research Implications">
            <p className="text-gray-400 leading-relaxed">{researchImplications}</p>
          </InfoCard>
        </div>
        <VariableTable variables={variables} />
      </main>
      <footer className="text-center py-4 mt-8 text-gray-500 text-sm">
        <p>Developed by a world-class senior frontend engineer and financial modeling expert.</p>
      </footer>
    </div>
  );
};

export default App;