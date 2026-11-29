import { useState } from 'react';
import { SHOP_EDITIONS } from '../data/eloraData';
import { useReveal } from '../hooks/useReveal';
import PerfumeBottleStage from './PerfumeBottleStage';
import './ShopSection.css';

const fallbackProducts = [
  {
    id: 1,
    name: 'ELORA Rose',
    price: 2999,
    description: 'Elegant floral fragrance',
  },
  {
    id: 2,
    name: 'ELORA Oud',
    price: 3999,
    description: 'Premium luxury fragrance',
  },
  {
    id: 3,
    name: 'ELORA Vanilla',
    price: 2499,
    description: 'Warm vanilla fragrance',
  },
];

export default function ShopSection({
  onAddToBag,
  products = [],
  productsLoading = false,
  productsError = '',
}) {
  const [selectedId, setSelectedId] = useState(SHOP_EDITIONS[1].id);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [engraving, setEngraving] = useState('');
  const [ref, isVisible] = useReveal(0.12);

  const displayProducts =
    Array.isArray(products) && products.length > 0
      ? products
      : fallbackProducts;

  const selectedEdition =
    SHOP_EDITIONS.find((item) => item.id === selectedId) ||
    SHOP_EDITIONS[1];

  const selectedProduct = displayProducts.find(
    (product) => product.id === selectedProductId
  );

  const handleAcquire = () => {
    if (selectedProduct) {
      onAddToBag({
        edition: {
          id: `product-${selectedProduct.id}`,
          name: selectedProduct.name,
          volume: 'Perfume',
          price: Number(selectedProduct.price),
          note: selectedProduct.description,
        },
        engraving: '',
      });
      return;
    }

    onAddToBag({
      edition: selectedEdition,
      engraving: engraving.trim(),
    });
  };

  const selectEdition = (id) => {
    setSelectedId(id);
    setSelectedProductId(null);
  };

  const selectProduct = (id) => {
    setSelectedProductId(id);
    setEngraving('');
  };

  const currentName = selectedProduct
    ? selectedProduct.name
    : selectedEdition.name;

  const currentPrice = selectedProduct
    ? Number(selectedProduct.price)
    : selectedEdition.price;

  return (
    <section id="shop" className="shop" ref={ref}>
      <div className="container">
        <div className={`shop__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="shop__stage">
            <PerfumeBottleStage
              variant="compact"
              engraving={
                engraving.trim()
                  ? `${engraving.trim()} · ${selectedEdition.volume}`
                  : `PARIS · ${selectedEdition.volume}`
              }
            />
            <p className="shop__stage-note">
              Complimentary white-glove delivery &amp; 2 ml trial vial included to test on skin before unsealing your flacon.
            </p>
          </div>

          <div className="shop__config">
            <span className="eyebrow">Private Acquisition</span>

            <h2 className="display-title shop__title">
              ELORA <span className="display-italic">Extrait de Parfum</span>
            </h2>

            <p className="shop__subtitle">
              Select your flacon volume and optional hand-engraved plaque.
              Bottled to order from Batch N° 014.
            </p>

            <div className="shop__backend-products">
              <h3>Available Fragrances</h3>

              {productsLoading && <p>Loading ELORA fragrances...</p>}

              {productsError && !productsLoading && (
                <p>Showing saved fragrance details.</p>
              )}

              {displayProducts.map((product) => {
                const isSelected = selectedProductId === product.id;

                return (
                  <button
                    type="button"
                    key={product.id}
                    className={`shop__option ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => selectProduct(product.id)}
                  >
                    <div className="shop__option-top">
                      <span className="shop__option-vol">
                        {product.name}
                      </span>
                      <span className="shop__option-price">
                        ₹{Number(product.price).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="shop__option-note">
                      {product.description}
                    </p>
                    {isSelected && <span>Selected ✓</span>}
                  </button>
                );
              })}
            </div>

            <div className="shop__options" role="radiogroup" aria-label="Select Volume">
              {SHOP_EDITIONS.map((edition) => {
                const isSelected =
                  edition.id === selectedId && !selectedProduct;

                return (
                  <button
                    key={edition.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`shop__option ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => selectEdition(edition.id)}
                  >
                    <div className="shop__option-top">
                      <div>
                        <span className="shop__option-vol">
                          {edition.volume}
                        </span>
                        <span className="shop__option-oz">
                          {edition.flOz}
                        </span>
                      </div>
                      <span className="shop__option-price">
                        ₹{edition.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <p className="shop__option-note">{edition.note}</p>

                    {edition.badge && (
                      <span className="shop__option-badge">
                        {edition.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {!selectedProduct && (
              <div className="shop__engraving">
                <div className="shop__engraving-head">
                  <label htmlFor="elora-engraving">
                    Complimentary Monogram Engraving
                  </label>
                  <span>{engraving.length}/10</span>
                </div>

                <input
                  id="elora-engraving"
                  type="text"
                  maxLength={10}
                  value={engraving}
                  onChange={(e) => setEngraving(e.target.value)}
                  placeholder="Initials or date (e.g. A · V)"
                  className="shop__input"
                />
              </div>
            )}

            <div className="shop__checkout">
              <div className="shop__price-block">
                <span className="shop__price-label">
                  Edition Total
                </span>
                <span className="shop__price-amount">
                  ₹{currentPrice.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                type="button"
                className="btn-gold shop__btn"
                onClick={handleAcquire}
              >
                Shop Now
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}