export default function Footer({ copyrightText }) {
  return (
    <footer className="pt-4 my-md-5 pt-md-5 border-top text-center">
      <small className="text-body-secondary">{copyrightText}</small>
    </footer>
  );
}