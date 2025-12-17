const Header = () => {
  return (
    <header className="p-3 bg-[#27282C] text-white sticky w-11/12 opacity-80 mx-auto rounded-2xl flex  items-center justify-between ">
      <h1 className="text-2xl font-semibold font-sans  ml-10">JP LEGAL</h1>
      <nav>
        <ul className="flex  items-center justify-center space-x-6 text-sm">
          <li>
            <a href="#home" className="hover:underline">
              About
            </a>
          </li>
          <li>
            <a href="#about" className="hover:underline">
              Practice Areas
            </a>
          </li>
          <li>
            <a href="#services" className="hover:underline">
              Sectors
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:underline">
              Success Stories
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:underline">
              Meet the tTeam
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:underline">
              Career
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:underline">
              Offices
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:underline">
              JP Times
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:underline">
              Nizami
            </a>
          </li>
          <li className="text-black bg-white px-5 py-3 rounded-3xl font-bold ">
            <a href="#contact" className="hover:underline">
              Contact Us
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
