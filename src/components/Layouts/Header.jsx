
import { Bell, ChevronDown, ChevronLeft, ChevronRight, Filter, Menu, Moon, Plus, Search, Settings, Sun } from 'lucide-react'
import { useEffect, useState } from 'react';

const Header = ({ sideBarCollapsed, onToggle }) => {
 
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    dark ? html.classList.add('dark') : html.classList.remove('dark');
  },[dark])

  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-2 sm:px-4 lg:px-6 py-4'>
      <div className='flex items-center justify-between'>
        {/* left */}
        <div className='flex items-center space-x-1 lg:space-x-4'>
          <button className='pr-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors' onClick={onToggle}>
            {sideBarCollapsed ? <ChevronRight className='w-5 h-5' /> : <ChevronLeft className='w-5 h-5' />}
          </button>

          <div className='hidden md:block'>
            <h1 className='text-2xl font-black text-slate-800 dark:text-white/90'>Dashboard</h1>
            <p className='text-sm text-slate-500 dark:text-slate-400'>Welcome back, Alex! here's what's happening today</p>
          </div>
        </div>

        {/* center */}
        <div className='flex-1 maw-w-md mx-8'>
          <div className='relative'>
            <Search className='w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400' />
            <input type="text" placeholder='Search Anything' className='w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-500 transition-all' />
            <button className='hidden xl:block absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-all cursor-pointer'>
              <Filter />
            </button>
          </div>
        </div>

        {/* Right */}
        <div className='flex items-center space-x-3'>
          {/* Quick action */}
          <button className='hidden lg:flex items-center space-x-2 py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white hover:shadow-lg transition-all cursor-pointer'>
            <Plus className='w-4 h-4' />
            <span className='font-medium text-sm'>New</span>
          </button>
          {/* toggle */}
          <button 
          onClick={() => setDark(!dark)}
          className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer'>
            {dark ? <Sun className='w-5 h-5' /> :
             <Moon className='w-5 h-5' />}
          </button>
          {/* notification */}
          <button className='relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer'>
            <Bell className='w-5 h-5'/>
            <span className='absolute -top-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center'>3</span>
          </button>

          {/* Settings */}
          <button className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer'>
            <Settings className='w-5 h-5' />
          </button>

          {/* user profile */}
          <div className='hidden md:flex items-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-700'>
            <img src="./src/assets/avatar3.jpg" alt="user" className='w-8 h-8 rounded-full ring-2 ring-blue-500' />
            <div className='hidden md:block'>
              <p className='text-sm font-medium text-slate-500 dark:text-slate-400'>Alex Johnson</p>
              <p className='text-xs text-slate-500 dark:text-slate-400'>Administrator</p>
            </div>
            <ChevronDown className='w-5 h-5 text-slate-400 cursor-pointer' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header