import {createClient, SupabaseClient} from '@supabase/supabase-js';
export type Task={id:string,title:string,subject:string,due:string,priority:string,done:boolean,createdAt:string};
export type Note={id:string,title:string,subject:string,body:string,updatedAt:string};
export type Card={id:string,front:string,back:string,subject:string,due:string};
export type Exam={id:string,title:string,subject:string,date:string,score:string};
export type Goal={id:string,title:string,target:number,current:number,unit:string};
export type Session={id:string,subject:string,minutes:number,at:string};
export type Slot={id:string,day:string,start:string,end:string,subject:string,kind:string};
export type Data={tasks:Task[],notes:Note[],cards:Card[],exams:Exam[],goals:Goal[],sessions:Session[],slots:Slot[]};
const KEY='studyflow-data-v1';
export const emptyData:Data={tasks:[],notes:[],cards:[],exams:[],goals:[],sessions:[],slots:[]};
export function loadData():Data{try{return {...emptyData,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return emptyData}}
export function saveData(d:Data){localStorage.setItem(KEY,JSON.stringify(d))}
export const uid=()=>crypto.randomUUID();
const url=import.meta.env.VITE_SUPABASE_URL as string|undefined;
const key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;
export const supabase:SupabaseClient|null=url&&key?createClient(url,key):null;
export async function syncToCloud(data:Data){if(!supabase)return {ok:false,message:'Cloud sync is not configured yet.'};const {data:user}=await supabase.auth.getUser();if(!user.user)return {ok:false,message:'Sign in first.'};const {error}=await supabase.from('student_workspace').upsert({user_id:user.user.id,payload:data,updated_at:new Date().toISOString()},{onConflict:'user_id'});return error?{ok:false,message:error.message}:{ok:true,message:'Cloud backup saved.'}}
export async function loadCloud(){if(!supabase)return null;const {data:user}=await supabase.auth.getUser();if(!user.user)return null;const {data,error}=await supabase.from('student_workspace').select('payload').eq('user_id',user.user.id).maybeSingle();if(error)throw error;return data?.payload as Data|undefined}
