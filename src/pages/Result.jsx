import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Result() {

  const [params] = useSearchParams();

  const navigate = useNavigate();

  const url = params.get("url");


  useEffect(() => {

    if (!url) return;

    window.pannellum.viewer("viewer", {
      type: "equirectangular",
      panorama: url,
      autoLoad: true,
      showZoomCtrl: true,
    });

  }, []);


  return (

    <div className="page">


      <div
        id="viewer"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />


      <motion.div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 10
        }}
      >

        <button
          className="generateBtn"
          onClick={() => navigate("/")}
        >
          Back
        </button>

      </motion.div>


    </div>

  );

}

export default Result;