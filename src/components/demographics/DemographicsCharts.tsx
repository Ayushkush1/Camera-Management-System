'use client';

import { useState } from 'react';
import { DemographicsResult, Age, Gender, Emotion, EthnicGroup } from '@/types';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

// Register the required components
ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title
);

interface DemographicsChartsProps {
    results: DemographicsResult[];
}

export default function DemographicsCharts({ results }: DemographicsChartsProps) {
    const [activeView, setActiveView] = useState<'charts' | 'table'>('charts');

    // Count occurrences for each category
    const genderCounts = countOccurrences(results, 'gender');
    const ageCounts = countOccurrences(results, 'age');
    const emotionCounts = countOccurrences(results, 'emotion');
    const ethnicityCounts = countOccurrences(results, 'ethnicity');

    // Chart data for genders
    const genderChartData = {
        labels: Object.keys(genderCounts),
        datasets: [
            {
                label: 'Gender Distribution',
                data: Object.values(genderCounts),
                backgroundColor: ['rgba(54, 162, 235, 0.6)', 'rgba(255, 99, 132, 0.6)'],
                borderColor: ['rgba(54, 162, 235, 1)', 'rgba(255, 99, 132, 1)'],
                borderWidth: 1,
            },
        ],
    };

    // Chart data for ages
    const ageChartData = {
        labels: Object.keys(ageCounts),
        datasets: [
            {
                label: 'Age Distribution',
                data: Object.values(ageCounts),
                backgroundColor: [
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 159, 64, 0.6)',
                    'rgba(199, 199, 199, 0.6)',
                ],
                borderColor: [
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(199, 199, 199, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    // Chart data for emotions
    const emotionChartData = {
        labels: Object.keys(emotionCounts),
        datasets: [
            {
                label: 'Emotion Distribution',
                data: Object.values(emotionCounts),
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    // Chart data for ethnicities
    const ethnicityChartData = {
        labels: Object.keys(ethnicityCounts),
        datasets: [
            {
                label: 'Ethnicity Distribution',
                data: Object.values(ethnicityCounts),
                backgroundColor: 'rgba(153, 102, 255, 0.6)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1,
            },
        ],
    };

    const barOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: false,
            },
        },
    };

    return (
        <div>
            <div className="mb-6">
                <div className="flex border border-gray-200 rounded-md w-fit">
                    <button
                        className={`px-4 py-2 text-sm font-medium ${activeView === 'charts'
                            ? 'bg-indigo-600 text-white'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        onClick={() => setActiveView('charts')}
                    >
                        Charts
                    </button>
                    <button
                        className={`px-4 py-2 text-sm font-medium ${activeView === 'table'
                            ? 'bg-indigo-600 text-white'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        onClick={() => setActiveView('table')}
                    >
                        Table View
                    </button>
                </div>
            </div>

            {activeView === 'charts' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-lg font-medium mb-4">Gender Distribution</h3>
                        <div className="h-64">
                            <Pie data={genderChartData} />
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-lg font-medium mb-4">Age Distribution</h3>
                        <div className="h-64">
                            <Pie data={ageChartData} />
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-lg font-medium mb-4">Emotion Distribution</h3>
                        <div className="h-64">
                            <Bar options={barOptions} data={emotionChartData} />
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h3 className="text-lg font-medium mb-4">Ethnicity Distribution</h3>
                        <div className="h-64">
                            <Bar options={barOptions} data={ethnicityChartData} />
                        </div>
                    </div>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    ID
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Gender
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Age
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Emotion
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Ethnicity
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Timestamp
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {results.slice(0, 10).map((result) => (
                                <tr key={result.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {result.id.substring(0, 8)}...
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {result.gender}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {result.age}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {result.emotion}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {result.ethnicity}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(result.timestamp).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {results.length > 10 && (
                        <div className="py-3 px-6 border-t text-sm text-gray-500">
                            Showing 10 of {results.length} results
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

// Helper function to count occurrences of each value for a property
function countOccurrences(
    data: DemographicsResult[],
    property: keyof DemographicsResult
) {
    if (!Array.isArray(data) || data.length === 0) {
        return {};
    }

    return data.reduce((acc, cur) => {
        if (cur && typeof cur === 'object' && property in cur) {
            const value = cur[property] as string;
            if (value) {
                acc[value] = (acc[value] || 0) + 1;
            }
        }
        return acc;
    }, {} as Record<string, number>);
}
