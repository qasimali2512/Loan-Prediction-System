import { useState } from "react";
import api from "../services/api";
import ResultCard from "./ResultCard";
import "../styles/LoanForm.css";

function LoanForm() {

    const initialState = {

        Gender: "",

        Married: "",

        Dependents: "",

        Education: "",

        Self_Employed: "",

        ApplicantIncome: "",

        CoapplicantIncome: "",

        LoanAmount: "",

        Loan_Amount_Term: "",

        Credit_History: "",

        Property_Area: ""

    };

    const [formData, setFormData] = useState(initialState);

    const [loading, setLoading] = useState(false);

    const [result, setResult] = useState(null);

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setResult(null);

        setError("");

        try{

            const response = await api.post("/predict",formData);

            setResult(response.data);

        }

        catch(err){

            if(err.response){

                setError(err.response.data.detail);

            }

            else{

                setError("Unable to connect to server.");

            }

        }

        finally{

            setLoading(false);

        }

    };

    const handleReset=()=>{

        setFormData(initialState);

        setResult(null);

        setError("");

    };

    return(

        <>

        <div className="loan-card">

            <h1>

                Loan Eligibility Form

            </h1>

            <p className="subtitle">

                Please fill in all required information to predict your loan approval.

            </p>

            <form onSubmit={handleSubmit}>

                <div className="grid">

                    <div>

                        <label>Gender</label>

                        <select
                        name="Gender"
                        value={formData.Gender}
                        onChange={handleChange}
                        required>

                            <option value="">Select Gender</option>

                            <option value="Male">Male</option>

                            <option value="Female">Female</option>

                        </select>

                    </div>

                    <div>

                        <label>Marital Status</label>

                        <select
                        name="Married"
                        value={formData.Married}
                        onChange={handleChange}
                        required>

                            <option value="">Select Status</option>

                            <option value="Yes">Married</option>

                            <option value="No">Single</option>

                        </select>

                    </div>

                    <div>

                        <label>Number of Dependents</label>

                        <input

                        type="number"

                        name="Dependents"

                        min="0"

                        max="3"

                        placeholder="0 - 3"

                        value={formData.Dependents}

                        onChange={handleChange}

                        required

                        />

                    </div>

                    <div>

                        <label>Education</label>

                        <select

                        name="Education"

                        value={formData.Education}

                        onChange={handleChange}

                        required>

                            <option value="">Select Education</option>

                            <option value="Graduate">Graduate</option>

                            <option value="Not Graduate">Not Graduate</option>

                        </select>

                    </div>

                    <div>

                        <label>Employment Status</label>

                        <select

                        name="Self_Employed"

                        value={formData.Self_Employed}

                        onChange={handleChange}

                        required>

                            <option value="">Select Employment</option>

                            <option value="Yes">Self Employed</option>

                            <option value="No">Salaried</option>

                        </select>

                    </div>

                    <div>

                        <label>Applicant Monthly Income (PKR)</label>

                        <input

                        type="number"

                        name="ApplicantIncome"

                        placeholder="Example: 50000"

                        value={formData.ApplicantIncome}

                        onChange={handleChange}

                        required

                        />

                    </div>

                    <div>

                        <label>Co-Applicant Monthly Income (PKR)</label>

                        <input

                        type="number"

                        name="CoapplicantIncome"

                        placeholder="Example: 20000"

                        value={formData.CoapplicantIncome}

                        onChange={handleChange}

                        required

                        />

                    </div>

                    <div>

                        <label>Requested Loan Amount</label>

                        <input

                        type="number"

                        name="LoanAmount"

                        placeholder="Example: 150"

                        value={formData.LoanAmount}

                        onChange={handleChange}

                        required

                        />

                    </div>

                    <div>

                        <label>Loan Repayment Term (Months)</label>

                        <input

                        type="number"

                        name="Loan_Amount_Term"

                        placeholder="Example: 360"

                        value={formData.Loan_Amount_Term}

                        onChange={handleChange}

                        required

                        />

                    </div>

                    <div>

                        <label>Credit History</label>

                        <select

                        name="Credit_History"

                        value={formData.Credit_History}

                        onChange={handleChange}

                        required>

                            <option value="">Select Credit History</option>

                            <option value="Good">Good</option>

                            <option value="Bad">Bad</option>

                        </select>

                    </div>

                    <div>

                        <label>Property Area</label>

                        <select

                        name="Property_Area"

                        value={formData.Property_Area}

                        onChange={handleChange}

                        required>

                            <option value="">Select Property Area</option>

                            <option value="Urban">Urban</option>

                            <option value="Semiurban">Semiurban</option>

                            <option value="Rural">Rural</option>

                        </select>

                    </div>

                </div>

                <div className="button-group">

                    <button

                    type="submit"

                    className="predict-btn">

                        {loading ? "Predicting..." : "Predict Loan"}

                    </button>

                    <button

                    type="button"

                    className="reset-btn"

                    onClick={handleReset}>

                        Reset Form

                    </button>

                </div>

            </form>

            {

                error &&

                <div className="error-box">

                    {error}

                </div>

            }

        </div>

        <ResultCard result={result}/>

        </>

    );

}

export default LoanForm;