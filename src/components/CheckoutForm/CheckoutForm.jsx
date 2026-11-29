import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useState } from "react";
import axios from "axios";
import "./checkout.css";

const CheckoutForm = ({ title, amount, total, portBuyer, port }) => {
  // Permet de faire une requête à Stripe pour confirmer le paiement
  const stripe = useStripe();
  // Permet de récupérer le contenu des inputs
  const elements = useElements();

  // State qui gère les messages d'erreurs
  const [errorMessage, setErrorMessage] = useState(null);
  // State qui gère le fait que le paiement a été effectué
  const [completed, setCompleted] = useState(false);
  // State qui gère le fait qu'on est en train de payer
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    // On commence à charger
    setIsLoading(true);

    if (elements == null) {
      return;
    }

    // Vérification et validation des infos entrées dans les inputs
    const { error: submitError } = await elements.submit();
    if (submitError) {
      // Affiche l'erreur en question
      setErrorMessage(submitError.message);
      return;
    }

    // Demande au backend de créer l'intention de paiement, il nous renvoie le clientSecret
    const response = await axios.post(
      "https://site--backend-vinted--k9z7l7lvnzcp.code.run/payment",
      {
        title: title,
        amount: total,
      },
    );

    console.log(response.data);

    const clientSecret = response.data.client_secret;

    // Requête à Stripe pour valider le paiement
    const stripeResponse = await stripe.confirmPayment({
      // elements contient les infos et la configuration du paiement
      elements,
      clientSecret,
      // Éventuelle redirection
      confirmParams: {
        return_url: "https://vinted-front-66l5.netlify.app",
      },
      // Bloque la redirections
      redirect: "if_required",
    });

    console.log(stripeResponse);

    // Si une erreur a lieu pendant la confirmation
    if (stripeResponse.error) {
      // On la montre au client
      setErrorMessage(stripeResponse.error.message);
    }

    // Si on reçois un status succeeded on fais passer completed à true
    if (stripeResponse.paymentIntent.status === "succeeded") {
      setCompleted(true);
    }
    // On a fini de charger
    setIsLoading(false);
  };

  return completed ? (
    <p>Paiement effectué</p>
  ) : (
    <main>
      <div className="background">
        <section className="container">
          <div className="checkout">
            <h2>Résumé de la commande</h2>
            <div className="commande">
              <p>
                Commande <span>{amount} €</span>
              </p>
              <p>
                Frais de protection acheteurs<span>{portBuyer} €</span>
              </p>
              <p>
                Frais de port <span>{port} €</span>
              </p>
            </div>
            <div className="commande-total">
              <p>
                Total <span>{total} €</span>
              </p>
            </div>
            <p className="commande-p">
              Il ne vous reste plus qu'un étape pour vous offrir{" "}
              <span>{title}</span>. Vous allez payer <span>{total} €</span>{" "}
              (frais de protection et frais de port inclus).
            </p>
            <form onSubmit={handleSubmit}>
              <PaymentElement />
              <button
                type="submit"
                disabled={!stripe || !elements || isLoading}
                className="pay-button"
              >
                Pay
              </button>
              {/* Éventuel message d'erreur */}
              {errorMessage && <div>{errorMessage}</div>}
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};

export default CheckoutForm;
