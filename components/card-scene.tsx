"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import * as THREE from "three";

function Card({stage}:{stage:RefObject<HTMLDivElement|null>}) {
  const mesh = useRef<THREE.Group>(null);
  const geometry=useMemo(()=>{
    const shape=new THREE.Shape();
    const x=-1.92,y=-1.09,w=3.84,h=2.18,r=.15;
    shape.moveTo(x+r,y);shape.lineTo(x+w-r,y);shape.quadraticCurveTo(x+w,y,x+w,y+r);
    shape.lineTo(x+w,y+h-r);shape.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    shape.lineTo(x+r,y+h);shape.quadraticCurveTo(x,y+h,x,y+h-r);
    shape.lineTo(x,y+r);shape.quadraticCurveTo(x,y,x+r,y);
    return new THREE.ExtrudeGeometry(shape,{depth:.045, bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:3});
  },[]);
  const texture=useMemo(()=>{
    const canvas=document.createElement("canvas");canvas.width=960;canvas.height=540;
    const ctx=canvas.getContext("2d")!;
    const fill=ctx.createLinearGradient(0,0,960,540);
    fill.addColorStop(0,"#374650");fill.addColorStop(.64,"#19272c");fill.addColorStop(1,"#172125");
    ctx.fillStyle=fill;ctx.fillRect(0,0,960,540);
    ctx.strokeStyle="#687a7d";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(24,24,912,492,35);ctx.stroke();
    ctx.save();ctx.globalAlpha=.18;for(let i=0;i<16;i++){ctx.strokeStyle="#80e7d2";ctx.beginPath();ctx.ellipse(760,355,100+i*14,66+i*8,-.32,0,2*Math.PI);ctx.stroke();}ctx.restore();
    ctx.fillStyle="#8cf1da";ctx.font="43px system-ui";ctx.fillText("◈",62,106);
    ctx.fillStyle="#eef5f3";ctx.font="600 44px system-ui";ctx.fillText("TapSynk",116,106);
    ctx.fillStyle="#f4f4f6";ctx.font="600 50px system-ui";ctx.fillText("Bhavanand Jupalli",67,390);
    ctx.fillStyle="#a6c8c4";ctx.font="24px monospace";ctx.fillText("FOUNDER / AI ENGINEER",69,438);
    ctx.strokeStyle="#93dacd";ctx.lineWidth=5;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(846,96,12+i*10,-.66,.66);ctx.stroke();}
    const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;return map;
  },[]);
  useEffect(()=>()=>{geometry.dispose();texture.dispose();},[geometry,texture]);
  const pointer = useRef({x:0,y:0});
  const invalidate = useThree(state=>state.invalidate);
  useEffect(()=>{
    const element=stage.current;
    if (!element) return;
    function move(event:PointerEvent) {
      const rect=element!.getBoundingClientRect();
      pointer.current={x:((event.clientX-rect.left)/rect.width)*2-1,y:-((event.clientY-rect.top)/rect.height)*2+1};
      invalidate();
    }
    function reset() { pointer.current={x:0,y:0}; invalidate(); }
    element.addEventListener("pointermove",move);
    element.addEventListener("pointerleave",reset);
    return ()=>{element.removeEventListener("pointermove",move);element.removeEventListener("pointerleave",reset);};
  },[invalidate,stage]);
  useFrame(()=>{
    if (!mesh.current) return;
    const x = -.14-pointer.current.y*.22;
    const y = -.28+pointer.current.x*.45;
    mesh.current.rotation.x=THREE.MathUtils.lerp(mesh.current.rotation.x,x,.13);
    mesh.current.rotation.y=THREE.MathUtils.lerp(mesh.current.rotation.y,y,.13);
    if (Math.abs(mesh.current.rotation.x-x)+Math.abs(mesh.current.rotation.y-y)>.001) invalidate();
  });
  return <group ref={mesh} rotation={[-.14,-.28,-.13]}>
    <mesh geometry={geometry}><meshStandardMaterial color="#455659" metalness={.55} roughness={.37}/></mesh>
    <mesh position={[0,0,.072]}><planeGeometry args={[3.76,2.10]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>
  </group>;
}

class SceneBoundary extends Component<{children:ReactNode;onUnavailable:()=>void},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError() { return {failed:true}; }
  componentDidCatch() { this.props.onUnavailable(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function CardScene({stage,onReady,onUnavailable}:{stage:RefObject<HTMLDivElement|null>;onReady:()=>void;onUnavailable:()=>void}) {
  return <SceneBoundary onUnavailable={onUnavailable}><Canvas camera={{position:[0,0,7.2],fov:37}} frameloop="demand" dpr={[1,1.5]} gl={{alpha:true,powerPreference:"low-power"}} onCreated={({gl})=>{
    gl.domElement.addEventListener("webglcontextlost",onUnavailable,{once:true});

    onReady();
  }}>
    <ambientLight intensity={2}/><directionalLight position={[2,4,5]} intensity={2.4}/><Card stage={stage}/>
  </Canvas></SceneBoundary>;
}