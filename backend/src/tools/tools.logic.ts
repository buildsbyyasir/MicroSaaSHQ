import { tools } from "./tools.config";
type Input = Record<string, unknown>;
const num=(input:Input,key:string)=>{const value=Number(input[key]);if(!Number.isFinite(value)||value<0)throw new Error(`${key} must be a non-negative number.`);return value;};
const bool=(input:Input,key:string)=>input[key]===true||input[key]==="true"||input[key]===1;
const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v));
const round=(v:number,digits=2)=>Number(v.toFixed(digits));
const pct=(a:number,b:number)=>b===0?0:round(a/b*100,1);
const scale=(input:Input,key:string)=>{const v=num(input,key);if(v<1||v>5)throw new Error(`${key} must be between 1 and 5.`);return v;};
export function runDomainTool(key:string,input:Input){
  if(!tools.some(tool=>tool.key===key))throw new Error("Unknown tool.");
  switch(key){
    case "idea_validation_score": {
      const severity=scale(input,"problemSeverity"); const market=scale(input,"marketSize"); const diff=scale(input,"differentiation"); const pay=scale(input,"willingnessToPay"); const competition=scale(input,"competition");
      const score=Math.round((severity*25+market*25+diff*20+pay*20+(6-competition)*10)/5);
      return {score,verdict:score>=80?"Promising — test demand":score>=65?"Worth validating":"Weak signals — revisit positioning",strengths:[severity>=4?"Clear customer pain":null,market>=4?"Large addressable market":null,pay>=4?"Strong willingness to pay":null].filter(Boolean),risk:competition>=4?"High competitive pressure":"Competition appears manageable"};
    }
    default: throw new Error("Tool is not implemented.");
  }
}
