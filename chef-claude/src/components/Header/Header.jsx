import ChefClaudeLogo from "../../assets/chef-claude-icon.png";
import './Header.css'

function Header() {
  return (
    <header>
      <img src={ChefClaudeLogo} alt="Chef Claude" />
      <h1>Chef Claude</h1>
    </header>
  );
}

export default Header;
