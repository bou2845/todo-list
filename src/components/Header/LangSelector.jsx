import { useLingui } from "@lingui/react";
import { activate } from "../../i18n.js";
function LangSelector() {
    const { i18n } = useLingui();
    const handleChange = (e) => {
        activate(e.target.value);
    }
  return (
    <div className="navbar-actions">
      <select name="lang" id="lang-select" value={i18n.locale} onChange={handleChange}>
        <option value="en">English</option>
        <option value="fr">Français</option>
      </select>
    </div>
  );
}

export default LangSelector;
