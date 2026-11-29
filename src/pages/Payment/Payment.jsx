import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { Navigate, useLocation } from "react-router-dom";

import CheckoutForm from "../../components/CheckoutForm/CheckoutForm";
// Cette ligne permet de vous connecter à votre compte Stripe en fournissant votre clef publique
const stripePromise = loadStripe(
  "pk_test_51UdVhyCRh1fCLnaM19g29P4R5WbiTBy6sqB3f4lT5DLrnJMBCicFwbdO0BZUbwKtmGk5a0w1D5HwHojabdkgAKSo003FOW7IC3",
);

const Payment = ({ login }) => {
  const location = useLocation();

  if (!location.state) {
    return <Navigate to="/" />;
  }

  let total;

  const portBuyer = location.state.amount * 0.1;
  const port = location.state.amount * 0.2;

  total = port + portBuyer + location.state.amount;

  console.log(location.state);

  const options = {
    // Type de transaction
    mode: "payment",
    // Montant de la transaction
    amount: total * 100,
    // Devise de la transaction
    currency: "eur",
    // On peut customiser l'apparence ici
    appearance: {
      /*...*/
    },
  };
  return login ? (
    // Le composant Elements doit contenir toute notre logique de paiement
    // On lui donner la preuve que nous sommes connectés et les options de paiement
    <Elements stripe={stripePromise} options={options}>
      <CheckoutForm
        title={location.state.title}
        amount={location.state.amount}
        portBuyer={portBuyer}
        port={port}
        total={total}
      />
    </Elements>
  ) : (
    <Navigate to="/login" />
  );
};

export default Payment;
