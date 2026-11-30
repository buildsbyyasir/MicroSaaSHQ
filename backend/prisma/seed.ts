import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";
const prisma=new PrismaClient();
async function main(){
 const email="demo@microsaashq.local";
 const found=await prisma.user.findUnique({where:{email}});
 if(found){ console.log("Demo workspace already seeded."); return; }
 const org=await prisma.organization.create({data:{name:"MicroSaaSHQ Demo Workspace"}});
 const user=await prisma.user.create({data:{orgId:org.id,name:"Demo Owner",email,passwordHash:await bcrypt.hash("ChangeMe123!",12),role:"owner"}});
 const delegate=(prisma as any)["idea"];
 await delegate.createMany({data:[{"title": "Appointment reminder SaaS", "status": "researching", "priority": "normal", "description": "Healthcare", "metadata": {}, "orgId": "__ORG_ID__"}, {"title": "Wholesale order portal", "status": "validated", "priority": "normal", "description": "B2B commerce", "metadata": {}, "orgId": "__ORG_ID__"}, {"title": "Local service quote tool", "status": "idea", "priority": "normal", "description": "SMB tools", "metadata": {}, "orgId": "__ORG_ID__"}] .map((x:any)=>({...x,orgId:org.id}))});
 const rows=await delegate.findMany({where:{orgId:org.id},select:{id:true,title:true}});
 await prisma.activity.createMany({data:rows.map((row:any)=>({orgId:org.id,recordId:row.id,actorId:user.id,action:"seed.created",details:`Demo record: ${row.title}`}))});
 console.log("Seeded MicroSaaSHQ. Login: "+email+" / ChangeMe123!");
}
main().catch((e)=>{console.error(e);process.exit(1);}).finally(()=>prisma.$disconnect());
