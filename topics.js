
import { Redis } from "@upstash/redis";
const url=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL||"";
const token=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN||"";
const hasRedis=!!(url&&token); const redis=hasRedis?new Redis({url,token}):null;
const mem=globalThis.__tf20||new Map(); globalThis.__tf20=mem;
export const storageInfo=()=>({using:hasRedis?"Upstash Redis":"temporary memory fallback",hasRedis,hasUrl:!!url,hasToken:!!token});
export async function getVal(k,f){if(redis){const v=await redis.get(k);return v??f}return mem.has(k)?mem.get(k):f}
export async function setVal(k,v){if(redis)return await redis.set(k,v);mem.set(k,v)}
export async function delVal(k){if(redis)return await redis.del(k);mem.delete(k)}
export async function getList(k){const x=await getVal(k,[]);return Array.isArray(x)?x:[]}
export async function addId(k,id){const a=await getList(k);if(!a.includes(id)){a.unshift(id);await setVal(k,a)}}
export async function removeId(k,id){const a=await getList(k);await setVal(k,a.filter(x=>x!==id))}
export const uid=(p="id")=>`${p}_${Date.now()}_${Math.random().toString(36).slice(2,9)}`;
export const code=()=>`ST${Math.floor(1000+Math.random()*9000)}`;

export async function saveCase(c){await setVal(`case:${c.id}`,c);await addId("cases",c.id);await addId(`topic:${c.topic}`,c.id)}
export async function getCase(id){return await getVal(`case:${id}`,null)}
export async function caseIds(topic){return topic?await getList(`topic:${topic}`):await getList("cases")}

export async function savePrompt(p){await setVal(`prompt:${p.id}`,p);await addId("prompts",p.id)}
export async function getPrompt(id){return await getVal(`prompt:${id}`,null)}
export async function promptIds(){return await getList("prompts")}
export async function deletePrompt(id){await delVal(`prompt:${id}`);await removeId("prompts",id)}

export async function saveRecord(r){await setVal(`record:${r.id}`,r);await addId("records",r.id)}
export async function getRecord(id){return await getVal(`record:${id}`,null)}
export async function recordIds(){return await getList("records")}
export async function deleteRecord(id){await delVal(`record:${id}`);await removeId("records",id)}

export async function saveCourse(c){await setVal(`course:${c.code}`,c);await addId("courses",c.code)}
export async function getCourse(c){return await getVal(`course:${c}`,null)}
export async function courseCodes(){return await getList("courses")}
export async function saveSession(s){await setVal(`session:${s.id}`,s);await addId("sessions",s.id)}
export async function getSession(id){return await getVal(`session:${id}`,null)}
