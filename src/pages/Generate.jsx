import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

function Generate() {

  const [params] = useSearchParams();

  const navigate = useNavigate();

  const prompt = params.get("prompt");


  const [status, setStatus] = useState("starting");

  const [id, setId] = useState(null);



  // ---------- call generate ----------

  useEffect(() => {

    if (!prompt) return;

    const startGenerate = async () => {

      try {

        setStatus("sending");

        const res = await axios.post(
          "http://localhost:8000/generate_image",
          null,
          {
            params: { prompt }
          }
        );

        const obfuscatedId = res.data.obfuscated_id;

        setId(obfuscatedId);

        setStatus("pending");

      } catch (err) {

        setStatus("error");

      }

    };

    startGenerate();

  }, []);



  // ---------- polling ----------

  useEffect(() => {

    if (!id) return;

    const interval = setInterval(async () => {

      try {

        const res = await axios.get(
          "http://localhost:8000/get_result",
          {
            params: { obfuscatedId: id }
          }
        );

        const st = res.data.status;

        setStatus(st);


        if (st === "complete") {

          const url = res.data.file_url;

          clearInterval(interval);

          navigate(
            "/result?url=" +
              encodeURIComponent(url)
          );

        }

      } catch (err) {

        console.log(err);

      }

    }, 10000);


    return () => clearInterval(interval);

  }, [id]);



  // ---------- UI ----------

  return (

    <div className="page">


      <div className="centerArea">

        <motion.div
          className="ui"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >

          <div className="title">
            Generating
          </div>


          <div className="subtitle">
            {prompt}
          </div>


          <motion.div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              border: "4px solid #ddd",
              borderTop: "4px solid black",
              marginTop: 10
            }}
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 1,
              ease: "linear"
            }}
          />


          <div className="subtitle">
            status: {status}
          </div>


        </motion.div>

      </div>


      <div className="gridPlane"></div>


    </div>

  );

}

export default Generate;