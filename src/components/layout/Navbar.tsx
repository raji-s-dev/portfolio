import { NavLink } from 'react-router-dom'
import { NAV_LINKS } from '../../routes/navigation'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b12]/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <NavLink to="/" className="font-semibold text-white">
          Raji S.
        </NavLink>
        <ul className="flex flex-wrap gap-4 text-sm">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  isActive ? 'text-indigo-400' : 'text-white/60 hover:text-white'
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
