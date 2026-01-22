import ImageSection from "./ImageSection";
import InfoSection from "./InfoSection/InfoSection"
function MainSection(){
  return(
    <div className=" flex gap-x-4">
      <h3>All About his legacy</h3>
      <ImageSection />
      <InfoSection />
    </div>
  )
}

export default MainSection;