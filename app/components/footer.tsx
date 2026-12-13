import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="spread">
        <div>
          <p>© 2026 Aaron Seymour · All rights reserved</p>
          <p>A personal project celebrating my Bahamian culture.</p>
        </div>
        <a href="#" className="label">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
