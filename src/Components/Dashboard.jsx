import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Css/Dashboard.css";
import StudentEve from "./StudentEve";


function Dashboard() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        education: "",
        skills: "",
        experience: "",
        interviewType: "",
    });

    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(false);
    const [isFinished,setIsFinished]=useState(false);
    const changeInput = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const generatePrompt = async (e) => {
        e.preventDefault();

        const { name, education, skills, experience, interviewType } = formData;

        const generatedPrompt = `Generate 10 coding+technical interview questions for the following candidate:
Name: ${name}
Education: ${education}
Skills: ${skills}
Experience: ${experience}
Target Company Type: ${interviewType}
Only give numeric list of 30 questions and add candidate name in some questions.`;


        try{
            setLoading(true);

            const responce = await axios.post(
                "https://api.groq.com/openai/v1/chat/completions ",
                {
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        {
                            role: "system",
                            content: "ABC TEST"
                        },
                        {
                            role: "user",
                            content: generatedPrompt
                        }
                    ],
                    temperature: 0.7,
                    max_tokens: 800,
                    top_p: 1,
                    stream: false
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${import.meta.env.VITE_GROQ_API_KEY}`, 
                    }
                }
            );
            

            const text = responce.data.choices[0].message.content;
           
            const questionList = text
            .split("\n")
            .filter(q => q.trim() !== "");

            const formattedQuestions = questionList.map( q => ({
                question: q,
                answer: ""
            }));

            setQuestions(formattedQuestions);
            setAnswers(formattedQuestions);
            setCurrentIndex(0);
            isFinished(true);


        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
    };
    const handleAnswerChange = (e) => {
        const updatedAnswers = [...answers];
        updatedAnswers[currentIndex].answer = e.target.value;
        setAnswers(updatedAnswers);
    } 
    
    const handleNext=()=>{
        if(currentIndex<questions.length-1){
            setCurrentIndex(currentIndex+1);
        }else{
            setIsFinished(true);
            console.log("Final Answers:",answers);
        }
    }

    const handleLogout = () => {
        navigate("/login");
    };

    return (
        <div>
            <div className="navbar">
                <h1 className="logo">Skill Scanner AI</h1>

                <div className="nav-actions">
                    <button className="ask-btn">
                        Ask Skill Scanner
                    </button>

                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>

           {!isFinished &&(
             <div className="dashboard-container">

                <div className="dashboard-left">
                    <h2>Generate Interview Questions</h2>
                    <p className="subtitle">
                        AI will create personalized questions for you
                    </p>

                    <form onSubmit={generatePrompt}>
                        <input type="text" name="name" placeholder="Your Name" onChange={changeInput} />
                        <input type="text" name="education" placeholder="Your Education" onChange={changeInput} />
                        <input type="text" name="skills" placeholder="Your Skills" onChange={changeInput} />
                        <input type="text" name="experience" placeholder="Your Experience" onChange={changeInput} />

                        <select name="interviewType" onChange={changeInput}>
                            <option value="">Select Interview Type</option>
                            <option value="MNC">MNC</option>
                            <option value="Mid Cap">Mid Cap</option>
                            <option value="Startup">Startup</option>
                        </select>

                        <button type="submit" disabled={loading}>
                            {loading ? "Generating..." : "Generate Questions"}
                        </button>
                    </form>
                </div>

                <div className="dashboard-right">

                    <div className="ai-banner">
                        <img
                            src="https://images.unsplash.com/photo-1677756119517-756a188d2d94"
                            alt="AI Interview"
                        />
                    </div>

                    {questions.length > 0 && !isFinished && (
                        <div className="button-group">
                            <h3>Question {currentIndex + 1} of {questions.length}</h3>
                            <p>{questions[currentIndex].question}</p>
                            <textarea
                            placeholder="Type Your Answer"
                            value={answers[currentIndex]?.answer || ""}
                            onChange={handleAnswerChange}
                            />
                            
                            <button onClick={handleNext} >{currentIndex===questions.length-1? "Finish":"Next"}</button>
                        </div>
                    )}

                </div>
            </div>
           )}
           {isFinished && <StudentEve answers={answers}/>}
        </div>
    );
}

export default Dashboard;