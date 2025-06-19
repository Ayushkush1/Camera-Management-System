import AppLayout from './app-layout';
import Link from 'next/link';
import { ArrowRightIcon, VideoCameraIcon, ChartPieIcon, AdjustmentsVerticalIcon } from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center">
        <div className="max-w-4xl w-full text-center">

          <h1 className="text-5xl mt-4 font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
            Smart Camera Analytics
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transform your surveillance infrastructure with powerful real-time insights and
            demographic analytics that empower smarter decision-making
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">Intelligent Detection</span>
            <span className="px-3 py-1 text-xs font-medium bg-indigo-100 text-indigo-700 rounded-full">Live Monitoring</span>
            <span className="px-3 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded-full">Advanced Analytics</span>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white overflow-hidden rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="border-b border-gray-100 bg-gradient-to-r from-indigo-500/5 to-blue-500/5 p-1">
                <div className="bg-white rounded-lg p-4 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <VideoCameraIcon className="h-6 w-6" />
                  </div>
                </div>
              </div>
              <div className="px-5 py-6">
                <h3 className="text-lg font-semibold text-gray-900">Camera Management</h3>
                <div className="mt-2 text-sm text-gray-600 min-h-[50px]">
                  <p>View and manage your camera inventory with ease</p>
                </div>
                <div className="mt-5">
                  <Link href="/cameras" className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:shadow transition-all">
                    Go to Cameras
                    <ArrowRightIcon className="ml-2 -mr-1 h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="border-b border-gray-100 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 p-1">
                <div className="bg-white rounded-lg p-4 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ChartPieIcon className="h-6 w-6" />
                  </div>
                </div>
              </div>
              <div className="px-5 py-6">
                <h3 className="text-lg font-semibold text-gray-900">Demographic Analytics</h3>
                <div className="mt-2 text-sm text-gray-600 min-h-[50px]">
                  <p>View detailed demographic data and analytics visualizations</p>
                </div>
                <div className="mt-5">
                  <Link href="/demographics" className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 hover:shadow transition-all">
                    View Analytics
                    <ArrowRightIcon className="ml-2 -mr-1 h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="border-b border-gray-100 bg-gradient-to-r from-purple-500/5 to-indigo-500/5 p-1">
                <div className="bg-white rounded-lg p-4 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <AdjustmentsVerticalIcon className="h-6 w-6" />
                  </div>
                </div>
              </div>
              <div className="px-5 py-6">
                <h3 className="text-lg font-semibold text-gray-900">System Settings</h3>
                <div className="mt-2 text-sm text-gray-600 min-h-[50px]">
                  <p>Configure system preferences and manage user access</p>
                </div>
                <div className="mt-5">
                  <button disabled className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-gradient-to-r from-purple-600 to-indigo-600 opacity-60 cursor-not-allowed">
                    Coming Soon
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
