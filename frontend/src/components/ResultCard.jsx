import "../styles/ResultCard.css";

function ResultCard({ result }) {

    if (!result) return null;

    const approved = result.prediction === "Loan Approved";

    return (

        <div className={`result-card ${approved ? "success" : "danger"}`}>

            <h2>

                {approved ? "✅ Loan Approved" : "❌ Loan Rejected"}

            </h2>

            <p>

                <strong>Confidence:</strong> {result.confidence}

            </p>

        </div>

    );

}

export default ResultCard;