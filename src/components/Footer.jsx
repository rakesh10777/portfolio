import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">&copy; {new Date().getFullYear()} Rakesh Pawar. All rights reserved.</p>
        <a href="#hero" className="footer-top" aria-label="Back to top">
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  )
}
