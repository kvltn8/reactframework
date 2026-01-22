/*
 1.From Server url
2.From Public Folder.
3.From src Folder.<Recommended>
 */
import History from "./History";
import Facts from "./Facts";
function InfoSection(){
  return(
    <div className=" p-4">
      <History />
      <Facts />
     <h1></h1> 
    </div>
  )
}
export default InfoSection;