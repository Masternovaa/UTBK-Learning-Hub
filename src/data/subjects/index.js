// Edit this file to add, remove or reorganise subjects and topics.
// Topic fields: notes, pdfUrl, youtubeId (all optional).
const t=(name,notes)=>({id:name.toLowerCase().replace(/[^a-z0-9]+/g,"-"),name,notes,pdfUrl:null,youtubeId:null});
const s=(id,name,desc,topics,extra={})=>({id,name,desc,topics:topics.map(x=>t(...x)),...extra});
export default [
s("pu","Penalaran Umum","Logic and reasoning",[["Inductive reasoning","Look for the pattern shared by the cases, then test it against each one."],["Deductive reasoning","Start from the premises. Accept only what must follow from them."]]),
s("ppu","Pengetahuan dan Pemahaman Umum","Vocabulary and general understanding",[["Word meaning","Use the surrounding sentence to decide which meaning fits."]]),
s("pbm","Pemahaman Bacaan dan Menulis","Reading and writing",[["Effective sentences","Remove repeated meaning and check that each sentence has a clear subject and predicate."]]),
s("pk","Pengetahuan Kuantitatif","Numbers, algebra and comparison",[["Ratios","A ratio a:b splits a total into a + b equal parts."],["Linear equations","Do the same operation to both sides until the variable is alone."]]),
s("lip","Literasi Ilmu Pengetahuan","Provisional, awaiting official syllabus",[
["Bahasa Indonesia","Reading comprehension, interpretation, main ideas, conclusions and information in texts."],
["Matematika","Mathematical literacy, algebra, arithmetic, data interpretation and basic statistics."],
["Fisika","Basic concepts, mechanics, energy and motion, electricity and scientific phenomena."],
["Kimia","Basic concepts, reactions, elements and compounds, acids and bases, chemical phenomena."],
["Biologi","Basic concepts, cells and organisms, body systems, ecology, genetics and heredity."],
["PKN","Civics, citizenship and national identity, Pancasila, the constitution, rights and duties."],
["Sosiologi","Social interaction, structures, institutions, change and social phenomena."]],{provisional:true}),
s("lbe","Literasi Bahasa Inggris","English reading literacy",[["Main idea","Read the first and last sentence of each paragraph, then confirm with the details."]]),
s("pm","Penalaran Matematika","Mathematics in real contexts",[["Reading data","Check the title, units and scale before calculating."]])];
