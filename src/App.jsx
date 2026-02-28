import "./App.css";
import Navbar from "./components/Navbar";
import PricingCard from "./components/PricingCard";
import Footer from "./components/Footer";

function App() {
  const navLinks = [
    { label: "Features", href: "#", className: "me-3" },
    { label: "Enterprise", href: "#", className: "me-3" },
    { label: "Support", href: "#", className: "me-3" },
    { label: "Pricing", href: "#" },
  ];

  const plans = [
    {
      title: "Free TheGa PH FREE",
      price: "$0",
      period: "mo",
      features: [
        "10 users included",
        "2 GB of storage",
        "Email support",
        "Help center access",
      ],
      buttonText: "Sign up for free",
      buttonVariant: "btn-outline-primary",
      headerClassName: "",
      cardClassName: "",
    },
    {
      title: "TheGa PH PRO ",
      price: "$15",
      period: "mo",
      features: [
        "20 users included",
        "10 GB of storage",
        "Priority email support",
        "Help center access",
      ],
      buttonText: "Get started",
      buttonVariant: "btn-primary",
      headerClassName: "",
      cardClassName: "",
    },
    {
      title: "TheGa PH ENTERPRISE",
      price: "$29",
      period: "mo",
      features: [
        "30 users included",
        "15 GB of storage",
        "Phone and email support",
        "Help center access",
      ],
      buttonText: "Contact us",
      buttonVariant: "btn-primary",
      headerClassName: "text-bg-primary border-primary",
      cardClassName: "border-primary",
    },
  ];

  return (
    <div className="container py-3">
      {/* SVG Symbols */}
      <svg xmlns="http://www.w3.org/2000/svg" className="d-none">
        <symbol id="check" viewBox="0 0 16 16">
          <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
        </symbol>
      </svg>

      {/* Header */}
      <header>
        <Navbar brandTitle="SUPER PRICING PH" links={navLinks} />

        <div className="pricing-header p-3 pb-md-4 mx-auto text-center">
          <h1 className="display-4 fw-normal text-body-emphasis">Pricing</h1>
          <p className="fs-5 text-body-secondary">
            Quickly build an effective pricing table for your potential customers
            with this Bootstrap example.
          </p>
        </div>
      </header>

      {/* Cards */}
      <main>
        <div className="row row-cols-1 row-cols-md-3 mb-3 text-center">
          {plans.map((plan) => (
            <PricingCard
              key={plan.title}
              title={plan.title}
              price={plan.price}
              period={plan.period}
              features={plan.features}
              buttonText={plan.buttonText}
              buttonVariant={plan.buttonVariant}
              headerClassName={plan.headerClassName}
              cardClassName={plan.cardClassName}
            />
          ))}
        </div>

        {/* Compare Table */}
        <h2 className="display-6 text-center mb-4">Compare plans</h2>
        <div className="table-responsive">
          <table className="table text-center">
            <thead>
              <tr>
                <th></th>
                <th>Free</th>
                <th>Pro</th>
                <th>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="text-start">Public</th>
                <td>
                  <svg width="24" height="24">
                    <use href="#check" />
                  </svg>
                </td>
                <td>
                  <svg width="24" height="24">
                    <use href="#check" />
                  </svg>
                </td>
                <td>
                  <svg width="24" height="24">
                    <use href="#check" />
                  </svg>
                </td>
              </tr>

              <tr>
                <th className="text-start">Private</th>
                <td></td>
                <td>
                  <svg width="24" height="24">
                    <use href="#check" />
                  </svg>
                </td>
                <td>
                  <svg width="24" height="24">
                    <use href="#check" />
                  </svg>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

      {/* Footer moved to component */}
      <Footer copyrightText="© 2017–2025 ALL RIGHTS RESERVED" />
    </div>
  );
}

export default App;