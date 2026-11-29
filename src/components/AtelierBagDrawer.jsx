import './AtelierBagDrawer.css';

export default function AtelierBagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onClearBag,
  onCheckout,
}) {
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.edition.price) * item.qty,
    0
  );

  return (
    <div className={`bag-overlay ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="bag-backdrop" onClick={onClose} />

      <aside className="bag-drawer" role="dialog" aria-modal="true" aria-label="Atelier Bag">
        <div className="bag-drawer__head">
          <div>
            <span className="bag-drawer__eyebrow">Maison ELORA</span>
            <h2 className="display-title bag-drawer__title">Atelier Bag</h2>
          </div>

          <button type="button" className="bag-drawer__close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="bag-drawer__body">
          {items.length === 0 ? (
            <div className="bag-drawer__empty">
              <p>Your atelier bag is currently empty.</p>
              <a href="#shop" className="btn-ghost" onClick={onClose}>
                Select an Edition
              </a>
            </div>
          ) : (
            <ul className="bag-drawer__list">
              {items.map((item) => (
                <li key={item.key} className="bag-item">
                  <div className="bag-item__info">
                    <span className="bag-item__vol">{item.edition.volume}</span>
                    <h3 className="bag-item__name">{item.edition.name}</h3>

                    {item.engraving && (
                      <span className="bag-item__engraving">
                        Engraving: “{item.engraving}”
                      </span>
                    )}
                  </div>

                  <div className="bag-item__controls">
                    <div className="bag-qty">
                      <button type="button" onClick={() => onUpdateQty(item.key, item.qty - 1)}>
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => onUpdateQty(item.key, item.qty + 1)}>
                        +
                      </button>
                    </div>

                    <span className="bag-item__price">
                      ₹{(Number(item.edition.price) * item.qty).toLocaleString('en-IN')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="bag-drawer__foot">
            <div className="bag-drawer__row">
              <span>Complimentary Express Courier</span>
              <span>Included</span>
            </div>

            <div className="bag-drawer__total">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>

            <button
              type="button"
              className="btn-gold bag-drawer__submit"
              onClick={onCheckout}
            >
              Proceed to Checkout
            </button>

            <button type="button" className="btn-ghost" onClick={onClearBag}>
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}