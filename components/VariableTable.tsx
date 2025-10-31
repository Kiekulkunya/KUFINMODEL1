
import React from 'react';
import { Variable } from '../types';

interface VariableTableProps {
  variables: Variable[];
}

const DownloadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const ExternalLinkIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
    <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
    <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
  </svg>
);


const VariableTable: React.FC<VariableTableProps> = ({ variables }) => {

  const generateYahooFinanceUrl = (ticker: string): string => {
    const startDate = new Date('2020-01-01T00:00:00Z');
    const endDate = new Date();

    const startTimestamp = Math.floor(startDate.getTime() / 1000);
    const endTimestamp = Math.floor(endDate.getTime() / 1000);

    const encodedTicker = encodeURIComponent(ticker);

    return `https://finance.yahoo.com/quote/${encodedTicker}/history?period1=${startTimestamp}&period2=${endTimestamp}&interval=1d&filter=history&frequency=1d&includeAdjustedClose=true`;
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-4 sm:p-6 border border-gray-700">
      <h2 className="text-2xl font-semibold text-white mb-4 border-b-2 border-gray-600 pb-2">Key Daily Variables (2020 - Present)</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-700/50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">
                Variable
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">
                Ticker
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">
                Justification
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">
                Data Source
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-700">
            {variables.map((variable) => (
              <tr key={variable.name} className="hover:bg-gray-700/50 transition-colors duration-200">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-white">{variable.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {variable.ticker !== 'N/A' ? (
                    <div className="text-sm text-gray-300 font-mono bg-gray-900 px-2 py-1 rounded-md inline-block">{variable.ticker}</div>
                  ) : (
                    <span className="text-sm text-gray-500 italic">N/A</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-gray-400 max-w-md">{variable.description}</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {variable.sourceUrl ? (
                    <a
                      href={variable.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-800 transition-transform transform hover:scale-105"
                    >
                      <ExternalLinkIcon />
                      View Source
                    </a>
                  ) : (
                    <a
                      href={generateYahooFinanceUrl(variable.ticker)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-gray-800 transition-transform transform hover:scale-105"
                    >
                      <DownloadIcon />
                      Download CSV
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VariableTable;