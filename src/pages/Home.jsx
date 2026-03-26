import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {

  const [prompt, setPrompt] = useState("");

  const navigate = useNavigate();


  const handleGenerate = () => {

    if (!prompt) return;

    navigate("/generate?prompt=" + encodeURIComponent(prompt));

  };


  return (

    <div className="page">


      <div className="centerArea">

        <motion.div
          className="ui"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <div className="title">
            Create Worlds with Words
          </div>

          <div className="subtitle">
            Generate environments from text
          </div>


          <input
            className="promptInput"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="river flowing through desert"
          />


          <motion.button
            className="generateBtn"
            onClick={handleGenerate}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Generate
          </motion.button>


        </motion.div>

      </div>


      <div className="gridPlane"></div>


    </div>

  );

}

export default Home;