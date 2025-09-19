import Navbar from '../Navbar'

export default function NavbarExample() {
  return <Navbar isAuthenticated={true} onLogout={() => console.log('Logout clicked')} />
}