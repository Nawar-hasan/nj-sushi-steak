'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Ribbon({kind}:{kind:'fire'|'sea'}) {
  const group=useRef<THREE.Group>(null);
  const geometry=useMemo(()=>{
    const points:THREE.Vector3[]=[];
    const sign=kind==='fire'?-1:1;
    for(let i=0;i<12;i++){
      const t=i/11;
      points.push(new THREE.Vector3(
        sign*(1.2+Math.sin(t*Math.PI*2)*.55),
        -1.5+t*3.2,
        Math.cos(t*Math.PI*2)*.45
      ));
    }
    const curve=new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve,110,.055,10,false);
  },[kind]);
  useFrame((state)=>{
    if(!group.current)return;
    group.current.rotation.z=Math.sin(state.clock.elapsedTime*.25+(kind==='fire'?0:1))*.1;
    group.current.rotation.y=Math.sin(state.clock.elapsedTime*.18)*.08;
  });
  return <group ref={group}>
    <mesh geometry={geometry}>
      <meshStandardMaterial color={kind==='fire'?'#8e2b24':'#174a52'} emissive={kind==='fire'?'#5b140f':'#0c3136'} emissiveIntensity={2.5} roughness={.3} metalness={.35}/>
    </mesh>
  </group>;
}

function Particles({color,offset}:{color:string;offset:number}) {
  const ref=useRef<THREE.Points>(null);
  const positions=useMemo(()=>{
    const arr=new Float32Array(500*3);
    for(let i=0;i<500;i++){
      const r=1.6+Math.random()*4.6;
      const a=Math.random()*Math.PI*2;
      const b=(Math.random()-.5)*Math.PI;
      arr[i*3]=Math.cos(a)*r + offset;
      arr[i*3+1]=Math.sin(b)*r*.8;
      arr[i*3+2]=Math.sin(a)*r;
    }
    return arr;
  },[offset]);
  useFrame((_,d)=>{ if(ref.current) ref.current.rotation.y += d*.025*(offset<0?1:-1); });
  return <points ref={ref}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry>
    <pointsMaterial color={color} size={.018} transparent opacity={.66} sizeAttenuation depthWrite={false}/>
  </points>;
}

function Core() {
  const core=useRef<THREE.Mesh>(null);
  const ring=useRef<THREE.Mesh>(null);
  const {pointer}=useThree();
  useFrame((state,delta)=>{
    if(core.current){
      core.current.rotation.x += delta*.06;
      core.current.rotation.y += delta*.09;
      core.current.position.x += (pointer.x*.25-core.current.position.x)*.025;
      core.current.position.y += (pointer.y*.15-core.current.position.y)*.025;
    }
    if(ring.current){ ring.current.rotation.x=Math.PI/2.25+Math.sin(state.clock.elapsedTime*.25)*.08; ring.current.rotation.z += delta*.055; }
  });
  return <>
    <mesh ref={core} position={[0,.3,0]}>
      <icosahedronGeometry args={[1.16,5]}/>
      <meshPhysicalMaterial color="#18191b" metalness={.52} roughness={.16} transmission={.2} thickness={.8} clearcoat={1} clearcoatRoughness={.1}/>
    </mesh>
    <mesh ref={ring} position={[0,.3,0]}>
      <torusGeometry args={[1.75,.034,18,260]}/>
      <meshStandardMaterial color="#d4af37" emissive="#76590f" emissiveIntensity={1.5} metalness={1} roughness={.18}/>
    </mesh>
    <mesh rotation={[Math.PI/2,0,0]} position={[0,.3,0]}>
      <torusGeometry args={[2.25,.012,8,300]}/><meshBasicMaterial color="#b89b5e" transparent opacity={.42}/>
    </mesh>
  </>;
}

function Scene(){
 return <>
  <fog attach="fog" args={['#0d0d0f',5,11]}/>
  <ambientLight intensity={.25}/>
  <pointLight position={[-3,2,3]} intensity={28} color="#8e2b24" distance={8}/>
  <pointLight position={[3,2,2]} intensity={26} color="#174a52" distance={8}/>
  <pointLight position={[0,3,3]} intensity={18} color="#d4af37" distance={7}/>
  <Core/><Ribbon kind="fire"/><Ribbon kind="sea"/><Particles color="#d4af37" offset={0}/><Particles color="#8e2b24" offset={-2}/><Particles color="#174a52" offset={2}/>
 </>;
}

export function Hero3D(){
 return <div className="hero-3d" aria-hidden="true">
  <Canvas dpr={[1,1.65]} camera={{position:[0,.25,6.7],fov:44}} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}>
   <Scene/>
  </Canvas>
 </div>;
}
