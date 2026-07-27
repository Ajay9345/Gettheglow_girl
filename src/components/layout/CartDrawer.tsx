"use client";

import { useRef } from "react";
import Image from "next/image";
import { CONTENT } from "@/content/site-copy";
import { PROFILE } from "@/content/profile";
import { fmtPrice } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import QtyStepper from "@/components/ui/QtyStepper";
import type { CheckoutContact } from "@/lib/whatsapp";

export default function CartDrawer() {
  const {
    entries,
    subtotal,
    setQty,
    removeFromCart,
    isOpen,
    panel,
    closeCart,
    showBagPanel,
    showCheckoutPanel,
    contact,
    placeOrder,
  } = useCart();
  const formRef = useRef<HTMLFormElement>(null);

  function handleCheckoutSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const nextContact: CheckoutContact = {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      address: String(data.get("address") || "").trim(),
      city: String(data.get("city") || "").trim(),
      pincode: String(data.get("pincode") || "").trim(),
      payment: String(data.get("payment") || ""),
    };
    const notes = String(data.get("notes") || "").trim();
    placeOrder(nextContact, notes);
    form.reset();
  }

  const isEmpty = entries.length === 0;

  return (
    <>
      <div className={isOpen ? "cart-overlay open" : "cart-overlay"} onClick={closeCart} />
      <aside
        className={`cart-drawer${isOpen ? " open" : ""}${isEmpty ? " is-empty" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="cart-drawer-head">
          <button className="cart-back" aria-label="Back to bag" hidden={panel !== "checkout"} onClick={showBagPanel}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <h3>{panel === "checkout" ? "Checkout details" : CONTENT.cart.title}</h3>
          <button className="cart-close" aria-label="Close cart" onClick={closeCart}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="cart-panel" hidden={panel !== "bag"}>
          <div className="cart-items">
            {entries.map((e) => (
              <div className="cart-item" key={e.product.id}>
                <Image
                  src={e.product.image || PROFILE.profilePicture}
                  alt={e.product.title}
                  width={66}
                  height={66}
                />
                <div className="cart-item-info">
                  <h4>{e.product.title}</h4>
                  <div className="price">{fmtPrice(e.product.price)} each</div>
                  <div className="cart-item-row">
                    <QtyStepper value={e.qty} onChange={(qty) => setQty(e.product.id, qty)} />
                    <button type="button" className="cart-item-remove" onClick={() => removeFromCart(e.product.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-empty">
            <span>{CONTENT.cart.emptyEmoji}</span>
            <p>{CONTENT.cart.emptyText}</p>
          </div>
          <div className="cart-drawer-foot">
            <div className="cart-subtotal">
              <span>{CONTENT.cart.subtotalLabel}</span>
              <b>{fmtPrice(subtotal)}</b>
            </div>
            <button
              className="btn btn-primary cart-checkout"
              disabled={isEmpty}
              onClick={showCheckoutPanel}
            >
              {CONTENT.cart.checkoutLabel}
            </button>
            <p className="cart-note">{CONTENT.cart.note}</p>
          </div>
        </div>

        <div className="cart-panel checkout-panel" hidden={panel !== "checkout"}>
          <form ref={formRef} className="checkout-form" noValidate onSubmit={handleCheckoutSubmit}>
            <div className="checkout-summary">
              {entries.map((e) => (
                <div className="checkout-summary-row" key={e.product.id}>
                  <span>
                    {e.product.title} × {e.qty}
                  </span>
                  <span>{fmtPrice(e.qty * e.product.price)}</span>
                </div>
              ))}
              <div className="checkout-summary-total">
                <span>{CONTENT.cart.subtotalLabel}</span>
                <b>{fmtPrice(subtotal)}</b>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="ckName">Full name</label>
              <input className="neu-inset" type="text" id="ckName" name="name" autoComplete="name" defaultValue={contact.name} required />
            </div>
            <div className="form-field">
              <label htmlFor="ckPhone">Phone number</label>
              <input
                className="neu-inset"
                type="tel"
                id="ckPhone"
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                pattern="[0-9+ \-]{7,16}"
                defaultValue={contact.phone}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="ckAddress">Delivery address</label>
              <textarea className="neu-inset" id="ckAddress" name="address" autoComplete="street-address" rows={2} defaultValue={contact.address} required />
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="ckCity">City</label>
                <input className="neu-inset" type="text" id="ckCity" name="city" autoComplete="address-level2" defaultValue={contact.city} required />
              </div>
              <div className="form-field">
                <label htmlFor="ckPincode">Pincode</label>
                <input
                  className="neu-inset"
                  type="text"
                  id="ckPincode"
                  name="pincode"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  pattern="[0-9]{4,8}"
                  defaultValue={contact.pincode}
                  required
                />
              </div>
            </div>
            <div className="form-field">
              <span className="field-label">Payment preference</span>
              <div className="payment-options">
                <label className="pay-chip">
                  <input type="radio" name="payment" value="Cash on Delivery" defaultChecked={contact.payment !== "UPI"} />
                  <span>Cash on Delivery</span>
                </label>
                <label className="pay-chip">
                  <input type="radio" name="payment" value="UPI" defaultChecked={contact.payment === "UPI"} />
                  <span>UPI</span>
                </label>
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="ckNotes">
                Order notes <span className="optional">(optional)</span>
              </label>
              <textarea className="neu-inset" id="ckNotes" name="notes" rows={2} placeholder="e.g. preferred delivery time" />
            </div>

            <button type="submit" className="btn btn-primary checkout-submit">
              Place order →
            </button>
            <p className="cart-note">We&apos;ll open WhatsApp with your order and details already filled in — just hit send to confirm.</p>
          </form>
        </div>
      </aside>
    </>
  );
}
