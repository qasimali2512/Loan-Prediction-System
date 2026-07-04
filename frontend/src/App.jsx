import Navbar from "./components/Navbar";
import LoanForm from "./components/LoanForm";
import Footer from "./components/Footer";

import "./styles/App.css";

function App() {
  return (
    <div className="app">

      <Navbar />

      <section className="hero">
        <h1>AI Loan Eligibility Predictor</h1>
        <p>
          Check whether a customer is eligible for a loan using Machine Learning.
        </p>
      </section>

      <main className="container">
        <LoanForm />
      </main>

      <Footer />

    </div>
  );
}

export default App;