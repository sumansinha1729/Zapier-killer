// apps/web/src/components/common/Logo.jsx
export default function Logo(props) {
  return (
    <span {...props} className="inline-flex items-center gap-2 font-semibold">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l3.5 6h6.5l-5.25 4.1L18.5 20 12 15.9 5.5 20l1.75-7.9L2 8h6.5L12 2z" />
      </svg>
      Zapier-killer
    </span>
  );
}
