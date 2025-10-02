export default function Footer() {
  const footerLinks = [
    'Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms',
    'Locations', 'Instagram Lite', 'Threads', 'Contact Uploading & Non-Users',
    'Meta Verified'
  ];

  return (
    <footer className="w-full py-12 px-4" data-testid="footer-main">
      <div className="max-w-[935px] mx-auto">
        <nav className="mb-4">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            {footerLinks.map((link, index) => (
              <li key={index}>
                <a
                  href="#"
                  className="hover:underline"
                  data-testid={`link-footer-${link.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-muted-foreground">
          <select
            className="bg-transparent border-none text-xs text-muted-foreground cursor-pointer"
            data-testid="select-language"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="pt">Português</option>
          </select>
          <span data-testid="text-copyright">© 2024 Instagram from Meta</span>
        </div>
      </div>
    </footer>
  );
}
