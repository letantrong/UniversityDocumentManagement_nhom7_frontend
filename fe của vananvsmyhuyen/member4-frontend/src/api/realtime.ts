import {HubConnectionBuilder,LogLevel} from '@microsoft/signalr';
const hubUrl=import.meta.env.VITE_SIGNALR_URL;
export function connectDocumentHub(onDocumentChanged:(payload:unknown)=>void){
  if(!hubUrl || import.meta.env.VITE_DEMO_MODE!=='false') return {stop:async()=>{}};
  const connection=new HubConnectionBuilder().withUrl(hubUrl,{accessTokenFactory:()=>localStorage.getItem('accessToken')||''}).withAutomaticReconnect().configureLogging(LogLevel.Warning).build();
  connection.on('DocumentReceived',onDocumentChanged);connection.on('DocumentUpdated',onDocumentChanged);
  void connection.start().catch(err=>console.error('SignalR connection failed:',err));
  return {stop:()=>connection.stop()};
}
