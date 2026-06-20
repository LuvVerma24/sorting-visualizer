function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full text-center py-5 mt-8 border-t border-gray-700 bg-gray-800 text-gray-400 text-sm tracking-wide">
      <p>&copy; {currentYear} Luv Verma. Built with React & Vite.</p>
    </footer>
  );
}

export default Footer;