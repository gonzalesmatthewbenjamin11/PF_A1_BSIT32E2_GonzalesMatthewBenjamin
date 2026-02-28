export default function Navbar({ brandTitle, links }) {
  return (
    <div className="d-flex flex-column flex-md-row align-items-center pb-3 mb-4 border-bottom">
      <a
        href="/"
        className="d-flex align-items-center link-body-emphasis text-decoration-none"
      >
        <span className="fs-4">{brandTitle}</span>
      </a>

      <nav className="d-inline-flex mt-2 mt-md-0 ms-md-auto">
        {links.map((item) => (
          <a
            key={item.label}
            className={`${item.className ?? ""} py-2 link-body-emphasis text-decoration-none`}
            href={item.href ?? "#"}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}