// Any .json file added to this folder is loaded automatically.
const files=import.meta.glob("./*.json",{eager:true,import:"default"});
export default Object.values(files).flat().filter(q=>q&&q.id&&q.question&&q.options?.length>1);
