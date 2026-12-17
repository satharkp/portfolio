import { useState } from "react";
import { ArrowRight, Check, Minus, Plus, RotateCcw } from "lucide-react";
import "./order-demo.css";

const stages = [
  { role: "Diner", title: "Your order", action: "Send order" },
  { role: "Kitchen", title: "New ticket", action: "Mark ready" },
  { role: "Cashier", title: "Order ready", action: "Log cash payment" },
  { role: "Receipt", title: "Paid in full", action: "Try again" },
];

// A local simulation. No order or payment leaves the browser.
export default function OrderDemo() {
  const [stage, setStage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { role, title, action } = stages[stage];
  const total = quantity * 80;
  const paid = stage === stages.length - 1;

  function advance() {
    if (paid) setQuantity(1);
    setStage((stage + 1) % stages.length);
  }

  return (
    <section className="order-demo" aria-label="Restaurant ordering simulation">
      <div className="ticket">
        <div className="output" aria-live="polite" aria-atomic="true">
          <div className="ticket-header">
            <span>{role}</span>
            <span>0{stage + 1} / 0{stages.length}</span>
          </div>
          <div className="ticket-progress" aria-hidden="true">
            {stages.map((step, i) => <i key={step.role} className={i <= stage ? "filled" : ""} />)}
          </div>
          <div className="ticket-title">
            <h3>{title}</h3>
            <span>Table 04</span>
          </div>
          <div className="ticket-item">
            {stage === 0 ? (
              <>
                <span>Masala dosa</span>
                <div className="quantity">
                  <button aria-label="Remove one dosa" disabled={quantity === 1}
                    onClick={() => setQuantity(quantity - 1)}><Minus size={16} /></button>
                  <span>{quantity}</span>
                  <button aria-label="Add one dosa" disabled={quantity === 9}
                    onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
                </div>
              </>
            ) : (
              <><span>{quantity} × Masala dosa</span><span>₹{total}</span></>
            )}
          </div>
          <div className="ticket-total">
            <span>{paid ? `Cash ₹${total}` : "Total"}</span>
            <strong>{paid ? "Due ₹0" : `₹${total}${stage === 2 ? " due" : ""}`}</strong>
          </div>
        </div>
        <button className="run" onClick={advance}>
          {action}
          {paid ? <RotateCcw size={17} /> : stage === 2 ? <Check size={18} /> : <ArrowRight size={17} />}
        </button>
      </div>
      <p>Simulation only. No real orders or payments.</p>
    </section>
  );
}
