
export const TOPICS=["成人嗓音評估","成人嗓音治療","兒童構音評估","兒童構音治療","兒童語言評估","兒童語言治療","成人語言評估","成人語言治療","成人言語評估","成人言語治療","成人吞嚥評估","成人吞嚥治療","兒童吞嚥評估","兒童吞嚥治療"];
export const MODES=["OSCE","DOPS","CbD","Mini-CEX","ad-hoc EPA","AI病人對話","知識測驗筆試"];
export const PROMPT_CATEGORIES=["OSCE","DOPS","CbD","Mini-CEX","ad-hoc EPA","筆試","ILP","CCC","AI病人","AI家屬","AI考官"];
export function fallbackCase(topic="成人吞嚥評估",level="UGY",mode="OSCE"){
 const isChild=topic.includes("兒童"); const isVoice=topic.includes("嗓音");
 return {id:"",title:`${topic}｜${level}｜${mode}語音案例`,topic,level,mode,voiceGender:isChild||isVoice?"female":"male",caseContent:`${level} ${topic} ${mode}語音互動案例。`,roleSetting:isChild?"AI扮演家長與兒童，焦慮但配合。":"AI扮演標準化病人，焦慮但配合。",openingLine:"你好，我最近狀況有點困擾，想請你幫我看看。",rubric:"資料蒐集、臨床推理、溝通技巧、專業態度、安全意識。",epaAnchor:"Level 1觀察，Level 2共同操作，Level 3間接監督，Level 4可獨立執行，Level 5可教學。",ilp:"依弱項建立短期ILP，安排模擬練習與教師回饋。"}
}
export function casePrompt(p){
 return `請以繁體中文輸出JSON，不要markdown。生成語言治療AI語音互動案例。
主題:${p.topic} 程度:${p.level} 模式:${p.mode}
教師需求:${p.teacherNeed||"無"} 使用Prompt:${p.promptContent||"無"}
格式: {"title":"","caseContent":"","roleSetting":"","voiceGender":"male或female","openingLine":"","rubric":"","epaAnchor":"","ilp":""}`;
}
export function chatPrompt({caseData,history,userMessage}){
 return `你正在進行語音臨床互動模擬。主題:${caseData.topic} 模式:${caseData.mode} 案例:${caseData.caseContent} 角色:${caseData.roleSetting}
紀錄:${(history||[]).map(m=>(m.role==="user"?"學員":"AI")+":"+m.content).join("\n")}
學員:${userMessage}
請依角色回應，100字內，不要直接公布答案。`;
}
export function scorePrompt({caseData,history}){
 return `請根據互動紀錄評分，輸出JSON: {"overallScore":0,"dimensions":[{"name":"資料蒐集","score":0,"comment":""},{"name":"臨床推理","score":0,"comment":""},{"name":"溝通技巧","score":0,"comment":""},{"name":"專業態度","score":0,"comment":""}],"epaLevel":"","strengths":[],"improvements":[],"ilp":""}
案例:${caseData.caseContent}
紀錄:${(history||[]).map(m=>(m.role==="user"?"學員":"AI")+":"+m.content).join("\n")}`;
}
