export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      {/* Geometric F Logo */}
      <div className="relative w-10 h-10">
        {/* Vertical bar */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg"></div>
        
        {/* Top horizontal bar */}
        <div className="absolute top-1 left-1 w-6 h-1.5 bg-gradient-to-r from-violet-400 to-violet-500 rounded"></div>
        
        {/* Middle horizontal bar */}
        <div className="absolute top-5 left-1 w-5 h-1 bg-gradient-to-r from-violet-400 to-violet-500 rounded"></div>
        
        {/* Accent corner dot */}
        <div className="absolute bottom-1 right-1 w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
      </div>
      <span className="text-xl font-bold gradient-text">FocusFlow</span>
    </div>
  )
}
