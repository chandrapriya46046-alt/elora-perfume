import { useState } from 'react';
import './AtelierBagDrawer.css';

export default function AtelierBagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onClearBag,
}) {
  const [reserved, setReserved] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.edition.price * item.qty,
    0
  );

  const handleCheckout = () => {
    setReserved(true);
    setTimeout(() => {
      onClearBag();
    }, 300);
  };

  const handleClose = () => {
    setReserved(false);
    onClose();
  };

  return (
    <div className={`bag-overlay ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="bag-backdrop" onClick={handleClose} />

      <aside className="bag-drawer" role="dialog" aria-modal="true" aria-label="Atelier Bag">
        <div className="bag-drawer__head">
          <div>
            <span className="bag-drawer__eyebrow">Maison ELORA</span>
            <h2 className="display-title bag-drawer__title">Atelier Bag</h2>
          </div>

          <button
            type="button"
            className="bag-drawer__close"
            onClick={handleClose}
            aria-label="Close Atelier Bag"
          >
            ✕
          </button>
        </div>

        <div className="bag-drawer__body">
          {reserved ? (
            <div className="bag-drawer__confirmed">
              <span className="bag-drawer__check">✦</span>
              <h3 className="display-title">Allocation Reserved</h3>
              <p>
                Your ELORA Extrait de Parfum request has been registered with our Paris
                concierge. Complimentary courier dispatch &amp; discovery vial included.
              </p>
              <button type="button" className="btn-ghost" onClick={handleClose}>
                Return to Maison
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="bag-drawer__empty">
              <p>Your atelier bag is currently empty.</p>
              <a href="#shop" className="btn-ghost" onClick={handleClose}>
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
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="bag-item__price">
                      ${item.edition.price * item.qty}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !reserved && (
          <div className="bag-drawer__foot">
            <div className="bag-drawer__row">
              <span>Complimentary Express Courier</span>
              <span>Included</span>
            </div>
            <div className="bag-drawer__total">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <button type="button" className="btn-gold bag-drawer__submit" onClick={handleCheckout}>
              Complete Acquisition
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
