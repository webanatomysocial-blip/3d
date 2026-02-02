import React, { forwardRef } from "react";
import { useGLTF } from "@react-three/drei";
import cloudModel from "../assets/3dmodels/clouds/cloud.glb?url";

const CloudModel = forwardRef((props, ref) => {
  const { scene } = useGLTF(cloudModel);

  return <primitive ref={ref} object={scene} {...props} scale={100} />;
});

export default CloudModel;
