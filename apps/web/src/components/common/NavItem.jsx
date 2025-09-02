// apps/web/src/components/common/NavItem.jsx
import Link from 'next/link';

export default function NavItem({ href, children }) {
  return (
    <Link
      href={href}
      className="flex items-center rounded-md px-3 py-2 text-sm hover:bg-gray-100 transition"
    >
      {children}
    </Link>
  );
}
