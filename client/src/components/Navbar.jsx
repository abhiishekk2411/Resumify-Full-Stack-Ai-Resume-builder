import { Link } from "react-router-dom"

const Navbar = () => {

    const user={name:'John Doe'}
  return (
    <div className="shadow-bg-white">
        <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-slate-800 transition-all">
            <Link>
                    <img src="/logo.svg" alt="" />            
            </Link>    
        </nav>
    </div>
  )
}

export default Navbar