import { create } from 'zustand';
interface AuthState { token:string|null; user:{name:string; email:string; role:string}|null; setAuth:(token:string,user:AuthState['user'])=>void; logout:()=>void; }
export const useAuth = create<AuthState>((set)=>({token:localStorage.getItem('accessToken'),user:JSON.parse(localStorage.getItem('user')||'null'),setAuth:(token,user)=>{localStorage.setItem('accessToken',token);localStorage.setItem('user',JSON.stringify(user));set({token,user});},logout:()=>{localStorage.removeItem('accessToken');localStorage.removeItem('user');set({token:null,user:null});}}));
