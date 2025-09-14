import React from "react";

const Sidebar = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => (
  <aside className={`fixed z-50 inset-y-0 left-0 bg-white border-r border-gray-200 w-64 md:w-64 transform md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out`}>
    <div className="flex-col h-full flex p-6">
      <div className="flex-shrink-0 flex items-center mb-8">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-gray-900 mr-2">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
          <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
        </svg>
        <span className="font-semibold text-lg text-gray-900">ERP Pro</span>
      </div>
      <nav className="flex-1 space-y-2">
        {/* {['Dashboard', 'Stock Management', 'Accounting', 'Projects', 'Analytics'].map((item) => ( */}
        {['Stock Management'].map((item) => (
          <a
            key={item}
            href="#"
            className={`flex items-center px-4 py-3 rounded-lg font-medium transition-colors duration-200
              ${item === 'Stock Management' ? 'bg-sky-100 text-sky-800' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
            `}
          >
            {/* {item === 'Dashboard' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-dashboard mr-3"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>} */}
            {item === 'Stock Management' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clipboard-list mr-3"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>}
            {/* {item === 'Accounting' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-receipt-text mr-3"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M16 16H8"/></svg>}
            {item === 'Projects' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase mr-3"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>}
            {item === 'Analytics' && <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bar-chart-3 mr-3"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>} */}
            {item}
          </a>
        ))}
      </nav>
      <div className="mt-auto pt-6 border-t border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-semibold">JD</div>
          <div>
            <div className="font-semibold text-gray-900">John Doe</div>
            <div className="text-xs text-gray-500">Administrator</div>
          </div>
        </div>
        <a href="#" className="flex items-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-3 rounded-lg font-medium transition-colors duration-200">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out mr-3"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12h-9"/></svg>
          Sign Out
        </a>
      </div>
    </div>
  </aside>
);

export default Sidebar;