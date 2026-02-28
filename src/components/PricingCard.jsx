export default function PricingCard({
  title,
  price,
  period,
  features,
  buttonText,
  buttonVariant,
  headerClassName = "",
  cardClassName = "",
}) {
  return (
    <div className="col">
      <div className={`card mb-4 rounded-3 shadow-sm ${cardClassName}`}>
        <div className={`card-header py-3 ${headerClassName}`}>
          <h4 className="my-0 fw-normal">{title}</h4>
        </div>

        <div className="card-body">
          <h1 className="card-title pricing-card-title">
            {price}
            <small className="text-body-secondary fw-light">/{period}</small>
          </h1>

          <ul className="list-unstyled mt-3 mb-4">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <button className={`w-100 btn btn-lg ${buttonVariant}`}>
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}